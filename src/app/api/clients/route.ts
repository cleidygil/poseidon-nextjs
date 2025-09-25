// app/api/clients/route.ts

import { neon } from '@neondatabase/serverless';
// Importa `dotenv` solo si no lo has configurado globalmente para tus scripts
// import 'dotenv/config';

// Inicializa el cliente de Neon
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error('DATABASE_URL is not defined in the environment.');
}
const sql = neon(dbUrl);
// Función para manejar peticiones GET a esta ruta
export async function GET(request: Request) {
  try {
    // Consulta todos los clientes de la tabla 'clients'
    const clients = await sql`SELECT * FROM clients`;

    // Envía los datos como una respuesta JSON
    return new Response(JSON.stringify(clients), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    // Maneja cualquier error y envía una respuesta de error
    console.error('Error al obtener clientes:', error);
    return new Response(JSON.stringify({
      message: 'Error al obtener los clientes.',
      error: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}