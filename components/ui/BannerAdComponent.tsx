import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { BannerAd, BannerAdSize, AdsConsent, TestIds } from 'react-native-google-mobile-ads';
import useAdStore from '@/store/AdsStore';
import { Alert } from 'react-native';

const BannerAdComponent = () => {
  const bannerAds = useAdStore((state) => state.bannerAds);
  const setBannerAds = useAdStore((state) => state.setBannerAds);
  const startGoogleMobileAdsSDK = useAdStore((state) => state.startGoogleMobileAdsSDK);

  React.useEffect(() => {
    startSDK();
  }, [startGoogleMobileAdsSDK]);

  React.useEffect(() => {
    const fetchAds = async () => {
      // Assuming setBannerAds fetches ads and updates the store
      await setBannerAds('ca-app-pub-9420472281138527/5350946326'); // Provide the necessary argument
    };
    fetchAds();
  }, [setBannerAds]);

  const startSDK: () => Promise<void> = async () => {
    const { canRequestAds } = await AdsConsent.getConsentInfo();
      if (!canRequestAds) {
        console.log('Ads consent given?: ', canRequestAds);
        return;
      }
      // if consent is given, load the ads
      const bannerAds = __DEV__ ? TestIds.BANNER : 'ca-app-pub-9420472281138527/5350946326'; // Replace with your actual AdMob unit ID
      setBannerAds(bannerAds);
      // (Optional, iOS) Handle Apple's App Tracking Transparency manually.
        
    await startGoogleMobileAdsSDK();
  };

  return (
    <View style={styles.container}>
      {bannerAds ? (
        <BannerAd
          unitId={bannerAds}
          size={BannerAdSize.BANNER}
          requestOptions={{
            requestNonPersonalizedAdsOnly: true,
          }}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text>No Ads Available</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  placeholder: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BannerAdComponent;