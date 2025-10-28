// app/_layout.tsx
import { CartProvider } from '@/contexts/CartContext';
import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </CartProvider>
  );
}
