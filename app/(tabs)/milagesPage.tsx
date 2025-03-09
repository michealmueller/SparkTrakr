import { StyleSheet, Image, RefreshControl, ScrollView } from 'react-native';
import React, { useEffect } from 'react';
import { DataTable } from 'react-native-paper';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

//const AnimatedCustomScrollView = Animated.createAnimatedComponent(CustomScrollView)

import Milage from '../Milage/Milages';
import useMilageStore from '../Milage/store/MilageStore';


const MilageTable = ({ Milages }: { Milages: Milage[] }) => (
  <DataTable>
    <DataTable.Header>
      <DataTable.Title>Date</DataTable.Title>
      <DataTable.Title>Start Milage</DataTable.Title>
      <DataTable.Title>End Milage</DataTable.Title>
      <DataTable.Title>Distance</DataTable.Title>
    </DataTable.Header>
    {Milages.map((Milage) => (
      <DataTable.Row key={Milage.id}>
        <DataTable.Cell>{new Date(Milage.date).toLocaleDateString()}</DataTable.Cell>
        <DataTable.Cell>{Milage.startMilage}</DataTable.Cell>
        <DataTable.Cell>{Milage.endMilage}</DataTable.Cell>
        <DataTable.Cell>{Milage.distance}</DataTable.Cell>
      </DataTable.Row>
    ))}
  </DataTable>
);

const MilageStatistics = ({ Milages }: { Milages: Milage[] }) => (
  <ThemedView style={styles.containerBot}>
    <ThemedText type="defaultSemiBold">Total Milages: {Milages.length}</ThemedText>
    {Milages.length > 0 && (
      <ThemedText type="defaultSemiBold">
        Average Distance: {Milages.reduce((acc, Milage) => acc + Milage.distance, 0) / Milages.length}
      </ThemedText>
    )}
  </ThemedView>
);

export default function MilagesPage() {
  const colorLogo = require('@/assets/images/sparktrakr/logo-color_nopadding.png');
  const milages = Milage.getAllMilages();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#853538', dark: '#853538' }}
      headerImage={
        <Image
          source={colorLogo}
          style={styles.logo}
          resizeMode="center"
        />
      }
      >
        
      <ThemedView style={styles.containerTop}>
        
          <ThemedText type="defaultSemiBold">Milages</ThemedText>
          {!Array.isArray(milages) ? (
            <ThemedText>No Milages found</ThemedText>
          ) : (
            <MilageTable Milages={[...milages]} />
          )}
        
      </ThemedView>
      <MilageStatistics Milages={milages} />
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