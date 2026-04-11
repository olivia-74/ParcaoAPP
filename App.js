import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Colors } from './src/styledGlobal';
import { ReservaProvider } from './src/screens/MinhasReservas/ReservaContext';
import Dashboard from './src/screens/Dashboard/Dashboard';
import MinhasReservas from './src/screens/MinhasReservas/MinhasReservas';
import Reserva from './src/screens/Reserva/Reserva';
import Notificacoes from './src/screens/Notificacoes/Notificacoes';
import Perfil from './src/screens/Perfil/Perfil';
import Landing from './src/screens/Landing/Landing';
import Login from './src/screens/Login/Login';

const Stack = createNativeStackNavigator();
// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: true,
//     shouldSetBadge: false,
//   }),
// }); 
export default function App() {
return (
    <ReservaProvider>
    <NavigationContainer>
      <StatusBar style="dark" backgroundColor={Colors.secondary} />
      
      <Stack.Navigator
        initialRouteName="Landing" 
        screenOptions={{
          headerStyle: { backgroundColor: Colors.secondary },
          headerTintColor: Colors.textDark,
          headerShadowVisible: false, 
          headerShown: false,
          animation: 'none',
        }}
      >
        <Stack.Screen 
          name="Landing" 
          component={Landing} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ headerShown: false }} 
        />

        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="MinhasReservas" component={MinhasReservas} />
        <Stack.Screen name="Perfil" component={Perfil} />
        <Stack.Screen name="Reserva" component={Reserva} />
        <Stack.Screen name="Notificacoes" component={Notificacoes} />
        
      </Stack.Navigator>
    </NavigationContainer>
    </ReservaProvider>
  );
}