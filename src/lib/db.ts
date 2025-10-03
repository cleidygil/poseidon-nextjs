// lib/db.ts

import { Pool } from 'pg';

// 1. Configuración de Conexión
// Usamos una variable global para almacenar la conexión o el pool.
// Esto es crucial para el patrón Singleton en un entorno Node.js/Serverless.
let pool: Pool | undefined = undefined;

// 2. Función de Inicialización
function initializePool() {
  // Solo se crea un nuevo Pool si no existe
  if (!pool) {
    // La URL de conexión se obtiene de las variables de entorno,
    // que configuraste en Vercel.
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error("DATABASE_URL no está definida en el entorno.");
    }

    // Crea un Pool de conexiones a PostgreSQL.
    // Un Pool es mejor que una simple conexión, ya que gestiona
    // múltiples conexiones simultáneas de manera eficiente.
    pool = new Pool({
      connectionString: connectionString,
      // Opciones adicionales para entorno Serverless/Vercel:
      // max: 1, // Limita el número máximo de conexiones. Útil para planes gratuitos.
      // idleTimeoutMillis: 30000,
      // connectionTimeoutMillis: 2000,
    });
    
    // Opcional: Manejo de errores en el pool
    pool.on('error', (err) => {
      console.error('Error inesperado en el pool de Postgres', err);
      // El proceso debe reiniciarse o manejar este error crítico.
    });

    console.log("Pool de PostgreSQL inicializado correctamente.");
  }

  return pool;
}

// 3. Exportación del Pool (La variable 'db')
// Exportamos una instancia que siempre es la misma (Singleton)
export const db = initializePool();