import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BalanceScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Saldo</Text>
      <Text style={styles.text}>Consulta tu saldo e historial.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  text: { fontSize: 14, color: '#374151' },
});
