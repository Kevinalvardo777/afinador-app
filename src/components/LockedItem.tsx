import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, borderRadius, spacing } from '../constants/theme';

const LockedItem = ({ label }: { label: string }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{label}</Text>
    <Text style={styles.lock}>Premium</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.card,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.medium,
    marginBottom: spacing.small
  },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700'
  },
  lock: {
    color: colors.accent,
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600'
  }
});

export default LockedItem;
