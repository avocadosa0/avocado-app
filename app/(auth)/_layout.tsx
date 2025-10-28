import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ title: 'Iniciar Sesión' }} />
      <Stack.Screen name="register" options={{ title: 'Registrarse' }} />
      <Stack.Screen name="otp" options={{ title: 'Verificar Código' }} />
      <Stack.Screen name="forgot-password" options={{ title: 'Recuperar Contraseña' }} />
    </Stack>
  );
}
