import { useContext, useMemo } from 'react';
import { Alert } from 'react-native';
import { GastosContext } from '../contexts/GastosContext';

// 2. PADRÃO MVVM (ViewModel): Retiramos a lógica de cálculo de dentro da tela (View)
export function useHomeViewModel() {
  // Assina o Observer
  const { gastos, config, removerGasto } = useContext(GastosContext);

  // Calcula o saldo total automaticamente e reativamente quando 'gastos' ou 'config' mudarem
  const saldoTotal = useMemo(() => {
    const totalGastos = gastos.reduce((acc, item) => acc + item.valor, 0);
    return config?.salario ? config.salario - totalGastos : -totalGastos;
  }, [gastos, config]);

  const handleExcluir = (id, descricao) => {
    Alert.alert(
      "Excluir Gasto",
      `Tem certeza que deseja excluir o gasto "${descricao}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: () => removerGasto(id) }
      ]
    );
  };

  // Retorna apenas o que a View precisa para se desenhar
  return { gastos, saldoTotal, handleExcluir };
}