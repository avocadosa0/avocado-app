import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { AvocadoColors } from '@/constants/delivery/colors';
import { useCart } from '@/contexts/CartContext';
import { router } from 'expo-router';
import React from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View
} from 'react-native';

export default function CartScreen() {
  const { state, removeItem, updateQuantity, getTotalItems, getTotalPrice, clearCart } = useCart();

  const handleCheckout = async () => {
    if (state.items.length === 0) {
      Alert.alert('Carrito vacío', 'Agrega algunos productos antes de continuar');
      return;
    }
    
    try {
      // Crear la orden en el backend
      const orderData = {
        userId: 'temp-user-id', // En producción, usar el ID real del usuario
        restaurantId: state.restaurantId,
        items: state.items.map(item => ({
          itemId: item.menuItem.id,
          name: item.menuItem.name,
          price: item.menuItem.price,
          quantity: item.quantity
        })),
        totalAmount: getTotalPrice() + 25, // +25 por costo de entrega
        deliveryAddress: {
          name: 'Dirección de prueba',
          address: 'Calle de prueba 123',
          coordinates: { lat: 19.4326, lng: -99.1332 },
          instructions: 'Entregar en la puerta'
        }
      };

      // Aquí iría la llamada al backend para crear la orden
      console.log('Creando orden:', orderData);
      
      // Navegar al checkout
      router.push('/checkout');
    } catch (error) {
      console.error('Error creando orden:', error);
      Alert.alert('Error', 'No se pudo procesar la orden. Inténtalo de nuevo.');
    }
  };

  const handleClearCart = () => {
    Alert.alert(
      'Limpiar carrito',
      '¿Estás seguro de que quieres eliminar todos los productos del carrito?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Limpiar', 
          style: 'destructive', 
          onPress: () => {
            clearCart();
            Alert.alert('Carrito limpiado', 'Todos los productos han sido eliminados del carrito');
          }
        },
      ]
    );
  };

  if (state.items.length === 0) {
    return (
      <ThemedView style={styles.emptyContainer}>
        <IconSymbol name="cart" size={80} color={AvocadoColors.text.secondary} />
        <ThemedText type="title" style={styles.emptyTitle}>
          Tu carrito está vacío
        </ThemedText>
        <ThemedText style={styles.emptySubtitle}>
          Agrega algunos productos deliciosos para comenzar
        </ThemedText>
        <Pressable
          style={styles.exploreButton}
          onPress={() => router.push('/(tabs)/restaurant')}
        >
          <ThemedText style={styles.exploreButtonText}>Explorar restaurantes</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <View style={styles.container}>
      <ThemedView style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <IconSymbol name="chevron.left" size={24} color={AvocadoColors.primary} />
        </Pressable>
        <ThemedText type="title" style={styles.title}>
          Carrito de compras
        </ThemedText>
        <View style={styles.headerSpacer} />
        {state.restaurantName && (
          <ThemedText style={styles.restaurantName}>
            🍽️ {state.restaurantName}
          </ThemedText>
        )}
      </ThemedView>
      
      <ScrollView style={styles.content}>


        <View style={styles.itemsList}>
          {state.items.map((item) => (
            <ThemedView key={item.id} style={styles.cartItem}>
              <Image source={{ uri: item.menuItem.image }} style={styles.itemImage} />
              
              <View style={styles.itemDetails}>
                <ThemedText style={styles.itemName}>{item.menuItem.name}</ThemedText>
                <ThemedText style={styles.itemDescription}>
                  {item.menuItem.description}
                </ThemedText>
                <ThemedText style={styles.itemPrice}>
                  ${item.menuItem.price.toFixed(2)} c/u
                </ThemedText>
              </View>

              <View style={styles.itemControls}>
                <View style={styles.quantityControls}>
                  <Pressable
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <ThemedText style={styles.quantityButtonText}>-</ThemedText>
                  </Pressable>
                  
                  <ThemedText style={styles.quantity}>{item.quantity}</ThemedText>
                  
                  <Pressable
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <ThemedText style={styles.quantityButtonText}>+</ThemedText>
                  </Pressable>
                </View>

                <Pressable
                  style={styles.removeButton}
                  onPress={() => removeItem(item.id)}
                >
                  <IconSymbol name="trash" size={16} color="#ff4444" />
                </Pressable>
              </View>
            </ThemedView>
          ))}
        </View>

        <ThemedView style={styles.summary}>
          <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Subtotal ({getTotalItems()} items)</ThemedText>
            <ThemedText style={styles.summaryValue}>
              ${getTotalPrice().toFixed(2)}
            </ThemedText>
          </View>
          
          <View style={styles.summaryRow}>
            <ThemedText style={styles.summaryLabel}>Costo de entrega</ThemedText>
            <ThemedText style={styles.summaryValue}>$25.00</ThemedText>
          </View>
          
          <View style={[styles.summaryRow, styles.totalRow]}>
            <ThemedText style={styles.totalLabel}>Total</ThemedText>
            <ThemedText style={styles.totalValue}>
              ${(getTotalPrice() + 25).toFixed(2)}
            </ThemedText>
          </View>
        </ThemedView>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.clearButton} onPress={handleClearCart}>
          <ThemedText style={styles.clearButtonText}>Limpiar carrito</ThemedText>
        </Pressable>
        
        <Pressable style={styles.checkoutButton} onPress={handleCheckout}>
          <ThemedText style={styles.checkoutButtonText}>
            Proceder al pago (${(getTotalPrice() + 25).toFixed(2)})
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#fff',
  },
  emptyTitle: {
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    textAlign: 'center',
    color: AvocadoColors.text.secondary,
    marginBottom: 24,
  },
  exploreButton: {
    backgroundColor: AvocadoColors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  exploreButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  title: {
    flex: 1,
    marginBottom: 4,
  },
  headerSpacer: {
    width: 40, // Espacio para balancear el diseño
  },
  restaurantName: {
    color: AvocadoColors.text.secondary,
    fontSize: 14,
  },
  itemsList: {
    padding: 16,
  },
  cartItem: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 12,
    color: AvocadoColors.text.secondary,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: AvocadoColors.primary,
  },
  itemControls: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: AvocadoColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  quantity: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: '600',
  },
  removeButton: {
    padding: 8,
  },
  summary: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: AvocadoColors.text.secondary,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingTop: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '600',
    color: AvocadoColors.primary,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    backgroundColor: '#fff',
  },
  clearButton: {
    flex: 1,
    paddingVertical: 12,
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff4444',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#ff4444',
    fontWeight: '600',
  },
  checkoutButton: {
    flex: 2,
    paddingVertical: 12,
    marginLeft: 8,
    borderRadius: 8,
    backgroundColor: AvocadoColors.primary,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
