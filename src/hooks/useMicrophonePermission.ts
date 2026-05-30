import { useEffect, useState } from 'react';
import { Audio } from 'expo-av';

export const useMicrophonePermission = () => {
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [permissionChecked, setPermissionChecked] = useState(false);

  useEffect(() => {
    const requestPermission = async () => {
      const result = await Audio.requestPermissionsAsync();
      setPermissionGranted(result.granted || false);
      setPermissionChecked(true);
    };
    requestPermission();
  }, []);

  const askPermission = async () => {
    const result = await Audio.requestPermissionsAsync();
    setPermissionGranted(result.granted || false);
    setPermissionChecked(true);
    return result.granted || false;
  };

  return { permissionGranted, permissionChecked, askPermission };
};
