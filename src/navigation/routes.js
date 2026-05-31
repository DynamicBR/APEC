// src/navigation/routes.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Importação dos ecrãs
import HomeScreen from '../screens/HomeScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';

const Stack = createStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        // Estilização da Toolbar conforme exigido nas regras
        headerStyle: {
          backgroundColor: '#04004C', // Deep Command (Baseado no seu DESIGN.md)
        },
        headerTintColor: '#ffffff', // on-primary
        headerTitleStyle: {
          fontWeight: 'bold',
          letterSpacing: 1,
        },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'CONTROLE DE GASTOS' }} // Título da toolbar configurado
      />
      <Stack.Screen 
        name="AddExpense" 
        component={AddExpenseScreen} 
        options={{ title: 'NOVO GASTO' }} // Título da toolbar configurado
      />
    </Stack.Navigator>
  );
}