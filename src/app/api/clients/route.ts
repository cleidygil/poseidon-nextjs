// app/api/clients/route.ts

import { neon } from '@neondatabase/serverless';
// Importa `dotenv` solo si no lo has configurado globalmente para tus scripts
// import 'dotenv/config';

// Inicializa el cliente de Neon
const sql = neon(process.env.DATABASE_URL);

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
  } catch (error) {
    // Maneja cualquier error y envía una respuesta de error
    console.error('Error al obtener clientes:', error);
    return new Response(JSON.stringify({
      message: 'Error al obtener los clientes.',
      error: error.message
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}