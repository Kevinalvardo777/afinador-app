import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, borderRadius, spacing } from '../constants/theme';
import { useAppContext } from '../store/AppProvider';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import { purchaseMonthly, restorePurchases } from '../services/subscription.service';

const PremiumScreen = () => {
  const navigation = useNavigation();
  const { unlockPremium, isPremium } = useAppContext();
  const [loading, setLoading] = useState(false);

  const onPurchase = async () => {
    setLoading(true);
    const result = await purchaseMonthly();
    setLoading(false);
    if (result.success) {
      unlockPremium();
      Alert.alert('Premium activado', result.message);
    } else {
      Alert.alert('Error', result.message || 'No se pudo completar la compra.');
    }
  };

  const onRestore = async () => {
    setLoading(true);
    const result = await restorePurchases();
    setLoading(false);
    if (result.success) {
      unlockPremium();
      Alert.alert('Compras restauradas', result.message);
    } else {
      Alert.alert('Error', result.message || 'No se encontraron compras previas.');
    }
  };

  return (
    <ScreenContainer>
      <Text style={styles.title}>Premium</Text>
      <Text style={styles.subtitle}>Accede a afinaciones avanzadas, personalizadas, historial y elimina anuncios.</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Beneficios</Text>
        <Text style={styles.cardItem}>• Drop C, Drop B, DADGAD, Open D, Open C</Text>
        <Text style={styles.cardItem}>• Afinaciones personalizadas y microtonales</Text>
        <Text style={styles.cardItem}>• Historial de afinaciones</Text>
        <Text style={styles.cardItem}>• Eliminar anuncios</Text>
      </View>
      <Text style={styles.price}>$0.50 / mes</Text>
      <PrimaryButton title={isPremium ? 'Premium activo' : 'Comprar Premium'} onPress={onPurchase} disabled={isPremium || loading} />
      <PrimaryButton title="Restaurar compra" onPress={onRestore} style={styles.restoreButton} disabled={loading} />
      <PrimaryButton title="Volver" onPress={() => navigation.goBack()} style={styles.backButton} />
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
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
    marginBottom: spacing.large
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.small
  },
  cardItem: {
    color: colors.textSecondary,
    marginBottom: 8,
    lineHeight: 22
  },
  price: {
    color: colors.accent,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: spacing.medium,
    textAlign: 'center'
  },
  restoreButton: {
    marginTop: spacing.small
  },
  backButton: {
    marginTop: spacing.small
  }
});

export default PremiumScreen;
