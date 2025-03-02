import { StyleSheet, Image, FlatList } from 'react-native';
import React from 'react';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import useMilageStore from '@/app/Milage/store/MilageStore';
import useVehicleStore from '@/app/Milage/store/VehicleStore';

export default function TabTwoScreen() {
  const colorLogo = require('@/assets/images/sparktrakr/logo-color_nopadding.png');
  const milages = useMilageStore((state) => state.milages);
  const vehicles = useVehicleStore((state) => state.vehicles);
  
  const renderMilageItem = ({ item }) => (
    <ThemedView style={styles.milageItem}>
      <ThemedText>{`Date: ${item.date}`}</ThemedText>
      <ThemedText>{`Distance: ${item.distance}`}</ThemedText>
      <ThemedText>{`Vehicle Name: ${vehicles.getVehicleById(item.vehicleId).name}`}</ThemedText>
    </ThemedView>
  );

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
        {milages.milages.map((milage) => (
          renderMilageItem({ item: milage })
        ))}
      </ThemedView>
      
      <ThemedView style={styles.containerBot}>
        <ThemedText type="defaultSemiBold">Vehicles</ThemedText>
        <ThemedView>
          {vehicles.vehicles.map((vehicle) => (
            <ThemedText key={vehicle.id}>{vehicle.name}</ThemedText>
          ))}
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.footer}>
        <ThemedText style={styles.footerText}>This app includes example code to help you get started.</ThemedText>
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
  milageItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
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