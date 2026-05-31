import React, { createContext, useState, useEffect, useCallback } from 'react';
import { DatabaseManager } from '../database/database';

// 1. PADRÃO OBSERVER: Criamos um "Sujeito" (Context) que vai notificar todos que o "assinam"
export const GastosContext = createContext({});

export const GastosProvider = ({ children }) => {
  const [gastos, setGastos] = useState([]);
  const [config, setConfig] = useState(null);

  // Função que busca a verdade absoluta no banco (SQLite) e atualiza o estado global
  const fetchDados = useCallback(async () => {
    try {
      const dados = await DatabaseManager.listarGastos();
      const configuracao = await DatabaseManager.obterConfiguracao();
      setGastos(dados);
      setConfig(configuracao);
    } catch (error) {
      console.error("Erro no Observer ao buscar dados:", error);
    }
  }, []);

  // Inicia a primeira busca quando o App abre
  useEffect(() => {
    fetchDados();
  }, [fetchDados]);

  // MÉTODOS DE AÇÃO: Sempre que uma ação modificar o banco, chamamos fetchDados()
  // Isso garante que TODAS as telas (Observers) recebam a atualização simultaneamente!
  const adicionarGasto = async (gasto) => {
    await DatabaseManager.inserirGasto(gasto);
    await fetchDados(); 
  };

  const removerGasto = async (id) => {
    await DatabaseManager.excluirGasto(id);
    await fetchDados();
  };

  const salvarConfig = async (novaConfig) => {
    await DatabaseManager.salvarConfiguracao(novaConfig);
    await fetchDados();
  };

  return (
    <GastosContext.Provider value={{ gastos, config, adicionarGasto, removerGasto, salvarConfig }}>
      {children}
    </GastosContext.Provider>
  );
};