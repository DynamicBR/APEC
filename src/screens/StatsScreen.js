import React, { useState, useCallback, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  TouchableOpacity, 
  PanResponder,
  Platform
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

// Importação do nosso "Motor" (ViewModel)
import { useEstatisticas } from '../hooks/useEstatistica';

export default function StatsScreen({ navigation }) {
  // Consumimos o nosso Custom Hook (Padrão MVVM)
  const { total, categorias, maioresGastos, carregarDados } = useEstatisticas();

  // Estados locais para a Interface
  const [activeTab, setActiveTab] = useState('Mês');
  const [dataInicio, setDataInicio] = useState(new Date());
  const [dataFim, setDataFim] = useState(new Date());
  
  // Controle do Calendário
  const [showPicker, setShowPicker] = useState(false);
  const [pickerType, setPickerType] = useState('inicio'); // 'inicio' ou 'fim'

  // Atualiza os dados sempre que o ecrã ganha foco
  useFocusEffect(
    useCallback(() => {
      carregarDados(activeTab, dataInicio, dataFim);
    }, [activeTab, dataInicio, dataFim]) // Recarrega se os filtros mudarem
  );

  // Lógica do Deslize (Swipe)
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        return Math.abs(gestureState.dx) > 20 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx < -50) navigation.navigate('Settings');
        else if (gestureState.dx > 50) navigation.navigate('Home');
      },
    })
  ).current;

  // Lidar com a seleção de data no Calendário Nativo
  const onDateChange = (event, selectedDate) => {
    setShowPicker(Platform.OS === 'ios'); // No iOS o modal não fecha sozinho
    if (selectedDate) {
      if (pickerType === 'inicio') {
        setDataInicio(selectedDate);
      } else {
        setDataFim(selectedDate);
      }
    }
  };

  const abrirCalendario = (tipo) => {
    setPickerType(tipo);
    setActiveTab('Customizado'); // Muda automaticamente para a aba customizada
    setShowPicker(true);
  };

  return (
    <SafeAreaView style={styles.container} {...panResponder.panHandlers}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* FILTROS DE TEMPO (Padrão Strategy Visual) */}
        <View style={styles.tabContainer}>
          {['Semana', 'Mês', 'Ano', 'Customizado'].map((tab) => (
            <TouchableOpacity 
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
              {activeTab === tab && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* SELETORES DE DATA (Aparecem apenas se "Customizado" estiver ativo) */}
        {activeTab === 'Customizado' && (
          <View style={styles.customDateContainer}>
            <TouchableOpacity style={styles.dateButton} onPress={() => abrirCalendario('inicio')}>
              <MaterialIcons name="event" size={16} color="#04004C" />
              <Text style={styles.dateText}>Início: {dataInicio.toLocaleDateString('pt-BR')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.dateButton} onPress={() => abrirCalendario('fim')}>
              <MaterialIcons name="event" size={16} color="#04004C" />
              <Text style={styles.dateText}>Fim: {dataFim.toLocaleDateString('pt-BR')}</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* CARD DO TOTAL (Valor do Período Filtrado) */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>TOTAL DO PERÍODO</Text>
          <Text style={styles.heroValue}>
            R$ {total.toFixed(2).replace('.', ',')}
          </Text>
        </View>

        {/* DASHBOARD: GRÁFICO DE BARRAS NATIVO (Sem Bibliotecas!) */}
        <Text style={styles.sectionTitle}>Análise por Categoria</Text>
        <View style={styles.chartCard}>
          <View style={styles.chartContainer}>
            {categorias.length > 0 ? categorias.map((cat, index) => (
              <View key={index} style={styles.barWrapper}>
                {/* O valor em cima da barra */}
                <Text style={styles.barValueText} numberOfLines={1} adjustsFontSizeToFit>
                  R${Math.round(cat.valor)}
                </Text>
                
                {/* A Barra Vertical do Gráfico */}
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { height: `${cat.alturaBarra}%` }]} />
                </View>
                
                {/* A Legenda (Nome da categoria) */}
                <Text style={styles.barLabelText} numberOfLines={1}>
                  {cat.nome.substring(0, 3).toUpperCase()}
                </Text>
              </View>
            )) : (
              <View style={styles.emptyChart}>
                <MaterialIcons name="bar-chart" size={48} color="#5b403a" />
                <Text style={styles.emptyText}>Sem dados neste período</Text>
              </View>
            )}
          </View>
        </View>

        {/* LISTA: MAIORES GASTOS DO PERÍODO */}
        <Text style={styles.sectionTitle}>Top 3 Maiores Gastos</Text>
        <View style={styles.listCard}>
          {maioresGastos.length > 0 ? maioresGastos.map((gasto) => (
            <View key={gasto.id} style={styles.topExpenseItem}>
              <View style={styles.topExpenseLeft}>
                <View style={styles.iconBox}>
                  <MaterialIcons name="priority-high" size={20} color="#c62b08" />
                </View>
                <View>
                  <Text style={styles.topExpenseTitle}>{gasto.descricao}</Text>
                  <Text style={styles.topExpenseCat}>{gasto.data} • {gasto.categoria}</Text>
                </View>
              </View>
              <Text style={styles.topExpenseValue}>R$ {gasto.valor.toFixed(2).replace('.', ',')}</Text>
            </View>
          )) : (
            <Text style={styles.emptyText}>Nenhum gasto registado.</Text>
          )}
        </View>

      </ScrollView>

      {/* Renderização do Calendário do Sistema Operativo */}
      {showPicker && (
        <DateTimePicker
          value={pickerType === 'inicio' ? dataInicio : dataFim}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}
    </SafeAreaView>
  );
}

// Estilização Industrial Moderna (Rigorosamente com StyleSheet)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ebfdff' },
  scrollContent: { padding: 16, paddingBottom: 40 },
  
  // Tabs (Filtros)
  tabContainer: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 4, borderWidth: 1, borderColor: '#e4beb6', overflow: 'hidden', marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', backgroundColor: '#ebfdff', borderRightWidth: 1, borderRightColor: '#e4beb6' },
  tabActive: { backgroundColor: '#04004C' },
  tabText: { fontSize: 10, fontWeight: 'bold', color: '#5b403a', textTransform: 'uppercase' },
  tabTextActive: { color: '#ffffff' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, backgroundColor: '#c62b08' },
  
  // Data Customizada
  customDateContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, gap: 8 },
  dateButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#04004C', paddingVertical: 10, borderRadius: 4 },
  dateText: { marginLeft: 6, fontSize: 12, fontWeight: 'bold', color: '#04004C' },
  
  // Herói (Total)
  heroCard: { backgroundColor: '#04004C', padding: 24, borderRadius: 8, marginBottom: 24, elevation: 5, shadowColor: '#c62b08', shadowOffset: { width: 4, height: 4 }, shadowOpacity: 1, shadowRadius: 0 },
  heroLabel: { color: '#DDDD9D', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 8 },
  heroValue: { color: '#ffffff', fontSize: 36, fontWeight: '900' },
  
  // Gráfico de Barras Nativo
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f1e20', marginBottom: 12, textTransform: 'uppercase' },
  chartCard: { backgroundColor: '#ffffff', borderRadius: 8, borderWidth: 1, borderColor: '#e4beb6', padding: 16, marginBottom: 24, elevation: 2 },
  chartContainer: { flexDirection: 'row', height: 220, alignItems: 'flex-end', justifyContent: 'space-around', paddingTop: 20 },
  barWrapper: { alignItems: 'center', width: 40, height: '100%', justifyContent: 'flex-end' },
  barValueText: { fontSize: 10, fontWeight: 'bold', color: '#5b403a', marginBottom: 4 },
  barTrack: { width: 24, flex: 1, backgroundColor: '#e4beb6', borderRadius: 4, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', backgroundColor: '#c62b08', borderRadius: 4 }, // A magia do gráfico acontece aqui!
  barLabelText: { fontSize: 10, fontWeight: 'bold', color: '#04004C', marginTop: 8 },
  emptyChart: { flex: 1, justifyContent: 'center', alignItems: 'center', height: '100%' },
  
  // Lista Top 3
  listCard: { backgroundColor: '#ffffff', borderRadius: 8, borderWidth: 1, borderColor: '#e4beb6', padding: 16 },
  topExpenseItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#e4beb6' },
  topExpenseLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconBox: { width: 40, height: 40, backgroundColor: '#ffe1db', justifyContent: 'center', alignItems: 'center', borderRadius: 4, marginRight: 12, borderWidth: 1, borderColor: '#c62b08' },
  topExpenseTitle: { fontSize: 14, fontWeight: '600', color: '#0f1e20' },
  topExpenseCat: { fontSize: 10, color: '#5b403a', marginTop: 2, textTransform: 'uppercase' },
  topExpenseValue: { fontSize: 16, fontWeight: 'bold', color: '#c62b08' },
  emptyText: { textAlign: 'center', fontStyle: 'italic', color: '#5b403a', marginTop: 8 }
});