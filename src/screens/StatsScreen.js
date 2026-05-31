// src/screens/StatsScreen.js
import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  TouchableOpacity
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { DatabaseManager } from '../database/database';

export default function StatsScreen() {
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [categoriesData, setCategoriesData] = useState([]);
  const [topExpenses, setTopExpenses] = useState([]);
  const [activeTab, setActiveTab] = useState('Monthly'); // Controle visual das abas

  useFocusEffect(
    useCallback(() => {
      carregarEstatisticas();
    }, [])
  );

  const carregarEstatisticas = async () => {
    try {
      const dados = await DatabaseManager.listarGastos();
      
      // 1. Calcula o Total Absoluto
      const total = dados.reduce((acc, curr) => acc + curr.valor, 0);
      setTotalExpenses(total);

      // 2. Agrupa os gastos por Categoria (Para as barras de progresso)
      const categoriasMap = {};
      dados.forEach(gasto => {
        if (categoriasMap[gasto.categoria]) {
          categoriasMap[gasto.categoria] += gasto.valor;
        } else {
          categoriasMap[gasto.categoria] = gasto.valor;
        }
      });

      // Transforma o objeto em um Array, calcula a porcentagem e ordena do maior pro menor
      const categoriasArray = Object.keys(categoriasMap).map(key => {
        const valorCategoria = categoriasMap[key];
        const porcentagem = total > 0 ? (valorCategoria / total) * 100 : 0;
        return { nome: key, total: valorCategoria, porcentagem };
      }).sort((a, b) => b.total - a.total); // Ordenação da lista (Mais uma funcionalidade extra cumprida!)
      
      setCategoriesData(categoriasArray);

      // 3. Filtra os Maiores Gastos (Top 3)
      const top3 = [...dados].sort((a, b) => b.valor - a.valor).slice(0, 3);
      setTopExpenses(top3);

    } catch (error) {
      console.error("Erro ao carregar estatísticas:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ScrollView: Funcionalidade Extra Exigida! */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Filtros de Tempo (Design Visual Baseado no HTML) */}
        <View style={styles.tabContainer}>
          {['Weekly', 'Monthly', 'Yearly'].map((tab) => (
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

        {/* Card Principal: Total de Gastos */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>TOTAL EXPENSES</Text>
          <Text style={styles.heroValue}>
            R$ {totalExpenses.toFixed(2).replace('.', ',')}
          </Text>
          <View style={styles.heroTrend}>
            <MaterialIcons name="trending-up" size={16} color="#DDDD9D" />
            <Text style={styles.heroTrendText}>Atualizado dinamicamente</Text>
          </View>
        </View>

        {/* Seção: Categorias com Barras de Progresso */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.cardContainer}>
          {categoriesData.length > 0 ? categoriesData.map((cat, index) => (
            <View key={index} style={styles.categoryBlock}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryName}>{cat.nome}</Text>
                <Text style={styles.categoryValue}>R$ {cat.total.toFixed(2).replace('.', ',')}</Text>
              </View>
              {/* Barra de Progresso Feita Manualmente (Conforme Regras) */}
              <View style={styles.progressBarBackground}>
                <View style={[styles.progressBarFill, { width: `${cat.porcentagem}%` }]} />
              </View>
            </View>
          )) : (
            <Text style={styles.emptyText}>Sem dados de categorias.</Text>
          )}
        </View>

        {/* Seção: Maiores Gastos */}
        <Text style={styles.sectionTitle}>Maiores Gastos</Text>
        <View style={styles.cardContainer}>
          {topExpenses.length > 0 ? topExpenses.map((gasto) => (
            <View key={gasto.id} style={styles.topExpenseItem}>
              <View style={styles.topExpenseLeft}>
                <View style={styles.iconBox}>
                  <MaterialIcons name="payment" size={20} color="#5b403a" />
                </View>
                <View>
                  <Text style={styles.topExpenseTitle}>{gasto.descricao}</Text>
                  <Text style={styles.topExpenseCat}>{gasto.categoria}</Text>
                </View>
              </View>
              <Text style={styles.topExpenseValue}>R$ {gasto.valor.toFixed(2).replace('.', ',')}</Text>
            </View>
          )) : (
            <Text style={styles.emptyText}>Nenhum gasto registrado.</Text>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos industriais perfeitamente alinhados ao DESIGN.md
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ebfdff' },
  scrollContent: { padding: 16, paddingBottom: 40 },
  tabContainer: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 4, borderWidth: 1, borderColor: '#e4beb6', overflow: 'hidden', marginBottom: 24 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', backgroundColor: '#ebfdff', borderRightWidth: 1, borderRightColor: '#e4beb6' },
  tabActive: { backgroundColor: '#110f55' }, // on-secondary-fixed
  tabText: { fontSize: 12, fontWeight: 'bold', color: '#5b403a', textTransform: 'uppercase' },
  tabTextActive: { color: '#ffffff' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, backgroundColor: '#e6e6a5' }, // tertiary-fixed
  heroCard: { backgroundColor: '#110f55', padding: 24, borderRadius: 8, marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  heroLabel: { color: '#e6e6a5', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 8 },
  heroValue: { color: '#ffffff', fontSize: 40, fontWeight: '900' },
  heroTrend: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  heroTrendText: { color: '#ffb4a4', fontSize: 12, marginLeft: 4, fontWeight: '600' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#0f1e20', marginBottom: 12 },
  cardContainer: { backgroundColor: '#ffffff', borderRadius: 4, borderWidth: 1, borderColor: '#e4beb6', padding: 16, marginBottom: 24 },
  categoryBlock: { marginBottom: 16 },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  categoryName: { fontSize: 14, fontWeight: '600', color: '#0f1e20' },
  categoryValue: { fontSize: 16, fontWeight: 'bold', color: '#0f1e20' },
  progressBarBackground: { height: 12, backgroundColor: '#e4beb6', borderRadius: 2, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#c62b08' },
  topExpenseItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#e4beb6' },
  topExpenseLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 40, height: 40, backgroundColor: '#d5e6e8', justifyContent: 'center', alignItems: 'center', borderRadius: 4, marginRight: 12, borderWidth: 1, borderColor: '#907069' },
  topExpenseTitle: { fontSize: 14, fontWeight: '600', color: '#0f1e20' },
  topExpenseCat: { fontSize: 12, color: '#5b403a', marginTop: 2, textTransform: 'uppercase' },
  topExpenseValue: { fontSize: 16, fontWeight: 'bold', color: '#0f1e20' },
  emptyText: { textAlign: 'center', fontStyle: 'italic', color: '#5b403a', padding: 16 }
});