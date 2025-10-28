// app/auth/register.tsx
import { supabase } from '@/lib/supabase'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function RegisterScreen() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    birth: '',
  })

  const handleRegister = async () => {
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { name: form.name, birth: form.birth } },
    })
    if (error) Alert.alert('Error', error.message)
    else router.push(`/otp?email=${encodeURIComponent(form.email)}`)
  }

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Crear cuenta</Text>
      <TextInput placeholder="Nombre completo" onChangeText={v => setForm({ ...form, name: v })} />
      <TextInput placeholder="Correo electrónico" onChangeText={v => setForm({ ...form, email: v })} />
      <TextInput placeholder="Contraseña" secureTextEntry onChangeText={v => setForm({ ...form, password: v })} />
      <TextInput placeholder="Fecha de nacimiento (YYYY-MM-DD)" onChangeText={v => setForm({ ...form, birth: v })} />

      <TouchableOpacity onPress={handleRegister}>
        <Text>Registrarse</Text>
      </TouchableOpacity>
    </View>
  )
}
