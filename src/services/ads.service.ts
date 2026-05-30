export const shouldShowAds = (isPremium: boolean): boolean => {
  return !isPremium;
};

export const loadBannerAd = async (): Promise<void> => {
  // TODO: Integrar Google AdMob con un ID real.
  // En Expo, usar expo-dev-client y un build personalizado para AdMob nativo.
};

export const recordAdDisplay = (): void => {
  // TODO: Agregar lógica de medición de anuncios.
};
