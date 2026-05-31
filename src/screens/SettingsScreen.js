import React, { useState, useEffect, useRef, useContext } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  Alert,
  PanResponder
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { GastosContext } from '../contexts/GastosContext';

export default function SettingsScreen({ navigation }) {
  // Assina o Observer
  const { config, salvarConfig } = useContext(GastosContext);

  const [salario, setSalario] = useState('');
  const [frequencia, setFrequencia] = useState(1);
  const [periodo, setPeriodo] = useState('');

  // LÓGICA DE GESTO (SWIPE)
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        return Math.abs(gestureState.dx) > 20 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
      },
      onPanResponderRelease: (evt, gestureState) => {
        // Arrastou o dedo para a DIREITA (dx positivo) -> Volta para STATS
        if (gestureState.dx > 50) {
          navigation.navigate('Stats');
        }
      },
    })
  ).current;

  // Carrega a configuração existente ao abrir a tela
  useEffect(() => {
    if (config) {
      setSalario(config.salario.toString());
      setFrequencia(config.frequencia);
      setPeriodo(config.periodo);
    }
  }, [config]);

  // Reseta o período sempre que o usuário muda a frequência
  const handleFrequenciaChange = (valor) => {
    setFrequencia(valor);
    setPeriodo(''); 
  };

  const handleSalvar = async () => {
    const salarioNumerico = parseFloat(salario.replace(',', '.'));
    
    if (isNaN(salarioNumerico) || salarioNumerico <= 0) {
      Alert.alert("Erro", "Insira um valor de salário válido.");
      return;
    }
    if (!periodo) {
      Alert.alert("Erro", "Selecione o período de recebimento.");
      return;
    }

    try {
      // Em vez de salvar direto no banco, usa o Observer para notificar o App todo
      await salvarConfig({
        salario: salarioNumerico,
        frequencia: frequencia,
        periodo: periodo
      });
      Alert.alert("Sucesso", "Configuração salva! Seu saldo será calculado com base nesta renda.");
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao salvar configuração:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container} {...panResponder.panHandlers}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <MaterialIcons name="settings" size={32} color="#04004C" />
          <Text style={styles.headerTitle}>Configurações de Renda</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>QUAL A SUA RENDA MENSAL? (R$)</Text>
          <View style={styles.inputWrapper}>
            <MaterialIcons name="attach-money" size={20} color="#907069" />
            <TextInput
              style={styles.input}
              placeholder="Ex: 5000,00"
              keyboardType="numeric"
              value={salario}
              onChangeText={setSalario}
            />
          </View>

          <Text style={styles.label}>QUANTAS VEZES RECEBE NO MÊS?</Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity 
              style={[styles.optionButton, frequencia === 1 && styles.optionActive]}
              onPress={() => handleFrequenciaChange(1)}
            >
              <Text style={[styles.optionText, frequencia === 1 && styles.optionTextActive]}>1 Vez</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.optionButton, frequencia === 2 && styles.optionActive]}
              onPress={() => handleFrequenciaChange(2)}
            >
              <Text style={[styles.optionText, frequencia === 2 && styles.optionTextActive]}>2 Vezes</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>QUAL O PERÍODO DE RECEBIMENTO?</Text>
          
          {/* Renderização Condicional do Período */}
          {frequencia === 1 ? (
            <View style={styles.optionsColumn}>
              {['Primeiro dia útil do mês', 'Último dia do mês'].map((item) => (
                <TouchableOpacity 
                  key={item}
                  style={[styles.periodButton, periodo === item && styles.optionActive]}
                  onPress={() => setPeriodo(item)}
                >
                  <Text style={[styles.periodText, periodo === item && styles.optionTextActive]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.optionsColumn}>
              {['Entre os dias 5 e 15', 'Entre os dias 15 e 30'].map((item) => (
                <TouchableOpacity 
                  key={item}
                  style={[styles.periodButton, periodo === item && styles.optionActive]}
                  onPress={() => setPeriodo(item)}
                >
                  <Text style={[styles.periodText, periodo === item && styles.optionTextActive]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <TouchableOpacity style={styles.saveButton} onPress={handleSalvar}>
            <Text style={styles.saveButtonText}>SALVAR CONFIGURAÇÃO</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ebfdff' },
  scrollContent: { padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, paddingHorizontal: 8 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#04004C', marginLeft: 12 },
  card: { backgroundColor: '#ffffff', padding: 20, borderRadius: 8, borderWidth: 1, borderColor: '#e4beb6', elevation: 4 },
  label: { fontSize: 12, fontWeight: 'bold', color: '#5b403a', marginBottom: 8, marginTop: 16 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#DCDBDA', borderRadius: 4, paddingHorizontal: 12, backgroundColor: '#ebfdff' },
  input: { flex: 1, paddingVertical: 12, fontSize: 18, color: '#0f1e20', fontWeight: 'bold' },
  optionsRow: { flexDirection: 'row', gap: 12 },
  optionsColumn: { flexDirection: 'column', gap: 8 },
  optionButton: { flex: 1, paddingVertical: 12, borderWidth: 1, borderColor: '#04004C', borderRadius: 4, alignItems: 'center' },
  periodButton: { paddingVertical: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: '#04004C', borderRadius: 4 },
  optionActive: { backgroundColor: '#04004C' },
  optionText: { color: '#04004C', fontWeight: 'bold' },
  periodText: { color: '#04004C', fontWeight: '600' },
  optionTextActive: { color: '#ffffff' },
  saveButton: { backgroundColor: '#c62b08', paddingVertical: 16, borderRadius: 8, alignItems: 'center', marginTop: 32 },
  saveButtonText: { color: '#ffffff', fontWeight: 'bold', letterSpacing: 1 }
});