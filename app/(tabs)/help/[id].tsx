import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { FAQ } from './index';

export default function HelpDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = FAQ.find((x) => x.id === id);

  if (!item) {
    return <ScrollView style={styles.container}><Text style={styles.text}>No se encontró la pregunta.</Text></ScrollView>;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>{item.q}</Text>
      <Text style={styles.text}>{item.a}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  text: { fontSize: 14, color: '#374151' },
});
