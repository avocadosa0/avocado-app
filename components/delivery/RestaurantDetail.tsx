import MenuItemCard from '@/components/delivery/MenuItemCard';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { AvocadoColors } from '@/constants/delivery/colors';
import { mockRestaurants } from '@/constants/delivery/mockRestaurants';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';

export default function RestaurantDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const restaurant = mockRestaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>No se encontró el restaurante.</ThemedText>
      </ThemedView>
    );
  }

  const handleAddToCart = (item: any) => {
    console.log('Agregado al carrito:', item.name);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: restaurant.image }} style={styles.image} />

      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.name}>
          {restaurant.name}
        </ThemedText>

        <ThemedText style={styles.description}>{restaurant.description}</ThemedText>

        <View style={styles.infoRow}>
          <ThemedText>⭐ {restaurant.rating}</ThemedText>
          <ThemedText>🚚 {restaurant.deliveryTime}</ThemedText>
          <ThemedText>${restaurant.deliveryFee} entrega</ThemedText>
        </View>

        <ThemedText type="subtitle" style={styles.menuTitle}>Menú</ThemedText>

        {restaurant.menu.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onPress={() => {}}
            onAddToCart={handleAddToCart}
          />
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: 200, resizeMode: 'cover' },
  content: { padding: 16 },
  name: { marginBottom: 8 },
  description: { color: AvocadoColors.text.secondary, marginBottom: 12 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  menuTitle: { marginBottom: 10 },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
