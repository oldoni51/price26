import { View, Text, StyleSheet, Alert } from 'react-native'
import { useState } from 'react'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'
import { supabase } from '../../services/supabase'
import { createProfile } from '../../services/profile.service'
import { UserRole } from '../../types/profile'

export default function RegisterScreen() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('buyer')
  const [loading, setLoading] = useState(false)

  async function handleRegister() {
    try {
      setLoading(true)

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error || !data.user) {
        throw error
      }

      await createProfile({
        id: data.user.id,
        name,
        role,
      })
    } catch (err: any) {
      Alert.alert('Erro ao cadastrar', err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar conta</Text>

      <Input
        placeholder="Nome completo ou empresa"
        value={name}
        onChangeText={setName}
      />

      <Input
        placeholder="email@exemplo.com"
        value={email}
        onChangeText={setEmail}
      />

      <Input
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <View style={styles.role}>
        <Button
          title="Sou Comprador"
          variant={role === 'buyer' ? 'primary' : 'outline'}
          onPress={() => setRole('buyer')}
        />
        <Button
          title="Sou Fornecedor"
          variant={role === 'supplier' ? 'primary' : 'outline'}
          onPress={() => setRole('supplier')}
        />
      </View>

      <Button
        title="Cadastrar"
        onPress={handleRegister}
        loading={loading}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  role: {
    flexDirection: 'row',
    gap: 12,
  },
})
