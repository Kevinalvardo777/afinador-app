import { useAppContext } from '../store/AppProvider';

export const usePreferences = () => {
  const { preferences, toggleTheme, setSensitivity, setCalibrationA4, setLanguage } = useAppContext();
  return { preferences, toggleTheme, setSensitivity, setCalibrationA4, setLanguage };
};
