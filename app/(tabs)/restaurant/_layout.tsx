import { Stack } from 'expo-router';
import React from 'react';

export default function RestaurantLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#4CAF50',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Restaurantes',
          headerShown: false, // Ocultar header en la lista porque usa ParallaxScrollView
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: 'Detalle del Restaurante',
          headerBackTitle: 'Restaurantes',
        }}
      />
    </Stack>
  );
}