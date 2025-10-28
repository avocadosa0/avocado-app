
import React from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function ForgotPasswordScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Recuperar contraseña</Text>
      <Text style={{ fontSize: 16, textAlign: 'center', marginBottom: 20 }}>
        Ingresa tu correo electrónico para restablecer tu contraseña.
      </Text>

      <TextInput
        placeholder="Correo electrónico"
        style={{
          width: '100%',
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          padding: 10,
          marginBottom: 20,
        }}
      />

      <Button title="Enviar enlace de recuperación" onPress={() => alert('Correo enviado ✅')} />
    </View>
  );
}
