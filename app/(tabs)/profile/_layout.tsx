import { Stack } from 'expo-router';

export default function ProfileStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Cuenta' }} />
      <Stack.Screen name="contact" options={{ title: 'Detalles de contacto' }} />
      <Stack.Screen name="addresses" options={{ title: 'Direcciones' }} />
      <Stack.Screen name="payments" options={{ title: 'Métodos de pago' }} />
      <Stack.Screen name="add-payment" options={{ title: 'Agregar método de pago' }} />
      <Stack.Screen name="balance" options={{ title: 'Saldo' }} />
      <Stack.Screen name="security" options={{ title: 'Seguridad' }} />
      <Stack.Screen name="language" options={{ title: 'Cambiar idioma' }} />
    </Stack>
  );
}
