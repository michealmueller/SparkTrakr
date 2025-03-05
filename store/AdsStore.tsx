import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Interface representing the state and actions for the ad store.
 */
interface AdState {
  bannerAds: string;
  setBannerAds: (bannerAds: string) => void;
  startGoogleMobileAdsSDK: () => Promise<void>;
}

/**
 * Zustand store for managing ad data.
 */
const useAdStore = create<AdState>()(
  persist<AdState>(
    (set) => ({
      bannerAds: '',
      
      /**
       * Sets the banner ads in the store.
       * @param bannerAds - The banner ads to set.
       */
      setBannerAds: (bannerAds: string) => set({ bannerAds }),
      
      /**
       * Starts the Google Mobile Ads SDK.
       */
      startGoogleMobileAdsSDK: async () => {
        console.log('starting google mobile ads sdk');
      },
    }),
    {
      name: 'ad-storage', // unique name
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for persistence
    }
  )
);

export default useAdStore;




// import React from 'react';
// import { useAdStore } from '@/store/AdsStore';

// const AdComponent = () => {
//   const { bannerAds, setBannerAds, startGoogleMobileAdsSDK } = useAdStore();

//   React.useEffect(() => {
//     startGoogleMobileAdsSDK();
//   }, [startGoogleMobileAdsSDK]);

//   return (
//     <div>
//       <h1>Banner Ads</h1>
//       <p>{bannerAds}</p>
//       <button onClick={() => setBannerAds('New Banner Ad')}>Update Banner Ad</button>
//     </div>
//   );
// };

// export default AdComponent;