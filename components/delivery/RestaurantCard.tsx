import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Restaurant } from '@/types/delivery';
import { AvocadoColors } from '@/constants/delivery/colors';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: (restaurant: Restaurant) => void;
}

export default function RestaurantCard({ restaurant, onPress }: RestaurantCardProps) {
  return (
    <TouchableOpacity onPress={() => onPress(restaurant)} style={styles.container}>
      <ThemedView style={styles.card}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: restaurant.image }} style={styles.image} />
          <View style={styles.statusBadge}>
            <ThemedText style={styles.statusText}>
              {restaurant.isOpen ? 'Abierto' : 'Cerrado'}
            </ThemedText>
          </View>
        </View>
        
        <View style={styles.content}>
          <ThemedText type="subtitle" style={styles.name}>
            {restaurant.name}
          </ThemedText>
          
          <ThemedText style={styles.description} numberOfLines={2}>
            {restaurant.description}
          </ThemedText>
          
          <View style={styles.details}>
            <View style={styles.rating}>
              <ThemedText style={styles.ratingText}>⭐ {restaurant.rating}</ThemedText>
            </View>
            
            <View style={styles.deliveryInfo}>
              <ThemedText style={styles.deliveryText}>
                🚚 {restaurant.deliveryTime}
              </ThemedText>
              <ThemedText style={styles.feeText}>
                ${restaurant.deliveryFee} entrega
              </ThemedText>
            </View>
          </View>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageContainer: {
    position: 'relative',
    height: 150,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  statusBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: AvocadoColors.status.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: AvocadoColors.text.light,
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: AvocadoColors.text.secondary,
    marginBottom: 8,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
  },
  deliveryInfo: {
    alignItems: 'flex-end',
  },
  deliveryText: {
    fontSize: 12,
    color: AvocadoColors.text.secondary,
  },
  feeText: {
    fontSize: 12,
    color: AvocadoColors.text.secondary,
  },
});
