// src/components/CustomTabBar.js
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomTabBar({ currentRouteName, onNavigate }) {
  const insets = useSafeAreaInsets();

  // Esconde o rodapé nas telas onde ele não deve aparecer
  if (currentRouteName === 'Welcome' || currentRouteName === 'AddExpense') {
    return null;
  }

  return (
    <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      
      {/* Botão HOME */}
      <TouchableOpacity 
        style={currentRouteName === 'Home' ? styles.navItemActive : styles.navItem}
        onPress={() => onNavigate('Home')}
      >
        <MaterialIcons 
          name="home" 
          size={24} 
          color={currentRouteName === 'Home' ? '#ffe1db' : '#5b403a'} 
        />
        <Text style={currentRouteName === 'Home' ? styles.navTextActive : styles.navText}>Início</Text>
      </TouchableOpacity>

      {/* Botão STATS */}
      <TouchableOpacity 
        style={currentRouteName === 'Stats' ? styles.navItemActive : styles.navItem}
        onPress={() => onNavigate('Stats')}
      >
        <MaterialIcons 
          name="query-stats" 
          size={24} 
          color={currentRouteName === 'Stats' ? '#ffe1db' : '#5b403a'} 
        />
        <Text style={currentRouteName === 'Stats' ? styles.navTextActive : styles.navText}>Análises</Text>
      </TouchableOpacity>

      {/* Botão SETTINGS */}
      <TouchableOpacity 
        style={currentRouteName === 'Settings' ? styles.navItemActive : styles.navItem}
        onPress={() => onNavigate('Settings')}
      >
        <MaterialIcons 
          name="settings" 
          size={24} 
          color={currentRouteName === 'Settings' ? '#ffe1db' : '#5b403a'} 
        />
        <Text style={currentRouteName === 'Settings' ? styles.navTextActive : styles.navText}>Configurações</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ebfdff',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e4beb6',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  navItemActive: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#c62b08', 
    borderRadius: 12,
  },
  navText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5b403a',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  navTextActive: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffe1db',
    marginTop: 4,
    textTransform: 'uppercase',
  }
});