import { router, useFocusEffect } from 'expo-router'; // ✅ Agrega useFocusEffect
import React, { useCallback, useState } from 'react'; // ✅ Agrega useCallback
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { paymentService } from '../../../services/paymentService';
import { PaymentMethod } from '../../../types/payment';

export default function PaymentsScreen() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // ID de usuario temporal (en producción vendría del contexto de autenticación)
  const userId = 'temp-user-id';

  // ✅ useFocusEffect CORRECTO
  useFocusEffect(
    useCallback(() => {
      loadPaymentMethods();
    }, [])
  );

  const loadPaymentMethods = async () => {
    setLoading(true);
    try {
      const response = await paymentService.getPaymentMethods(userId);
      
      console.log('Response from paymentService:', response);
      console.log('Response data type:', typeof response.data);
      console.log('Is array?', Array.isArray(response.data));
      console.log('Response.data keys:', response.data ? Object.keys(response.data) : 'No data');
      console.log('Response.data structure:', JSON.stringify(response.data, null, 2));
      
      if (response.success && response.data) {
        // El paymentService envuelve la respuesta del backend
        // response.data contiene { success: true, data: [...] }
        let methods = [];
        
        if (response.data.success && Array.isArray(response.data.data)) {
          // response.data.data es el array de métodos
          methods = response.data.data;
        } else if (Array.isArray(response.data)) {
          // Fallback: si response.data es directamente el array
          methods = response.data;
        }
        
        console.log('Métodos de pago encontrados:', methods.length);
        console.log('Datos de métodos:', methods);
        setPaymentMethods(methods);
      } else {
        console.log('Error en respuesta:', response.error);
        setPaymentMethods([]);
      }
    } catch (error) {
      console.error('Error cargando métodos:', error);
      setPaymentMethods([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadPaymentMethods();
    setRefreshing(false);
  };

  const handleSetDefault = async (paymentMethodId: string) => {
    setActionLoading(paymentMethodId);
    try {
      const response = await paymentService.setDefaultPaymentMethod(userId, paymentMethodId);
      
      if (response.success) {
        Alert.alert('Éxito', 'Método de pago establecido como predeterminado');
        // Recargar la lista para mostrar los cambios
        await loadPaymentMethods();
      } else {
        Alert.alert('Error', response.error || 'No se pudo establecer como predeterminado');
      }
    } catch (error) {
      console.error('Error estableciendo predeterminado:', error);
      Alert.alert('Error', 'Error de conexión. Inténtalo de nuevo.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (paymentMethodId: string) => {
    Alert.alert(
      'Eliminar método de pago',
      '¿Estás seguro de que quieres eliminar este método de pago?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            setActionLoading(paymentMethodId);
            try {
              const response = await paymentService.deletePaymentMethod(userId, paymentMethodId);
              
              if (response.success) {
                Alert.alert('Éxito', 'Método de pago eliminado');
                // Recargar la lista para mostrar los cambios
                await loadPaymentMethods();
              } else {
                Alert.alert('Error', response.error || 'No se pudo eliminar el método de pago');
              }
            } catch (error) {
              console.error('Error eliminando método:', error);
              Alert.alert('Error', 'Error de conexión. Inténtalo de nuevo.');
            } finally {
              setActionLoading(null);
            }
          },
        },
      ]
    );
  };

  const getPaymentMethodIcon = (type: string) => {
    switch (type) {
      case 'card':
        return '💳';
      case 'cash':
        return '💵';
      case 'digital':
        return '📱';
      default:
        return '💳';
    }
  };

  const getPaymentMethodName = (type: string) => {
    switch (type) {
      case 'card':
        return 'Tarjeta';
      case 'cash':
        return 'Efectivo';
      case 'digital':
        return 'Pago digital';
      default:
        return 'Método de pago';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Cargando métodos de pago...</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          colors={['#4CAF50']}
          tintColor={'#4CAF50'}
        />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>Métodos de pago</Text>
        <Text style={styles.subtitle}>
          Administra tus tarjetas y métodos de pago
        </Text>
      </View>

      {!Array.isArray(paymentMethods) || paymentMethods.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>💳</Text>
          <Text style={styles.emptyTitle}>No tienes métodos de pago</Text>
          <Text style={styles.emptySubtitle}>
            Agrega una tarjeta o método de pago para realizar pedidos
          </Text>
        </View>
      ) : (
        <View style={styles.methodsList}>
          {paymentMethods.map((method) => (
            <View key={method.id} style={styles.methodCard}>
              <View style={styles.methodInfo}>
                <Text style={styles.methodIcon}>
                  {getPaymentMethodIcon(method.type)}
                </Text>
                <View style={styles.methodDetails}>
                  <Text style={styles.methodName}>
                    {getPaymentMethodName(method.type)}
                    {method.isDefault && (
                      <Text style={styles.defaultBadge}> • Predeterminado</Text>
                    )}
                  </Text>
                  {method.cardDetails && (
                    <Text style={styles.cardDetails}>
                      **** **** **** {method.cardDetails.lastFour}
                    </Text>
                  )}
                </View>
              </View>
              
              <View style={styles.methodActions}>
                {!method.isDefault && (
                  <Pressable
                    style={[
                      styles.actionButton,
                      actionLoading === method.id && styles.actionButtonDisabled
                    ]}
                    onPress={() => handleSetDefault(method.id)}
                    disabled={actionLoading === method.id}
                  >
                    {actionLoading === method.id ? (
                      <ActivityIndicator size="small" color="#fff" />
                    ) : (
                      <Text style={styles.actionButtonText}>Establecer como predeterminado</Text>
                    )}
                  </Pressable>
                )}
                <Pressable
                  style={[
                    styles.actionButton, 
                    styles.deleteButton,
                    actionLoading === method.id && styles.actionButtonDisabled
                  ]}
                  onPress={() => handleDelete(method.id)}
                  disabled={actionLoading === method.id}
                >
                  {actionLoading === method.id ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={[styles.actionButtonText, styles.deleteButtonText]}>
                      Eliminar
                    </Text>
                  )}
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.actionsContainer}>
        <Pressable style={styles.refreshButton} onPress={handleRefresh}>
          <Text style={styles.refreshButtonText}>🔄 Actualizar lista</Text>
        </Pressable>
        
        <Pressable style={styles.addButton} onPress={() => router.push('/(tabs)/profile/add-payment')}>
          <Text style={styles.addButtonText}>+ Agregar método de pago</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
    minHeight: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 48,
    marginBottom: 24,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    maxWidth: 300,
  },
  methodsList: {
    marginBottom: 24,
  },
  methodCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  methodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  methodIcon: {
    fontSize: 24,
    marginRight: 12,
    width: 30,
    textAlign: 'center',
  },
  methodDetails: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
    marginBottom: 4,
  },
  defaultBadge: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '500',
  },
  cardDetails: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'monospace',
  },
  methodActions: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    minWidth: 120,
  },
  actionButtonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  deleteButton: {
    backgroundColor: '#f44336',
  },
  deleteButtonText: {
    color: '#fff',
  },
  actionsContainer: {
    gap: 12,
    marginTop: 24,
  },
  refreshButton: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  refreshButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});