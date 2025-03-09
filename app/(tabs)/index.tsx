import { Image, StyleSheet, View, FlatList } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import { useColorScheme } from '@/hooks/useColorScheme';
import AddMilageForm from '../Milage/forms/addMilageForm';
import BannerAdComponent from '@/components/ui/BannerAdComponent';
import FeatureList from '@/components/ui/FeatureList';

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
        <ThemedText style={styles.title}>Add Milage</ThemedText>
        <ThemedText style={styles.subtitle}>Welcome to SparkTrakr!</ThemedText>
        <ThemedText style={styles.additionalText}>
        Future Features:
        </ThemedText>
        <FeatureList />
        <View style={styles.adContainer}>
          <BannerAdComponent />
        </View>
      </ThemedView>
      <ThemedView style={styles.containerBot}>
        <AddMilageForm />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  containerTop: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  containerBot: {
    flexDirection: 'column',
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
    padding: 6,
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subtitle: {
      fontSize: 16,
      marginBottom: 16,
  },
  adContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    width: '100%',
    marginTop: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 16,
  },
});
