// src/navigation/routes.js
import React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';

// Importação das telas
import WelcomeScreen from '../screens/WelcomeScreen';
import HomeScreen from '../screens/HomeScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import StatsScreen from '../screens/StatsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome" // Define a tela de boas-vindas como a primeira
      screenOptions={{
        headerStyle: {
          backgroundColor: '#04004C', 
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
          letterSpacing: 1,
        },
        
        // 2. ADICIONAR ESTAS TRÊS LINHAS PARA A ANIMAÇÃO FUNCIONAR:
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS, // Efeito de deslize oficial!
      }}
    >
      <Stack.Screen 
        name="Welcome" 
        component={WelcomeScreen} 
        options={{ headerShown: false }} // Esconde a toolbar na tela inicial
      />
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'CONTROLE DE GASTOS' }} 
      />
      <Stack.Screen 
        name="AddExpense" 
        component={AddExpenseScreen} 
        options={{ title: 'NOVO GASTO' }} 
      />
      <Stack.Screen 
        name="Stats" 
        component={StatsScreen} 
        options={{ title: 'ESTATÍSTICAS' }} 
      />
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{ title: 'CONFIGURAÇÕES' }} 
      />
    </Stack.Navigator>
  );
}