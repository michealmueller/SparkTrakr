import React from 'react';
import { FlatList, FlatListProps, StyleSheet, Text } from 'react-native';
import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedFlatListProps<T> = FlatListProps<T> & {
  data: Array<{ key: string }>;
};

function listItems({ item }: { item: { key: string } }) {
  return (
    <li>
      {item.key}
    </li>
  );
}
export default function ThemedFlatList<T>({data}: ThemedFlatListProps<T>) {
  const color = useThemeColor({ light: '#000000', dark: '#ffffff' }, 'text');

  return (
    <FlatList
      data={data}
      renderItem={listItems}
      keyExtractor={(item, index) => index.toString()}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: '#0a7ea4',
  },
});