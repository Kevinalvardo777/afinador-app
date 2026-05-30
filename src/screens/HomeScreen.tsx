import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { colors, spacing, borderRadius } from '../constants/theme';
import { INSTRUMENTS } from '../constants/tunings';
import { useAppContext } from '../store/AppProvider';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { selectedInstrument, setInstrument, selectedTuning } = useAppContext();

  return (
    <ScreenContainer>
      <Text style={styles.title}>Guitar Tune Pro</Text>
      <Text style={styles.subtitle}>Afinador profesional para guitarra, bajo y cuerdas avanzadas.</Text>

      <Text style={styles.sectionTitle}>Instrumento</Text>
      <FlatList
        data={INSTRUMENTS}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.instrumentCard, item.id === selectedInstrument.id && styles.selectedCard]}
            onPress={() => setInstrument(item.id)}
          >
            <Text style={[styles.instrumentLabel, item.id === selectedInstrument.id && styles.selectedLabel]}>{item.name}</Text>
            <Text style={styles.instrumentStrings}>{item.strings.join('  ')}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Afinación actual</Text>
        <Text style={styles.info}>{selectedTuning.name}</Text>
        <Text style={styles.infoSmall}>{selectedTuning.strings.join('  ')}</Text>
      </View>

      <PrimaryButton title="Iniciar afinador" onPress={() => navigation.navigate('Tuner')} />
      <View style={styles.buttonRow}>
        <PrimaryButton title="Afinaciones" onPress={() => navigation.navigate('Tunings')} style={styles.smallButton} />
        <PrimaryButton title="Premium" onPress={() => navigation.navigate('Premium')} style={styles.smallButtonLast} />
      </View>
      <PrimaryButton title="Ajustes" onPress={() => navigation.navigate('Settings')} style={styles.settingsButton} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    color: colors.accent,
    fontSize: 32,
    fontWeight: '900',
    marginBottom: spacing.small
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 16,
    marginBottom: spacing.large,
    maxWidth: '90%'
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.small
  },
  instrumentCard: {
    backgroundColor: colors.surfaceElevated,
    padding: spacing.medium,
    borderRadius: borderRadius.card,
    marginRight: spacing.small,
    minWidth: 160,
    borderWidth: 1,
    borderColor: colors.border
  },
  selectedCard: {
    borderColor: colors.accent
  },
  instrumentLabel: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700'
  },
  selectedLabel: {
    color: colors.accent
  },
  instrumentStrings: {
    color: colors.textSecondary,
    marginTop: 8,
    fontSize: 12
  },
  section: {
    marginVertical: spacing.large
  },
  info: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700'
  },
  infoSmall: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 6
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.medium
  },
  smallButton: {
    flex: 1,
    marginRight: spacing.small
  },
  smallButtonLast: {
    flex: 1
  },
  settingsButton: {
    marginTop: spacing.medium
  }
});

export default HomeScreen;
