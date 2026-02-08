import { View, Text, Button } from 'react-native'
import { supabase } from '../../services/supabase'

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Usuário logado 🎉</Text>

      <Button title="Sair" onPress={() => supabase.auth.signOut()} />
    </View>
  )
}
