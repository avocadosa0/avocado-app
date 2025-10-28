import { ThemedText } from '@/components/ThemedText';
import { AvocadoColors } from '@/constants/delivery/colors';
import { useCart } from '@/contexts/CartContext';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

export default function CartFloatingButton() {
  const { getTotalItems, getTotalPrice } = useCart();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  console.log('CartFloatingButton - totalItems:', totalItems, 'totalPrice:', totalPrice);

  if (totalItems === 0) {
    return null;
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed
      ]}
      onPress={() => router.push('/cart')}
    >
      <View style={styles.content}>
        <ThemedText style={styles.cartIcon}>🛒</ThemedText>
        <ThemedText style={styles.itemCount}>{totalItems}</ThemedText>
        <ThemedText style={styles.totalPrice}>
          ${(totalPrice + 25).toFixed(2)}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    right: 16,
    backgroundColor: AvocadoColors.primary.green,
    borderRadius: 25,
    elevation: 8,
    shadowColor: AvocadoColors.primary.green,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    zIndex: 1000,
    borderWidth: 1,
    borderColor: AvocadoColors.primary.lightGreen,
    minWidth: 120,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  cartIcon: {
    fontSize: 16,
  },
  itemCount: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  totalPrice: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  pressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.9,
  },
});
