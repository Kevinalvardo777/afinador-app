import { InstrumentOption, TuningPreset } from '../types';

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

export const INSTRUMENTS: InstrumentOption[] = [
  {
    id: 'guitar_standard',
    name: 'Guitarra estándar',
    strings: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
    defaultTuning: 'standard_guitar'
  },
  {
    id: 'bass_standard',
    name: 'Bajo estándar',
    strings: ['E1', 'A1', 'D2', 'G2'],
    defaultTuning: 'standard_bass'
  },
  {
    id: 'guitar_7_string',
    name: 'Guitarra 7 cuerdas',
    strings: ['B1', 'E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
    defaultTuning: 'guitar_7_standard'
  }
];

export const TUNINGS: TuningPreset[] = [
  {
    id: 'standard_guitar',
    name: 'Guitarra estándar',
    strings: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
    description: 'Afinación clásica para guitarra',
    isPremium: false
  },
  {
    id: 'standard_bass',
    name: 'Bajo estándar',
    strings: ['E1', 'A1', 'D2', 'G2'],
    description: 'Afinación clásica para bajo',
    isPremium: false
  },
  {
    id: 'guitar_7_standard',
    name: 'Guitarra 7 cuerdas',
    strings: ['B1', 'E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
    description: 'Afinación estándar para guitarra de 7 cuerdas',
    isPremium: false
  },
  {
    id: 'drop_d',
    name: 'Drop D',
    strings: ['D2', 'A2', 'D3', 'G3', 'B3', 'E4'],
    description: 'Afinación gratuita para rock y metal',
    isPremium: false
  },
  {
    id: 'half_step_down',
    name: 'Half Step Down',
    strings: ['D#2', 'G#2', 'C#3', 'F#3', 'A#3', 'D#4'],
    description: 'Medio tono abajo',
    isPremium: false
  },
  {
    id: 'open_g',
    name: 'Open G',
    strings: ['D2', 'G2', 'D3', 'G3', 'B3', 'D4'],
    description: 'Afinación abierta en Sol',
    isPremium: false
  },
  {
    id: 'drop_c',
    name: 'Drop C',
    strings: ['C2', 'G2', 'C3', 'F3', 'A3', 'D4'],
    description: 'Afinación premium Drop C',
    isPremium: true
  },
  {
    id: 'drop_b',
    name: 'Drop B',
    strings: ['B1', 'F#2', 'B2', 'E3', 'G#3', 'C#4'],
    description: 'Afinación premium Drop B',
    isPremium: true
  },
  {
    id: 'dadgad',
    name: 'DADGAD',
    strings: ['D2', 'A2', 'D3', 'G3', 'A3', 'D4'],
    description: 'Afinación modal premium',
    isPremium: true
  },
  {
    id: 'open_d',
    name: 'Open D',
    strings: ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4'],
    description: 'Afinación abierta en Re',
    isPremium: true
  },
  {
    id: 'open_c',
    name: 'Open C',
    strings: ['C2', 'G2', 'C3', 'G3', 'C4', 'E4'],
    description: 'Afinación abierta en Do',
    isPremium: true
  },
  {
    id: 'microtonal_sample',
    name: 'Microtonal 6 cuerdas',
    strings: ['82.41', '111.20', '146.83', '196.00', '246.94', '329.63'],
    description: 'Ejemplo premium por frecuencias exactas',
    isPremium: true
  }
];
