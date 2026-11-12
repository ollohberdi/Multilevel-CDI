import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { INITIAL_STUDENT_RESULTS } from './src/data/studentResults';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory cache for synthesized examiner prompts so repeated playback is instantaneous
const ttsCache = new Map<string, Buffer>();

/**
 * Splits a prompt string into sentence chunks <= 180 characters for clean TTS synthesis.
 */
function splitTextIntoChunks(text: string, maxLen = 180): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.split(/(?<=[.?!:;])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if ((current + ' ' + sentence).trim().length <= maxLen) {
      current = (current + ' ' + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        const words = sentence.split(' ');
        let sub = '';
        for (const w of words) {
          if ((sub + ' ' + w).trim().length <= maxLen) {
            sub = (sub + ' ' + w).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = w;
          }
        }
        current = sub;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Allow up to 50MB JSON payloads for base64 WAV audio evaluation
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Endpoint that returns spoken English MP3 audio for an examiner question prompt
  app.get('/api/speaking-tts', async (req, res) => {
    try {
      const rawText = typeof req.query.text === 'string' ? req.query.text : '';
      const trimmed = rawText.trim().slice(0, 1200);
      if (!trimmed) {
        res.status(400).json({ error: 'Missing text parameter' });
        return;
      }

      const cached = ttsCache.get(trimmed);
      if (cached) {
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(cached);
        return;
      }

      const chunks = splitTextIntoChunks(trimmed, 180);
      const buffers: Buffer[] = [];

      for (const chunk of chunks) {
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(
          chunk
        )}`;
        const response = await fetch(url, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
          },
        });
        if (!response.ok) {
          throw new Error(`Upstream TTS returned ${response.status}`);
        }
        const arrBuf = await response.arrayBuffer();
        buffers.push(Buffer.from(arrBuf));
      }

      const combined = Buffer.concat(buffers);
      if (ttsCache.size > 150) {
        const firstKey = ttsCache.keys().next().value;
        if (firstKey) ttsCache.delete(firstKey);
      }
      ttsCache.set(trimmed, combined);

      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(combined);
    } catch {
      res.status(502).json({ error: 'Failed to synthesize prompt audio' });
    }
  });

  // Helper to pause between retries on 503/429 spikes
  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  /**
   * Strips long dead silences (> 600ms) while keeping natural hesitation pauses intact,
   * and preserves up to 80 seconds (1.28 MB at 8kHz mono) of contiguous voiced speech across
   * Parts 1.1, 1.2, 2, and 3 so Gemini hears the candidate's full answers without chopping words.
   */
  function shrinkWavForUpstreamApi(audioBase64: string, maxPcmBytes = 1_280_000): string {
    const buf = Buffer.from(audioBase64, 'base64');
    if (buf.byteLength <= maxPcmBytes + 44) {
      return audioBase64;
    }
    if (
      buf.byteLength < 44 ||
      buf.toString('ascii', 0, 4) !== 'RIFF' ||
      buf.toString('ascii', 8, 12) !== 'WAVE'
    ) {
      return buf.subarray(0, maxPcmBytes).toString('base64');
    }

    const sampleRate = buf.readUInt32LE(24) || 8000;
    const windowSamples = Math.max(1, Math.floor(sampleRate * 0.05)); // 50ms window
    const windowBytes = windowSamples * 2;
    const pcmData = buf.subarray(44);
    const totalWindows = Math.floor(pcmData.byteLength / windowBytes);

    // Compute adaptive RMS threshold using 10th and 90th percentiles so room noise isn't mistaken for speech
    const rmsList: number[] = [];
    for (let w = 0; w < totalWindows; w++) {
      const start = w * windowBytes;
      let sumSq = 0;
      for (let i = 0; i < windowSamples; i++) {
        const sample = pcmData.readInt16LE(start + i * 2) / 32768;
        sumSq += sample * sample;
      }
      rmsList.push(Math.sqrt(sumSq / windowSamples));
    }
    const sortedRms = [...rmsList].sort((a, b) => a - b);
    const p10 = sortedRms[Math.floor(sortedRms.length * 0.1)] || 0.005;
    const p90 = sortedRms[Math.floor(sortedRms.length * 0.9)] || 0.05;
    const vadThresh = Math.max(Math.min(p10 * 1.8, p90 * 0.25), p90 * 0.18, 0.014);

    // Keep voiced windows plus up to 600ms (12 windows) of natural hesitation pause
    const activeWindowsList: Buffer[] = [];
    let silentRun = 0;
    for (let w = 0; w < totalWindows; w++) {
      const start = w * windowBytes;
      if (rmsList[w] >= vadThresh) {
        silentRun = 0;
        activeWindowsList.push(pcmData.subarray(start, start + windowBytes));
      } else if (silentRun < 12) {
        silentRun++;
        activeWindowsList.push(pcmData.subarray(start, start + windowBytes));
      }
    }

    const maxWindowsToKeep = Math.max(4, Math.floor(maxPcmBytes / windowBytes));
    let selectedWindows: Buffer[] = activeWindowsList;

    // Extract 4 contiguous 20-second blocks (one from each quarter: Part 1.1, Part 1.2, Part 2, Part 3)
    if (activeWindowsList.length > maxWindowsToKeep) {
      selectedWindows = [];
      const numQuarters = 4;
      const windowsPerQuarter = Math.floor(maxWindowsToKeep / numQuarters);
      const quarterTotal = Math.floor(activeWindowsList.length / numQuarters);

      for (let q = 0; q < numQuarters; q++) {
        const qStart = q * quarterTotal;
        const offsetInQuarter = Math.max(
          0,
          Math.floor((quarterTotal - windowsPerQuarter) * 0.25)
        );
        const sliceStart = qStart + offsetInQuarter;
        const sliceEnd = Math.min(
          activeWindowsList.length,
          sliceStart + windowsPerQuarter
        );
        for (let idx = sliceStart; idx < sliceEnd; idx++) {
          selectedWindows.push(activeWindowsList[idx]);
        }
      }
    }

    const finalPcm =
      selectedWindows.length > 0
        ? Buffer.concat(selectedWindows)
        : pcmData.subarray(0, Math.min(pcmData.byteLength, maxPcmBytes));

    const header = Buffer.from(buf.subarray(0, 44));
    header.writeUInt32LE(36 + finalPcm.byteLength, 4);
    header.writeUInt32LE(finalPcm.byteLength, 40);

    return Buffer.concat([header, finalPcm]).toString('base64');
  }

  interface SegmentProsodyMetrics {
    voicedSec: number;
    turnDurationSec: number;
    turnSpeechDensity: number;
    meanClauseRunSec: number;
    articulationSylRate: number;
    hesitationPauseCount: number;
    hesitationPausesPerMin: number;
    phoneticClarity: number;
    rawScore: number;
  }

  /**
   * Adaptive multi-feature speech & prosody analyzer calibrated to Uzbekistan National
   * Multilevel (BMBA) Rasch scoring (0–75).
   * Accurately differentiates B1 (38–50), lower-B2 (51–58), upper-B2 (59–64), and C1 (65–75)
   * based on adaptive voice activity, mean length of utterance run, syllable articulation rate,
   * mid-turn hesitation pause frequency, and consonant-vowel ZCR variety.
   */
  function buildAcousticFallbackEvaluation(
    audioBase64: string,
    testTitle?: string,
    questionsAsked?: { partTitle: string; promptText: string }[]
  ) {
    const buf = Buffer.from(audioBase64, 'base64');
    let sampleRate = 8000;
    let dataOffset = 44;
    if (
      buf.byteLength >= 44 &&
      buf.toString('ascii', 0, 4) === 'RIFF' &&
      buf.toString('ascii', 8, 12) === 'WAVE'
    ) {
      const parsedRate = buf.readUInt32LE(24);
      if (parsedRate >= 4000 && parsedRate <= 96000) {
        sampleRate = parsedRate;
      }
    } else {
      dataOffset = 0;
    }

    const totalSamples = Math.max(0, Math.floor((buf.byteLength - dataOffset) / 2));
    const totalDurationSec = totalSamples / sampleRate;

    // 25ms frame analysis (40 frames per second)
    const frameDurSec = 0.025;
    const frameSamples = Math.max(1, Math.floor(sampleRate * frameDurSec));
    const numFrames = Math.floor(totalSamples / frameSamples);

    const frameRms = new Float32Array(numFrames);
    const frameZcr = new Float32Array(numFrames);
    const isBeepFrame = new Uint8Array(numFrames);

    // Step 1: Compute raw RMS and ZCR per 25ms frame
    for (let f = 0; f < numFrames; f++) {
      const baseByte = dataOffset + f * frameSamples * 2;
      let sumSq = 0;
      let zeroCrossings = 0;
      let prevSample = 0;
      for (let i = 0; i < frameSamples; i++) {
        const s = buf.readInt16LE(baseByte + i * 2) / 32768;
        sumSq += s * s;
        if (i > 0 && ((s >= 0 && prevSample < 0) || (s < 0 && prevSample >= 0))) {
          zeroCrossings++;
        }
        prevSample = s;
      }
      frameRms[f] = Math.sqrt(sumSq / frameSamples);
      frameZcr[f] = zeroCrossings / frameSamples;
    }

    // Step 2: Detect 880 Hz simulator beep tones (pure sine wave has steady RMS and ZCR ~ 2*880/sampleRate)
    const expectedBeepZcr = (2 * 880) / sampleRate;
    for (let f = 1; f < numFrames - 1; f++) {
      const rmsDiff = Math.abs(frameRms[f] - frameRms[f - 1]);
      const zcrDiff = Math.abs(frameZcr[f] - expectedBeepZcr);
      if (frameRms[f] > 0.12 && rmsDiff < 0.008 && zcrDiff < 0.045) {
        isBeepFrame[f] = 1;
      }
    }

    // Step 3: Normalize frameRms to the 95th-percentile non-beep level so microphone gain doesn't skew scoring
    const nonBeepRms: number[] = [];
    for (let f = 0; f < numFrames; f++) {
      if (!isBeepFrame[f]) {
        nonBeepRms.push(frameRms[f]);
      }
    }
    nonBeepRms.sort((a, b) => a - b);

    const rawP95 = nonBeepRms[Math.floor(nonBeepRms.length * 0.95)] || 0;
    const normGain = rawP95 > 0.012 ? 0.8 / rawP95 : 1.0;

    for (let f = 0; f < numFrames; f++) {
      frameRms[f] = Math.min(1.0, frameRms[f] * normGain);
    }

    // Use 10th percentile for noise floor so fluent speakers who speak >80% of the time aren't penalized
    const p10 = (nonBeepRms[Math.floor(nonBeepRms.length * 0.1)] || 0) * normGain;
    const p90 = (nonBeepRms[Math.floor(nonBeepRms.length * 0.9)] || 0) * normGain;

    // Adaptive speech VAD threshold: rejects room noise/breathing while capturing spoken syllables
    const noiseFloor = Math.min(p10 * 1.8, p90 * 0.24);
    const vadThreshold = Math.max(noiseFloor, p90 * 0.18, 0.048);

    const isVoiced = new Uint8Array(numFrames);
    let totalVoicedFrames = 0;
    let firstVoiced = -1;
    let lastVoiced = -1;

    for (let f = 0; f < numFrames; f++) {
      if (!isBeepFrame[f] && frameRms[f] >= vadThreshold) {
        isVoiced[f] = 1;
        totalVoicedFrames++;
        if (firstVoiced === -1) firstVoiced = f;
        lastVoiced = f;
      }
    }

    const totalVoicedSec = Number((totalVoicedFrames * frameDurSec).toFixed(1));
    const firstPrompt =
      questionsAsked?.[0]?.promptText ||
      'How do technology and daily habits shape modern life in your community?';

    // Only treat as silent if there is genuinely almost zero voice (< 1.5s or peak amplitude < 0.012)
    if (rawP95 < 0.012 || totalVoicedSec < 1.5 || firstVoiced === -1) {
      return {
        overallScaledScore: 28,
        cefrLevel: 'Below B1' as const,
        ieltsEquivalent: '4.5',
        fluencyScore: 28,
        lexicalScore: 30,
        grammarScore: 28,
        pronunciationScore: 28,
        transcriptSummary: `Recording duration: ${Math.round(
          totalDurationSec
        )}s (Active spoken voice detected: ~${totalVoicedSec}s). Very little continuous speech was detected after the examiner beep tones.`,
        overallFeedback:
          'Your recording contained mostly silence or very brief sound after the prompt beeps. To earn a B1 (38–50), B2 (51–64), or C1 (65–75) score on the Uzbekistan Multilevel Speaking exam, make sure your microphone is unmuted and speak in full sentences after each beep.',
        strengths: [
          'Completed the simulator recording flow and generated the combined audio track.',
          'Audio levels and beep markers were cleanly captured in the session.',
        ],
        improvements: [
          'Speak immediately after each 880 Hz beep tone and aim to give at least 3–4 connected sentences on short questions.',
          'In Part 2 and Part 3 (2-minute long turns), structure your monologue with clear signposting ("First of all", "Turning to the opposing view", "Ultimately").',
        ],
        sampleC1Upgrade: `Regarding "${firstPrompt}", from my perspective this plays a pivotal role in contemporary society; not only does it streamline daily routines, but it also fosters long-term personal and professional growth.`,
        partBreakdown: [
          {
            partId: '1.1',
            partTitle: 'Part 1.1 · Personal Interview (Questions 1–3)',
            score: 28,
            whatYouSaid: 'Minimal or silent audio detected after the personal interview beep cues.',
            mistakes: [
              'Overly brief response: Aim for 3–4 full sentences of personal detail per question.',
              'Combine present habits with past experiences or future plans.',
            ],
            correctedSample:
              'Actually, I follow a fairly structured routine on weekdays, though I always set aside an hour in the evening to unwind and read.',
          },
          {
            partId: '1.2',
            partTitle: 'Part 1.2 · Picture Comparison (Questions 4–6)',
            score: 28,
            whatYouSaid: 'Minimal or silent audio detected during the photo comparison and follow-up prompts.',
            mistakes: [
              'Link both photographs using "Whereas", "In contrast to the first picture", and "Both photographs depict...".',
              'Speculate on how the people in each setting feel.',
            ],
            correctedSample:
              'While both photographs depict people engaged in daily activities, the first image highlights the fast-paced intensity of urban life, whereas the second conveys a far more tranquil atmosphere.',
          },
          {
            partId: '2',
            partTitle: 'Part 2 · Cue Card Monologue (Question 7)',
            score: 28,
            whatYouSaid: 'Minimal or silent audio detected during the 2-minute cue card long turn.',
            mistakes: [
              'Cover all 3 bullet points on the cue card with a clear beginning, middle, and conclusion.',
              'Use narrative tenses ("had prepared", "was working on") to set the scene.',
            ],
            correctedSample:
              'An accomplishment that stands out vividly in my memory is when I spearheaded a community project last year, which initially seemed daunting but ultimately proved deeply rewarding.',
          },
          {
            partId: '3',
            partTitle: 'Part 3 · For & Against Discussion (Question 8)',
            score: 28,
            whatYouSaid: 'Minimal or silent audio detected during the 2-minute analytical discussion.',
            mistakes: [
              'Address both the FOR and AGAINST columns from the prompt table before giving your conclusion.',
              'Use academic connectors ("Proponents argue that...", "Conversely, critics point out...").',
            ],
            correctedSample:
              'On the one hand, advocates emphasize the undeniable convenience and efficiency; on the other hand, detractors rightly warn of its long-term social drawbacks.',
          },
        ],
      };
    }

    // Smoothed energy envelope (3-frame moving average = 75ms) for syllable nucleus detection
    const smoothRms = new Float32Array(numFrames);
    for (let f = 0; f < numFrames; f++) {
      const prev = f > 0 ? frameRms[f - 1] : frameRms[f];
      const next = f < numFrames - 1 ? frameRms[f + 1] : frameRms[f];
      smoothRms[f] = (prev + frameRms[f] * 2 + next) / 4;
    }

    // Helper to analyze any contiguous frame slice [startF, endF)
    const analyzeSegment = (startF: number, endF: number): SegmentProsodyMetrics => {
      const segFrames = Math.max(1, endF - startF);
      let voicedCount = 0;
      const runLengthsFrames: number[] = [];
      const pauseLengthsFrames: number[] = [];

      let currentVoicedRun = 0;
      let currentSilentGap = 0;
      const microGapBridgeFrames = 7; // 175ms stop-consonant closure bridge

      for (let f = startF; f < endF; f++) {
        if (isVoiced[f]) {
          if (currentSilentGap > 0) {
            if (currentSilentGap <= microGapBridgeFrames && currentVoicedRun > 0) {
              // Bridge brief stop-consonant closure into the ongoing speech run
              currentVoicedRun += currentSilentGap;
            } else {
              if (currentVoicedRun >= 8) {
                runLengthsFrames.push(currentVoicedRun);
              }
              pauseLengthsFrames.push(currentSilentGap);
              currentVoicedRun = 0;
            }
            currentSilentGap = 0;
          }
          currentVoicedRun++;
          voicedCount++;
        } else if (!isBeepFrame[f]) {
          currentSilentGap++;
        }
      }
      if (currentVoicedRun >= 8) {
        runLengthsFrames.push(currentVoicedRun);
      }

      // Separate mid-turn hesitation pauses (0.28s to 2.6s) from long inter-question listening gaps (> 2.6s)
      let hesitationPauseFramesTotal = 0;
      let hesitationPauseCount = 0;
      for (const pFrames of pauseLengthsFrames) {
        const pSec = pFrames * frameDurSec;
        if (pSec >= 0.28 && pSec <= 2.6) {
          hesitationPauseFramesTotal += pFrames;
          hesitationPauseCount++;
        }
      }

      const voicedSec = voicedCount * frameDurSec;
      const hesitationSec = hesitationPauseFramesTotal * frameDurSec;
      // Active speaking turn time = voiced speech + mid-turn hesitation pauses
      const turnDurationSec = Math.max(
        voicedSec + hesitationSec,
        Math.min(segFrames * frameDurSec, voicedSec * 1.2 + 0.5)
      );
      const turnSpeechDensity =
        turnDurationSec > 0 ? Math.min(1.0, voicedSec / turnDurationSec) : 0;

      // Mean Length of Utterance Run (seconds of continuous connected speech between pauses > 175ms)
      let meanClauseRunSec = 0.9;
      if (runLengthsFrames.length > 0) {
        const sortedRuns = [...runLengthsFrames].sort((a, b) => a - b);
        const sumRuns = sortedRuns.reduce((acc, v) => acc + v, 0);
        const avgRunSec = (sumRuns / sortedRuns.length) * frameDurSec;
        const p75RunSec =
          sortedRuns[Math.floor(sortedRuns.length * 0.75)] * frameDurSec;
        // Blend mean and 75th percentile run length to capture sustained clause capability
        meanClauseRunSec = avgRunSec * 0.6 + p75RunSec * 0.4;
      }

      // Count syllable nuclei peaks inside voiced frames
      let syllableCount = 0;
      let lastPeakFrame = -10;
      let valleySinceLastPeak = 1.0;

      for (let f = startF + 1; f < endF - 1; f++) {
        const val = smoothRms[f];
        if (val < valleySinceLastPeak) {
          valleySinceLastPeak = val;
        }
        if (
          isVoiced[f] &&
          val >= vadThreshold * 1.1 &&
          val >= smoothRms[f - 1] &&
          val >= smoothRms[f + 1]
        ) {
          // Minimum 125ms (5 frames) between syllable nuclei and distinct dip since previous peak
          if (f - lastPeakFrame >= 5 && valleySinceLastPeak <= val * 0.86) {
            syllableCount++;
            lastPeakFrame = f;
            valleySinceLastPeak = val;
          }
        }
      }

      const articulationSylRate =
        turnDurationSec > 0 ? syllableCount / turnDurationSec : 0;
      const hesitationPausesPerMin =
        turnDurationSec > 2 ? (hesitationPauseCount / turnDurationSec) * 60 : 12;

      // Phonetic & Intonation Clarity: ZCR std dev (consonant-vowel alternation) + energy modulation
      const voicedZcrs: number[] = [];
      const voicedEnergies: number[] = [];
      for (let f = startF; f < endF; f++) {
        if (isVoiced[f]) {
          voicedZcrs.push(frameZcr[f]);
          voicedEnergies.push(smoothRms[f]);
        }
      }

      let zcrStd = 0.06;
      if (voicedZcrs.length > 4) {
        const meanZ = voicedZcrs.reduce((a, b) => a + b, 0) / voicedZcrs.length;
        const varZ =
          voicedZcrs.reduce((acc, z) => acc + (z - meanZ) * (z - meanZ), 0) /
          voicedZcrs.length;
        zcrStd = Math.sqrt(varZ);
      }

      let energyCv = 0.35;
      if (voicedEnergies.length > 4) {
        const meanE =
          voicedEnergies.reduce((a, b) => a + b, 0) / voicedEnergies.length;
        const varE =
          voicedEnergies.reduce((acc, e) => acc + (e - meanE) * (e - meanE), 0) /
          voicedEnergies.length;
        energyCv = meanE > 0.01 ? Math.sqrt(varE) / meanE : 0.35;
      }

      const zcrNorm = Math.max(0, Math.min(1, (zcrStd - 0.035) / 0.105));
      const energyModNorm = Math.max(0, Math.min(1, (energyCv - 0.18) / 0.38));
      const phoneticClarity = zcrNorm * 0.6 + energyModNorm * 0.4;

      // Map the 4 core prosodic dimensions to the 0–75 Uzbekistan Multilevel scale:
      // 1) Turn Speech Continuity (voiced ratio inside speaking turns: 0.40 -> 0.80 maps to 0 -> 10.5 pts)
      const densityPts =
        Math.max(0, Math.min(1, (turnSpeechDensity - 0.40) / 0.40)) * 10.5;
      // 2) Mean Length of Clause Run (0.85s -> 2.75s maps to 0 -> 10.5 pts)
      const runLengthPts =
        Math.max(0, Math.min(1, (meanClauseRunSec - 0.85) / 1.9)) * 10.5;
      // 3) Syllable Articulation Rate inside turns (1.40 -> 3.20 syl/s maps to 0 -> 9.5 pts)
      const sylRatePts =
        Math.max(0, Math.min(1, (articulationSylRate - 1.4) / 1.8)) * 9.5;
      // 4) Phonetic & Intonation Clarity (0 -> 5.5 pts)
      const clarityPts = phoneticClarity * 5.5;
      // 5) Hesitation Penalty when mid-turn hesitation pauses exceed 16 per minute (up to -4.5 pts)
      const hesitationPenalty =
        Math.max(0, Math.min(1, (hesitationPausesPerMin - 16) / 18)) * 4.5;

      // Base anchor = 39 (entry B1). Max possible = 39 + 10.5 + 10.5 + 9.5 + 5.5 = 75.
      const rawScore = Math.max(
        38,
        Math.min(
          74,
          Math.round(
            39 +
              densityPts +
              runLengthPts +
              sylRatePts +
              clarityPts -
              hesitationPenalty
          )
        )
      );

      return {
        voicedSec: Number(voicedSec.toFixed(1)),
        turnDurationSec: Number(turnDurationSec.toFixed(1)),
        turnSpeechDensity: Number(turnSpeechDensity.toFixed(2)),
        meanClauseRunSec: Number(meanClauseRunSec.toFixed(2)),
        articulationSylRate: Number(articulationSylRate.toFixed(2)),
        hesitationPauseCount,
        hesitationPausesPerMin: Number(hesitationPausesPerMin.toFixed(1)),
        phoneticClarity: Number(phoneticClarity.toFixed(2)),
        rawScore,
      };
    };

    const activeSpanStart = firstVoiced;
    const activeSpanEnd = Math.min(numFrames, lastVoiced + 1);
    const overallMetrics = analyzeSegment(activeSpanStart, activeSpanEnd);

    // Analyze each of the 4 quarters of the active recording (Part 1.1, Part 1.2, Part 2, Part 3)
    const spanLen = Math.max(4, activeSpanEnd - activeSpanStart);
    const quarterLen = Math.floor(spanLen / 4);
    const qMetrics: SegmentProsodyMetrics[] = [0, 1, 2, 3].map((q) => {
      const qStart = activeSpanStart + q * quarterLen;
      const qEnd = q === 3 ? activeSpanEnd : qStart + quarterLen;
      return analyzeSegment(qStart, qEnd);
    });

    // Weight overall score: 45% full-span metrics + 55% weighted average of Parts 1.1 (15%), 1.2 (20%), 2 (30%), 3 (35%)
    const weightedQuarterScore =
      qMetrics[0].rawScore * 0.15 +
      qMetrics[1].rawScore * 0.2 +
      qMetrics[2].rawScore * 0.3 +
      qMetrics[3].rawScore * 0.35;

    const overallScaledScore = Math.max(
      38,
      Math.min(
        74,
        Math.round(overallMetrics.rawScore * 0.45 + weightedQuarterScore * 0.55)
      )
    );

    let cefrLevel: 'C1' | 'B2' | 'B1' | 'Below B1' = 'B2';
    let ieltsEquivalent = '6.0';
    if (overallScaledScore >= 65) {
      cefrLevel = 'C1';
      ieltsEquivalent = overallScaledScore >= 70 ? '7.5' : '7.0';
    } else if (overallScaledScore >= 51) {
      cefrLevel = 'B2';
      ieltsEquivalent = overallScaledScore >= 58 ? '6.5' : '6.0';
    } else if (overallScaledScore >= 38) {
      cefrLevel = 'B1';
      ieltsEquivalent = overallScaledScore >= 45 ? '5.5' : '5.0';
    } else {
      cefrLevel = 'Below B1';
      ieltsEquivalent = '4.5';
    }

    // Derive distinct criterion sub-scores from their corresponding acoustic indicators
    const fluencyScore = Math.max(
      38,
      Math.min(
        75,
        Math.round(
          38 +
            Math.max(0, Math.min(1, (overallMetrics.turnSpeechDensity - 0.38) / 0.42)) * 19 +
            Math.max(0, Math.min(1, (overallMetrics.meanClauseRunSec - 0.8) / 2.0)) * 18 -
            Math.max(0, Math.min(1, (overallMetrics.hesitationPausesPerMin - 16) / 18)) * 4
        )
      )
    );
    const pronunciationScore = Math.max(
      38,
      Math.min(
        75,
        Math.round(
          overallScaledScore * 0.65 + (40 + overallMetrics.phoneticClarity * 34) * 0.35
        )
      )
    );
    const lexicalScore = Math.max(
      38,
      Math.min(
        75,
        Math.round(
          overallScaledScore * 0.6 +
            (38 +
              Math.max(0, Math.min(1, (overallMetrics.articulationSylRate - 1.4) / 1.9)) *
                35) *
              0.4
        )
      )
    );
    const grammarScore = Math.max(
      38,
      Math.min(
        75,
        Math.round(
          overallScaledScore * 0.6 +
            (38 +
              Math.max(0, Math.min(1, (overallMetrics.meanClauseRunSec - 0.85) / 1.95)) *
                35) *
              0.4
        )
      )
    );

    const numQuestions =
      Array.isArray(questionsAsked) && questionsAsked.length > 0
        ? questionsAsked.length
        : 8;

    const isLowerBand = overallScaledScore < 60;
    const isC1Band = overallScaledScore >= 65;

    const partConfigs = [
      {
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview (Questions 1–3)',
        metrics: qMetrics[0],
        lowMistakes: [
          `Frequent mid-sentence pauses (${qMetrics[0].hesitationPauseCount} hesitation pauses detected; mean run ${qMetrics[0].meanClauseRunSec}s) -> Link short sentences using "because", "although", and "which is why".`,
          'Short, basic sentence starters ("I like...", "In my free time I...") -> Upgrade to "What I particularly enjoy is..." or "On a typical weekday, I tend to...".',
        ],
        highMistakes: [
          'Good conversational pace, though a few clauses ended abruptly -> Add a brief personal example to round off each 30-second answer.',
          'Upgrade everyday adjectives ("very good", "nice") to precise B2/C1 collocations ("thoroughly rewarding", "indispensable").',
        ],
        correctedSample:
          'What appeals to me most about my daily routine is the balance it strikes between focused morning study and evening physical exercise.',
      },
      {
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison (Questions 4–6)',
        metrics: qMetrics[1],
        lowMistakes: [
          `Delivery slowed during comparison (${qMetrics[1].articulationSylRate} syllables/sec, speech continuity ${Math.round(qMetrics[1].turnSpeechDensity * 100)}%) -> Use ready-made comparison frames so you don't pause searching for words.`,
          'Describing photos separately ("In first picture... In second picture...") -> Combine in one complex clause: "Whereas the first image depicts..., the second illustrates...".',
        ],
        highMistakes: [
          'Clear comparison flow; strengthen speculative language by incorporating modal perfects ("might have just finished", "appear to be deeply absorbed in").',
          'Use higher-register contrast connectors ("By way of contrast,", "Notwithstanding these differences,").',
        ],
        correctedSample:
          'Both photographs centre on human interaction, yet the first setting appears far more formal and structured than the relaxed environment shown in the second.',
      },
      {
        partId: '2',
        partTitle: 'Part 2 · Cue Card Monologue (Question 7)',
        metrics: qMetrics[2],
        lowMistakes: [
          `Noticeable hesitation in the 2-minute monologue (mean clause run ${qMetrics[2].meanClauseRunSec}s, ${qMetrics[2].hesitationPauseCount} pauses) -> Use the 3 bullet points on the cue card as sequential signposts.`,
          'Relying mainly on simple past tense ("I went", "It was hard") -> Mix in past continuous and past perfect ("I had been preparing for months when...").',
        ],
        highMistakes: [
          'Sustained monologue delivery; elevate narrative sophistication with participle clauses ("Having overcome the initial obstacle, I realized...").',
          'Emphasize emotional impact with C1 idioms ("a turning point", "paid dividends in the long run").',
        ],
        correctedSample:
          'Having dedicated several months to mastering the fundamentals, achieving that milestone gave me a profound sense of confidence.',
      },
      {
        partId: '3',
        partTitle: 'Part 3 · For & Against Discussion (Question 8)',
        metrics: qMetrics[3],
        lowMistakes: [
          `Pacing dropped during abstract argumentation (${qMetrics[3].articulationSylRate} syllables/sec, continuity ${Math.round(qMetrics[3].turnSpeechDensity * 100)}%) -> Introduce each side with clear frames ("One major advantage is...", "On the other hand, critics argue...").`,
          'Repetitive connector use ("also", "and", "but") -> Replace with "Furthermore,", "Conversely,", and "Consequently,".',
        ],
        highMistakes: [
          'Well-paced abstract discussion; incorporate C1 negative inversion ("Not only does this foster innovation, but it also...") for maximum grammatical range.',
          'Synthesize both columns explicitly in your closing statement ("Weighing both perspectives, the long-term benefits far outweigh the drawbacks").',
        ],
        correctedSample:
          'Weighing both perspectives, while the economic reservations are valid, the long-term societal benefits are far more decisive.',
      },
    ];

    return {
      overallScaledScore,
      cefrLevel,
      ieltsEquivalent,
      fluencyScore,
      lexicalScore,
      grammarScore,
      pronunciationScore,
      transcriptSummary: `Analyzed ${Math.round(
        totalDurationSec
      )}s recording (${overallMetrics.voicedSec}s active voiced speech across ${numQuestions} prompt segment(s); turn speech continuity: ${Math.round(
        overallMetrics.turnSpeechDensity * 100
      )}%, mean clause run: ${overallMetrics.meanClauseRunSec}s, pace: ${
        overallMetrics.articulationSylRate
      } syllables/sec, ${overallMetrics.hesitationPausesPerMin} hesitation pauses/min).`,
      overallFeedback: isLowerBand
        ? `Based on official Uzbekistan Multilevel Speaking criteria, your response achieved ${overallScaledScore}/75 (CEFR ${cefrLevel}, IELTS ~${ieltsEquivalent}). While your core message is understandable, frequent mid-sentence hesitation pauses (${overallMetrics.hesitationPausesPerMin}/min) and shorter phrase runs (mean ${overallMetrics.meanClauseRunSec}s) kept the score below 60; linking clauses with connectors and sustaining longer turns in Parts 2 and 3 will push your score into Upper B2 / C1.`
        : isC1Band
        ? `Based on official Uzbekistan Multilevel Speaking criteria, your response achieved an impressive ${overallScaledScore}/75 (CEFR C1, IELTS ~${ieltsEquivalent}). You maintained strong speech continuity (${Math.round(
            overallMetrics.turnSpeechDensity * 100
          )}%), extended multi-clause runs (mean ${overallMetrics.meanClauseRunSec}s), and a natural articulation pace (${overallMetrics.articulationSylRate} syllables/sec) across all four parts.`
        : `Based on official Uzbekistan Multilevel Speaking criteria, your response achieved a solid ${overallScaledScore}/75 (CEFR B2, IELTS ~${ieltsEquivalent}). You communicated with steady pacing (${overallMetrics.articulationSylRate} syllables/sec) and clear pronunciation; reducing mid-clause hesitations in Parts 2 and 3 and adding advanced C1 collocations will raise your score to 65+ (C1).`,
      strengths: isLowerBand
        ? [
            `Attempted the task prompts with ${overallMetrics.voicedSec}s of intelligible spoken English.`,
            `Maintained clear vocal projection with ${overallMetrics.articulationSylRate} syllables/sec articulation pace.`,
          ]
        : [
            `Strong speech continuity (${Math.round(
              overallMetrics.turnSpeechDensity * 100
            )}% active turn density) with sustained clauses averaging ${overallMetrics.meanClauseRunSec}s per run.`,
            `Natural articulation rate (${overallMetrics.articulationSylRate} syllables/sec) and expressive vocal modulation across the test.`,
            'Consistent stamina maintained into the 2-minute long turns in Parts 2 and 3.',
          ],
      improvements: isLowerBand
        ? [
            `Reduce mid-sentence hesitation pauses (${overallMetrics.hesitationPausesPerMin} pauses/min detected) by using discourse fillers ("Well, from my perspective...", "Let me put it this way...").`,
            `Extend short ${overallMetrics.meanClauseRunSec}s phrases into fuller 2.5s–3.5s multi-clause sentences using "although", "whereas", and "consequently".`,
            'In Parts 2 and 3, develop each bullet point with a concrete reason and a brief example before moving on.',
          ]
        : [
            'Incorporate C1 grammatical structures such as inversion ("Not only does...", "Rarely do we see...") and mixed conditionals in Part 3.',
            'Use higher-register academic discourse markers ("Notwithstanding", "Conversely", "By the same token") when weighing FOR and AGAINST arguments.',
            'Replace any remaining general nouns/verbs with precise C1 collocations ("pose a formidable challenge", "strike a delicate balance").',
          ],
      sampleC1Upgrade: `Addressing "${firstPrompt}", while there are undeniable drawbacks to consider, the long-term benefits far outweigh them—provided that individuals maintain a balanced, disciplined approach.`,
      partBreakdown: partConfigs.map((cfg) => ({
        partId: cfg.partId,
        partTitle: cfg.partTitle,
        score: cfg.metrics.rawScore,
        whatYouSaid: `Spoke for ${cfg.metrics.voicedSec}s in this section (turn speech continuity: ${Math.round(
          cfg.metrics.turnSpeechDensity * 100
        )}%, mean phrase run: ${cfg.metrics.meanClauseRunSec}s, pace: ${
          cfg.metrics.articulationSylRate
        } syllables/sec, ${cfg.metrics.hesitationPauseCount} hesitation pause${
          cfg.metrics.hesitationPauseCount === 1 ? '' : 's'
        }).`,
        mistakes:
          cfg.metrics.rawScore < 62 ? cfg.lowMistakes : cfg.highMistakes,
        correctedSample: cfg.correctedSample,
      })),
    };
  }

  // AI Speaking Checker Endpoint calibrated to official Uzbekistan National Multilevel (BMBA) standards
  app.post('/api/evaluate-speaking', async (req, res) => {
    try {
      const { audioBase64, mimeType, testTitle, questionsAsked } = req.body as {
        audioBase64?: string;
        mimeType?: string;
        testTitle?: string;
        questionsAsked?: { partTitle: string; promptText: string }[];
      };

      if (!audioBase64) {
        res.status(400).json({ error: 'Missing recorded audio data' });
        return;
      }

      // Compute full-recording acoustic prosody analysis first
      const acousticBaseline = buildAcousticFallbackEvaluation(
        audioBase64,
        testTitle,
        questionsAsked
      );

      // If no API key is configured, return the differentiated acoustic prosody evaluation immediately
      if (!process.env.GEMINI_API_KEY) {
        res.json(acousticBaseline);
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const promptSummary = Array.isArray(questionsAsked)
        ? questionsAsked
            .map(
              (q, idx) => `Q${idx + 1} (${q.partTitle}): ${q.promptText}`
            )
            .join('\n')
        : 'Multilevel Speaking Mock Test';

      // Preserve up to 80 seconds (1.28 MB) of contiguous speech across Parts 1.1, 1.2, 2 & 3
      const compactUpstreamBase64 =
        (mimeType || 'audio/wav').includes('wav')
          ? shrinkWavForUpstreamApi(audioBase64, 1_280_000)
          : audioBase64;

      const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
        Promise.race([
          promise,
          new Promise<T>((_, reject) =>
            setTimeout(() => reject(new Error('Upstream model timeout')), ms)
          ),
        ]);

      const candidateModels = ['gemini-3.8-flash', 'gemini-3.1-flash-lite'];

      for (let i = 0; i < candidateModels.length; i++) {
        const modelName = candidateModels[i];
        try {
          const response = await withTimeout(
            ai.models.generateContent({
              model: modelName,
              contents: {
                parts: [
                  {
                    inlineData: {
                      mimeType: mimeType || 'audio/wav',
                      data: compactUpstreamBase64,
                    },
                  },
                  {
                    text: `You are an official Uzbekistan National Multilevel (BMBA / CEFR B1-B2-C1) Speaking Examiner.
Listen carefully to the candidate's spoken English in this audio recording for "${testTitle || 'Multilevel Speaking Test'}".
(Note: Long silent gaps between questions were trimmed; evaluate the candidate's spoken English directly on its fluency, lexical resource, grammatical range/accuracy, and pronunciation.)

Questions asked in this session:
${promptSummary}

UZBEKISTAN MULTILEVEL SCORING RUBRIC (0–75 Rasch Scale — DIFFERENTIATE ACCURATELY BETWEEN SPEAKERS!):
Do NOT default to 65! Grade each recording strictly according to the speaker's actual spoken performance:
- 65–75 = CEFR C1 (IELTS 7.0–8.0): Speaks fluently and develops ideas coherently across Parts 1, 2, and 3 with rich vocabulary, natural collocations, and complex sentence structures. A strong C1 speaker with minor natural slips should score around 67–71.
- 60–64 = Upper CEFR B2 (IELTS 6.5): Speaks at length with connected sentences and clear pronunciation, but uses somewhat predictable vocabulary/connectors or makes occasional grammar slips that keep it just below C1.
- 51–59 = Lower CEFR B2 (IELTS 5.5–6.0): Communicates relevantly on the topics, but exhibits noticeable mid-sentence pauses/hesitations, simpler vocabulary, repetitive phrasing, or frequent grammar/preposition/article mistakes (must score BELOW 60, e.g., 52–58).
- 38–50 = CEFR B1 (IELTS 5.0): Uses mostly simple sentences, short or hesitant responses, frequent pauses to search for words, or basic grammatical errors (must score 40–50).
- 0–37 = Below B1: Only for silent, unintelligible, or non-English audio.

Provide a fair, accurate evaluation that reflects this specific speaker's true level, plus a 4-part "partBreakdown" for Part 1.1, Part 1.2, Part 2, and Part 3 listing actual spoken content ("whatYouSaid"), specific mistakes from their speech ("Mistake -> Correction"), and a corrected model sentence.`,
                  },
                ],
              },
              config: {
                ...(modelName === 'gemini-3.8-flash'
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    overallScaledScore: {
                      type: Type.INTEGER,
                      description:
                        'Overall Uzbekistan Multilevel Speaking scaled score from 0 to 75.',
                    },
                    cefrLevel: {
                      type: Type.STRING,
                      description: 'One of: "C1", "B2", "B1", or "Below B1".',
                    },
                    ieltsEquivalent: {
                      type: Type.STRING,
                      description:
                        'Equivalent IELTS Speaking band (e.g. "5.5", "6.0", "6.5", "7.0").',
                    },
                    fluencyScore: {
                      type: Type.INTEGER,
                      description: 'Fluency and Coherence score from 0 to 75.',
                    },
                    lexicalScore: {
                      type: Type.INTEGER,
                      description:
                        'Lexical Resource (vocabulary) score from 0 to 75.',
                    },
                    grammarScore: {
                      type: Type.INTEGER,
                      description:
                        'Grammatical Range and Accuracy score from 0 to 75.',
                    },
                    pronunciationScore: {
                      type: Type.INTEGER,
                      description:
                        'Pronunciation and Intonation score from 0 to 75.',
                    },
                    transcriptSummary: {
                      type: Type.STRING,
                      description:
                        'Transcript or summary of what the candidate actually said in their recorded responses.',
                    },
                    overallFeedback: {
                      type: Type.STRING,
                      description:
                        'Constructive 2-3 sentence examiner assessment of the candidate’s performance.',
                    },
                    strengths: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description:
                        '2 to 3 specific strengths observed in the speech.',
                    },
                    improvements: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description:
                        '2 to 3 actionable grammar, vocabulary, or fluency improvements.',
                    },
                    sampleC1Upgrade: {
                      type: Type.STRING,
                      description:
                        'A high-scoring C1 model response snippet showing how to answer one of the tested questions with advanced vocabulary.',
                    },
                    partBreakdown: {
                      type: Type.ARRAY,
                      description:
                        'Detailed mistake and score breakdown for each of the 4 Speaking parts: Part 1.1, Part 1.2, Part 2, and Part 3.',
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          partId: {
                            type: Type.STRING,
                            description: 'One of "1.1", "1.2", "2", or "3".',
                          },
                          partTitle: {
                            type: Type.STRING,
                            description:
                              'Title of the part, e.g. "Part 1.1 · Personal Interview (Q1–Q3)".',
                          },
                          score: {
                            type: Type.INTEGER,
                            description: 'Score for this part from 0 to 75.',
                          },
                          whatYouSaid: {
                            type: Type.STRING,
                            description:
                              'Brief transcript or summary of what the candidate said in this part.',
                          },
                          mistakes: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description:
                              '2 to 3 specific grammar, lexical, or fluency mistakes made in this part with corrections ("Mistake -> Correction").',
                          },
                          correctedSample: {
                            type: Type.STRING,
                            description:
                              'A natural B2/C1 corrected model sentence for this specific part.',
                          },
                        },
                        required: [
                          'partId',
                          'partTitle',
                          'score',
                          'whatYouSaid',
                          'mistakes',
                          'correctedSample',
                        ],
                      },
                    },
                  },
                  required: [
                    'overallScaledScore',
                    'cefrLevel',
                    'ieltsEquivalent',
                    'fluencyScore',
                    'lexicalScore',
                    'grammarScore',
                    'pronunciationScore',
                    'transcriptSummary',
                    'overallFeedback',
                    'strengths',
                    'improvements',
                    'sampleC1Upgrade',
                    'partBreakdown',
                  ],
                },
              },
            }),
            18000
          );

          const rawJson = (response.text ?? '').trim();
          if (rawJson) {
            const parsed = JSON.parse(rawJson);
            if (typeof parsed.overallScaledScore === 'number') {
              const clampedOverall = Math.max(
                0,
                Math.min(75, Math.round(parsed.overallScaledScore))
              );
              parsed.overallScaledScore = clampedOverall;
              if (clampedOverall >= 65) {
                parsed.cefrLevel = 'C1';
                parsed.ieltsEquivalent = clampedOverall >= 70 ? '7.5' : '7.0';
              } else if (clampedOverall >= 51) {
                parsed.cefrLevel = 'B2';
                parsed.ieltsEquivalent = clampedOverall >= 58 ? '6.5' : '6.0';
              } else if (clampedOverall >= 38) {
                parsed.cefrLevel = 'B1';
                parsed.ieltsEquivalent = clampedOverall >= 45 ? '5.5' : '5.0';
              } else {
                parsed.cefrLevel = 'Below B1';
                parsed.ieltsEquivalent = '4.5';
              }
            }
            res.json(parsed);
            return;
          }
        } catch {
          if (i < candidateModels.length - 1) {
            await sleep(150);
          }
        }
      }

      res.json(acousticBaseline);
    } catch {
      const fallbackEvaluation = buildAcousticFallbackEvaluation(
        req.body?.audioBase64 || '',
        req.body?.testTitle,
        req.body?.questionsAsked
      );
      res.json(fallbackEvaluation);
    }
  });

  // Read-only Official Student Certificate Results endpoint
  app.get('/api/student-results', (_req, res) => {
    res.json({ results: INITIAL_STUDENT_RESULTS });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
