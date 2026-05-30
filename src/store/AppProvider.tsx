import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppContextType, InstrumentOption, PreferenceState, TuningPreset } from '../types';
import { INSTRUMENTS, TUNINGS } from '../constants/tunings';
import { getItem, setItem } from '../services/storage.service';
import { isPremium as checkPremium } from '../services/subscription.service';

const DEFAULT_PREFERENCES: PreferenceState = {
  themeMode: 'dark',
  sensitivity: 0.5,
  calibrationA4: 440,
  language: 'es'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [preferences, setPreferences] = useState<PreferenceState>(DEFAULT_PREFERENCES);
  const [selectedInstrument, setSelectedInstrument] = useState<InstrumentOption>(INSTRUMENTS[0]);
  const [selectedTuning, setSelectedTuning] = useState<TuningPreset>(TUNINGS[0]);
  const [customTunings, setCustomTunings] = useState<TuningPreset[]>([]);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const rawPrefs = await getItem('preferences');
      const storedPrefs = rawPrefs ? safeParse<PreferenceState>(rawPrefs, DEFAULT_PREFERENCES) : null;
      if (storedPrefs) {
        setPreferences({ ...DEFAULT_PREFERENCES, ...storedPrefs });
      }
      const premium = await checkPremium();
      setIsPremium(premium);
      const rawCustom = await getItem('customTunings');
      const storedCustom = rawCustom ? safeParse<TuningPreset[]>(rawCustom, []) : [];
      setCustomTunings(storedCustom);
    };

    loadSettings();
  }, []);

  useEffect(() => {
    setItem('preferences', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    setItem('customTunings', JSON.stringify(customTunings));
  }, [customTunings]);

  const setInstrument = (instrumentId: string) => {
    const instrument = INSTRUMENTS.find((item) => item.id === instrumentId);
    if (instrument) {
      setSelectedInstrument(instrument);
      const match = TUNINGS.find((tuning) => tuning.id === instrument.defaultTuning);
      if (match) setSelectedTuning(match);
    }
  };

  const setTuning = (tuningId: string) => {
    const tuning = TUNINGS.concat(customTunings).find((item) => item.id === tuningId);
    if (tuning) {
      setSelectedTuning(tuning);
    }
  };

  const toggleTheme = () => {
    setPreferences((prev) => ({
      ...prev,
      themeMode: prev.themeMode === 'dark' ? 'light' : 'dark'
    }));
  };

  const setSensitivity = (value: number) => {
    setPreferences((prev) => ({ ...prev, sensitivity: value }));
  };

  const setCalibrationA4 = (value: number) => {
    setPreferences((prev) => ({ ...prev, calibrationA4: value }));
  };

  const setLanguage = (language: PreferenceState['language']) => {
    setPreferences((prev) => ({ ...prev, language }));
  };

  const addCustomTuning = (tuning: TuningPreset) => {
    setCustomTunings((prev) => [...prev.filter((item) => item.id !== tuning.id), tuning]);
  };

  const unlockPremium = () => {
    setIsPremium(true);
  };

  const value: AppContextType = {
    selectedInstrument,
    selectedTuning,
    customTunings,
    preferences,
    isPremium,
    setInstrument,
    setTuning,
    toggleTheme,
    setSensitivity,
    setCalibrationA4,
    setLanguage,
    addCustomTuning,
    unlockPremium
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

const safeParse = <T,>(value: string, fallback: T): T => {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
