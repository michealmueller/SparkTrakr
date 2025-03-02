import React, { useEffect } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';

import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

import {
  getTrackingPermissionsAsync,
  PermissionStatus,
  requestTrackingPermissionsAsync,
} from 'expo-tracking-transparency';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    Abel: require('../assets/fonts/Abel.ttf'),
  });
  const [consent, setConsent] = React.useState(null);
  
  useEffect(() => {
    checkConsent();
  }, []);

  const checkConsent = async () => {
    // Check if consent is already given
    const consentGiven = await AsyncStorage.getItem('userConsent');
    if (consentGiven) {
      setConsent(true);
    } else {
      requestConsent();
    }
  };

  const requestConsent = () => {
    Alert.alert(
      'Ads Consent',
      'We use ads to support our app. Do you consent to personalized ads?',
      [
        { text: 'No', onPress: () => setConsent(false) },
        { text: 'Yes', onPress: () => setConsent(true) },
      ],
      { cancelable: false }
    );
  };

  useEffect(() => {
    if (consent !== null) {
      AsyncStorage.setItem('userConsent', JSON.stringify(consent));
    }
  }, [consent]);

  useEffect(() => {
    if (loaded) {
      // // get ads concent
      // const { status } = await getTrackingPermissionsAsync();
      // if (status === PermissionStatus.UNDETERMINED) {
      //   await requestTrackingPermissionsAsync();
      // }

      // const adapterStatuses = await mobileAds().initialize();
      
      // AdsConsent.getAdsConsent();
      //   .then(startGoogleMobileAdsSDK)
      //   .catch((error) => {
      //     console.error('Failed to get ads consent:', error);
      //     alert('Failed to get ads consent');
      //   });

      //   // This sample attempts to load ads using consent obtained in the previous session.
      //   // We intentionally use .then() chaining (instead of await) to ensure parallel execution.
      //   startGoogleMobileAdsSDK();

      // Hide the splash screen
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  async function startGoogleMobileAdsSDK() {
    const {canRequestAds} = await AdsConsent.getConsentInfo();
    if (!canRequestAds || isMobileAdsStartCalledRef.current) {
      return;
    }
  
    isMobileAdsStartCalledRef.current = true;
  
    // (Optional, iOS) Handle Apple's App Tracking Transparency manually.
    const gdprApplies = await AdsConsent.getGdprApplies();
    const hasConsentForPurposeOne = gdprApplies && (await AdsConsent.getPurposeConsents()).startsWith("1");
    if (!gdprApplies || hasConsentForPurposeOne) {
      // Request ATT...
    }
  
    // Initialize the Google Mobile Ads SDK.
    await mobileAds().initialize();
  
    // Request an ad...
  }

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
