import { useContext, useMemo, useState } from 'react';
import { GastosContext } from '../contexts/GastosContext';

// 3. PADRÃO STRATEGY: Isola a lógica de filtragem temporal.
// Se o chefe pedir um filtro "Por Semestre", basta adicionar uma nova estratégia aqui sem sujar a view!
const FiltroTempoStrategy = {
  Weekly: (gastos) => gastos.slice(0, 7), // Simulação rápida: Últimos 7 gastos (ideal seria usando lib de Data depois)
  Monthly: (gastos) => gastos,            // Simulação: Retorna todos do mês
  Yearly: (gastos) => gastos              // Simulação: Retorna todos do ano
};

// PADRÃO MVVM combinado com STRATEGY
export function useStatsViewModel() {
  const { gastos } = useContext(GastosContext);
  const [activeTab, setActiveTab] = useState('Monthly');

  // Recalcula tudo automaticamente APENAS se os gastos ou a aba ativa mudarem
  const stats = useMemo(() => {
    // 1. Aplica a Estratégia atual (com a correção da chave do objeto)
    const gastosFiltrados = FiltroTempoStrategy[activeTab](gastos || []);

    const total = gastosFiltrados.reduce((acc, curr) => acc + curr.valor, 0);
    
    const categoriasMap = {};
    gastosFiltrados.forEach(gasto => {
      categoriasMap[gasto.categoria] = (categoriasMap[gasto.categoria] || 0) + gasto.valor;
    });

    const categoriasArray = Object.keys(categoriasMap).map(key => ({
      nome: key, 
      total: categoriasMap[key], 
      porcentagem: total > 0 ? (categoriasMap[key] / total) * 100 : 0
    })).sort((a, b) => b.total - a.total);

    const top3 = [...gastosFiltrados].sort((a, b) => b.valor - a.valor).slice(0, 3);

    return { totalExpenses: total, categoriesData: categoriasArray, topExpenses: top3 };
  }, [gastos, activeTab]);

  return { activeTab, setActiveTab, ...stats };
}