const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const PORT = process.env.PORT || 8080;

const pool = new Pool({
  host: process.env.DB_HOST || 'db',     // имя сервиса в docker-compose
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'app',
  password: process.env.DB_PASSWORD || 'app',
  database: process.env.DB_NAME || 'notes',
});

const app = express();
app.use(cors());               // чтобы браузерные клиенты могли ходить к API
app.use(express.json());

// Инициализация таблицы
async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notes (
      id SERIAL PRIMARY KEY,
      text TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
}

// Простейшие эндпоинты
app.get('/health', (_, res) => res.json({ status: 'ok' }));

app.get('/notes', async (_, res) => {
  const { rows } = await pool.query('SELECT * FROM notes ORDER BY id DESC');
  res.json(rows);
});

app.post('/notes', async (req, res) => {
  const text = (req.body && req.body.text || '').toString();
  if (!text.trim()) return res.status(400).json({ error: 'text is required' });
  const { rows } = await pool.query(
    'INSERT INTO notes(text) VALUES ($1) RETURNING *',
    [text]
  );
  res.status(201).json(rows[0]);
});

app.delete('/notes/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { rowCount } = await pool.query('DELETE FROM notes WHERE id=$1', [id]);
  res.json({ deleted: rowCount });
});

// Старт
ensureTable()
  .then(() => app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`)))
  .catch((e) => {
    console.error('DB init error:', e);
    process.exit(1);
  });