/**
 * Servicio de audio con utilidades para detección de pitch.
 *
 * Nota Expo:
 * Expo Go permite solicitar permiso y grabar con expo-av, pero no expone audio PCM
 * en tiempo real para analizar frecuencia. Para producción usa un development build
 * con expo-dev-client y conecta un módulo nativo/JSI que entregue buffers Float32Array.
 */

export const estimatePitchFromSamples = (samples: Float32Array, sampleRate: number): number => {
  const size = samples.length;
  let bestOffset = -1;
  let bestCorrelation = 0;
  const rms = Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / size);

  if (rms < 0.01) {
    return 0;
  }

  let lastCorrelation = 1;
  for (let offset = 8; offset < Math.min(1024, size / 2); offset += 1) {
    let correlation = 0;
    for (let i = 0; i < size - offset; i += 1) {
      correlation += Math.abs(samples[i] - samples[i + offset]);
    }
    correlation = 1 - correlation / (size - offset);
    if (correlation > bestCorrelation && correlation > lastCorrelation) {
      bestCorrelation = correlation;
      bestOffset = offset;
    }
    lastCorrelation = correlation;
  }

  if (bestOffset > 0 && bestCorrelation > 0.75) {
    return sampleRate / bestOffset;
  }

  return 0;
};

export const getSampleFrequency = async (): Promise<number> => {
  // TODO: Reemplazar por lectura de buffer de audio real cuando se integre el módulo nativo.
  return 440;
};
