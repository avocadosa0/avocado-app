import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AddressesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Direcciones</Text>
      <Text style={styles.text}>Agrega y edita tus direcciones de entrega.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  text: { fontSize: 14, color: '#374151' },
});
