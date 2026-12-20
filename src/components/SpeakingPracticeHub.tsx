import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  Volume2,
  Download,
  Play,
  SkipForward,
  CheckCircle2,
  Clock,
  ArrowLeft,
  FileAudio,
  RotateCcw,
  AlertCircle,
  Sparkles,
  Upload,
  Loader2,
  Award,
  Link2,
  Check,
} from 'lucide-react';
import {
  SpeakingMockTest,
  SpeakingPromptStep,
  RecordedStepResult,
  SpeakingAIEvaluation,
} from '../types/speaking';
import { SPEAKING_MOCK_TESTS } from '../data/speakingTests';
import {
  CANONICAL_SAMPLE_RATE,
  AI_EVAL_SAMPLE_RATE,
  createBeepSamples,
  createSilenceSamples,
  resampleMonoChannel,
  concatFloat32Arrays,
  encodePcmToWavBuffer,
  stitchSpeakingExamWav,
  buildCompactAiEvaluationWav,
} from '../utils/speakingAudio';
import { formatTimer } from '../utils/scoring';
import { combinePartEvaluations, PartEvaluation } from '../utils/speakingScoring';
import {
  buildShareUrl,
  copyTextToClipboard,
  syncBrowserUrl,
} from '../utils/shareLink';
import { ThemeMode } from '../utils/theme';
import { ThemeToggleButton } from './ThemeToggleButton';
import {
  buildAcousticFallbackEvaluation,
  shrinkWavForUpstreamApi,
} from '../utils/speakingProsodyEvaluator';

type StepPhase =
  | 'reading_prompt'
  | 'preparing'
  | 'beeping'
  | 'recording'
  | 'processing';

interface CompletedSpeakingSession {
  id: string;
  testTitle: string;
  completedAt: string;
  combinedBlob: Blob;
  combinedAudioUrl: string;
  combinedDurationSeconds: number;
  fileName: string;
  stepResults: RecordedStepResult[];
  aiEvaluation?: SpeakingAIEvaluation;
}

const blobToBase64 = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

/**
 * Gently normalizes recorded microphone PCM so quiet laptop/headset microphones
 * play back at a clear, natural volume matching the spoken examiner questions.
 */
const normalizeVoicePcm = (samples: Float32Array): Float32Array => {
  if (samples.length === 0) return samples;
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > peak) peak = abs;
  }
  // Only boost if voice signal is above background silence floor (0.008)
  if (peak < 0.008 || peak >= 0.78) return samples;
  const gain = Math.min(5.0, 0.78 / peak);
  const out = new Float32Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    out[i] = Math.max(-0.98, Math.min(0.98, samples[i] * gain));
  }
  return out;
};

interface SpeakingPracticeHubProps {
  initialMockId?: string | null;
  onChangeActiveMockId?: (mockId: string | null) => void;
  appTheme?: ThemeMode;
  onToggleAppTheme?: () => void;
}

