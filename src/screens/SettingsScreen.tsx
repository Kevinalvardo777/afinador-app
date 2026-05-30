import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { colors, spacing } from '../constants/theme';
import ScreenContainer from '../components/ScreenContainer';
import PrimaryButton from '../components/PrimaryButton';
import { useAppContext } from '../store/AppProvider';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const SettingsScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { preferences, toggleTheme, setSensitivity, setCalibrationA4, setLanguage } = useAppContext();

  return (
    <ScreenContainer>
      <Text style={styles.title}>Ajustes</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Modo oscuro</Text>
        <Switch value={preferences.themeMode === 'dark'} onValueChange={toggleTheme} thumbColor={colors.accent} trackColor={{ false: '#4a4f5b', true: '#1f8f59' }} />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Sensibilidad del micrófono</Text>
        <Text style={styles.value}>{Math.round(preferences.sensitivity * 100)}%</Text>
        <Slider
          value={preferences.sensitivity}
          minimumValue={0.1}
          maximumValue={1}
          step={0.05}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          onValueChange={setSensitivity}
          style={styles.slider}
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Calibración A4</Text>
        <Text style={styles.value}>{preferences.calibrationA4} Hz</Text>
        <Slider
          value={preferences.calibrationA4}
          minimumValue={432}
          maximumValue={445}
          step={1}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          onValueChange={setCalibrationA4}
          style={styles.slider}
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Idioma</Text>
        <View style={styles.languageRow}>
          <PrimaryButton title="Español" onPress={() => setLanguage('es')} style={preferences.language === 'es' ? styles.selectedLang : styles.langButton} />
          <PrimaryButton title="English" onPress={() => setLanguage('en')} style={preferences.language === 'en' ? styles.selectedLangLast : styles.langButtonLast} />
        </View>
      </View>
      <PrimaryButton title="Volver" onPress={() => navigation.goBack()} style={styles.backButton} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    color: colors.accent,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: spacing.large
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.large
  },
  label: {
    color: colors.textSecondary,
    fontSize: 16,
    marginBottom: 10
  },
  field: {
    marginBottom: spacing.large
  },
  value: {
    color: colors.textPrimary,
    fontSize: 16,
    marginBottom: spacing.small
  },
  slider: {
    width: '100%',
    height: 40
  },
  languageRow: {
    flexDirection: 'row'
  },
  langButton: {
    flex: 1,
    marginRight: spacing.small,
    opacity: 0.55
  },
  langButtonLast: {
    flex: 1,
    opacity: 0.55
  },
  selectedLang: {
    flex: 1,
    marginRight: spacing.small,
    opacity: 1
  },
  selectedLangLast: {
    flex: 1,
    opacity: 1
  },
  backButton: {
    marginTop: spacing.large
  }
});

export default SettingsScreen;
