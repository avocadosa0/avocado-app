import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const FAQ = [
  { id: 'registro', q: '¿Cómo me registro?', a: 'Ve a la sección de registro y sigue los pasos.' },
  { id: 'pago', q: '¿Cómo puedo pagar mi pedido?', a: 'Aceptamos tarjetas y otros métodos.' },
  { id: 'direccion', q: 'No puedo encontrar mi dirección', a: 'Intenta escribir con referencias o usa el mapa.' },
];

export default function HelpIndex() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {FAQ.map((item) => (
        <Link key={item.id} href={`/(tabs)/help/${item.id}`} asChild>
          <View style={styles.row}>
            <Text style={styles.title}>{item.q}</Text>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

export { FAQ };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingVertical: 8 },
  row: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e5e5e5', backgroundColor: '#fff' },
  title: { fontSize: 16, color: '#111' },
});
