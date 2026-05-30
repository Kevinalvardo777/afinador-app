import { NOTE_NAMES } from '../constants/tunings';
import { NoteInfo, TargetPitch } from '../types';

export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export const getNoteFromFrequency = (frequency: number, a4 = 440): NoteInfo => {
  if (!Number.isFinite(frequency) || frequency <= 0) {
    return { name: 'A', octave: 4, frequency: 0, cents: 0, fullName: 'A4' };
  }

  const semitoneOffset = Math.round(12 * Math.log2(frequency / a4));
  const exactFreq = a4 * Math.pow(2, semitoneOffset / 12);
  const cents = Math.round(1200 * Math.log2(frequency / exactFreq));
  const noteIndex = ((semitoneOffset + 9) % 12 + 12) % 12;
  const octave = 4 + Math.floor((semitoneOffset + 9) / 12);
  const name = NOTE_NAMES[noteIndex];

  return {
    name,
    octave,
    frequency: parseFloat(frequency.toFixed(2)),
    cents,
    fullName: `${name}${octave}`
  };
};

export const getTargetNote = (noteName: string, octave: number, a4 = 440): NoteInfo => {
  const noteIndex = NOTE_NAMES.indexOf(noteName as (typeof NOTE_NAMES)[number]);
  const normalizedIndex = noteIndex >= 0 ? noteIndex : NOTE_NAMES.indexOf('A');
  const semitoneDistance = normalizedIndex - 9 + (octave - 4) * 12;
  const frequency = a4 * Math.pow(2, semitoneDistance / 12);

  return {
    name: NOTE_NAMES[normalizedIndex],
    octave,
    frequency: parseFloat(frequency.toFixed(2)),
    cents: 0,
    fullName: `${NOTE_NAMES[normalizedIndex]}${octave}`
  };
};

export const parseNoteString = (note: string): { noteName: string; octave: number } => {
  const normalized = note.trim().toUpperCase();
  const match = /^([A-G]#?)(-?\d)$/.exec(normalized);

  if (!match) {
    return { noteName: 'A', octave: 4 };
  }

  return { noteName: match[1], octave: Number(match[2]) };
};

export const isFrequencyInput = (value: string): boolean => {
  return /^\d+(\.\d+)?\s*(HZ)?$/i.test(value.trim());
};

export const centsBetween = (frequency: number, targetFrequency: number): number => {
  if (!Number.isFinite(frequency) || !Number.isFinite(targetFrequency) || frequency <= 0 || targetFrequency <= 0) {
    return 0;
  }

  return Math.round(1200 * Math.log2(frequency / targetFrequency));
};

export const getTuningStatus = (cents: number): { message: string; direction: 'low' | 'high' | 'ok' } => {
  if (cents <= -15) {
    return { message: 'Muy bajo', direction: 'low' };
  }
  if (cents < -3) {
    return { message: 'Un poco bajo', direction: 'low' };
  }
  if (cents <= 3) {
    return { message: 'Afinado', direction: 'ok' };
  }
  if (cents < 15) {
    return { message: 'Un poco alto', direction: 'high' };
  }
  return { message: 'Muy alto', direction: 'high' };
};

export const smoothValue = (previous: number, next: number, factor = 0.12): number => {
  return previous + (next - previous) * factor;
};

export const getFrequencySample = (value: string, a4 = 440): number => {
  if (isFrequencyInput(value)) {
    return Number(value.replace(/hz/i, '').trim());
  }

  const parsed = parseNoteString(value);
  const target = getTargetNote(parsed.noteName, parsed.octave, a4);
  return target.frequency;
};

export const getTargetPitch = (value: string, a4 = 440): TargetPitch => {
  const frequency = getFrequencySample(value, a4);

  if (isFrequencyInput(value)) {
    return {
      label: `${frequency.toFixed(2)} Hz`,
      frequency,
      source: 'frequency'
    };
  }

  const parsed = parseNoteString(value);
  const note = getTargetNote(parsed.noteName, parsed.octave, a4);

  return {
    label: note.fullName,
    frequency: note.frequency,
    note,
    source: 'note'
  };
};

export const generateMockFrequency = (targetFrequency: number, sensitivity: number): number => {
  const amplitude = 20 - sensitivity * 15;
  const jitter = (Math.random() - 0.5) * amplitude;
  return Math.max(20, targetFrequency + jitter);
};
