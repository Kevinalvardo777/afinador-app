import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../constants/theme';

const TunerGauge = ({ cents }: { cents: number }) => {
  const position = Math.max(-50, Math.min(50, cents));

  return (
    <View style={styles.gaugeContainer}>
      <View style={styles.needleTrack}>
        <View style={[styles.needle, { left: `${50 + position}%` }]} />
      </View>
      <View style={styles.legendRow}>
        <Text style={styles.legend}>-50</Text>
        <Text style={styles.legend}>0</Text>
        <Text style={styles.legend}>+50</Text>
      </View>
      <Text style={styles.tip}>Desliza la cuerda para afinar con precisión</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  gaugeContainer: {
    alignItems: 'center',
    marginBottom: spacing.large
  },
  needleTrack: {
    width: '100%',
    height: 12,
    backgroundColor: '#2b313d',
    borderRadius: 10,
    overflow: 'hidden'
  },
  needle: {
    position: 'absolute',
    top: -6,
    width: 4,
    height: 24,
    backgroundColor: colors.accent,
    borderRadius: 2
  },
  legendRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.small
  },
  legend: {
    color: colors.textSecondary,
    fontSize: 12
  },
  tip: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: spacing.small,
    textAlign: 'center'
  }
});

export default TunerGauge;
