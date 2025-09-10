import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#4CAF50', dark: '#2E7D32' }}
      headerImage={
        <Image
          source={require('@/assets/images/avocadoicon.jpeg')}
          style={styles.avocadoLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">¡Bienvenido a Avocado!</ThemedText>
        <HelloWave />
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">🍽️ Deliciosa comida en Bacalar</ThemedText>
        <ThemedText>
          Descubre los mejores restaurantes de Bacalar y disfruta de una experiencia culinaria única.
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">🚚 Entrega rápida y segura</ThemedText>
        <ThemedText>
          Recibe tus pedidos en tiempo récord con nuestro servicio de delivery confiable.
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">🎯 Cómo empezar</ThemedText>
        <ThemedText>
          1. Explora los restaurantes disponibles{'\n'}
          2. Selecciona tus platillos favoritos{'\n'}
          3. Realiza tu pedido y disfruta
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 16,
  },
  avocadoLogo: {
    height: 120,
    width: 120,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
