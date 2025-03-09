import React, { useEffect } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { AdsConsent } from 'react-native-google-mobile-ads';

import 'react-native-reanimated';
import { Alert } from 'react-native';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

console.log('Logging splash screen initialization');

export default function RootLayout() {
  const colorScheme = useColorScheme();
  
  const [loaded] = useFonts({
    Abel: require('../assets/fonts/Abel.ttf'),
  });

  React.useEffect(() => {
    if (loaded) {
      // Hide the splash screen
      SplashScreen.hideAsync();

      checkAdsConsent();
    }
  }, [loaded]);

  const checkAdsConsent = async () => {

    const info = await AdsConsent.gatherConsent({
      tagForUnderAgeOfConsent: false,
      testDeviceIdentifiers: ['EMULATOR'],
    });
    
    console.log('Ads Consent Info:', info);
    // Alert.alert(
    //   'Ads Consent',
    //   'Do you consent to personalized ads?',
    //   [
    //     {
    //       text: 'I Do Not Consent',
    //       onPress: () => {
    //         console.log('User did not consent to personalized ads');
    //       },
    //       style: 'cancel',
    //     },
    //     { text: 'I Consent',
    //       onPress: () => {
    //         console.log('User consented to personalized ads');
    //       },
        
    //     },
    //   ],
    //   { cancelable: false }
    // );
  };

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}