// App.js
import React, { useEffect, useState } from 'react';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import Routes from './src/navigation/routes';
import { DatabaseManager } from './src/database/database';
import { StatusBar, View, ActivityIndicator } from 'react-native';
import CustomTabBar from './src/components/CustomTabBar'; // IMPORTAÇÃO DO RODAPÉ
import { GastosProvider } from './src/contexts/GastosContext'; // PADRÃO OBSERVER
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  
  // 1. Referência para o container e estado da rota atual
  const navigationRef = useNavigationContainerRef();
  const [currentRoute, setCurrentRoute] = useState('Welcome');
  const [isDbReady, setIsDbReady] = useState(false);
  
  useEffect(() => {
    // Inicializa a base de dados SQLite ao abrir a aplicação
    const setupDatabase = async () => {
      try {
        await DatabaseManager.initDB();
        console.log('Base de dados inicializada com sucesso!');
        setIsDbReady(true); // Libera o app após o banco carregar
      } catch (error) {
        console.error('Erro ao inicializar a base de dados:', error);
      }
    };

    setupDatabase();
  }, []);

  // Mostra uma tela de carregamento enquanto o banco não estiver pronto
  if (!isDbReady) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ebfdff' }}>
          <ActivityIndicator size="large" color="#c62b08" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer
        ref={navigationRef}
        onReady={() => {
          setCurrentRoute(navigationRef.getCurrentRoute()?.name);
        }}
        onStateChange={() => {
          setCurrentRoute(navigationRef.getCurrentRoute()?.name);
        }}
      >
        <StatusBar barStyle="light-content" backgroundColor="#04004C" />
      {/* PADRÃO OBSERVER: Envolvemos a aplicação com o Provider para distribuir o estado global */}
      <GastosProvider>
        {/* Container Principal que divide a tela entre as Rotas e o Rodapé */}
        <View style={{ flex: 1 }}>
          <Routes />
          {/* RODAPÉ FIXO AQUI */}
          <CustomTabBar 
            currentRouteName={currentRoute} 
            onNavigate={(routeName) => navigationRef.navigate(routeName)} 
          />
        </View>
      </GastosProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}