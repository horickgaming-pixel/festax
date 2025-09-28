import express from 'express'
import pool from './db/connection.js';
const app = express()
const PORT = 3000;
import path from 'path'
import festaxRouter from './routers/festax.js'
import { fileURLToPath } from 'url'

async function testarConexao() {
  try {
    const conn = await pool.getConnection();
    console.log('✅ Conexão com o banco de dados estabelecida!');
    conn.release();
  } catch (err) {
    console.error('❌ Erro ao conectar ao banco de dados:', err.message);
  }
}

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  testarConexao(); // chama aqui sem async no listen
});

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.set('view engine', 'ejs')
app.set("views", path.join(__dirname, 'views'))
app.use (express.static(path.join(__dirname, 'public')))

app.use('/festax', festaxRouter)

app.listen(3000, () => console.log('Servidor ON'))