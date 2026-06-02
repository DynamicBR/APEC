// src/screens/WelcomeScreen.js
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  SafeAreaView 
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Área da Logomarca */}
        <View style={styles.logoContainer}>
          {/* O componente Image assumirá que você salvou a logo em assets/ */}
          {/* Ajuste o caminho do require conforme o nome do seu arquivo de imagem */}
          <Image 
            source={require('../../assets/logo-final.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Textos Descritivos */}
        <View style={styles.textContainer}>
          <View style={styles.titleWrapper}>
            <Text style={styles.title}>APEC</Text>
            <View style={styles.titleAccent} />
          </View>
          <Text style={styles.subtitle}>
            Aplicativo de Planejamento, Execução e Controle
          </Text>
        </View>

        {/* Botões de Ação */}
        <View style={styles.buttonContainer}>
          
          {/* Botão Primário -> Vai para a Tela Inicial (Listagem) */}
          <TouchableOpacity 
            style={styles.primaryButton} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.primaryButtonText}>ENTRAR NO SISTEMA</Text>
            <MaterialIcons name="arrow-forward" size={18} color="#ffffff" style={styles.iconRight} />
          </TouchableOpacity>

          {/* Botão Secundário -> Vai direto para o Cadastro de Gasto */}
          <TouchableOpacity 
            style={styles.secondaryButton} 
            activeOpacity={0.6}
            onPress={() => navigation.navigate('AddExpense')}
          >
            <Text style={styles.secondaryButtonText}>CADASTRAR NOVO GASTO</Text>
          </TouchableOpacity>

        </View>

        {/* Rodapé / Meta Técnica (Estilo Industrial) */}
        <View style={[styles.footer, { bottom: Math.max(24, insets.bottom + 10) }]}>
          <Text style={styles.footerText}>SYS_VER_1.0.4 // LOCAL_DB_ACTIVE</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ebfdff', // surface
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    // Sombra sutil para dar destaque à logo
    shadowColor: '#04004C',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 48,
    width: '100%',
  },
  titleWrapper: {
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#d5e6e8', // surface-variant
    paddingBottom: 8,
    width: '100%',
    position: 'relative',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#110f55', // on-secondary-fixed (do seu HTML)
    letterSpacing: 2,
  },
  titleAccent: {
    position: 'absolute',
    bottom: -1,
    width: 48,
    height: 2,
    backgroundColor: '#c62b08', // primary-container
  },
  subtitle: {
    fontSize: 16,
    color: '#5b403a', // on-surface-variant
    marginTop: 16,
    textAlign: 'center',
    fontWeight: '500',
  },
  buttonContainer: {
    width: '100%',
    gap: 16, // Espaçamento entre os botões
  },
  primaryButton: {
    backgroundColor: '#c62b08', // primary-container
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    // Estilo de sombra industrial hard
    shadowColor: '#8c1800',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  iconRight: {
    marginLeft: 8,
  },
  secondaryButton: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#04004C', // Deep Command
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 8,
  },
  secondaryButtonText: {
    color: '#04004C',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 24,
  },
  footerText: {
    fontSize: 10,
    color: '#907069', // outline
    letterSpacing: 2,
  }
});