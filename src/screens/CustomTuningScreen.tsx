import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { colors, borderRadius, spacing } from '../constants/theme';
import { useAppContext } from '../store/AppProvider';
import { getFrequencySample } from '../utils/music';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const CustomTuningScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { isPremium, addCustomTuning, selectedInstrument } = useAppContext();
  const [name, setName] = useState('Mi afinación');
  const [stringCount, setStringCount] = useState('6');
  const [notes, setNotes] = useState('E2 A2 D3 G3 B3 E4');

  const onSave = () => {
    if (!isPremium) {
      Alert.alert('Premium requerido', 'Esta función está disponible solo para usuarios Premium.');
      navigation.navigate('Premium');
      return;
    }

    const count = Number(stringCount);
    const parsedNotes = notes
      .split(/[,\s]+/)
      .map((value) => value.trim())
      .filter(Boolean);

    if (!Number.isInteger(count) || count < 4 || count > 8) {
      Alert.alert('Formato inválido', 'Ingresa un número de cuerdas entre 4 y 8.');
      return;
    }

    if (parsedNotes.length !== count) {
      Alert.alert('Formato inválido', `Ingresa exactamente ${count} notas o frecuencias.`);
      return;
    }

    const hasInvalidValue = parsedNotes.some((value) => !Number.isFinite(getFrequencySample(value)) || getFrequencySample(value) <= 0);
    if (hasInvalidValue) {
      Alert.alert('Formato inválido', 'Usa notas como E2, F#3 o frecuencias como 82.41.');
      return;
    }

    addCustomTuning({
      id: `custom_${name.toLowerCase().replace(/[^a-z0-9]/gi, '_')}_${Date.now()}`,
      name: name.trim() || 'Afinación personalizada',
      strings: parsedNotes,
      description: `Afinación personalizada para ${selectedInstrument.name}`,
      isPremium: true
    });

    Alert.alert('Guardado', 'Tu afinación personalizada se guardó correctamente.');
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>Afinación personalizada</Text>
      <Text style={styles.subtitle}>Crea una afinación por nota o por frecuencia exacta. Requiere Premium.</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Nombre de la afinación</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nombre" placeholderTextColor="#6e7591" />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Cuerdas</Text>
        <TextInput
          style={styles.input}
          value={stringCount}
          onChangeText={setStringCount}
          keyboardType="numeric"
          placeholder="Número de cuerdas"
          placeholderTextColor="#6e7591"
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Notas o frecuencias</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={notes}
          onChangeText={setNotes}
          placeholder="E2 A2 D3 G3 B3 E4"
          placeholderTextColor="#6e7591"
          multiline
          numberOfLines={4}
        />
      </View>

      <PrimaryButton title="Guardar afinación" onPress={onSave} />
      <PrimaryButton title="Cancelar" onPress={() => navigation.goBack()} style={styles.cancelButton} />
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
  field: {
    marginBottom: spacing.medium
  },
  label: {
    color: colors.textSecondary,
    marginBottom: 8
  },
  input: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: borderRadius.input,
    color: colors.textPrimary,
    padding: 14,
    fontSize: 16
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top'
  },
  cancelButton: {
    marginTop: spacing.small
  }
});

export default CustomTuningScreen;
