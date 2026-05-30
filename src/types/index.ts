export type LanguageOption = 'es' | 'en';

export type NoteInfo = {
  name: string;
  octave: number;
  frequency: number;
  cents: number;
  fullName: string;
};

export type TargetPitch = {
  label: string;
  frequency: number;
  note?: NoteInfo;
  source: 'note' | 'frequency';
};

export type TuningPreset = {
  id: string;
  name: string;
  strings: string[];
  description: string;
  isPremium?: boolean;
};

export type InstrumentOption = {
  id: string;
  name: string;
  strings: string[];
  defaultTuning: string;
};

export type PreferenceState = {
  themeMode: 'dark' | 'light';
  sensitivity: number;
  calibrationA4: number;
  language: LanguageOption;
};

export type AppState = {
  selectedInstrument: InstrumentOption;
  selectedTuning: TuningPreset;
  customTunings: TuningPreset[];
  preferences: PreferenceState;
  isPremium: boolean;
};

export type AppContextType = AppState & {
  setInstrument: (instrumentId: string) => void;
  setTuning: (tuningId: string) => void;
  toggleTheme: () => void;
  setSensitivity: (value: number) => void;
  setCalibrationA4: (value: number) => void;
  setLanguage: (language: LanguageOption) => void;
  addCustomTuning: (tuning: TuningPreset) => void;
  unlockPremium: () => void;
};

export type PitchState = {
  currentFrequency: number;
  detectedNote: NoteInfo;
  targetPitch: TargetPitch;
  centsDifference: number;
  statusMessage: string;
  isTuned: boolean;
  wrongDirection: 'low' | 'high' | 'ok';
};
