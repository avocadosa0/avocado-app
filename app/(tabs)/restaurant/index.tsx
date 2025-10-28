import CartFloatingButton from '@/components/CartFloatingButton';
import RestaurantCard from '@/components/delivery/RestaurantCard';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { mockRestaurants } from '@/constants/delivery/mockRestaurants';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

export default function RestaurantsScreen() {
  const router = useRouter();

  const handlePress = (restaurant: any) => {
    router.push(`/(tabs)/restaurant/${restaurant.id}`);
  };

  return (
    <View style={styles.container}>
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#4CAF50', dark: '#2E7D32' }}
        headerImage={
          <IconSymbol
            size={200}
            color="#FFFFFF"
            name="fork.knife"
            style={styles.headerImage}
          />
        }
      >
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">🍽️ Restaurantes en Bacalar</ThemedText>
        </ThemedView>

        <FlatList
          data={mockRestaurants}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RestaurantCard restaurant={item} onPress={handlePress} />
          )}
          contentContainerStyle={{ paddingBottom: 50 }}
        />
      </ParallaxScrollView>
      
      <CartFloatingButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerImage: {
    color: '#FFFFFF',
    bottom: -50,
    left: -50,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
