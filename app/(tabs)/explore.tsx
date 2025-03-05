import { StyleSheet, Image } from 'react-native';
import React from 'react';
import { DataTable } from 'react-native-paper';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import useMilageStore from '@/app/Milage/store/MilageStore';
import useVehicleStore from '@/app/Milage/store/VehicleStore';

export default function TabTwoScreen() {
  const colorLogo = require('@/assets/images/sparktrakr/logo-color_nopadding.png');
  const milages = useMilageStore((state) => state.milages);
  const vehicles = useVehicleStore((state) => state.vehicles);

  const renderMilageRow = (milage) => {
    const vehicle = vehicles.find(vehicle => vehicle.id === milage.vehicleId);
    return (
      <DataTable.Row key={milage.id}>
        <DataTable.Cell>{milage.date}</DataTable.Cell>
        <DataTable.Cell>{milage.startMilage}</DataTable.Cell>
        <DataTable.Cell>{milage.endMilage}</DataTable.Cell>
        <DataTable.Cell>{milage.endMilage - milage.startMilage}</DataTable.Cell>
        <DataTable.Cell>{milage.fuelEfficiency}</DataTable.Cell>
        <DataTable.Cell>{vehicle ? vehicle.name : 'Unknown'}</DataTable.Cell>
      </DataTable.Row>
    );
  };

  const renderVehicleRow = (vehicle) => {
    return (
      <DataTable.Row key={vehicle.id}>
        <DataTable.Cell>{vehicle.name}</DataTable.Cell>
        <DataTable.Cell>{vehicle.mileage}</DataTable.Cell>
        <DataTable.Cell>{vehicle.year ?? 'N/A'}</DataTable.Cell>
        <DataTable.Cell>{vehicle.fuelType ?? 'N/A'}</DataTable.Cell>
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
        {milages.length === 0 ? (
          <ThemedText>No milages found</ThemedText>
        ) : (
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Date</DataTable.Title>
              <DataTable.Title>Start Milage</DataTable.Title>
              <DataTable.Title>End Milage</DataTable.Title>
              <DataTable.Title>Distance</DataTable.Title>
              <DataTable.Title>Fuel Efficiency</DataTable.Title>
              <DataTable.Title>Vehicle Name</DataTable.Title>
            </DataTable.Header>
            {milages.map(renderMilageRow)}
          </DataTable>
        )}
      </ThemedView>
      
      <ThemedView style={styles.containerBot}>
        <ThemedText type="defaultSemiBold">Vehicles</ThemedText>
        {vehicles.length === 0 ? (
          <ThemedText>No vehicles found</ThemedText>
        ) : (
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Name</DataTable.Title>
              <DataTable.Title>Mileage</DataTable.Title>
              <DataTable.Title>Year</DataTable.Title>
              <DataTable.Title>Fuel Type</DataTable.Title>
            </DataTable.Header>
            {vehicles.map(renderVehicleRow)}
          </DataTable>
        )}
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