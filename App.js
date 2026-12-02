import React from 'react';
import { useFonts, Urbanist_400Regular, Urbanist_600SemiBold, Urbanist_700Bold } from '@expo-google-fonts/urbanist';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context'; // <-- IMPORTANTE
import { StatusBar } from 'expo-status-bar'; // <-- IMPORTANTE
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [fontsLoaded] = useFonts({
    Urbanist_400Regular,
    Urbanist_600SemiBold,
    Urbanist_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FF6B00" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      {/* Forzamos que los iconos de la barra de estado sean oscuros (para fondo blanco) */}
      <StatusBar style="dark" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}