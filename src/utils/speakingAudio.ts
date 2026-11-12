/**
 * Pure audio synthesis, resampling, and WAV encoding utilities for the
 * Uzbekistan Multilevel Speaking CDI Simulator.
 *
 * Combines:
 *   [Examiner Spoken Question Audio] + [Official Beep Tone] + [User's Microphone Answer]
 * across all questions into a single downloadable RIFF WAVE (.wav) audio file.
 */

export const CANONICAL_SAMPLE_RATE = 24000;

/**
 * Generates a clean sine-wave exam beep tone with a smooth attack/release envelope
 * so there are no clicks or pops.
 */
export function createBeepSamples(
  sampleRate: number = CANONICAL_SAMPLE_RATE,
  frequencyHz: number = 880,
  durationSeconds: number = 0.35,
  amplitude: number = 0.28
): Float32Array {
  const totalSamples = Math.max(1, Math.floor(sampleRate * durationSeconds));
  const output = new Float32Array(totalSamples);
  const fadeSamples = Math.min(
    Math.floor(totalSamples * 0.15),
    Math.floor(sampleRate * 0.03)
  );

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    let env = 1;
    if (i < fadeSamples) {
      env = i / fadeSamples;
    } else if (i > totalSamples - fadeSamples) {
      env = (totalSamples - i) / fadeSamples;
    }
    output[i] = Math.sin(2 * Math.PI * frequencyHz * t) * amplitude * env;
  }

  return output;
}

/**
 * Generates a silent Float32Array of the given duration in seconds.
 */
export function createSilenceSamples(
  sampleRate: number = CANONICAL_SAMPLE_RATE,
  durationSeconds: number = 0.5
): Float32Array {
  const totalSamples = Math.max(0, Math.floor(sampleRate * durationSeconds));
  return new Float32Array(totalSamples);
}

/**
 * Linearly resamples a mono Float32Array from sourceRate to targetRate.
 */
export function resampleMonoChannel(
  input: Float32Array,
  sourceRate: number,
  targetRate: number = CANONICAL_SAMPLE_RATE
): Float32Array {
  if (input.length === 0) return new Float32Array(0);
  if (sourceRate === targetRate) return input;

  const ratio = sourceRate / targetRate;
  const outputLength = Math.max(1, Math.round(input.length / ratio));
  const output = new Float32Array(outputLength);

  for (let i = 0; i < outputLength; i++) {
    const srcIndex = i * ratio;
    const idx0 = Math.floor(srcIndex);
    const idx1 = Math.min(input.length - 1, idx0 + 1);
    const frac = srcIndex - idx0;
    output[i] = input[idx0] * (1 - frac) + input[idx1] * frac;
  }

  return output;
}

/**
 * Concatenates multiple Float32Array chunks into one contiguous Float32Array.
 */
export function concatFloat32Arrays(arrays: Float32Array[]): Float32Array {
  const totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
  const result = new Float32Array(totalLength);
  let offset = 0;
  for (const arr of arrays) {
    result.set(arr, offset);
    offset += arr.length;
  }
  return result;
}

/**
 * Encodes a mono Float32Array (-1.0..1.0) into a standard 16-bit PCM RIFF WAVE ArrayBuffer.
 */
export function encodePcmToWavBuffer(
  samples: Float32Array,
  sampleRate: number = CANONICAL_SAMPLE_RATE
): ArrayBuffer {
  const numChannels = 1;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples.length * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  // RIFF chunk descriptor
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, 'WAVE');

  // fmt sub-chunk
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true); // Subchunk1Size (16 for PCM)
  view.setUint16(20, 1, true); // AudioFormat (1 = PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);

  // data sub-chunk
  writeString(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    const int16 = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    view.setInt16(offset, int16, true);
    offset += 2;
  }

  return buffer;
}

/**
 * Stitches an array of recorded speaking steps (each containing the spoken examiner
 * question PCM + official beep + the candidate's microphone answer PCM) into a single
 * combined WAV ArrayBuffer ready for playback or download.
 */
export function stitchSpeakingExamWav(
  steps: {
    questionPcm: Float32Array;
    answerPcm: Float32Array;
  }[],
  sampleRate: number = CANONICAL_SAMPLE_RATE
): ArrayBuffer {
  const beep = createBeepSamples(sampleRate, 880, 0.35, 0.28);
  const shortPause = createSilenceSamples(sampleRate, 0.25);
  const interStepPause = createSilenceSamples(sampleRate, 0.65);

  const chunks: Float32Array[] = [];

  steps.forEach((step, idx) => {
    if (step.questionPcm.length > 0) {
      chunks.push(step.questionPcm);
      chunks.push(shortPause);
    }
    chunks.push(beep);
    chunks.push(shortPause);
    if (step.answerPcm.length > 0) {
      chunks.push(step.answerPcm);
    }
    if (idx < steps.length - 1) {
      chunks.push(interStepPause);
    }
  });

  const combinedSamples = concatFloat32Arrays(chunks);
  return encodePcmToWavBuffer(combinedSamples, sampleRate);
}

export const AI_EVAL_SAMPLE_RATE = 8000;

/**
 * Builds a compact 8kHz mono 16-bit WAV containing the candidate's spoken responses
 * separated by a short beep tone so the HTTP JSON payload stays small (< 6 MB)
 * and never triggers PayloadTooLargeError on Express or reverse proxies.
 */
export function buildCompactAiEvaluationWav(
  steps: {
    answerPcm: Float32Array;
  }[],
  sourceSampleRate: number = CANONICAL_SAMPLE_RATE,
  targetSampleRate: number = AI_EVAL_SAMPLE_RATE
): ArrayBuffer {
  const beep = createBeepSamples(targetSampleRate, 880, 0.25, 0.25);
  const pause = createSilenceSamples(targetSampleRate, 0.2);
  const chunks: Float32Array[] = [];

  steps.forEach((step, idx) => {
    chunks.push(beep);
    chunks.push(pause);
    if (step.answerPcm.length > 0) {
      const resampled = resampleMonoChannel(
        step.answerPcm,
        sourceSampleRate,
        targetSampleRate
      );
      chunks.push(resampled);
    } else {
      chunks.push(createSilenceSamples(targetSampleRate, 0.5));
    }
    if (idx < steps.length - 1) {
      chunks.push(pause);
    }
  });

  let combinedSamples = concatFloat32Arrays(chunks);
  // Cap at 6 minutes (360s) @ 8kHz (~5.76 MB WAV) so base64 JSON is always well under proxy limits
  const maxSamples = targetSampleRate * 360;
  if (combinedSamples.length > maxSamples) {
    combinedSamples = combinedSamples.subarray(0, maxSamples);
  }
  return encodePcmToWavBuffer(combinedSamples, targetSampleRate);
}

