// src/hooks/useEstatisticas.js
import { useState, useCallback } from 'react';
import { DatabaseManager } from '../database/database';

export function useEstatisticas() {
  // Estes são os estados que a nossa View (Ecrã) vai consumir
  const [total, setTotal] = useState(0);
  const [categorias, setCategorias] = useState([]);
  const [maioresGastos, setMaioresGastos] = useState([]);

  // A função principal que executa as Estratégias de Filtragem
  const carregarDados = useCallback(async (filtroStrategy = 'Mês', dataInicio = null, dataFim = null) => {
    try {
      // 1. Busca todos os gastos no repositório (SQLite)
      const todosGastos = await DatabaseManager.listarGastos();
      let gastosFiltrados = todosGastos;
      const hoje = new Date();

      // 2. PADRÃO STRATEGY: Aplica a filtragem consoante o período escolhido
      if (filtroStrategy === 'Semana') {
        const seteDiasAtras = new Date();
        seteDiasAtras.setDate(hoje.getDate() - 7);
        
        gastosFiltrados = todosGastos.filter(g => {
          const [dia, mes, ano] = g.data.split('/');
          const dataGasto = new Date(`${ano}-${mes}-${dia}`);
          return dataGasto >= seteDiasAtras && dataGasto <= hoje;
        });

      } else if (filtroStrategy === 'Mês') {
        gastosFiltrados = todosGastos.filter(g => {
          const [, mes, ano] = g.data.split('/');
          return parseInt(mes) === hoje.getMonth() + 1 && parseInt(ano) === hoje.getFullYear();
        });

      } else if (filtroStrategy === 'Ano') {
        gastosFiltrados = todosGastos.filter(g => {
          const [, , ano] = g.data.split('/');
          return parseInt(ano) === hoje.getFullYear();
        });

      } else if (filtroStrategy === 'Customizado' && dataInicio && dataFim) {
        gastosFiltrados = todosGastos.filter(g => {
          const [dia, mes, ano] = g.data.split('/');
          const dataGasto = new Date(`${ano}-${mes}-${dia}T00:00:00`);
          
          const inicio = new Date(dataInicio); inicio.setHours(0,0,0,0);
          const fim = new Date(dataFim); fim.setHours(23,59,59,999);
          
          return dataGasto >= inicio && dataGasto <= fim;
        });
      }

      // 3. MATEMÁTICA E AGREGAÇÃO (O ViewModel em ação)
      
      // Cálculo do Total do Período
      const valorTotal = gastosFiltrados.reduce((acc, curr) => acc + curr.valor, 0);
      setTotal(valorTotal);

      // Agrupamento de Gastos por Categoria (Para o Gráfico de Barras)
      const mapaCategorias = {};
      gastosFiltrados.forEach(g => {
        mapaCategorias[g.categoria] = (mapaCategorias[g.categoria] || 0) + g.valor;
      });

      // LÓGICA DO GRÁFICO: Descobrir qual categoria gastou mais para ser os "100%" da barra
      const valoresCategorias = Object.values(mapaCategorias);
      const maiorValorCategoria = valoresCategorias.length > 0 ? Math.max(...valoresCategorias) : 0;

      // Transformar o mapa num Array organizado para o ecrã renderizar
      const arrayCategorias = Object.keys(mapaCategorias).map(chave => {
        const valor = mapaCategorias[chave];
        // Calcula a altura da barra vertical (de 0 a 100%)
        const alturaBarra = maiorValorCategoria > 0 ? (valor / maiorValorCategoria) * 100 : 0;
        return { nome: chave, valor, alturaBarra };
      }).sort((a, b) => b.valor - a.valor);

      setCategorias(arrayCategorias);

      // 4. Maiores Gastos Individuais (Top 3)
      const top3 = [...gastosFiltrados].sort((a, b) => b.valor - a.valor).slice(0, 3);
      setMaioresGastos(top3);

    } catch (error) {
      console.error("Erro ao processar estatísticas:", error);
    }
  }, []);

  return {
    total,
    categorias,
    maioresGastos,
    carregarDados
  };
}