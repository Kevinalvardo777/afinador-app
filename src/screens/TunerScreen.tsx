import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../store/AppProvider';
import { getTargetPitch } from '../utils/music';
import { usePitchDetector } from '../hooks/usePitchDetector';
import { shouldShowAds } from '../services/ads.service';
import ScreenContainer from '../components/ScreenContainer';
import PrimaryButton from '../components/PrimaryButton';
import TuningMeter from '../components/TuningMeter';
import TunerGauge from '../components/TunerGauge';
import { colors, spacing, borderRadius } from '../constants/theme';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const TunerScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { selectedTuning, preferences, isPremium } = useAppContext();
  const [selectedStringIndex, setSelectedStringIndex] = useState(0);
  const tuningNote = selectedTuning.strings[selectedStringIndex] ?? selectedTuning.strings[0];
  const { pitchState, isRecording, permissionGranted, startTuner, stopTuner } = usePitchDetector({
    tuningNote,
    calibrationA4: preferences.calibrationA4,
    sensitivity: preferences.sensitivity
  });

  const targetPitch = useMemo(() => getTargetPitch(tuningNote, preferences.calibrationA4), [tuningNote, preferences.calibrationA4]);

  return (
    <ScreenContainer>
      <Text style={styles.title}>Afinador en tiempo real</Text>
      <Text style={styles.subtitle}>Selecciona la cuerda y toca para comenzar.</Text>

      <View style={styles.stringRow}>
        {selectedTuning.strings.map((stringNote, index) => (
          <TouchableOpacity
            key={`${stringNote}-${index}`}
            style={[styles.stringButton, index === selectedStringIndex && styles.stringSelected]}
            onPress={() => setSelectedStringIndex(index)}
          >
            <Text style={styles.stringLabel}>{stringNote}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statusBox}>
        <Text style={styles.statusLabel}>Objetivo</Text>
        <Text style={styles.statusValue}>{targetPitch.label}</Text>
        <Text style={styles.statusValue}>{targetPitch.frequency.toFixed(2)} Hz</Text>
      </View>

      <TunerGauge cents={pitchState.centsDifference} />
      <TuningMeter pitchState={pitchState} />

      <View style={styles.actions}>
        <PrimaryButton title={isRecording ? 'Detener' : 'Iniciar'} onPress={isRecording ? stopTuner : startTuner} />
      </View>

      {!permissionGranted && <Text style={styles.permissionText}>Necesita permiso de micrófono para escuchar el sonido.</Text>}

      {shouldShowAds(isPremium) && (
        <View style={styles.adBanner}>
          <Text style={styles.adText}>Espacio para anuncio (AdMob, banner)</Text>
        </View>
      )}

      <PrimaryButton
        title="Volver"
        onPress={() => {
          stopTuner();
          navigation.goBack();
        }}
        style={styles.backButton}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    color: colors.accent,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: spacing.small
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    marginBottom: spacing.large
  },
  stringRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.large
  },
  stringButton: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.small,
    minWidth: '30%',
    marginBottom: spacing.small,
    alignItems: 'center'
  },
  stringSelected: {
    borderColor: colors.accent
  },
  stringLabel: {
    color: colors.textPrimary,
    fontWeight: '700'
  },
  statusBox: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
    marginBottom: spacing.large,
    alignItems: 'center'
  },
  statusLabel: {
    color: colors.textSecondary,
    marginBottom: 8
  },
  statusValue: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700'
  },
  actions: {
    marginBottom: spacing.large
  },
  permissionText: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: spacing.large
  },
  adBanner: {
    backgroundColor: '#19202a',
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
    alignItems: 'center',
    marginBottom: spacing.large
  },
  adText: {
    color: colors.textSecondary
  },
  backButton: {
    marginTop: spacing.small
  }
});

export default TunerScreen;
