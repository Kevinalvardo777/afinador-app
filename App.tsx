import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './src/store/AppProvider';
import HomeScreen from './src/screens/HomeScreen';
import TunerScreen from './src/screens/TunerScreen';
import TuningsScreen from './src/screens/TuningsScreen';
import CustomTuningScreen from './src/screens/CustomTuningScreen';
import PremiumScreen from './src/screens/PremiumScreen';
import SettingsScreen from './src/screens/SettingsScreen';

export type RootStackParamList = {
  Home: undefined;
  Tuner: undefined;
  Tunings: undefined;
  CustomTuning: undefined;
  Premium: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Tuner" component={TunerScreen} />
          <Stack.Screen name="Tunings" component={TuningsScreen} />
          <Stack.Screen name="CustomTuning" component={CustomTuningScreen} />
          <Stack.Screen name="Premium" component={PremiumScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </AppProvider>
  );
}
