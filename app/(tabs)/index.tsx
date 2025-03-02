import { Image, StyleSheet, Platform } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import { useColorScheme } from '@/hooks/useColorScheme';
import MilageScreen from '@/app/Milage';
import AddMilageForm from '../Milage/forms/addMilageForm';


export default function HomeScreen() {
  const colorLogo = require('@/assets/images/sparktrakr/logo-color_nopadding.png');
  const colorScheme = useColorScheme();
  
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#853538', dark: '#853538' }}
      headerImage={
        <Image
          source={colorLogo}
          style={styles.logo}
          resizeMode="center"
        />
      }>
      <ThemedView style={styles.containerTop}>
        <MilageScreen />
      </ThemedView>
      <ThemedView style={styles.containerBot}>
        <AddMilageForm />
      </ThemedView>
      <ThemedView>
        {/* Additional content can be added here if needed */}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  containerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  containerBot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    padding: 16,
    width: 275,
    height: 275,
    alignSelf: 'center',
  },
  additionalContent: {
    padding: 10,

  },
  additionalText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
  },
});
