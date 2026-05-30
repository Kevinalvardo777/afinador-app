import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, borderRadius } from '../constants/theme';
import { PitchState } from '../types';

const TuningMeter = ({ pitchState }: { pitchState: PitchState }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.small}>Nota detectada</Text>
      <Text style={styles.note}>{pitchState.detectedNote.fullName}</Text>
      <View style={styles.row}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Frecuencia</Text>
          <Text style={styles.detailValue}>{pitchState.currentFrequency} Hz</Text>
        </View>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Cents</Text>
          <Text style={styles.detailValue}>{pitchState.centsDifference}</Text>
        </View>
      </View>
      <Text style={styles.status}>{pitchState.statusMessage}</Text>
      <Text style={styles.target}>Objetivo: {pitchState.targetPitch.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
    marginBottom: spacing.large
  },
  small: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 6
  },
  note: {
    color: colors.accent,
    fontSize: 46,
    fontWeight: '800'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.medium
  },
  detailBox: {
    flex: 1,
    marginRight: spacing.small
  },
  detailLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 6
  },
  detailValue: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '600'
  },
  status: {
    color: colors.accent,
    fontSize: 18,
    fontWeight: '700',
    marginTop: spacing.medium,
    textAlign: 'center'
  },
  target: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: spacing.small,
    textAlign: 'center'
  }
});

export default TuningMeter;
