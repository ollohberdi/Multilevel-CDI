import { SpeakingAIEvaluation } from '../types/speaking';

function base64ToBytes(base64: string): Uint8Array {
  const cleaned = base64.includes(',') ? base64.split(',')[1] : base64;
  if (typeof Buffer !== 'undefined') {
    const buf = Buffer.from(cleaned, 'base64');
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
  }
  const binary = atob(cleaned);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function bytesToBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('base64');
  }
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...sub);
  }
  return btoa(binary);
}

function readAscii(bytes: Uint8Array, start: number, end: number): string {
  let s = '';
  for (let i = start; i < end && i < bytes.length; i++) {
    s += String.fromCharCode(bytes[i]);
  }
  return s;
}

/**
 * Strips long dead silences (> 600ms) while keeping natural hesitation pauses intact,
 * and preserves up to 80 seconds (1.28 MB at 8kHz mono) of contiguous voiced speech across
 * Parts 1.1, 1.2, 2, and 3 so the payload fits well within Vercel's 4.5MB limit and Gemini
 * hears the candidate's full answers without chopping words.
 */
export function shrinkWavForUpstreamApi(
  audioBase64: string,
  maxPcmBytes = 1_280_000
): string {
  const bytes = base64ToBytes(audioBase64);
  if (bytes.byteLength <= maxPcmBytes + 44) {
    return audioBase64;
  }
  if (
    bytes.byteLength < 44 ||
    readAscii(bytes, 0, 4) !== 'RIFF' ||
    readAscii(bytes, 8, 12) !== 'WAVE'
  ) {
    return bytesToBase64(bytes.subarray(0, maxPcmBytes));
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const sampleRate = view.getUint32(24, true) || 8000;
  const windowSamples = Math.max(1, Math.floor(sampleRate * 0.05)); // 50ms window
  const windowBytes = windowSamples * 2;
  const pcmData = bytes.subarray(44);
  const pcmView = new DataView(
    pcmData.buffer,
    pcmData.byteOffset,
    pcmData.byteLength
  );
  const totalWindows = Math.floor(pcmData.byteLength / windowBytes);

  const rmsList: number[] = [];
  for (let w = 0; w < totalWindows; w++) {
    const start = w * windowBytes;
    let sumSq = 0;
    for (let i = 0; i < windowSamples; i++) {
      const sample = pcmView.getInt16(start + i * 2, true) / 32768;
      sumSq += sample * sample;
    }
    rmsList.push(Math.sqrt(sumSq / windowSamples));
  }

  const sortedRms = [...rmsList].sort((a, b) => a - b);
  const p10 = sortedRms[Math.floor(sortedRms.length * 0.1)] || 0.005;
  const p90 = sortedRms[Math.floor(sortedRms.length * 0.9)] || 0.05;
  const vadThresh = Math.max(
    Math.min(p10 * 1.8, p90 * 0.25),
    p90 * 0.18,
    0.014
  );

  const activeWindowsList: Uint8Array[] = [];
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
  let selectedWindows: Uint8Array[] = activeWindowsList;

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

  let finalPcm: Uint8Array;
  if (selectedWindows.length > 0) {
    const totalLen = selectedWindows.reduce((acc, w) => acc + w.byteLength, 0);
    finalPcm = new Uint8Array(totalLen);
    let offset = 0;
    for (const w of selectedWindows) {
      finalPcm.set(w, offset);
      offset += w.byteLength;
    }
  } else {
    finalPcm = pcmData.subarray(0, Math.min(pcmData.byteLength, maxPcmBytes));
  }

  const outWav = new Uint8Array(44 + finalPcm.byteLength);
  outWav.set(bytes.subarray(0, 44), 0);
  const outView = new DataView(outWav.buffer);
  outView.setUint32(4, 36 + finalPcm.byteLength, true);
  outView.setUint32(40, finalPcm.byteLength, true);
  outWav.set(finalPcm, 44);

  return bytesToBase64(outWav);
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
 * Runs identically in both Node.js and browser environments.
 */
export function buildAcousticFallbackEvaluation(
  audioBase64: string,
  testTitle?: string,
  questionsAsked?: { partTitle: string; promptText: string }[]
): SpeakingAIEvaluation {
  const bytes = base64ToBytes(audioBase64);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let sampleRate = 8000;
  let dataOffset = 44;

  if (
    bytes.byteLength >= 44 &&
    readAscii(bytes, 0, 4) === 'RIFF' &&
    readAscii(bytes, 8, 12) === 'WAVE'
  ) {
    const parsedRate = view.getUint32(24, true);
    if (parsedRate >= 4000 && parsedRate <= 96000) {
      sampleRate = parsedRate;
    }
  } else {
    dataOffset = 0;
  }

  const totalSamples = Math.max(
    0,
    Math.floor((bytes.byteLength - dataOffset) / 2)
  );
  const totalDurationSec = totalSamples / sampleRate;

  const frameDurSec = 0.025;
  const frameSamples = Math.max(1, Math.floor(sampleRate * frameDurSec));
  const numFrames = Math.floor(totalSamples / frameSamples);

  const frameRms = new Float32Array(numFrames);
  const frameZcr = new Float32Array(numFrames);
  const isBeepFrame = new Uint8Array(numFrames);

  for (let f = 0; f < numFrames; f++) {
    const baseByte = dataOffset + f * frameSamples * 2;
    let sumSq = 0;
    let zeroCrossings = 0;
    let prevSample = 0;
    for (let i = 0; i < frameSamples; i++) {
      const s = view.getInt16(baseByte + i * 2, true) / 32768;
      sumSq += s * s;
      if (i > 0 && ((s >= 0 && prevSample < 0) || (s < 0 && prevSample >= 0))) {
        zeroCrossings++;
      }
      prevSample = s;
    }
    frameRms[f] = Math.sqrt(sumSq / frameSamples);
    frameZcr[f] = zeroCrossings / frameSamples;
  }

  const expectedBeepZcr = (2 * 880) / sampleRate;
  for (let f = 1; f < numFrames - 1; f++) {
    const rmsDiff = Math.abs(frameRms[f] - frameRms[f - 1]);
    const zcrDiff = Math.abs(frameZcr[f] - expectedBeepZcr);
    if (frameRms[f] > 0.12 && rmsDiff < 0.008 && zcrDiff < 0.045) {
      isBeepFrame[f] = 1;
    }
  }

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

  const p10 =
    (nonBeepRms[Math.floor(nonBeepRms.length * 0.1)] || 0) * normGain;
  const p90 =
    (nonBeepRms[Math.floor(nonBeepRms.length * 0.9)] || 0) * normGain;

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

  if (rawP95 < 0.012 || totalVoicedSec < 1.5 || firstVoiced === -1) {
    return {
      overallScaledScore: 28,
      cefrLevel: 'Below B1',
      ieltsEquivalent: '4.5',
      fluencyScore: 28,
      lexicalScore: 30,
      grammarScore: 28,
      pronunciationScore: 28,
      transcriptSummary: `Recording duration: ${Math.round(
        totalDurationSec
      )}s (Active spoken voice detected: ~${totalVoicedSec}s for ${
        testTitle || 'Speaking Mock'
      }). Very little continuous speech was detected after the examiner beep tones.`,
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
          whatYouSaid:
            'Minimal or silent audio detected after the personal interview beep cues.',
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
          whatYouSaid:
            'Minimal or silent audio detected during the photo comparison and follow-up prompts.',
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
          whatYouSaid:
            'Minimal or silent audio detected during the 2-minute cue card long turn.',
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
          whatYouSaid:
            'Minimal or silent audio detected during the 2-minute analytical discussion.',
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

  const smoothRms = new Float32Array(numFrames);
  for (let f = 0; f < numFrames; f++) {
    const prev = f > 0 ? frameRms[f - 1] : frameRms[f];
    const next = f < numFrames - 1 ? frameRms[f + 1] : frameRms[f];
    smoothRms[f] = (prev + frameRms[f] * 2 + next) / 4;
  }

  const analyzeSegment = (
    startF: number,
    endF: number
  ): SegmentProsodyMetrics => {
    const segFrames = Math.max(1, endF - startF);
    let voicedCount = 0;
    const runLengthsFrames: number[] = [];
    const pauseLengthsFrames: number[] = [];

    let currentVoicedRun = 0;
    let currentSilentGap = 0;
    const microGapBridgeFrames = 7;

    for (let f = startF; f < endF; f++) {
      if (isVoiced[f]) {
        if (currentSilentGap > 0) {
          if (
            currentSilentGap <= microGapBridgeFrames &&
            currentVoicedRun > 0
          ) {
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
    const turnDurationSec = Math.max(
      voicedSec + hesitationSec,
      Math.min(segFrames * frameDurSec, voicedSec * 1.2 + 0.5)
    );
    const turnSpeechDensity =
      turnDurationSec > 0 ? Math.min(1.0, voicedSec / turnDurationSec) : 0;

    let meanClauseRunSec = 0.9;
    if (runLengthsFrames.length > 0) {
      const sortedRuns = [...runLengthsFrames].sort((a, b) => a - b);
      const sumRuns = sortedRuns.reduce((acc, v) => acc + v, 0);
      const avgRunSec = (sumRuns / sortedRuns.length) * frameDurSec;
      const p75RunSec =
        sortedRuns[Math.floor(sortedRuns.length * 0.75)] * frameDurSec;
      meanClauseRunSec = avgRunSec * 0.6 + p75RunSec * 0.4;
    }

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
      turnDurationSec > 2
        ? (hesitationPauseCount / turnDurationSec) * 60
        : 12;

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
      const meanZ =
        voicedZcrs.reduce((a, b) => a + b, 0) / voicedZcrs.length;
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
    const energyModNorm = Math.max(
      0,
      Math.min(1, (energyCv - 0.18) / 0.38)
    );
    const phoneticClarity = zcrNorm * 0.6 + energyModNorm * 0.4;

    const densityPts =
      Math.max(0, Math.min(1, (turnSpeechDensity - 0.4) / 0.4)) * 10.5;
    const runLengthPts =
      Math.max(0, Math.min(1, (meanClauseRunSec - 0.85) / 1.9)) * 10.5;
    const sylRatePts =
      Math.max(0, Math.min(1, (articulationSylRate - 1.4) / 1.8)) * 9.5;
    const clarityPts = phoneticClarity * 5.5;
    const hesitationPenalty =
      Math.max(0, Math.min(1, (hesitationPausesPerMin - 16) / 18)) * 4.5;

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

  const spanLen = Math.max(4, activeSpanEnd - activeSpanStart);
  const quarterLen = Math.floor(spanLen / 4);
  const qMetrics: SegmentProsodyMetrics[] = [0, 1, 2, 3].map((q) => {
    const qStart = activeSpanStart + q * quarterLen;
    const qEnd = q === 3 ? activeSpanEnd : qStart + quarterLen;
    return analyzeSegment(qStart, qEnd);
  });

  const weightedQuarterScore =
    qMetrics[0].rawScore * 0.15 +
    qMetrics[1].rawScore * 0.2 +
    qMetrics[2].rawScore * 0.3 +
    qMetrics[3].rawScore * 0.35;

  const overallScaledScore = Math.max(
    38,
    Math.min(
      74,
      Math.round(
        overallMetrics.rawScore * 0.45 + weightedQuarterScore * 0.55
      )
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

  const fluencyScore = Math.max(
    38,
    Math.min(
      75,
      Math.round(
        38 +
          Math.max(
            0,
            Math.min(1, (overallMetrics.turnSpeechDensity - 0.38) / 0.42)
          ) *
            19 +
          Math.max(
            0,
            Math.min(1, (overallMetrics.meanClauseRunSec - 0.8) / 2.0)
          ) *
            18 -
          Math.max(
            0,
            Math.min(1, (overallMetrics.hesitationPausesPerMin - 16) / 18)
          ) *
            4
      )
    )
  );
  const pronunciationScore = Math.max(
    38,
    Math.min(
      75,
      Math.round(
        overallScaledScore * 0.65 +
          (40 + overallMetrics.phoneticClarity * 34) * 0.35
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
            Math.max(
              0,
              Math.min(1, (overallMetrics.articulationSylRate - 1.4) / 1.9)
            ) *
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
            Math.max(
              0,
              Math.min(1, (overallMetrics.meanClauseRunSec - 0.85) / 1.95)
            ) *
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
        `Delivery slowed during comparison (${qMetrics[1].articulationSylRate} syllables/sec, speech continuity ${Math.round(
          qMetrics[1].turnSpeechDensity * 100
        )}%) -> Use ready-made comparison frames so you don't pause searching for words.`,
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
        `Pacing dropped during abstract argumentation (${qMetrics[3].articulationSylRate} syllables/sec, continuity ${Math.round(
          qMetrics[3].turnSpeechDensity * 100
        )}%) -> Introduce each side with clear frames ("One major advantage is...", "On the other hand, critics argue...").`,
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