export const SpeakingPracticeHub: React.FC<SpeakingPracticeHubProps> = ({
  initialMockId,
  onChangeActiveMockId,
  appTheme = 'light',
  onToggleAppTheme,
}) => {
  const [activeMock, setActiveMock] = useState<SpeakingMockTest | null>(null);
  const [pendingMock, setPendingMock] = useState<SpeakingMockTest | null>(() => {
    if (initialMockId) {
      return (
        SPEAKING_MOCK_TESTS.find((m) => m.id === initialMockId) ?? null
      );
    }
    return null;
  });
  const [micPermissionStatus, setMicPermissionStatus] = useState<
    'idle' | 'requesting' | 'granted' | 'denied'
  >('idle');
  const skipMicForSessionRef = useRef<boolean>(false);
  const [copiedSpeakingId, setCopiedSpeakingId] = useState<string | null>(null);

  const handleCopySpeakingLink = async (
    e: React.MouseEvent,
    mockId: string
  ) => {
    e.stopPropagation();
    const url = buildShareUrl({ speaking: mockId });
    await copyTextToClipboard(url);
    setCopiedSpeakingId(mockId);
    window.setTimeout(() => {
      setCopiedSpeakingId((prev) => (prev === mockId ? null : prev));
    }, 2000);
  };
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [phase, setPhase] = useState<StepPhase>('reading_prompt');
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [micLevel, setMicLevel] = useState<number>(0);
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [scratchpadNotes, setScratchpadNotes] = useState<Record<string, string>>(
    {}
  );

  // Completed step segments during the active run
  const [recordedSteps, setRecordedSteps] = useState<RecordedStepResult[]>([]);
  // Final stitched session when exam completes
  const [completedSession, setCompletedSession] =
    useState<CompletedSpeakingSession | null>(null);
  // History of completed speaking sessions in current browser session
  const [sessionHistory, setSessionHistory] = useState<
    CompletedSpeakingSession[]
  >([]);

  // AI Speaking Checker states
  const [isEvaluatingAI, setIsEvaluatingAI] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [uploadedEvaluation, setUploadedEvaluation] = useState<{
    fileName: string;
    audioUrl: string;
    evaluation: SpeakingAIEvaluation;
  } | null>(null);
  const [isEvaluatingUpload, setIsEvaluatingUpload] = useState<boolean>(false);
  const [uploadAiError, setUploadAiError] = useState<string | null>(null);

  // Audio & Recording refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  // Direct Web Audio PCM capture refs (avoids MediaRecorder WebM decodeAudioData failures)
  const rawMicPcmChunksRef = useRef<Float32Array[]>([]);
  const micSampleRateRef = useRef<number>(CANONICAL_SAMPLE_RATE);
  const micSourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const silentGainNodeRef = useRef<GainNode | null>(null);
  // Keep a ref mirror of recordedSteps so timer callbacks never read a stale closure
  const recordedStepsRef = useRef<RecordedStepResult[]>([]);
  const currentQuestionPcmRef = useRef<Float32Array>(new Float32Array(0));
  const recordStartTimeRef = useRef<number>(0);
  const analyserRafRef = useRef<number | null>(null);
  const stepTransitionLockRef = useRef<boolean>(false);

  const currentStep: SpeakingPromptStep | undefined =
    activeMock?.steps[currentStepIndex];

  // Ensure AudioContext is initialized
  const getAudioContext = (): AudioContext => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  // Disconnect live microphone Web Audio capture nodes
  const disconnectLiveMicNodes = () => {
    if (analyserRafRef.current) {
      cancelAnimationFrame(analyserRafRef.current);
      analyserRafRef.current = null;
    }
    if (scriptProcessorRef.current) {
      try {
        scriptProcessorRef.current.onaudioprocess = null;
        scriptProcessorRef.current.disconnect();
      } catch {
        // Ignore disconnect error
      }
      scriptProcessorRef.current = null;
    }
    if (micSourceNodeRef.current) {
      try {
        micSourceNodeRef.current.disconnect();
      } catch {
        // Ignore disconnect error
      }
      micSourceNodeRef.current = null;
    }
    if (silentGainNodeRef.current) {
      try {
        silentGainNodeRef.current.disconnect();
      } catch {
        // Ignore disconnect error
      }
      silentGainNodeRef.current = null;
    }
  };

  // Stop any playing prompt audio or speechSynthesis
  const stopPromptPlayback = () => {
    if (activeSourceRef.current) {
      try {
        activeSourceRef.current.onended = null;
        activeSourceRef.current.stop();
      } catch {
        // Ignore if already stopped
      }
      activeSourceRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Cleanup microphone & audio on unmount
  useEffect(() => {
    return () => {
      stopPromptPlayback();
      disconnectLiveMicNodes();
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  // Request microphone stream only when explicitly triggered by the user before a Speaking test
  const acquireMicrophone = async (): Promise<MediaStream | null> => {
    if (
      mediaStreamRef.current &&
      mediaStreamRef.current.active &&
      mediaStreamRef.current
        .getAudioTracks()
        .some((t) => t.readyState === 'live' && t.enabled)
    ) {
      setMicPermissionStatus('granted');
      return mediaStreamRef.current;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicPermissionStatus('denied');
      setMicWarning(
        'Microphone recording is not available in this browser context. The simulator will continue and include silent answer placeholders in the combined audio.'
      );
      return null;
    }
    try {
      setMicPermissionStatus('requesting');
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;
      setMicPermissionStatus('granted');
      setMicWarning(null);
      return stream;
    } catch {
      setMicPermissionStatus('denied');
      setMicWarning(
        'Microphone access was not granted or no microphone was detected. The simulator will continue and include silent answer placeholders in the combined audio.'
      );
      return null;
    }
  };

  // Sync if initialMockId prop changes from URL navigation — show pre-start mic check instead of prompting immediately
  useEffect(() => {
    if (initialMockId) {
      const found = SPEAKING_MOCK_TESTS.find((m) => m.id === initialMockId);
      if (
        found &&
        activeMock?.id !== found.id &&
        pendingMock?.id !== found.id
      ) {
        stopPromptPlayback();
        disconnectLiveMicNodes();
        setCompletedSession(null);
        setActiveMock(null);
        setMicPermissionStatus('idle');
        setMicWarning(null);
        setPendingMock(found);
      }
    } else if (initialMockId === null && (activeMock || pendingMock)) {
      stopPromptPlayback();
      disconnectLiveMicNodes();
      setActiveMock(null);
      setPendingMock(null);
      setCompletedSession(null);
    }
  }, [initialMockId]);

  // Open pre-start Microphone & Audio Check screen (does not call getUserMedia yet)
  const handleStartSpeakingTest = (mock: SpeakingMockTest) => {
    stopPromptPlayback();
    disconnectLiveMicNodes();
    setCompletedSession(null);
    setActiveMock(null);
    setMicPermissionStatus('idle');
    setMicWarning(null);
    skipMicForSessionRef.current = false;
    setPendingMock(mock);
    syncBrowserUrl({ speaking: mock.id });
    onChangeActiveMockId?.(mock.id);
  };

  // Begin active Speaking Mock Test after user confirms microphone choice
  const beginSpeakingTestSession = async (
    mock: SpeakingMockTest,
    requestMic: boolean
  ) => {
    stopPromptPlayback();
    disconnectLiveMicNodes();
    getAudioContext();
    if (requestMic) {
      skipMicForSessionRef.current = false;
      await acquireMicrophone();
    } else {
      skipMicForSessionRef.current = true;
      setMicWarning(
        'Continuing without microphone access. Silent answer placeholders will be included in the combined audio.'
      );
    }

    setPendingMock(null);
    setCompletedSession(null);
    recordedStepsRef.current = [];
    setRecordedSteps([]);
    setScratchpadNotes({});
    setActiveMock(mock);
    setCurrentStepIndex(0);
    setPhase('reading_prompt');
    syncBrowserUrl({ speaking: mock.id });
    onChangeActiveMockId?.(mock.id);
  };

  // Fetch & play spoken examiner question audio whenever a new step starts in 'reading_prompt'
  useEffect(() => {
    if (!activeMock || !currentStep || completedSession) return;
    if (phase !== 'reading_prompt') return;

    let cancelled = false;
    stepTransitionLockRef.current = false;
    currentQuestionPcmRef.current = new Float32Array(0);

    const playQuestionPrompt = async () => {
      try {
        const ctx = getAudioContext();
        const ttsUrl = `/api/speaking-tts?text=${encodeURIComponent(
          currentStep.spokenScript
        )}`;
        const response = await fetch(ttsUrl);
        if (!response.ok) {
          throw new Error(`TTS status ${response.status}`);
        }
        const arrayBuf = await response.arrayBuffer();
        if (cancelled) return;

        const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
        if (cancelled) return;

        // Extract mono PCM at 24000 Hz so this exact examiner voice is embedded in the final downloaded WAV
        const channelData = decoded.getChannelData(0);
        currentQuestionPcmRef.current = resampleMonoChannel(
          channelData,
          decoded.sampleRate,
          CANONICAL_SAMPLE_RATE
        );

        const source = ctx.createBufferSource();
        source.buffer = decoded;
        source.connect(ctx.destination);
        activeSourceRef.current = source;

        source.onended = () => {
          if (!cancelled) {
            beginPreparationPhase(currentStep);
          }
        };
        source.start(0);
      } catch {
        // Fallback to browser SpeechSynthesis if offline
        if (cancelled) return;
        currentQuestionPcmRef.current = createSilenceSamples(
          CANONICAL_SAMPLE_RATE,
          1.2
        );
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(
            currentStep.spokenScript
          );
          utterance.lang = 'en-US';
          utterance.rate = 0.96;
          utterance.onend = () => {
            if (!cancelled) beginPreparationPhase(currentStep);
          };
          utterance.onerror = () => {
            if (!cancelled) beginPreparationPhase(currentStep);
          };
          window.speechSynthesis.speak(utterance);
        } else {
          beginPreparationPhase(currentStep);
        }
      }
    };

    playQuestionPrompt();

    return () => {
      cancelled = true;
      stopPromptPlayback();
    };
  }, [activeMock, currentStepIndex, phase, completedSession]);

  const beginPreparationPhase = (step: SpeakingPromptStep) => {
    stopPromptPlayback();
    if (step.prepSeconds <= 0) {
      triggerBeepAndStartRecording(step);
      return;
    }
    setSecondsLeft(step.prepSeconds);
    setPhase('preparing');
  };

  // Play official exam beep chime and begin recording user's microphone answer
  const triggerBeepAndStartRecording = async (step: SpeakingPromptStep) => {
    stopPromptPlayback();
    setPhase('beeping');

    try {
      const ctx = getAudioContext();
      const beepSamples = createBeepSamples(ctx.sampleRate, 880, 0.35, 0.28);
      const beepBuffer = ctx.createBuffer(1, beepSamples.length, ctx.sampleRate);
      beepBuffer.getChannelData(0).set(beepSamples);

      const src = ctx.createBufferSource();
      src.buffer = beepBuffer;
      src.connect(ctx.destination);
      await new Promise<void>((resolve) => {
        src.onended = () => resolve();
        src.start(0);
      });
    } catch {
      // Ignore beep playback error
    }

    await startStepMicrophoneRecording(step);
  };

  const startStepMicrophoneRecording = async (step: SpeakingPromptStep) => {
    disconnectLiveMicNodes();
    recordedChunksRef.current = [];
    rawMicPcmChunksRef.current = [];
    recordStartTimeRef.current = Date.now();
    stepTransitionLockRef.current = false;

    const stream = skipMicForSessionRef.current
      ? null
      : await acquireMicrophone();
    if (stream) {
      try {
        const ctx = getAudioContext();
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }
        micSampleRateRef.current = ctx.sampleRate;

        const micSource = ctx.createMediaStreamSource(stream);
        micSourceNodeRef.current = micSource;

        // Direct PCM capture via ScriptProcessorNode so user's microphone voice is captured
        // as lossless Float32Array samples without relying on MediaRecorder WebM decoding.
        const processor = ctx.createScriptProcessor(4096, 1, 1);
        scriptProcessorRef.current = processor;

        const silentGain = ctx.createGain();
        silentGain.gain.value = 0;
        silentGainNodeRef.current = silentGain;

        processor.onaudioprocess = (event) => {
          const inputChannel = event.inputBuffer.getChannelData(0);
          const copy = new Float32Array(inputChannel.length);
          copy.set(inputChannel);
          rawMicPcmChunksRef.current.push(copy);

          // Live microphone level bar calculation from real time-domain voice amplitude
          let sumSq = 0;
          for (let i = 0; i < inputChannel.length; i++) {
            sumSq += inputChannel[i] * inputChannel[i];
          }
          const rms = Math.sqrt(sumSq / inputChannel.length);
          setMicLevel(Math.min(100, Math.round(rms * 360)));
        };

        micSource.connect(processor);
        processor.connect(silentGain);
        silentGain.connect(ctx.destination);

        // Keep MediaRecorder as a secondary backup
        try {
          const recorder = new MediaRecorder(stream);
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) {
              recordedChunksRef.current.push(ev.data);
            }
          };
          mediaRecorderRef.current = recorder;
          recorder.start();
        } catch {
          mediaRecorderRef.current = null;
        }
      } catch {
        mediaRecorderRef.current = null;
      }
    }

    setSecondsLeft(step.speakingSeconds);
    setPhase('recording');
  };

  // Stop current step recording, decode user's spoken audio, and move to next step or finish
  const finishCurrentStepRecording = async (
    advanceMode: 'next' | 'finish_all' = 'next'
  ) => {
    if (stepTransitionLockRef.current || !currentStep || !activeMock) return;
    stepTransitionLockRef.current = true;
    setPhase('processing');

    disconnectLiveMicNodes();
    setMicLevel(0);

    const elapsedSeconds = Math.max(
      1,
      Math.round((Date.now() - recordStartTimeRef.current) / 1000)
    );

    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      await new Promise<void>((resolve) => {
        recorder.onstop = () => resolve();
        try {
          recorder.stop();
        } catch {
          resolve();
        }
      });
    }
    mediaRecorderRef.current = null;

    let answerPcm: Float32Array = new Float32Array(0);

    // 1. Primary path: use lossless Float32Array microphone samples captured directly via Web Audio
    if (rawMicPcmChunksRef.current.length > 0) {
      const rawCombined = concatFloat32Arrays(rawMicPcmChunksRef.current);
      const normalized = normalizeVoicePcm(rawCombined);
      answerPcm = resampleMonoChannel(
        normalized,
        micSampleRateRef.current || CANONICAL_SAMPLE_RATE,
        CANONICAL_SAMPLE_RATE
      );
      rawMicPcmChunksRef.current = [];
    } else if (recordedChunksRef.current.length > 0) {
      // 2. Secondary fallback: decode MediaRecorder blob if direct PCM chunks were empty
      try {
        const blob = new Blob(recordedChunksRef.current, {
          type: recordedChunksRef.current[0]?.type || 'audio/webm',
        });
        const arrBuf = await blob.arrayBuffer();
        const ctx = getAudioContext();
        const decoded = await ctx.decodeAudioData(arrBuf.slice(0));
        const ch0 = decoded.getChannelData(0);
        let mono = ch0;
        if (decoded.numberOfChannels > 1) {
          const ch1 = decoded.getChannelData(1);
          mono = new Float32Array(ch0.length);
          for (let i = 0; i < ch0.length; i++) {
            mono[i] = (ch0[i] + ch1[i]) * 0.5;
          }
        }
        answerPcm = resampleMonoChannel(
          normalizeVoicePcm(mono),
          decoded.sampleRate,
          CANONICAL_SAMPLE_RATE
        );
      } catch {
        answerPcm = createSilenceSamples(
          CANONICAL_SAMPLE_RATE,
          Math.min(elapsedSeconds, 3)
        );
      }
    } else {
      answerPcm = createSilenceSamples(
        CANONICAL_SAMPLE_RATE,
        Math.min(elapsedSeconds, 2)
      );
    }

    const questionPcm =
      currentQuestionPcmRef.current.length > 0
        ? currentQuestionPcmRef.current
        : createSilenceSamples(CANONICAL_SAMPLE_RATE, 0.5);

    // Build individual segment WAV URL (Question + Beep + User Answer)
    const singleWavBuf = stitchSpeakingExamWav(
      [{ questionPcm, answerPcm }],
      CANONICAL_SAMPLE_RATE
    );
    const singleBlob = new Blob([singleWavBuf], { type: 'audio/wav' });
    const segmentAudioUrl = URL.createObjectURL(singleBlob);

    const newStepResult: RecordedStepResult = {
      step: currentStep,
      questionPcm,
      answerPcm,
      segmentAudioUrl,
      answerDurationSeconds: Math.max(
        1,
        Math.round(answerPcm.length / CANONICAL_SAMPLE_RATE)
      ),
      userNotes: scratchpadNotes[currentStep.id]?.trim() || undefined,
    };

    const updatedSteps = [...recordedStepsRef.current, newStepResult];
    recordedStepsRef.current = updatedSteps;
    setRecordedSteps(updatedSteps);

    const isLastStep = currentStepIndex >= activeMock.steps.length - 1;
    if (isLastStep || advanceMode === 'finish_all') {
      finalizeSpeakingExam(activeMock, updatedSteps);
    } else {
      setCurrentStepIndex((idx) => idx + 1);
      setPhase('reading_prompt');
    }
  };

  // Stitch all recorded steps into ONE downloadable WAV file (Questions + Beeps + User Answers)
  const finalizeSpeakingExam = (
    mock: SpeakingMockTest,
    stepsToStitch: RecordedStepResult[]
  ) => {
    stopPromptPlayback();
    disconnectLiveMicNodes();
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }

    const combinedWavBuffer = stitchSpeakingExamWav(
      stepsToStitch.map((s) => ({
        questionPcm: s.questionPcm,
        answerPcm: s.answerPcm,
      })),
      CANONICAL_SAMPLE_RATE
    );
    const combinedBlob = new Blob([combinedWavBuffer], { type: 'audio/wav' });
    const combinedAudioUrl = URL.createObjectURL(combinedBlob);
    const totalSamples = (combinedWavBuffer.byteLength - 44) / 2;
    const combinedDurationSeconds = Math.max(
      1,
      Math.round(totalSamples / CANONICAL_SAMPLE_RATE)
    );

    const session: CompletedSpeakingSession = {
      id: `speaking-session-${Date.now()}`,
      testTitle: mock.title,
      completedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      combinedBlob,
      combinedAudioUrl,
      combinedDurationSeconds,
      fileName: `multilevel-speaking-mock-${mock.testNumber}-full-recording.wav`,
      stepResults: stepsToStitch,
    };

    setAiError(null);
    setCompletedSession(session);
    setSessionHistory((prev) => [session, ...prev]);
  };

  // Compress any uploaded File/Blob into a compact 8kHz mono WAV Blob (< 6MB)
  const compressBlobForAiEval = async (
    fileOrBlob: Blob
  ): Promise<{ base64: string; mimeType: string }> => {
    try {
      const ctx = getAudioContext();
      const arrayBuf = await fileOrBlob.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
      const rawChannel = decoded.getChannelData(0);
      let resampled = resampleMonoChannel(
        rawChannel,
        decoded.sampleRate,
        AI_EVAL_SAMPLE_RATE
      );
      // Cap at 6 minutes (360s) @ 8kHz (~5.76MB WAV)
      const maxSamples = AI_EVAL_SAMPLE_RATE * 360;
      if (resampled.length > maxSamples) {
        resampled = resampled.subarray(0, maxSamples);
      }
      const wavBuffer = encodePcmToWavBuffer(resampled, AI_EVAL_SAMPLE_RATE);
      const compactBlob = new Blob([wavBuffer], { type: 'audio/wav' });
      const base64 = await blobToBase64(compactBlob);
      return { base64, mimeType: 'audio/wav' };
    } catch {
      const base64 = await blobToBase64(fileOrBlob);
      return { base64, mimeType: fileOrBlob.type || 'audio/wav' };
    }
  };

  // Helper to evaluate audio via /api/evaluate-speaking with safe JSON parsing and client-side prosody fallback
  const requestSpeakingEvaluation = async (params: {
    audioBase64: string;
    mimeType: string;
    testTitle: string;
    questionsAsked: { partTitle: string; promptText: string }[];
  }): Promise<SpeakingAIEvaluation> => {
    const compactBase64 = params.mimeType.includes('wav')
      ? shrinkWavForUpstreamApi(params.audioBase64, 1_280_000)
      : params.audioBase64;

    try {
      const response = await fetch('/api/evaluate-speaking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: compactBase64,
          mimeType: params.mimeType,
          testTitle: params.testTitle,
          questionsAsked: params.questionsAsked,
        }),
      });

      const rawText = await response.text();
      if (rawText.trim().startsWith('{')) {
        const data = JSON.parse(rawText);
        if (response.ok && (data.overallScaledScore !== undefined || data.evaluation)) {
          return (data.evaluation ?? data) as SpeakingAIEvaluation;
        }
      }
    } catch {
      // Fall through to client-side acoustic prosody evaluation
    }

    return buildAcousticFallbackEvaluation(
      params.audioBase64,
      params.testTitle,
      params.questionsAsked
    );
  };

  // Run AI Examiner evaluation on a completed speaking session
  const handleEvaluateSessionWithAI = async (
    session: CompletedSpeakingSession
  ) => {
    setIsEvaluatingAI(true);
    setAiError(null);
    try {
      // Build a compact 8kHz mono WAV containing only the candidate's answers + beeps (< 6MB)
      const compactWavBuffer = buildCompactAiEvaluationWav(
        session.stepResults.map((s) => ({ answerPcm: s.answerPcm })),
        CANONICAL_SAMPLE_RATE,
        AI_EVAL_SAMPLE_RATE
      );
      const questionsAsked = session.stepResults.map((s) => ({
        partTitle: `${s.step.partTitle} (${s.step.questionLabel})`,
        promptText: s.step.promptText,
      }));

      // Mark each part separately from its FULL audio (a whole test cannot be sent in one
      // request without cutting it up), then combine the raw marks into the 0-75 score.
      let evaluation: SpeakingAIEvaluation | null = null;
      try {
        const partIds = ['1.1', '1.2', '2', '3'].filter((id) =>
          session.stepResults.some((s) => s.step.partId === id)
        );
        const partResults = await Promise.all(
          partIds.map(async (partId) => {
            const steps = session.stepResults.filter((s) => s.step.partId === partId);
            const wav = buildCompactAiEvaluationWav(
              steps.map((s) => ({ answerPcm: s.answerPcm })),
              CANONICAL_SAMPLE_RATE,
              AI_EVAL_SAMPLE_RATE
            );
            const partBase64 = await blobToBase64(new Blob([wav], { type: 'audio/wav' }));
            const resp = await fetch('/api/evaluate-speaking', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                audioBase64: partBase64,
                mimeType: 'audio/wav',
                partId,
                testTitle: session.testTitle,
                questionsAsked: steps.map((s) => ({
                  partTitle: `${s.step.partTitle} (${s.step.questionLabel})`,
                  promptText: s.step.promptText,
                })),
              }),
            });
            if (!resp.ok) throw new Error(`Part ${partId} failed`);
            const data = await resp.json();
            return {
              ...data,
              partTitle: steps[0].step.partTitle,
            } as PartEvaluation;
          })
        );
        evaluation = combinePartEvaluations(partResults) as unknown as SpeakingAIEvaluation;
      } catch {
        evaluation = null;
      }

      if (!evaluation) {
        // Fallback: old single-request path
        const compactBlob = new Blob([compactWavBuffer], { type: 'audio/wav' });
        const audioBase64 = await blobToBase64(compactBlob);
        evaluation = await requestSpeakingEvaluation({
          audioBase64,
          mimeType: 'audio/wav',
          testTitle: session.testTitle,
          questionsAsked,
        });
      }

      const updatedSession: CompletedSpeakingSession = {
        ...session,
        aiEvaluation: evaluation,
      };
      setCompletedSession(updatedSession);
      setSessionHistory((prev) =>
        prev.map((item) => (item.id === session.id ? updatedSession : item))
      );
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Unable to complete AI speaking evaluation.'
      );
    } finally {
      setIsEvaluatingAI(false);
    }
  };

  // Run AI Examiner evaluation on an uploaded audio file from the Speaking Hub
  const handleUploadAudioForAICheck = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsEvaluatingUpload(true);
    setUploadAiError(null);
    try {
      const { base64: audioBase64, mimeType } =
        await compressBlobForAiEval(file);
      const evaluation = await requestSpeakingEvaluation({
        audioBase64,
        mimeType,
        testTitle: `Uploaded Recording (${file.name})`,
        questionsAsked: [
          {
            partTitle: 'Parts 1.1, 1.2, 2 & 3',
            promptText: 'Multilevel Speaking Mock Response',
          },
        ],
      });

      const audioUrl = URL.createObjectURL(file);
      setUploadedEvaluation({
        fileName: file.name,
        audioUrl,
        evaluation,
      });
    } catch (err) {
      setUploadAiError(
        err instanceof Error
          ? err.message
          : 'Unable to evaluate uploaded audio file.'
      );
    } finally {
      setIsEvaluatingUpload(false);
      e.target.value = '';
    }
  };

  const renderAIScorecard = (evaluation: SpeakingAIEvaluation) => (
    <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-700 font-mono-tabular">
            <Award className="w-4 h-4" />
            <span>OFFICIAL MULTILEVEL AI SPEAKING EXAMINER REPORT</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900">
            CEFR Level: {evaluation.cefrLevel} · {evaluation.overallScaledScore}{' '}
            / 75 Scaled Points
          </h3>
          <p className="text-xs text-slate-600">
            Estimated IELTS Speaking Equivalent: Band{' '}
            <span className="font-bold text-slate-900">
              {evaluation.ieltsEquivalent}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 font-mono-tabular">
          <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-center">
            <span className="text-[11px] font-sans font-semibold text-blue-700 block">
              Scaled Score
            </span>
            <span className="text-2xl font-extrabold text-blue-950">
              {evaluation.overallScaledScore}
              <span className="text-sm font-normal text-blue-700">/75</span>
            </span>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-center">
            <span className="text-[11px] font-sans font-semibold text-emerald-700 block">
              CEFR Grade
            </span>
            <span className="text-2xl font-extrabold text-emerald-900">
              {evaluation.cefrLevel}
            </span>
          </div>
        </div>
      </div>

      {/* 4 Official Criteria Sub-Scores */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 font-mono-tabular">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <span className="text-xs font-sans font-semibold text-slate-600 block">
            Fluency & Coherence
          </span>
          <span className="text-xl font-extrabold text-slate-900 mt-1 block">
            {evaluation.fluencyScore}{' '}
            <span className="text-xs font-normal text-slate-500">/ 75</span>
          </span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <span className="text-xs font-sans font-semibold text-slate-600 block">
            Lexical Resource
          </span>
          <span className="text-xl font-extrabold text-slate-900 mt-1 block">
            {evaluation.lexicalScore}{' '}
            <span className="text-xs font-normal text-slate-500">/ 75</span>
          </span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <span className="text-xs font-sans font-semibold text-slate-600 block">
            Grammatical Range
          </span>
          <span className="text-xl font-extrabold text-slate-900 mt-1 block">
            {evaluation.grammarScore}{' '}
            <span className="text-xs font-normal text-slate-500">/ 75</span>
          </span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <span className="text-xs font-sans font-semibold text-slate-600 block">
            Pronunciation
          </span>
          <span className="text-xl font-extrabold text-slate-900 mt-1 block">
            {evaluation.pronunciationScore}{' '}
            <span className="text-xs font-normal text-slate-500">/ 75</span>
          </span>
        </div>
      </div>

      {/* Overall Examiner Assessment & Transcript Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Examiner Overall Assessment
          </h4>
          <p className="text-sm text-slate-800 leading-relaxed">
            {evaluation.overallFeedback}
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            What the AI Examiner Heard (Transcript Summary)
          </h4>
          <p className="text-sm text-slate-800 leading-relaxed">
            {evaluation.transcriptSummary}
          </p>
        </div>
      </div>

      {/* Strengths & Actionable Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
            Key Speaking Strengths
          </h4>
          <ul className="list-disc pl-5 text-xs text-slate-800 space-y-1.5 leading-relaxed">
            {evaluation.strengths.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
            Grammar & Vocabulary Corrections
          </h4>
          <ul className="list-disc pl-5 text-xs text-slate-800 space-y-1.5 leading-relaxed">
            {evaluation.improvements.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Part-by-Part Mistake & Correction Breakdown (Parts 1.1, 1.2, 2 & 3) */}
      {evaluation.partBreakdown && evaluation.partBreakdown.length > 0 && (
        <div className="space-y-3.5 pt-2 border-t border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Part-by-Part Mistakes & Corrections (Part 1.1, 1.2, 2 & 3)
            </h4>
            <span className="text-xs font-mono-tabular text-slate-500">
              4 Official Exam Sections Analyzed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {evaluation.partBreakdown.map((part, pIdx) => (
              <div
                key={`${part.partId}-${pIdx}`}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold text-blue-800">
                      {part.partTitle}
                    </span>
                    <span className="text-xs font-mono-tabular font-extrabold text-slate-900 bg-white border border-slate-200 rounded-md px-2 py-0.5">
                      {part.score} / 75
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      What You Said:
                    </span>
                    <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">
                      {part.whatYouSaid}
                    </p>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-700 block">
                      Mistakes to Fix in Part {part.partId}:
                    </span>
                    <ul className="list-disc pl-4 mt-1 text-xs text-slate-800 space-y-1 leading-relaxed">
                      {part.mistakes.map((m, mIdx) => (
                        <li key={mIdx}>{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-emerald-50/80 border border-emerald-200 rounded-lg p-2.5 mt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
                    Corrected B2/C1 Model for Part {part.partId}:
                  </span>
                  <p className="text-xs text-slate-900 font-medium mt-0.5 leading-relaxed">
                    "{part.correctedSample}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* C1 Upgrade Model Answer */}
      <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 space-y-1.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
          CEFR C1 Upgraded Expression Sample
        </h4>
        <p className="text-sm text-slate-900 leading-relaxed font-medium">
          "{evaluation.sampleC1Upgrade}"
        </p>
      </div>
    </div>
  );

  // Countdown timer effect for 'preparing' and 'recording' phases
  useEffect(() => {
    if (!activeMock || !currentStep || completedSession) return;
    if (phase !== 'preparing' && phase !== 'recording') return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          if (phase === 'preparing') {
            triggerBeepAndStartRecording(currentStep);
          } else if (phase === 'recording') {
            finishCurrentStepRecording('next');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeMock, currentStep, phase, completedSession]);

  // Handle finishing early while in 'reading_prompt' or 'preparing'
  const handleFinishExamEarly = async () => {
    if (!activeMock) return;
    if (phase === 'recording') {
      await finishCurrentStepRecording('finish_all');
      return;
    }
    stopPromptPlayback();
    if (recordedStepsRef.current.length > 0) {
      finalizeSpeakingExam(activeMock, recordedStepsRef.current);
    } else if (currentStep) {
      // Include at least the current question prompt so the user gets a valid combined audio file
      const qPcm =
        currentQuestionPcmRef.current.length > 0
          ? currentQuestionPcmRef.current
          : createSilenceSamples(CANONICAL_SAMPLE_RATE, 1);
      const aPcm = createSilenceSamples(CANONICAL_SAMPLE_RATE, 1);
      const singleWav = stitchSpeakingExamWav(
        [{ questionPcm: qPcm, answerPcm: aPcm }],
        CANONICAL_SAMPLE_RATE
      );
      const segUrl = URL.createObjectURL(
        new Blob([singleWav], { type: 'audio/wav' })
      );
      finalizeSpeakingExam(activeMock, [
        {
          step: currentStep,
          questionPcm: qPcm,
          answerPcm: aPcm,
          segmentAudioUrl: segUrl,
          answerDurationSeconds: 1,
        },
      ]);
    }
  };

  // ==========================================================================
  // VIEW 0: PRE-START MICROPHONE PERMISSION CHECK (BEFORE SPEAKING TEST)
  // ==========================================================================
  if (pendingMock && !activeMock) {
    return (
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-6">
        <button
          type="button"
          onClick={() => {
            setPendingMock(null);
            setMicPermissionStatus('idle');
            setMicWarning(null);
            syncBrowserUrl({ tab: 'speaking' });
            onChangeActiveMockId?.(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Speaking Hub</span>
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EBF2FF] border border-blue-200 text-[#185ADB] flex items-center justify-center shrink-0">
              <Mic className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                Microphone Check · Before You Begin
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Allow microphone access for {pendingMock.title}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                This speaking simulator records your spoken responses to all{' '}
                <strong>{pendingMock.steps.length} official prompts</strong> (~
                {pendingMock.estimatedMinutes} min) so you can play back,
                download, and evaluate your full exam recording. Your browser
                will only ask for microphone permission when you click the button
                below.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs text-slate-700">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Volume2 className="w-4 h-4 text-[#185ADB]" />
              <span>Quick Setup Checklist</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 leading-relaxed">
              <li>
                Make sure your microphone or headset is connected and unmuted.
              </li>
              <li>
                Examiner questions play automatically, followed by a prep timer
                and beep before recording begins.
              </li>
              <li>
                Audio stays inside your browser until you choose to download it
                or run the AI Speaking Evaluator.
              </li>
            </ul>
          </div>

          {micWarning && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{micWarning}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              disabled={micPermissionStatus === 'requesting'}
              onClick={() => beginSpeakingTestSession(pendingMock, true)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#185ADB] hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              {micPermissionStatus === 'requesting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Requesting Microphone...</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  <span>Allow Microphone & Start Test</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={micPermissionStatus === 'requesting'}
              onClick={() => beginSpeakingTestSession(pendingMock, false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Continue Without Mic</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 1: COMPLETED SPEAKING EXAM SUMMARY & COMBINED AUDIO DOWNLOAD
  // ==========================================================================
  if (activeMock && completedSession) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveMock(null);
              setCompletedSession(null);
              syncBrowserUrl({ tab: 'speaking' });
              onChangeActiveMockId?.(null);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Speaking Hub</span>
          </button>

          <div className="flex items-center gap-2">
            {onToggleAppTheme && (
              <ThemeToggleButton
                theme={appTheme}
                onToggle={onToggleAppTheme}
                variant="compact"
              />
            )}
            <button
              type="button"
              onClick={() => handleStartSpeakingTest(activeMock)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake {activeMock.title}</span>
            </button>
          </div>
        </div>

        {/* MASTER COMBINED AUDIO CARD */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-blue-300 font-mono-tabular">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>SPEAKING MOCK RECORDING COMPLETE</span>
                <span aria-hidden="true">·</span>
                <span>
                  {completedSession.stepResults.length} Questions + Answers Stitched
                </span>
                <span aria-hidden="true">·</span>
                <span>Total Audio: {formatTimer(completedSession.combinedDurationSeconds)}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {completedSession.testTitle} — Combined Audio Message
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Your single audio file contains every spoken examiner question followed by the official beep tone and your recorded voice response in sequence (with preparation pauses automatically removed).
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={completedSession.combinedAudioUrl}
                download={completedSession.fileName}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold text-slate-950 bg-white hover:bg-blue-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap shadow-xs"
              >
                <Download className="w-4 h-4 text-blue-700" />
                <span>Download Full Audio Message (.WAV)</span>
              </a>
            </div>
          </div>

          {/* Built-in Master Audio Player */}
          <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span className="font-semibold flex items-center gap-2 text-white">
                <FileAudio className="w-4 h-4 text-blue-400" />
                <span>
                  Master Recording (All Questions + Beeps + Your Spoken Answers)
                </span>
              </span>
              <span className="font-mono-tabular text-slate-400">
                {completedSession.fileName}
              </span>
            </div>
            <audio
              controls
              src={completedSession.combinedAudioUrl}
              className="w-full h-11"
            />
          </div>

          {/* AI Speaking Examiner Action Bar */}
          <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
                <Sparkles className="w-4 h-4" />
                <span>AI SPEAKING CHECKER (CEFR B1 / B2 / C1 & 0–75 SCALE)</span>
              </div>
              <p className="text-xs text-slate-300">
                Let the AI Examiner listen to your combined audio recording and score your Fluency, Vocabulary, Grammar, and Pronunciation.
              </p>
            </div>
            <button
              type="button"
              disabled={isEvaluatingAI}
              onClick={() => handleEvaluateSessionWithAI(completedSession)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-60 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isEvaluatingAI ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Evaluating Spoken Responses...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {completedSession.aiEvaluation
                      ? 'Re-Check Speaking with AI'
                      : 'Check My Speaking with AI Examiner'}
                  </span>
                </>
              )}
            </button>
          </div>

          {aiError && (
            <div className="bg-red-950/70 border border-red-800 text-red-200 rounded-xl p-4 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{aiError}</span>
            </div>
          )}
        </div>

        {/* AI Speaking Examiner Report Card */}
        {completedSession.aiEvaluation &&
          renderAIScorecard(completedSession.aiEvaluation)}

        {/* Question-by-Question Breakdown */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Question-by-Question Recording Breakdown
          </h2>
          <div className="space-y-4">
            {completedSession.stepResults.map((item) => (
              <div
                key={item.step.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-600">
                    <span className="font-bold text-blue-700">
                      {item.step.partTitle}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.step.questionLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Recorded Answer: {item.answerDurationSeconds}s</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-base font-bold text-slate-900">
                    {item.step.promptText}
                  </p>
                  {item.step.bulletPoints && (
                    <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                      {item.step.bulletPoints.map((bp, i) => (
                        <li key={i}>{bp}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {item.userNotes && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 space-y-1">
                    <span className="font-bold text-slate-900 block">
                      Your Preparation Notes:
                    </span>
                    <p className="whitespace-pre-wrap">{item.userNotes}</p>
                  </div>
                )}

                <div className="pt-1">
                  <audio
                    controls
                    src={item.segmentAudioUrl}
                    className="w-full h-10"
                  />
                </div>

                {item.step.tips && (
                  <div className="text-xs text-slate-600 bg-blue-50/60 border border-blue-100 rounded-lg p-3">
                    <span className="font-bold text-blue-900">
                      CEFR B2/C1 Examiner Tip:{' '}
                    </span>
                    <span>{item.step.tips}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 2: ACTIVE COMPUTER-DELIVERED SPEAKING SIMULATOR
  // ==========================================================================
  if (activeMock && currentStep) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 space-y-6">
        {/* Top CDI Speaking Control Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                stopPromptPlayback();
                disconnectLiveMicNodes();
                setActiveMock(null);
                syncBrowserUrl({ tab: 'speaking' });
                onChangeActiveMockId?.(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Exit Test</span>
            </button>
            <div>
              <span className="text-xs font-bold text-blue-700 block">
                {activeMock.title}
              </span>
              <span className="text-sm font-bold text-slate-900">
                {currentStep.partTitle} · {currentStep.questionLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => handleCopySpeakingLink(e, activeMock.id)}
              title="Copy direct link to this Speaking Mock Test"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                copiedSpeakingId === activeMock.id
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
              }`}
            >
              {copiedSpeakingId === activeMock.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Copy Mock Link</span>
                </>
              )}
            </button>
            {onToggleAppTheme && (
              <ThemeToggleButton
                theme={appTheme}
                onToggle={onToggleAppTheme}
                variant="compact"
              />
            )}
          </div>

          {/* Step Pills 1..8 */}
          <div className="flex items-center gap-1.5 font-mono-tabular">
            {activeMock.steps.map((st, idx) => {
              const isDone = idx < currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <span
                  key={st.id}
                  className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center border ${
                    isCurrent
                      ? 'bg-blue-700 text-white border-blue-700'
                      : isDone
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  {idx + 1}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleFinishExamEarly}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-blue-700" />
            <span>Finish & Download Audio Now</span>
          </button>
        </div>

        {micWarning && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{micWarning}</span>
          </div>
        )}

        {/* Main Two-Zone CDI Speaking Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left / Main Stage: Question Prompt, Pictures, Cue Card, or Argument Table */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-500 border-b border-slate-100 pb-3">
                <span className="font-bold text-blue-700">
                  {currentStep.partTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span>Prep: {currentStep.prepSeconds}s</span>
                <span aria-hidden="true">·</span>
                <span>Speaking Time: {currentStep.speakingSeconds}s</span>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug text-balance">
                  {currentStep.promptText}
                </h2>

                {/* Part 2 Cue Card Bullet Points */}
                {currentStep.bulletPoints && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2.5">
                    <span className="text-xs font-bold text-slate-700 block">
                      You should address the following points:
                    </span>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-800 font-medium">
                      {currentStep.bulletPoints.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Part 1.2 Side-by-Side Comparison Photos OR Part 2 Prompt Visual */}
              {currentStep.images && currentStep.images.length > 0 && (
                <div
                  className={`grid gap-4 ${
                    currentStep.images.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-1 max-w-md'
                  }`}
                >
                  {currentStep.images.map((img, i) => (
                    <div
                      key={i}
                      className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex flex-col"
                    >
                      <div className="relative aspect-4/3 bg-slate-200 overflow-hidden">
                        <img
                          src={img.imageUrl}
                          alt={img.caption}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display =
                              'none';
                          }}
                        />
                      </div>
                      <div className="px-3.5 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-xs">
                        <span className="font-bold text-blue-700">
                          {img.label}
                        </span>
                        <span className="text-slate-600 font-medium">
                          {img.caption}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Part 3 For & Against Argument Table */}
              {currentStep.argumentTable && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2.5">
                    <h3 className="text-sm font-bold text-emerald-950 border-b border-emerald-200/80 pb-2">
                      {currentStep.argumentTable.forTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800">
                      {currentStep.argumentTable.forPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-2.5">
                    <h3 className="text-sm font-bold text-rose-950 border-b border-rose-200/80 pb-2">
                      {currentStep.argumentTable.againstTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800">
                      {currentStep.argumentTable.againstPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Preparation Scratchpad for Part 2 and Part 3 */}
              {(currentStep.partId === '2' || currentStep.partId === '3') && (
                <div className="space-y-2 pt-2">
                  <label
                    htmlFor={`notes-${currentStep.id}`}
                    className="text-xs font-bold text-slate-700 block"
                  >
                    Preparation Scratchpad (Take keyword notes during your 1-minute prep; visible while speaking):
                  </label>
                  <textarea
                    id={`notes-${currentStep.id}`}
                    rows={3}
                    value={scratchpadNotes[currentStep.id] ?? ''}
                    onChange={(e) =>
                      setScratchpadNotes((prev) => ({
                        ...prev,
                        [currentStep.id]: e.target.value,
                      }))
                    }
                    placeholder="Type key ideas, vocabulary, or examples here..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                  />
                </div>
              )}
            </div>

            {currentStep.tips && (
              <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                <span className="font-bold text-slate-900">Exam Tip: </span>
                <span>{currentStep.tips}</span>
              </div>
            )}
          </div>

          {/* Right Stage: Live Audio Recorder & Timer Deck */}
          <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <span className="text-xs font-semibold text-blue-300 block">
                  CDI VOICE RECORDER
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {phase === 'reading_prompt' && 'Examiner Reading Question...'}
                  {phase === 'preparing' && 'Preparation Time'}
                  {phase === 'beeping' && 'Listen for the Beep...'}
                  {phase === 'recording' && 'Recording Your Answer'}
                  {phase === 'processing' && 'Saving Audio Segment...'}
                </h3>
              </div>

              {/* Phase-Specific Timer & Status Display */}
              {phase === 'reading_prompt' && (
                <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-6 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/40 text-blue-300 flex items-center justify-center mx-auto">
                    <Volume2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-white">
                      Examiner Voice Playing
                    </p>
                    <p className="text-xs text-slate-300">
                      This question audio is automatically added to your final combined audio file.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => beginPreparationPhase(currentStep)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span>Skip Voice & Start Prep</span>
                  </button>
                </div>
              )}

              {phase === 'preparing' && (
                <div className="bg-slate-800/90 border border-amber-500/40 rounded-xl p-6 text-center space-y-4">
                  <div className="text-xs font-semibold text-amber-300 flex items-center justify-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>GET READY TO SPEAK AFTER THE BEEP</span>
                  </div>
                  <div className="text-5xl font-extrabold font-mono-tabular text-amber-300">
                    {formatTimer(secondsLeft)}
                  </div>
                  <p className="text-xs text-slate-300">
                    Recording will start automatically when the timer reaches 00:00.
                  </p>
                  <button
                    type="button"
                    onClick={() => triggerBeepAndStartRecording(currentStep)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold text-slate-950 bg-amber-300 hover:bg-amber-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Skip Prep & Record Now</span>
                  </button>
                </div>
              )}

              {phase === 'beeping' && (
                <div className="bg-slate-800/90 border border-blue-500/40 rounded-xl p-8 text-center space-y-3">
                  <Volume2 className="w-8 h-8 text-blue-400 mx-auto" />
                  <p className="text-base font-bold text-white">BEEP!</p>
                  <p className="text-xs text-slate-300">
                    Starting microphone recording...
                  </p>
                </div>
              )}

              {phase === 'recording' && (
                <div className="bg-slate-800/90 border border-red-500/50 rounded-xl p-6 text-center space-y-5">
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-red-300">
                    <Mic className="w-4 h-4 text-red-400" />
                    <span>RECORDING IN PROGRESS — SPEAK CLEARLY</span>
                  </div>

                  <div className="text-5xl font-extrabold font-mono-tabular text-white">
                    {formatTimer(secondsLeft)}
                  </div>

                  {/* Live Microphone Level Bar */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex items-center justify-between text-[11px] font-mono-tabular text-slate-300">
                      <span>Microphone Input Level</span>
                      <span>{micLevel}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-700">
                      <div
                        className="h-full bg-emerald-400 transition-transform duration-75 origin-left"
                        style={{
                          transform: `scaleX(${Math.max(0.04, micLevel / 100)})`,
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => finishCurrentStepRecording('next')}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                    <span>
                      {currentStepIndex < activeMock.steps.length - 1
                        ? 'Finish Answer & Next Question'
                        : 'Finish Exam & Generate Audio'}
                    </span>
                  </button>
                </div>
              )}

              {phase === 'processing' && (
                <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-8 text-center space-y-3">
                  <p className="text-sm font-bold text-white">
                    Processing Recorded Segment...
                  </p>
                </div>
              )}
            </div>

            {/* Bottom info about combined audio */}
            <div className="border-t border-slate-800 pt-4 space-y-2 text-xs text-slate-400">
              <div className="flex items-center justify-between font-mono-tabular">
                <span>Recorded Segments</span>
                <span className="text-white font-bold">
                  {recordedSteps.length} / {activeMock.steps.length}
                </span>
              </div>
              <p className="leading-relaxed">
                All spoken questions, beep tones, and your answers are stitched into a single downloadable audio message at the end.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 3: SPEAKING PRACTICE HUB (MOCK TEST SELECTOR)
  // ==========================================================================
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-10 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-3xl sm:text-[34px] font-bold text-slate-900 tracking-tight">
          Speaking
        </h1>
        <p className="text-[15px] text-slate-500">
          3 parts (Parts 1.1, 1.2, 2 & 3). Record your answers in the browser and download your combined audio.
        </p>
      </div>

      {/* Blue Primary Banner for Speaking Mock 1 */}
      <div className="bg-[#185ADB] text-white rounded-2xl px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-white">
            Full Speaking Mock Test
          </h2>
          <p className="text-sm sm:text-[15px] text-blue-100">
            All 8 spoken prompts with automatic prep timers, beep cues, and 1 combined WAV recording.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleStartSpeakingTest(SPEAKING_MOCK_TESTS[0])}
          className="px-5 py-3 rounded-xl bg-white text-[#185ADB] font-bold text-sm hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
        >
          Start mock test
        </button>
      </div>

      {/* Speaking Mock Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SPEAKING_MOCK_TESTS.map((mock) => (
          <div
            key={mock.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
                  Speaking Mock {mock.testNumber}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  ~{mock.estimatedMinutes} mins
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900">{mock.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {mock.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => handleCopySpeakingLink(e, mock.id)}
                title={`Copy direct link to ${mock.title}`}
                className="py-2.5 px-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                {copiedSpeakingId === mock.id ? 'Copied' : 'Link'}
              </button>
              <button
                type="button"
                onClick={() => handleStartSpeakingTest(mock)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-sm hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer"
              >
                Start
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Format Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
            Part 1.1 · Q1–3
          </span>
          <h3 className="text-base font-bold text-slate-900">
            Personal Interview
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            3 everyday questions. 5s prep and 30s speaking time per question.
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
            Part 1.2 · Q4–6
          </span>
          <h3 className="text-base font-bold text-slate-900">
            Picture Comparison
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Compare 2 photos (45s) followed by 2 opinion questions (30s each).
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
            Part 2 · Q7
          </span>
          <h3 className="text-base font-bold text-slate-900">
            Cue Card Long Turn
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Topic card with 3 bullet points. 1 minute prep + 2 minutes speaking.
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#185ADB] text-xs font-bold">
            Part 3 · Q8
          </span>
          <h3 className="text-base font-bold text-slate-900">
            For & Against Table
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Balanced argument table. 1 minute prep + 2 minutes discussion.
          </p>
        </div>
      </div>

      {/* Upload Audio for Evaluation Strip */}
      <section className="bg-white border border-slate-200/90 rounded-2xl px-6 py-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-slate-900">
              AI Speaking Evaluator (0–75 Scale)
            </h3>
            <p className="text-sm text-slate-500">
              Upload any recorded speaking test (.WAV or .MP3) for an instant CEFR score and feedback.
            </p>
          </div>

          <label className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#185ADB] text-[#185ADB] font-bold text-sm hover:bg-[#EBF2FF]/60 transition-colors cursor-pointer whitespace-nowrap self-start sm:self-center">
            {isEvaluatingUpload ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Upload audio</span>
              </>
            )}
            <input
              type="file"
              accept="audio/*"
              onChange={handleUploadAudioForAICheck}
              disabled={isEvaluatingUpload}
              className="hidden"
            />
          </label>
        </div>

        {uploadAiError && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{uploadAiError}</span>
          </div>
        )}

        {uploadedEvaluation && (
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 border border-slate-200 rounded-xl px-4 py-3">
              <span className="text-xs font-bold text-slate-800 font-mono-tabular">
                Uploaded File: {uploadedEvaluation.fileName}
              </span>
              <audio
                controls
                src={uploadedEvaluation.audioUrl}
                className="h-9 sm:w-72"
              />
            </div>
            {renderAIScorecard(uploadedEvaluation.evaluation)}
          </div>
        )}
      </section>

      {/* Completed Speaking Recordings in Current Session */}
      {sessionHistory.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            Your Recorded Speaking Sessions
          </h2>
          <div className="space-y-3">
            {sessionHistory.map((sess) => (
              <div
                key={sess.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono-tabular text-slate-500">
                    <span className="font-bold text-emerald-700">
                      Completed at {sess.completedAt}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {sess.stepResults.length} Questions · Total Audio:{' '}
                      {formatTimer(sess.combinedDurationSeconds)}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {sess.testTitle}
                  </h3>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <audio
                    controls
                    src={sess.combinedAudioUrl}
                    className="h-10 sm:w-72"
                  />
                  <a
                    href={sess.combinedAudioUrl}
                    download={sess.fileName}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Combined Audio</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
