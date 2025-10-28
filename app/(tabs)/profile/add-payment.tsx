import { StripeCardForm } from '@/components/StripeCardForm';
import { paymentService } from '@/services/paymentService';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function AddPaymentScreen() {
  const [loading, setLoading] = useState(false);
  const [isDefault, setIsDefault] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [savedMethodId, setSavedMethodId] = useState<string | null>(null);
  const initRef = useRef(false);

  const userId = 'temp-user-id';

  useEffect(() => {
    const initSetupIntent = async () => {
      if (initRef.current) return; // evitar dobles llamados (StrictMode)
      initRef.current = true;
      setLoading(true);
      const res = await paymentService.createSetupIntent(userId);
      setLoading(false);
      if (res.success && res.data?.data?.clientSecret) {
        setClientSecret(res.data.data.clientSecret);
      } else {
        Alert.alert('Error', res.error || 'No se pudo iniciar Stripe');
      }
    };

    if (Platform.OS === 'web') {
      initSetupIntent();
    }
  }, []);

  const handleConfirmSuccess = async (setupIntentId: string) => {
    setLoading(true);
    const res = await paymentService.confirmSetupIntent(userId, setupIntentId);
    setLoading(false);

    if (res.success) {
      // El backend devuelve { success: true, data: newPaymentMethod }
      const method = res.data?.data;
      if (method?.id) setSavedMethodId(method.id);
      setSuccessOpen(true);
    } else {
      Alert.alert('Error', res.error || 'No se pudo guardar el método de pago');
    }
  };

  const handleAddAnother = async () => {
    // Reiniciar flujo para agregar otro
    setSuccessOpen(false);
    setSavedMethodId(null);
    initRef.current = false;
    setClientSecret(null);
    setIsDefault(false);
    setLoading(true);
    const res = await paymentService.createSetupIntent(userId);
    setLoading(false);
    if (res.success && res.data?.data?.clientSecret) {
      setClientSecret(res.data.data.clientSecret);
    } else {
      Alert.alert('Error', res.error || 'No se pudo iniciar Stripe');
    }
  };

  const handleGoBack = () => {
    setSuccessOpen(false);
    router.back();
  };

  const handleGoToList = () => {
    setSuccessOpen(false);
    router.push('/(tabs)/profile/payments');
  };

  const handleDeleteSaved = async () => {
    if (!savedMethodId) return;
    setLoading(true);
    const res = await paymentService.deletePaymentMethod(userId, savedMethodId);
    setLoading(false);
    if (res.success) {
      Alert.alert('Éxito', 'Método de pago eliminado');
      setSuccessOpen(false);
      router.push('/(tabs)/profile/payments');
    } else {
      Alert.alert('Error', res.error || 'No se pudo eliminar el método de pago');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Agregar método de pago</Text>
        <Text style={styles.subtitle}>Agrega una tarjeta de forma segura con Stripe</Text>
      </View>

      {Platform.OS === 'web' ? (
        <View style={{ gap: 16 }}>
          <View style={styles.checkboxGroup}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setIsDefault(prev => !prev)}
            >
              <View style={styles.checkboxBox}>
                {isDefault && <Text style={styles.checkboxCheck}>✓</Text>}
              </View>
              <Text style={styles.checkboxLabel}>
                Establecer como método de pago predeterminado
              </Text>
            </Pressable>
          </View>

          {loading && (
            <View style={{ alignItems: 'center' }}>
              <ActivityIndicator />
              <Text style={{ marginTop: 8 }}>Preparando Stripe…</Text>
            </View>
          )}

          {!loading && clientSecret && (
            <StripeCardForm
              clientSecret={clientSecret}
              onSuccess={handleConfirmSuccess}
              onError={(msg: string) => Alert.alert('Error', msg)}
            />
          )}
        </View>
      ) : (
        <View>
          <Text style={{ color: '#666' }}>
            La captura segura de tarjeta con Stripe Elements está disponible en Web. En móvil, integraremos el SDK nativo de Stripe más adelante.
          </Text>
        </View>
      )}

      {/* Modal de éxito */}
      <Modal visible={successOpen} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Método de pago agregado</Text>
            <Text style={styles.modalSubtitle}>Tu tarjeta se guardó correctamente.</Text>

            <View style={styles.modalActions}>
              <Pressable style={[styles.modalBtn, styles.primaryBtn]} onPress={handleGoToList}>
                <Text style={styles.modalBtnText}>Ver métodos</Text>
              </Pressable>
              <Pressable style={[styles.modalBtn, styles.secondaryBtn]} onPress={handleAddAnother}>
                <Text style={styles.secondaryBtnText}>Agregar otro</Text>
              </Pressable>
              <Pressable style={[styles.modalBtn, styles.ghostBtn]} onPress={handleGoBack}>
                <Text style={styles.ghostBtnText}>Volver</Text>
              </Pressable>
              {savedMethodId && (
                <Pressable style={[styles.modalBtn, styles.dangerBtn]} onPress={handleDeleteSaved}>
                  <Text style={styles.modalBtnText}>Eliminar este</Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>
      </Modal>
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
  checkboxGroup: {
    marginTop: 8,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 4,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCheck: {
    color: '#4CAF50',
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 420,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modalBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  primaryBtn: {
    backgroundColor: '#4CAF50',
  },
  secondaryBtn: {
    backgroundColor: '#E8F5E9',
  },
  ghostBtn: {
    backgroundColor: '#F5F5F5',
  },
  dangerBtn: {
    backgroundColor: '#f44336',
  },
  modalBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryBtnText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  ghostBtnText: {
    color: '#333',
    fontWeight: '600',
  },
});
