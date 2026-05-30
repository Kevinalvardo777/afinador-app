import { getItem, setItem } from './storage.service';

const PREMIUM_STORAGE_KEY = 'mockPremiumActive';

export const isPremium = async (): Promise<boolean> => {
  // TODO: Cambiar a verificacion real con RevenueCat o compras in-app.
  const storedValue = await getItem(PREMIUM_STORAGE_KEY);
  return storedValue === 'true';
};

export const purchaseMonthly = async (): Promise<{ success: boolean; message?: string }> => {
  // TODO: Integrar RevenueCat, Google Play Billing y StoreKit.
  await setItem(PREMIUM_STORAGE_KEY, 'true');
  return { success: true, message: 'Compra simulada aceptada. Premium habilitado.' };
};

export const restorePurchases = async (): Promise<{ success: boolean; message?: string }> => {
  // TODO: Restaurar compras reales desde RevenueCat o desde la plataforma.
  await setItem(PREMIUM_STORAGE_KEY, 'true');
  return { success: true, message: 'Restauración simulada completa.' };
};
