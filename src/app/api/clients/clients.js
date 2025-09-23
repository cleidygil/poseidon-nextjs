// pages/api/clientes.js

import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function handler(req, res) {
  try {
    const client = await pool.connect();
    // Aquí iría tu lógica para interactuar con la BDD
    client.release(); // Importante para liberar la conexión
    res.status(200).json({ message: 'Conectado exitosamente!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

}

