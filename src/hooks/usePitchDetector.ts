import { useEffect, useMemo, useRef, useState } from 'react';
import { Audio } from 'expo-av';
import { centsBetween, generateMockFrequency, getNoteFromFrequency, getTargetPitch, getTuningStatus } from '../utils/music';
import { PitchState } from '../types';
import { useMicrophonePermission } from './useMicrophonePermission';

const INITIAL_TARGET = {
  label: 'A4',
  frequency: 440,
  note: { name: 'A', octave: 4, frequency: 440, cents: 0, fullName: 'A4' },
  source: 'note' as const
};

const INITIAL_STATE: PitchState = {
  currentFrequency: 0,
  detectedNote: { name: 'A', octave: 4, frequency: 440, cents: 0, fullName: 'A4' },
  targetPitch: INITIAL_TARGET,
  centsDifference: 0,
  statusMessage: 'Inactivo',
  isTuned: false,
  wrongDirection: 'ok'
};

export const usePitchDetector = (options: {
  tuningNote: string;
  calibrationA4: number;
  sensitivity: number;
}) => {
  const { tuningNote, calibrationA4, sensitivity } = options;
  const { permissionGranted, askPermission } = useMicrophonePermission();
  const [pitchState, setPitchState] = useState<PitchState>(INITIAL_STATE);
  const [isRecording, setIsRecording] = useState(false);
  const recordingRef = useRef<Audio.Recording | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const previousFrequencyRef = useRef(0);

  const targetPitch = useMemo(() => getTargetPitch(tuningNote, calibrationA4), [tuningNote, calibrationA4]);

  const updatePitch = (frequency: number) => {
    const smoothedFrequency = previousFrequencyRef.current === 0
      ? frequency
      : previousFrequencyRef.current + (frequency - previousFrequencyRef.current) * 0.12;

    previousFrequencyRef.current = smoothedFrequency;
    const detectedNote = getNoteFromFrequency(smoothedFrequency, calibrationA4);
    const centsDifference = centsBetween(smoothedFrequency, targetPitch.frequency);
    const status = getTuningStatus(centsDifference);

    setPitchState({
      currentFrequency: parseFloat(smoothedFrequency.toFixed(2)),
      detectedNote,
      targetPitch,
      centsDifference,
      statusMessage: status.message,
      isTuned: status.direction === 'ok',
      wrongDirection: status.direction
    });
  };

  const startTuner = async () => {
    if (!permissionGranted) {
      const granted = await askPermission();
      if (!granted) {
        return;
      }
    }

    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        staysActiveInBackground: false,
        playsInSilentModeIOS: true
      });

      const recording = new Audio.Recording();
      await recording.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
      recording.setOnRecordingStatusUpdate(() => {
        // Expo AV permite grabar en Expo Go, pero no expone muestras PCM en tiempo real.
        // Para pitch detection real, crear un development build con expo-dev-client
        // e integrar un modulo nativo/JSI que entregue buffers de audio al detector.
      });
      await recording.startAsync();
      recordingRef.current = recording;
      setIsRecording(true);

      intervalRef.current = setInterval(() => {
        const frequency = generateMockFrequency(targetPitch.frequency, sensitivity);
        updatePitch(frequency);
      }, 250);
    } catch {
      setPitchState((current) => ({ ...current, statusMessage: 'No se pudo activar el micrófono' }));
    }
  };

  const stopTuner = async () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (recordingRef.current) {
      try {
        await recordingRef.current.stopAndUnloadAsync();
      } catch {
        // ignore stop failure
      }
      recordingRef.current = null;
    }

    previousFrequencyRef.current = 0;
    setIsRecording(false);
    setPitchState((prev) => ({ ...prev, statusMessage: 'Detenido' }));
  };

  useEffect(() => {
    previousFrequencyRef.current = 0;
    setPitchState((prev) => ({
      ...prev,
      targetPitch,
      centsDifference: 0,
      statusMessage: isRecording ? prev.statusMessage : 'Inactivo'
    }));
  }, [targetPitch, isRecording]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (recordingRef.current) {
        recordingRef.current.stopAndUnloadAsync().catch(() => null);
      }
    };
  }, []);

  return {
    pitchState,
    isRecording,
    permissionGranted,
    startTuner,
    stopTuner
  };
};
