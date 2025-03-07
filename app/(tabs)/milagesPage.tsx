import { StyleSheet, Image } from 'react-native';
import React, { useEffect } from 'react';
import { DataTable } from 'react-native-paper';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import ParallaxScrollView from '@/components/ParallaxScrollView';

import useMilageStore from '@/app/Milage/store/MilageStore';
import Milage from '../Milage/Milages';

export default function MilagesPage() {
  const colorLogo = require('@/assets/images/sparktrakr/logo-color_nopadding.png');
  const milages = Milage.getAllMilages();
  const count = Milage.countMilages();
  console.log('Milages count:', count);

  useEffect(() => {
    // Load milages or handle necessary updates
    console.log('Loading milages...');
  }, []);

  const renderMilageRow = (milage: Milage) => {
    return (
      <DataTable.Row key={milage.id}>
        <DataTable.Cell>{milage.date}</DataTable.Cell>
        <DataTable.Cell>{milage.startMilage}</DataTable.Cell>
        <DataTable.Cell>{milage.endMilage}</DataTable.Cell>
        <DataTable.Cell>{milage.endMilage - milage.startMilage}</DataTable.Cell>
      </DataTable.Row>
    );
  };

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
        <ThemedText type="defaultSemiBold">Milages</ThemedText>
        {count === 0 ? (
          <ThemedText>No milages found</ThemedText>
        ) : (
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Date</DataTable.Title>
              <DataTable.Title>Start Milage</DataTable.Title>
              <DataTable.Title>End Milage</DataTable.Title>
              <DataTable.Title>Distance</DataTable.Title>
            </DataTable.Header>
            {milages.map(renderMilageRow)}
          </DataTable>
        )}
      </ThemedView>
      
      <ThemedView style={styles.containerBot}>
        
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