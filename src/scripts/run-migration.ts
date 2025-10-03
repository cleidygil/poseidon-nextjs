// scripts/run-migration.ts

import { neon } from '@neondatabase/serverless';
import fs from 'fs/promises';
import path from 'path';
import * as dotenv from 'dotenv'; // Importa dotenv de forma explícita
dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in the environment.');
}
const sql = neon(process.env.DATABASE_URL);

async function runMigration() {
  try {
    // Lee el contenido del archivo schema.sql
    const schemaPath = path.join(process.cwd(), 'schema.sql');
    const schemaSql = await fs.readFile(schemaPath, 'utf-8');
 // Dividir el script SQL en sentencias individuales
    const statements = schemaSql.split(';')
      .map(s => s.trim())
      .filter(Boolean); // Filtrar sentencias vacías

    console.log("Iniciando la migración de la base de datos...");

    // Ejecutar cada sentencia SQL una por una
    for (const statement of statements) {
      if (statement) {
        await sql.query(statement);
      }
    }

    console.log("¡Migración exitosa! Todas las tablas han sido creadas.");
  } catch (error) {
    console.error("Error durante la migración:", error);
    process.exit(1);
  }
}

runMigration();