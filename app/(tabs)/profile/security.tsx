import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SecurityScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Seguridad</Text>
      <Text style={styles.text}>Administra tu cuenta y contraseña.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  text: { fontSize: 14, color: '#374151' },
});
