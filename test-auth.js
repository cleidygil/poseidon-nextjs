import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'poseidon_bdd',
  password: 'admin123',
  port: 5432,
});

async function testConnection() {
  try {
    const client = await pool.connect();
    console.log('✅ Conexión a PostgreSQL exitosa!');
    
    const result = await client.query('SELECT version()');
    console.log('Versión de PostgreSQL:', result.rows[0].version);
    
    client.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Error conectando a PostgreSQL:', error.message);
  }
}
testConnection()
