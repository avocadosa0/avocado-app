import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#4CAF50', dark: '#2E7D32' }}
      headerImage={
        <View style={styles.logoContainer}>
          <Image
            source={require('@/assets/images/avocadoicon.jpeg')}
            style={styles.avocadoLogo}
            contentFit="contain"
          />
        </View>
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
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  avocadoLogo: {
    height: 100,
    width: 100,
  },
});
