import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  FlatList,
  SafeAreaView,
  Alert
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { DatabaseManager } from '../database/database';

export default function HomeScreen({ navigation }) {
  const [gastos, setGastos] = useState([]);
  const [saldoTotal, setSaldoTotal] = useState(0);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const carregarDados = async () => {
    try {
      const dados = await DatabaseManager.listarGastos();
      setGastos(dados);
      const total = dados.reduce((acumulador, item) => acumulador + item.valor, 0);
      setSaldoTotal(total);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    }
  };

  // Funcionalidade Extra: Alerta de Confirmação e Exclusão
  const handleExcluir = (id, descricao) => {
    Alert.alert(
      "Excluir Gasto",
      `Tem certeza que deseja excluir o gasto "${descricao}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive",
          onPress: async () => {
            try {
              await DatabaseManager.excluirGasto(id);
              carregarDados(); // Recarrega a lista e o saldo após excluir
            } catch (error) {
              console.error("Erro ao excluir:", error);
            }
          } 
        }
      ]
    );
  };

  const renderExpenseItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemLeft}>
        <View style={styles.iconBox}>
          <MaterialIcons name="receipt-long" size={20} color="#04004C" /> 
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle}>{item.descricao}</Text>
          <View style={styles.itemSubtitleRow}>
            <MaterialIcons name="calendar-today" size={12} color="#5b403a" />
            <Text style={styles.itemSubtitle}> {item.data} • {item.categoria}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.itemRight}>
        <Text style={styles.itemValue}>
          - R$ {item.valor.toFixed(2).replace('.', ',')}
        </Text>
        {/* Botão de Excluir */}
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => handleExcluir(item.id, item.descricao)}
        >
          <MaterialIcons name="delete-outline" size={24} color="#C62B08" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <MaterialIcons name="account-balance" size={16} color="#DDDD9D" />
          <Text style={styles.heroLabel}>SALDO ATUAL</Text>
        </View>
        <Text style={styles.heroValue}>
          R$ {saldoTotal.toFixed(2).replace('.', ',')}
        </Text>
        <View style={styles.heroDecoration}>
          <View style={styles.heroDecoRed} />
          <View style={styles.heroDecoYellow} />
        </View>
      </View>

      <View style={styles.listHeader}>
        <MaterialIcons name="list-alt" size={24} color="#04004C" />
        <Text style={styles.listTitle}>Gastos Recentes</Text>
      </View>

      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderExpenseItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum gasto registrado ainda.</Text>
        }
      />

      <TouchableOpacity 
        style={styles.fab} 
        activeOpacity={0.8}
        onPress={() => navigation.navigate('AddExpense')}
      >
        <MaterialIcons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ebfdff' },
  heroCard: {
    backgroundColor: '#04004C', margin: 16, padding: 24, borderRadius: 8,
    shadowColor: '#C62B08', shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1, shadowRadius: 0, elevation: 8, overflow: 'hidden',
  },
  heroHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  heroLabel: { color: '#DDDD9D', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginLeft: 8 },
  heroValue: { color: '#ffffff', fontSize: 40, fontWeight: '900' },
  heroDecoration: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, flexDirection: 'row' },
  heroDecoRed: { flex: 1, backgroundColor: '#C62B08' },
  heroDecoYellow: { flex: 2, backgroundColor: '#DDDD9D', opacity: 0.3 },
  listHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 8 },
  listTitle: { fontSize: 20, fontWeight: 'bold', color: '#04004C', marginLeft: 8 },
  listContainer: { paddingHorizontal: 16, paddingBottom: 100 },
  itemCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#ffffff', padding: 12, marginBottom: 8, borderRadius: 4,
    borderWidth: 1, borderColor: '#DCDBDA',
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconBox: { width: 40, height: 40, backgroundColor: '#CFE0E2', justifyContent: 'center', alignItems: 'center', borderRadius: 4, marginRight: 12 },
  itemInfo: { justifyContent: 'center', flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#0f1e20' },
  itemSubtitleRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  itemSubtitle: { fontSize: 12, color: '#5b403a' },
  itemRight: { flexDirection: 'row', alignItems: 'center' },
  itemValue: { fontSize: 16, fontWeight: 'bold', color: '#C62B08', marginRight: 12 },
  deleteButton: { padding: 4 },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#5b403a', fontStyle: 'italic' },
  fab: {
    position: 'absolute', bottom: 24, right: 16, width: 60, height: 60,
    backgroundColor: '#C62B08', borderRadius: 30, justifyContent: 'center', alignItems: 'center',
    shadowColor: '#04004C', shadowOffset: { width: 4, height: 4 }, shadowOpacity: 1, shadowRadius: 0, elevation: 6,
  }
});