import React, { useMemo } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../store/AppProvider';
import { TUNINGS } from '../constants/tunings';
import { colors, borderRadius, spacing } from '../constants/theme';
import ScreenContainer from '../components/ScreenContainer';
import PrimaryButton from '../components/PrimaryButton';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const TuningsScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { selectedTuning, setTuning, isPremium, customTunings } = useAppContext();
  const allTunings = useMemo(() => [...TUNINGS, ...customTunings], [customTunings]);

  return (
    <ScreenContainer>
      <Text style={styles.title}>Afinaciones</Text>
      <Text style={styles.subtitle}>Selecciona la afinación que quieres usar en el afinador.</Text>

      <FlatList
        data={allTunings}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => {
          const locked = item.isPremium && !isPremium;

          return (
            <TouchableOpacity
              disabled={locked}
              style={[styles.tuningCard, item.id === selectedTuning.id && styles.selectedCard, locked && styles.lockedCard]}
              onPress={() => {
                if (locked) {
                  Alert.alert('Premium requerido', 'Esta afinación está disponible en Guitar Tune Pro Premium.');
                  return;
                }
                setTuning(item.id);
              }}
            >
              <View style={styles.cardTop}>
                <View style={styles.cardText}>
                  <Text style={styles.tuningName}>{item.name}</Text>
                  <Text style={styles.tuningDescription}>{item.description}</Text>
                  <Text style={styles.tuningStrings}>{item.strings.join(' · ')}</Text>
                </View>
                {locked && <Text style={styles.lockText}>Candado</Text>}
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <View style={styles.actions}>
        <PrimaryButton title="Crear personalizada" onPress={() => navigation.navigate('CustomTuning')} style={styles.actionButton} />
        <PrimaryButton title="Volver" onPress={() => navigation.goBack()} style={styles.actionButtonLast} />
      </View>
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
  tuningCard: {
    backgroundColor: colors.surfaceElevated,
    padding: spacing.medium,
    borderRadius: borderRadius.card,
    marginBottom: spacing.small,
    borderWidth: 1,
    borderColor: colors.border
  },
  selectedCard: {
    borderColor: colors.accent
  },
  lockedCard: {
    opacity: 0.65
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  cardText: {
    flex: 1
  },
  tuningName: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700'
  },
  tuningDescription: {
    color: colors.textSecondary,
    marginTop: 6
  },
  tuningStrings: {
    color: colors.textSecondary,
    marginTop: 6,
    fontSize: 13
  },
  lockText: {
    color: colors.accent,
    fontWeight: '700',
    marginLeft: spacing.small
  },
  actions: {
    flexDirection: 'row',
    marginTop: spacing.large
  },
  actionButton: {
    flex: 1,
    marginRight: spacing.small
  },
  actionButtonLast: {
    flex: 1
  }
});

export default TuningsScreen;
