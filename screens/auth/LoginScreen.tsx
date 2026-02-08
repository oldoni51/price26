import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native'
import { useState } from 'react'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'
/*import { signIn, signInWithGoogle, signInWithApple } from '../../services/auth.services' */
import { signIn } from '../../services/auth.services'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

type AuthStackParamList = {
  Login: undefined
  Register: undefined
}

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  /*const navigation = useNavigation<any>() */
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>()

  async function handleLogin() {
    try {
      setLoading(true)
      await signIn(email, password)
    } catch (error: any) {
      Alert.alert('Erro ao entrar', error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Login do Comprador</Text>
        <Text style={styles.subtitle}>
          Acesse sua conta para gerenciar cotações.
        </Text>
      </View>

      <View style={styles.form}>
        <Input
          placeholder="exemplo@empresa.com.br"
          value={email}
          onChangeText={setEmail}
        />

        <Input
          placeholder="********"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.forgot}>
          <Text style={styles.forgotText}>Esqueci minha senha</Text>
        </TouchableOpacity>

        <Button title="Entrar" onPress={handleLogin} loading={loading} />

        <Text style={styles.or}>OU</Text>

      </View>

      <Text style={styles.footer}>
        Não tem uma conta?{' '}
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Register')}
        >
          Cadastre-se
        </Text>
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  form: {
    gap: 16,
  },
  forgot: {
    alignSelf: 'flex-end',
  },
  forgotText: {
    color: '#2563EB',
    fontWeight: '600',
  },
  or: {
    textAlign: 'center',
    marginVertical: 16,
    color: '#6B7280',
    fontWeight: '600',
  },
  footer: {
    marginTop: 24,
    textAlign: 'center',
    color: '#6B7280',
  },
  link: {
    color: '#2563EB',
    fontWeight: '700',
  },
})
