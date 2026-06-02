import React, { useState, useContext } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
  FlatList
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker'; // Importação do Calendário
import { GastosContext } from '../contexts/GastosContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Categorias sugeridas pela regra do projeto
const CATEGORIAS_OPCOES = [
  'Lazer',
  'Alimentação',
  'Estudos',
  'Transporte',
  'Contas Domésticas',
  'Saúde'
];

export default function AddExpenseScreen({ navigation }) {
  // Assina o contexto para usar a função que avisa todas as telas (Observer)
  const { adicionarGasto } = useContext(GastosContext);

  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [valor, setValor] = useState('');
  
  // Estados para Data e Categoria
  const [data, setData] = useState(new Date()); 
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  const insets = useSafeAreaInsets();

  const [focusedField, setFocusedField] = useState(null);

  // Manipulador do Calendário
  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || data;
    setShowDatePicker(Platform.OS === 'ios'); // No iOS o modal não fecha sozinho
    setData(currentDate);
  };

  const handleSalvar = async () => {
    if (!descricao || !categoria || !valor) {
      Alert.alert("Erro de Validação", "Todos os campos devem ser preenchidos.");
      return;
    }

    const valorNumerico = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      Alert.alert("Erro de Validação", "O valor deverá ser maior que zero.");
      return;
    }

    try {
      const novoGasto = {
        descricao,
        categoria,
        valor: valorNumerico,
        data: data.toLocaleDateString('pt-BR') // Converte a data selecionada para o formato brasileiro
      };

      // Em vez de chamar o banco direto, chama o Contexto (Observer)
      await adicionarGasto(novoGasto);

      setDescricao('');
      setCategoria('');
      setValor('');
      setData(new Date());

      Alert.alert(
        "Sucesso", 
        "Gasto cadastrado com sucesso!",
        [{ text: "OK", onPress: () => navigation.navigate('Home') }]
      );
    } catch (error) {
      console.error("Erro ao salvar o gasto: ", error);
      Alert.alert("Erro", "Ocorreu um erro ao salvar o gasto.");
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={[styles.scrollContainer, { paddingBottom: Math.max(16, insets.bottom + 16) }]}>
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

          {/* NOVO Campo: Categoria (Custom Picker) */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>CATEGORIA</Text>
            <TouchableOpacity 
              style={styles.inputWrapper} 
              activeOpacity={0.7}
              onPress={() => setShowCategoryModal(true)}
            >
              <MaterialIcons name="category" size={20} color="#907069" style={styles.icon} />
              <Text style={[styles.input, { color: categoria ? '#0f1e20' : '#907069' }]}>
                {categoria || "Selecione uma categoria"}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={24} color="#04004C" />
            </TouchableOpacity>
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

          {/* NOVO Campo: Data (Calendário) */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>DATA</Text>
            <TouchableOpacity 
              style={styles.inputWrapper} 
              activeOpacity={0.7}
              onPress={() => setShowDatePicker(true)}
            >
              <MaterialIcons name="calendar-today" size={20} color="#907069" style={styles.icon} />
              <Text style={styles.input}>
                {data.toLocaleDateString('pt-BR')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Renderização do Calendário Nativo */}
          {showDatePicker && (
            <DateTimePicker
              value={data}
              mode="date"
              display="default"
              onChange={onChangeDate}
            />
          )}

          <TouchableOpacity style={styles.primaryButton} onPress={handleSalvar}>
            <Text style={styles.buttonText}>SALVAR GASTO</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal Customizado de Categorias (Design Industrial) */}
      <Modal visible={showCategoryModal} transparent={true} animationType="fade">
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowCategoryModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>SELECIONE A CATEGORIA</Text>
            <FlatList
              data={CATEGORIAS_OPCOES}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.categoryOption}
                  onPress={() => {
                    setCategoria(item);
                    setShowCategoryModal(false);
                  }}
                >
                  <Text style={styles.categoryOptionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ebfdff' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 16 },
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
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '600', color: '#5b403a', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 4 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ebfdff', borderWidth: 1, borderColor: '#e4beb6', borderRadius: 4, paddingHorizontal: 12, minHeight: 48 },
  inputWrapperFocused: { borderColor: '#c62b08', borderWidth: 2 },
  icon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 12, fontSize: 16, color: '#0f1e20' },
  primaryButton: { backgroundColor: '#c62b08', paddingVertical: 16, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#ffffff', fontSize: 14, fontWeight: 'bold', letterSpacing: 0.5, textTransform: 'uppercase' },
  
  // Estilos do Modal de Categorias
  modalOverlay: { flex: 1, backgroundColor: 'rgba(4, 0, 76, 0.5)', justifyContent: 'center', padding: 24 },
  modalContent: { backgroundColor: '#ffffff', borderRadius: 8, borderWidth: 2, borderColor: '#04004C', overflow: 'hidden', paddingBottom: 8 },
  modalTitle: { backgroundColor: '#04004C', color: '#ffffff', padding: 16, fontSize: 14, fontWeight: 'bold', textAlign: 'center', letterSpacing: 1 },
  categoryOption: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#e4beb6' },
  categoryOptionText: { fontSize: 16, color: '#0f1e20', fontWeight: '500' }
});