import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius } from '../constants/theme';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

const PrimaryButton = ({ title, onPress, disabled, style }: PrimaryButtonProps) => (
  <Pressable onPress={onPress} disabled={disabled} style={[styles.button, disabled && styles.disabled, style]}>
    <Text style={styles.label}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.accent,
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: borderRadius.button,
    alignItems: 'center',
    justifyContent: 'center'
  },
  disabled: {
    opacity: 0.55
  },
  label: {
    color: colors.background,
    fontWeight: '700',
    fontSize: 16
  }
});

export default PrimaryButton;
