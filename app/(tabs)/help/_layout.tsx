import { Stack } from 'expo-router';

export default function HelpStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Ayuda' }} />
      <Stack.Screen name="[id]" options={{ title: 'Detalle' }} />
    </Stack>
  );
}
