import { createNativeStackNavigator } from '@react-navigation/native-stack'

import DashboardScreen from '../screens/dashboard/DashboardScreen'
import NewQuoteScreen from '../screens/quotes/NewQuoteScreen'

const Stack = createNativeStackNavigator()

export function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: 'Dashboard', headerShown: false }}
      />

      <Stack.Screen
        name="NewQuote"
        component={NewQuoteScreen}
        options={{ title: 'Nova Cotação' }}
      />
    </Stack.Navigator>
  )
}
