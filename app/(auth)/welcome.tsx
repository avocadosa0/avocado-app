import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido a Avocado</Text>
      <Text style={styles.subtitle}>Inicia sesión o crea una cuenta para continuar</Text>
      <View style={{ gap: 12 }}>
        <Button title="Iniciar sesión" onPress={() => router.push('/login')} />
        <Button title="Registrarse" onPress={() => router.push('/register')} />
        <Button title="Olvidé mi contraseña" onPress={() => router.push('/forgot-password')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  title: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#555', textAlign: 'center' },
});
