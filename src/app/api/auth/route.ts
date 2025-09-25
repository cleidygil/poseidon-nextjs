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
    // Consulta todos los usuarios de la tabla 'user'
    const users = await sql`SELECT * FROM users`;

    // Envía los datos como una respuesta JSON
    return new Response(JSON.stringify(users), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    // Maneja cualquier error y envía una respuesta de error
    console.error('Error al obtener usuarios:', error);
    return new Response(JSON.stringify({
      message: 'Error al obtener los usuarios.',
      error: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
// POST para crear un cliente
// Este método debe ir en el archivo padre: app/api/clients/route.ts
// Ejemplo para crear un cliente:
//
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, email, password_hash } = body;

    if (!email || !password_hash || !username) {
      return Response.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }
    const existingUser = await sql`SELECT id FROM users WHERE email = ${email}`;
    if (existingUser.length > 0) {
      return Response.json(
        { success: false, error: 'Usuario ya existe' },
        { status: 400 }
      );
    }
    const result = await sql`
      INSERT INTO users (username, email, password_hash)
      VALUES (${username}, ${email}, ${password_hash})
      RETURNING *;
    `;

    return new Response((JSON.stringify({ success: true, data: result[0] })), { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
    }
    return new Response(JSON.stringify({ success: false, error: 'Unknown error' }), { status: 500 });
  }
}