# 🚀 APEC - Aplicativo de Planejamento, Execução e Controle

> **Projeto Acadêmico:** Aplicativo mobile focado no controle financeiro pessoal, desenvolvido estritamente com React Native e JavaScript puro, sem o uso de bibliotecas de UI de terceiros.

---

## 📱 Sobre o Projeto

O **APEC** é um gerenciador financeiro inteligente projetado com uma interface de estilo *Industrial Moderno*. Ele permite que o usuário registre seus ganhos, configure sua frequência de recebimento e acompanhe seus gastos diários através de um dashboard analítico dinâmico. 

Este projeto foi construído focando em **alta performance e código limpo**, utilizando padrões de projeto arquiteturais de nível de mercado.

## ✨ Funcionalidades

### Obrigatórias
- Cadastro de gastos com validação de campos.
- Listagem dinâmica dos registros utilizando `FlatList` otimizada.
- Armazenamento local e persistência de dados com **SQLite**.
- Estilização construída 100% à mão utilizando `StyleSheet`.
- Gerenciamento de estado local com `useState`.
- Navegação entre telas com `React Navigation` (Stack).

### Extras e Diferenciais
- **Dashboard Analítico:** Gráficos de barra verticais construídos com matemática pura (sem bibliotecas externas) usando Flexbox.
- **Configuração de Renda:** Cálculo em tempo real do saldo com base no salário e no período de recebimento configurados.
- **Filtros Avançados (Strategy):** Filtragem de gastos por Semana, Mês, Ano ou Período Customizado.
- **Calendário Nativo:** Integração com o calendário do sistema operacional (Android/iOS) para seleção precisa de datas.
- **Navegação por Gestos (Swipe):** Troca de abas fluida arrastando a tela para as laterais usando a API nativa `PanResponder`.
- **Global Custom TabBar:** Rodapé dinâmico que respeita as bordas do dispositivo (SafeArea) e a tela atual do usuário.
- **Alerta de Confirmação:** Segurança na exclusão de registros.

---

## 🏗️ Arquitetura e Padrões de Projeto (Design Patterns)

Para garantir um código escalável e de fácil manutenção, este projeto fugiu da abordagem amadora (arquivos gigantes) e implementou:

1. **Singleton:** Garantia de uma única instância global de conexão com o banco de dados `SQLite` para evitar *memory leaks*.
2. **Observer (via Context API):** Um estado global (`GastosContext`) que escuta as mudanças no banco de dados e notifica todas as telas simultaneamente, evitando renderizações desnecessárias.
3. **MVVM (Model-View-ViewModel):** Lógicas matemáticas e de filtragem foram separadas das telas visuais através de *Custom Hooks* (ex: `useEstatisticas` e `useHomeViewModel`).
4. **Strategy:** Isolamento da lógica de filtragem temporal (Semanal, Mensal, Anual) para facilitar manutenções futuras.

---

## 🛠️ Tecnologias Utilizadas

- **React Native** (Componentes Funcionais)
- **JavaScript** (ES6+)
- **Expo** (Framework de Desenvolvimento)
- **Expo SQLite** (Banco de Dados Local)
- **React Navigation** (Roteamento)
- **React Native Safe Area Context** (Tratamento de Bordas Físicas)

---

## ⚙️ Instruções de Instalação e Execução

### Opção 1: Testar no Emulador / Expo Go (Desenvolvimento)

1. Certifique-se de ter o **Node.js** e o **Expo CLI** instalados em sua máquina.
2. Clone este repositório: `git clone -b oficial-apec https://github.com/DynamicBR/APEC.git`
3. Abra o terminal na pasta do projeto e use: `npm install`
4. Abra ou instale **Expo Go** na loja de apps do seu celular
5. Execute `npx expo start`
6. Escaneie o QRCode com o Expo Go
