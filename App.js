// App.js
import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Routes from './src/navigation/routes';
import { DatabaseManager } from './src/database/database';
import { StatusBar } from 'react-native';

export default function App() {
  
  useEffect(() => {
    // Inicializa a base de dados SQLite ao abrir a aplicação
    const setupDatabase = async () => {
      try {
        await DatabaseManager.initDB();
        console.log('Base de dados inicializada com sucesso!');
      } catch (error) {
        console.error('Erro ao inicializar a base de dados:', error);
      }
    };

    setupDatabase();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#04004C" />
      <Routes />
    </NavigationContainer>
  );
}