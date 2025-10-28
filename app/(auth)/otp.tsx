// app/auth/otp.tsx
import { supabase } from '@/lib/supabase'
import { useLocalSearchParams, useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function OtpScreen() {
  const [otp, setOtp] = useState('')
  const router = useRouter()
  const { email } = useLocalSearchParams<{ email: string }>()

  const verifyOtp = async () => {
    if (!email) {
      Alert.alert('Error', 'Email no encontrado. Por favor, regresa al registro.')
      return
    }

    const { error } = await supabase.auth.verifyOtp({ 
      token: otp, 
      type: 'email',
      email: email
    })
    if (error) Alert.alert('Error', error.message)
    else router.push('/welcome')
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Ingresa el código de 4 dígitos</Text>
      <TextInput
        keyboardType="number-pad"
        maxLength={4}
        value={otp}
        onChangeText={setOtp}
        style={{ borderBottomWidth: 2, fontSize: 24, width: 100, textAlign: 'center' }}
      />
      <TouchableOpacity onPress={verifyOtp}>
        <Text>Verificar</Text>
      </TouchableOpacity>
    </View>
  )
}
