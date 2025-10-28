import { StripeCardForm } from '@/components/StripeCardForm';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { AvocadoColors } from '@/constants/delivery/colors';
import { useCart } from '@/contexts/CartContext';
import { paymentService } from '@/services/paymentService';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View
} from 'react-native';

export default function CheckoutScreen() {
  const { state, getTotalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'saved' | 'new'>('saved');
  const [savedMethods, setSavedMethods] = useState<any[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const userId = 'temp-user-id';
  const deliveryFee = 25;
  const total = getTotalPrice() + deliveryFee;

  useEffect(() => {
    loadSavedPaymentMethods();
  }, []);

  const loadSavedPaymentMethods = async () => {
    try {
      const response = await paymentService.getPaymentMethods(userId);
      if (response.success && response.data) {
        const methods = Array.isArray(response.data) ? response.data : response.data.data || [];
        setSavedMethods(methods);
        const defaultMethod = methods.find((m: any) => m.isDefault);
        if (defaultMethod) {
          setSelectedMethod(defaultMethod.id);
        }
      }
    } catch (error) {
      console.error('Error loading payment methods:', error);
    }
  };

  const handleCreatePaymentIntent = async () => {
    setLoading(true);
    try {
      const response = await paymentService.createPaymentIntent(
        total * 100, // Convertir a centavos
        'MXN',
        `order-${Date.now()}`
      );
      
      if (response.success && response.data?.data?.clientSecret) {
        setClientSecret(response.data.data.clientSecret);
      } else {
        Alert.alert('Error', response.error || 'No se pudo crear el intent de pago');
      }
    } catch (error) {
      Alert.alert('Error', 'Error al procesar el pago');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    try {
      // Aquí procesarías el pedido en tu backend
      console.log('Pago exitoso:', paymentIntentId);
      
      Alert.alert(
        '¡Pedido confirmado!',
        'Tu pedido ha sido procesado exitosamente. Recibirás una confirmación por correo.',
        [
          {
            text: 'Ver pedidos',
            onPress: () => {
              clearCart();
              router.push('/(tabs)/orders');
            },
          },
          {
            text: 'Continuar comprando',
            onPress: () => {
              clearCart();
              router.push('/(tabs)/restaurant');
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Hubo un problema al procesar tu pedido');
    }
  };

  const handlePaymentError = (error: string) => {
    Alert.alert('Error de pago', error);
  };

  const handleProcessPayment = async () => {
    if (paymentMethod === 'saved' && !selectedMethod) {
      Alert.alert('Error', 'Selecciona un método de pago');
      return;
    }
    
    if (paymentMethod === 'new' && Platform.OS === 'web' && !clientSecret) {
      handleCreatePaymentIntent();
      return;
    }

    setLoading(true);
    try {
      if (paymentMethod === 'saved' && selectedMethod) {
        // Procesar pago con método guardado
        const response = await paymentService.createPaymentIntent(
          total * 100, // Convertir a centavos
          'MXN',
          `order-${Date.now()}`
        );
        
        if (response.success && response.data?.data?.clientSecret) {
          // Confirmar el pago con el método guardado
          const confirmResponse = await paymentService.confirmPayment(
            response.data.data.paymentIntentId,
            selectedMethod
          );
          
          if (confirmResponse.success) {
            handlePaymentSuccess(response.data.data.paymentIntentId);
          } else {
            Alert.alert('Error', 'No se pudo procesar el pago');
          }
        } else {
          Alert.alert('Error', 'No se pudo crear el intent de pago');
        }
      } else if (paymentMethod === 'new' && Platform.OS === 'web' && clientSecret) {
        // El pago se procesará a través del StripeCardForm
        Alert.alert('Info', 'Completa los datos de tu tarjeta para procesar el pago');
      } else {
        Alert.alert('Error', 'Configuración de pago no válida');
      }
    } catch (error) {
      console.error('Error procesando pago:', error);
      Alert.alert('Error', 'No se pudo procesar el pago. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (state.items.length === 0) {
    return (
      <ThemedView style={styles.emptyContainer}>
        <ThemedText type="title">Carrito vacío</ThemedText>
        <ThemedText style={styles.emptySubtitle}>
          No tienes productos en tu carrito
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
        <ThemedText type="title" style={styles.title}>Finalizar pedido</ThemedText>
        <View style={styles.headerSpacer} />
        <ThemedText style={styles.subtitle}>
          {state.restaurantName} • {state.items.length} items
        </ThemedText>
      </ThemedView>
      
      <ScrollView style={styles.content}>

      {/* Resumen del pedido */}
      <ThemedView style={styles.orderSummary}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Resumen del pedido
        </ThemedText>
        
        {state.items.map((item) => (
          <View key={item.id} style={styles.orderItem}>
            <ThemedText style={styles.itemName}>
              {item.quantity}x {item.menuItem.name}
            </ThemedText>
            <ThemedText style={styles.itemPrice}>
              ${(item.menuItem.price * item.quantity).toFixed(2)}
            </ThemedText>
          </View>
        ))}
        
        <View style={styles.totalRow}>
          <ThemedText style={styles.totalLabel}>Total</ThemedText>
          <ThemedText style={styles.totalValue}>${total.toFixed(2)}</ThemedText>
        </View>
      </ThemedView>

      {/* Método de pago */}
      <ThemedView style={styles.paymentSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Método de pago
        </ThemedText>

        <View style={styles.paymentOptions}>
          <Pressable
            style={[
              styles.paymentOption,
              paymentMethod === 'saved' && styles.paymentOptionSelected,
            ]}
            onPress={() => setPaymentMethod('saved')}
          >
            <ThemedText style={styles.paymentOptionText}>
              💳 Método guardado
            </ThemedText>
          </Pressable>

          <Pressable
            style={[
              styles.paymentOption,
              paymentMethod === 'new' && styles.paymentOptionSelected,
            ]}
            onPress={() => setPaymentMethod('new')}
          >
            <ThemedText style={styles.paymentOptionText}>
              ➕ Nueva tarjeta
            </ThemedText>
          </Pressable>
        </View>

        {paymentMethod === 'saved' && (
          <View style={styles.savedMethods}>
            {savedMethods.length === 0 ? (
              <ThemedText style={styles.noMethodsText}>
                No tienes métodos de pago guardados
              </ThemedText>
            ) : (
              savedMethods.map((method) => (
                <Pressable
                  key={method.id}
                  style={[
                    styles.savedMethod,
                    selectedMethod === method.id && styles.savedMethodSelected,
                  ]}
                  onPress={() => setSelectedMethod(method.id)}
                >
                  <ThemedText style={styles.savedMethodText}>
                    💳 ****{method.cardNumber?.slice(-4) || '****'}
                  </ThemedText>
                  {method.isDefault && (
                    <ThemedText style={styles.defaultBadge}>Predeterminado</ThemedText>
                  )}
                </Pressable>
              ))
            )}
          </View>
        )}

        {paymentMethod === 'new' && Platform.OS === 'web' && (
          <View style={styles.newCardSection}>
            {!clientSecret && (
              <Pressable
                style={styles.createIntentButton}
                onPress={handleCreatePaymentIntent}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <ThemedText style={styles.createIntentButtonText}>
                    Preparar pago seguro
                  </ThemedText>
                )}
              </Pressable>
            )}

            {clientSecret && (
              <StripeCardForm
                clientSecret={clientSecret}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            )}
          </View>
        )}

        {paymentMethod === 'new' && Platform.OS !== 'web' && (
          <ThemedText style={styles.mobileMessage}>
            La captura de nueva tarjeta está disponible en la versión web.
            En móvil, usa un método de pago guardado.
          </ThemedText>
        )}
      </ThemedView>
      </ScrollView>

      {/* Botón de pago */}
      <View style={styles.footer}>
        <Pressable
          style={[
            styles.payButton,
            (!selectedMethod && paymentMethod === 'saved') && styles.payButtonDisabled,
          ]}
          onPress={handleProcessPayment}
          disabled={paymentMethod === 'saved' && !selectedMethod}
        >
          <ThemedText style={styles.payButtonText}>
            Pagar ${total.toFixed(2)}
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptySubtitle: {
    marginTop: 8,
    marginBottom: 24,
    color: AvocadoColors.text.secondary,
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
  },
  headerSpacer: {
    width: 40,
  },
  subtitle: {
    color: AvocadoColors.text.secondary,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  orderSummary: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  sectionTitle: {
    marginBottom: 12,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemName: {
    flex: 1,
  },
  itemPrice: {
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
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
  paymentSection: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  paymentOptions: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  paymentOption: {
    flex: 1,
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    alignItems: 'center',
  },
  paymentOptionSelected: {
    borderColor: AvocadoColors.primary,
    backgroundColor: AvocadoColors.primary + '10',
  },
  paymentOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  savedMethods: {
    gap: 8,
  },
  noMethodsText: {
    textAlign: 'center',
    color: AvocadoColors.text.secondary,
    padding: 16,
  },
  savedMethod: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  savedMethodSelected: {
    borderColor: AvocadoColors.primary,
    backgroundColor: AvocadoColors.primary + '10',
  },
  savedMethodText: {
    fontSize: 14,
  },
  defaultBadge: {
    fontSize: 12,
    color: AvocadoColors.primary,
    fontWeight: '600',
  },
  newCardSection: {
    marginTop: 16,
  },
  createIntentButton: {
    backgroundColor: AvocadoColors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  createIntentButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  mobileMessage: {
    textAlign: 'center',
    color: AvocadoColors.text.secondary,
    padding: 16,
    fontStyle: 'italic',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    backgroundColor: '#fff',
  },
  payButton: {
    backgroundColor: AvocadoColors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonDisabled: {
    backgroundColor: '#ccc',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
