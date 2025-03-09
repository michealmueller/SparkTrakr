import React from 'react';
import { StyleSheet } from 'react-native';
import ThemedFlatList from '@/components/ThemedFlatList';
import { ThemedText } from '../ThemedText';
import { ThemedView } from '../ThemedView';

const data = [
  { key: '* Track your vehicle\'s fuel consumption and efficiency' },
  { key: '* Hook into Walmart API to get order information and real map information' },
  { key: '* Review all trips made on a map' },
  { key: '* More to come...' }
];

export default function FeatureList() {
  return (
    <ThemedView style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
      {data.length > 0 && (
        <>
          {data.map((item, index) => (
            <ThemedText key={index}>{item.key}</ThemedText>
          ))}
        </>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  additionalText: {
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
});