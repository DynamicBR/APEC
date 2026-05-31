import * as SQLite from 'expo-sqlite';

export class DatabaseManager {
  // Função auxiliar para obter a conexão com o banco de dados
  static async getDBConnection() {
    return await SQLite.openDatabaseAsync('gastos.db');
  }

  // Inicializa o banco de dados
  static async initDB() {
    await DatabaseManager.criarTabela();
  }

  // Cria a tabela caso ela não exista
  static async criarTabela() {
    const db = await DatabaseManager.getDBConnection();
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS gastos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        descricao TEXT NOT NULL,
        categoria TEXT NOT NULL,
        valor REAL NOT NULL,
        data TEXT NOT NULL
      );
    `);
  }

  // Insere um novo gasto no banco de dados
  static async inserirGasto(gasto) {
    const db = await DatabaseManager.getDBConnection();
    const result = await db.runAsync(
      'INSERT INTO gastos (descricao, categoria, valor, data) VALUES (?, ?, ?, ?)',
      gasto.descricao, 
      gasto.categoria, 
      gasto.valor, 
      gasto.data
    );
    return result.lastInsertRowId; // Retorna o ID do gasto recém-criado
  }

  // Lista todos os gastos cadastrados
  static async listarGastos() {
    const db = await DatabaseManager.getDBConnection();
    // Busca todos os registros, ordenando do mais recente para o mais antigo
    const allRows = await db.getAllAsync('SELECT * FROM gastos ORDER BY id DESC');
    return allRows;
  }

  // Função para deletar um gasto pelo ID
  static async excluirGasto(id) {
    const db = await DatabaseManager.getDBConnection();
    await db.runAsync('DELETE FROM gastos WHERE id = ?', id);
  }
}