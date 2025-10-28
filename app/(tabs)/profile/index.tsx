import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { paymentService } from '../../../services/paymentService';
import { PaymentMethod } from '../../../types/payment';

const MENU_ITEMS = [
  { key: 'contact', title: 'Detalles de contacto', subtitle: 'Cambiar e-mail, número de teléfono, etc.' },
  { key: 'addresses', title: 'Direcciones', subtitle: 'Registra y edita direcciones' },
  { key: 'payments', title: 'Métodos de pago', subtitle: 'Administra tus métodos de pago' },
  { key: 'balance', title: 'Saldo', subtitle: 'Consulta tu saldo e historial' },
  { key: 'security', title: 'Seguridad', subtitle: 'Administra tu cuenta y contraseña' },
  { key: 'language', title: 'Cambiar idioma', subtitle: '' },
];

export default function ProfileHome() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = 'temp-user-id';

  useEffect(() => {
    loadPaymentMethods();
  }, []);

  const loadPaymentMethods = async () => {
    try {
      const response = await paymentService.getPaymentMethods(userId);
      if (response.success && response.data) {
        setPaymentMethods(Array.isArray(response.data) ? response.data : []);
      }
    } catch (error) {
      console.error('Error loading payment methods:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPaymentMethodSubtitle = () => {
    if (loading) {
      return 'Cargando métodos de pago...';
    }
    
    const activeMethods = paymentMethods.filter(method => method.isActive);
    const defaultMethod = activeMethods.find(method => method.isDefault);
    
    if (activeMethods.length === 0) {
      return 'No tienes métodos de pago guardados';
    } else if (activeMethods.length === 1) {
      return `1 método guardado${defaultMethod ? ' (predeterminado)' : ''}`;
    } else {
      return `${activeMethods.length} métodos guardados${defaultMethod ? ` (${defaultMethod.cardNumber} es predeterminado)` : ''}`;
    }
  };

  const getPaymentMethodIcon = () => {
    const activeMethods = paymentMethods.filter(method => method.isActive);
    if (activeMethods.length === 0) return '💳';
    if (activeMethods.some(method => method.isDefault)) return '✅';
    return '💳';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {MENU_ITEMS.map((item) => {
        const isPayments = item.key === 'payments';
        const subtitle = isPayments ? getPaymentMethodSubtitle() : item.subtitle;
        
        return (
          <Pressable 
            key={item.key} 
            onPress={() => router.push(`/(tabs)/profile/${item.key}`)} 
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <View style={styles.rowContent}>
              <View style={styles.rowText}>
                <Text style={styles.title}>{item.title}</Text>
                {!!subtitle && (
                  <Text style={[styles.subtitle, isPayments && styles.paymentSubtitle]}>
                    {subtitle}
                  </Text>
                )}
              </View>
              {isPayments && (
                <View style={styles.paymentStatus}>
                  <Text style={styles.paymentIcon}>{getPaymentMethodIcon()}</Text>
                  {loading && <ActivityIndicator size="small" color="#4CAF50" style={styles.loading} />}
                </View>
              )}
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingVertical: 8 },
  row: { 
    paddingHorizontal: 16, 
    paddingVertical: 14, 
    borderBottomWidth: StyleSheet.hairlineWidth, 
    borderBottomColor: '#e5e5e5', 
    backgroundColor: '#fff' 
  },
  pressed: { opacity: 0.6 },
  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowText: { 
    flex: 1,
    gap: 4 
  },
  title: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#111' 
  },
  subtitle: { 
    fontSize: 13, 
    color: '#6b7280' 
  },
  paymentSubtitle: {
    color: '#4CAF50',
    fontWeight: '500',
  },
  paymentStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  paymentIcon: {
    fontSize: 18,
  },
  loading: {
    marginLeft: 4,
  },
});
