import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import MilageModel from './models/MilageModel';
import Milage from './Milages';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import BannerAdComponent from '@/components/ui/BannerAdComponent';
//import mobileAds from 'react-native-google-mobile-ads';

export default function MilageScreen() {
    const milages: MilageModel[] = Milage.getAllMilages();

  return (
  <ThemedView style={styles.container}>
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Milage Screen</ThemedText>
      <ThemedText style={styles.subtitle}>Welcome to the Milage Tracker!</ThemedText>
    </ThemedView>
    <View>
      <BannerAdComponent />
    </View>
  </ThemedView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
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
        buttonContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            marginTop: 16,
        },
});