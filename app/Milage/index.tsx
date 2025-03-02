import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import MilageModel from './models/MilageModel';
import Milage from './Milage';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function MilageScreen() {
    const milages: MilageModel[] = Milage.getAllMilages();

    const handleAddMilage = () => {
        console.log('Add Milage clicked');
    };

    const handleViewMilage = () => {
        console.log('View Milage clicked');
    };

    const handleEditMilage = () => {
        console.log('Edit Milage clicked');
    };

    const handleDeleteMilage = () => {
        console.log('Delete Milage clicked');
    };

    const getMobileAds = () => {
      mobileAds()
      .initialize()
      .then(adapterStatuses => {
        console.log('Mobile Ads initialized');
      })
      .catch(error => {
        console.error('Failed to initialize Mobile Ads:', error);
        alert('Failed to initialize Mobile Ads');
      });
    };

    React.useEffect(() => {
        getMobileAds();
    }, []);

    return (
      <ThemedView style={styles.container}>
          <ThemedView style={styles.container}>
            <ThemedText style={styles.title}>Milage Screen</ThemedText>
            <ThemedText style={styles.subtitle}>Welcome to the Milage Tracker!</ThemedText>
          </ThemedView>
          <ThemedView style={styles.buttonContainer}>
            <ThemedText>============= AD Space ===============</ThemedText>
          </ThemedView>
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