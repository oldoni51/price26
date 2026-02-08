import { NavigationContainer } from '@react-navigation/native'
import { useAuth } from '../contexts/AuthContext'
import { AuthStack } from './AuthStack'
import { AppStack } from './AppStack'
import { LoadingScreen } from '../screens/LoadingScreen'

export function RootNavigator() {
  const { user, loading } = useAuth()

  if (loading) return <LoadingScreen />

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  )
}
