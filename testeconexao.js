import pool from './db/connection.js';

async function testar() {
  try {
    const conn = await pool.getConnection();
    console.log('✅ Conexão ok!');
    conn.release();
  } catch (err) {
    console.error('❌ Erro de conexão detalhado:', err);
  }
}

testar();