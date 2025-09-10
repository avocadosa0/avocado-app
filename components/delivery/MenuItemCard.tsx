import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { MenuItem } from '@/types/delivery';
import { AvocadoColors } from '@/constants/delivery/colors';

interface MenuItemCardProps {
  item: MenuItem;
  onPress: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuItemCard({ item, onPress, onAddToCart }: MenuItemCardProps) {
  return (
    <TouchableOpacity onPress={() => onPress(item)} style={styles.container}>
      <ThemedView style={styles.card}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image }} style={styles.image} />
          {!item.isAvailable && (
            <View style={styles.unavailableOverlay}>
              <ThemedText style={styles.unavailableText}>No disponible</ThemedText>
            </View>
          )}
        </View>
        
        <View style={styles.content}>
          <ThemedText type="subtitle" style={styles.name}>
            {item.name}
          </ThemedText>
          
          <ThemedText style={styles.description} numberOfLines={2}>
            {item.description}
          </ThemedText>
          
          <View style={styles.footer}>
            <ThemedText style={styles.price}>
              ${item.price.toFixed(2)}
            </ThemedText>
            
            <TouchableOpacity
              style={[
                styles.addButton,
                !item.isAvailable && styles.addButtonDisabled
              ]}
              onPress={() => onAddToCart(item)}
              disabled={!item.isAvailable}
            >
              <ThemedText style={[
                styles.addButtonText,
                !item.isAvailable && styles.addButtonTextDisabled
              ]}>
                +
              </ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  card: {
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  imageContainer: {
    position: 'relative',
    height: 120,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  unavailableOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableText: {
    color: AvocadoColors.text.light,
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: AvocadoColors.text.secondary,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: AvocadoColors.primary.green,
  },
  addButton: {
    backgroundColor: AvocadoColors.primary.green,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: AvocadoColors.neutral.gray,
  },
  addButtonText: {
    color: AvocadoColors.text.light,
    fontSize: 18,
    fontWeight: 'bold',
  },
  addButtonTextDisabled: {
    color: AvocadoColors.neutral.lightGray,
  },
});
