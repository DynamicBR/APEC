import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// 1. IMPORTAÇÃO DO BANCO DE DADOS
import { DatabaseManager } from '../database/database';

export default function AddExpenseScreen({ navigation }) {
  // Gerenciamento de estado (Obrigatório)
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState('');

  // Estados para controle de foco visual
  const [focusedField, setFocusedField] = useState(null);

  // 2. FUNÇÃO ASSÍNCRONA PARA SALVAR NO BANCO
  const handleSalvar = async () => {
    // Validação 1: Campos preenchidos
    if (!descricao || !categoria || !valor || !data) {
      Alert.alert("Erro de Validação", "Todos os campos devem ser preenchidos.");
      return;
    }

    // Validação 2: Valor maior que zero
    const valorNumerico = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      Alert.alert("Erro de Validação", "O valor deverá ser maior que zero.");
      return;
    }

    try {
      // Montando o objeto do gasto
      const novoGasto = {
        descricao,
        categoria,
        valor: valorNumerico,
        data
      };

      // Inserindo no banco de dados local SQLite
      await DatabaseManager.inserirGasto(novoGasto);

      // Limpando os campos após salvar
      setDescricao('');
      setCategoria('');
      setValor('');
      setData('');

      // 3. RETORNO OBRIGATÓRIO PARA A TELA INICIAL
      Alert.alert(
        "Sucesso", 
        "Gasto cadastrado com sucesso!",
        [
          { 
            text: "OK", 
            onPress: () => navigation.navigate('Home') 
          }
        ]
      );

    } catch (error) {
      console.error("Erro ao salvar o gasto: ", error);
      Alert.alert("Erro", "Ocorreu um erro ao salvar o gasto no banco de dados.");
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        <View style={styles.formCard}>
          
          {/* Campo: Descrição */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>DESCRIÇÃO DO GASTO</Text>
            <View style={[styles.inputWrapper, focusedField === 'descricao' && styles.inputWrapperFocused]}>
              <MaterialIcons name="edit" size={20} color="#907069" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Ex: Almoço com cliente"
                placeholderTextColor="#907069"
                value={descricao}
                onChangeText={setDescricao}
                onFocus={() => setFocusedField('descricao')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Campo: Categoria */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>CATEGORIA</Text>
            <View style={[styles.inputWrapper, focusedField === 'categoria' && styles.inputWrapperFocused]}>
              <MaterialIcons name="category" size={20} color="#907069" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Ex: Alimentação, Transporte"
                placeholderTextColor="#907069"
                value={categoria}
                onChangeText={setCategoria}
                onFocus={() => setFocusedField('categoria')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Campo: Valor */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>VALOR (R$)</Text>
            <View style={[styles.inputWrapper, focusedField === 'valor' && styles.inputWrapperFocused]}>
              <MaterialIcons name="attach-money" size={20} color="#907069" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="0,00"
                placeholderTextColor="#907069"
                keyboardType="numeric"
                value={valor}
                onChangeText={setValor}
                onFocus={() => setFocusedField('valor')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Campo: Data */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>DATA</Text>
            <View style={[styles.inputWrapper, focusedField === 'data' && styles.inputWrapperFocused]}>
              <MaterialIcons name="calendar-today" size={20} color="#907069" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="DD/MM/AAAA"
                placeholderTextColor="#907069"
                value={data}
                onChangeText={setData}
                onFocus={() => setFocusedField('data')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.primaryButton} 
            activeOpacity={0.8}
            onPress={handleSalvar}
          >
            <Text style={styles.buttonText}>SALVAR GASTO</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ebfdff',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  formCard: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e4beb6',
    shadowColor: '#d5e6e8',
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5b403a',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ebfdff',
    borderWidth: 1,
    borderColor: '#e4beb6',
    borderRadius: 4,
    paddingHorizontal: 12,
  },
  inputWrapperFocused: {
    borderColor: '#c62b08',
    borderWidth: 2,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f1e20',
  },
  primaryButton: {
    backgroundColor: '#c62b08',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  }
});