import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import AttracoesScreen from './screens/AttracoesScreen';
import AgendamentoScreen from './screens/AgendamentoScreen';
import ConfirmacaoScreen from './screens/ConfirmacaoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Atracoes" component={AttracoesScreen} />
        <Stack.Screen
          name="Agendamento"
          component={AgendamentoScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="Confirmacao" component={ConfirmacaoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}