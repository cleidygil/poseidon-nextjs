// app/api/clients/[id]/route.ts

import { neon } from '@neondatabase/serverless';

// Inicializa el cliente de Neon
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error('DATABASE_URL is not defined in the environment.');
}
const sql = neon(dbUrl);
// PUT para actualizar un Usuario
interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}
export async function PUT(
  request: Request, context: RouteContext) {
  try {
    const { id} = await context.params
    const body = await request.json();
    const { username, password_hash, email } = body;

    const result = await sql`
      UPDATE users
      SET
        username = ${username},
        password_hash = ${password_hash},
        email = ${email}
      WHERE id = ${id}
      RETURNING *;
    `;

    if (result.length === 0) {
      return new Response(JSON.stringify({ message: 'Cliente no encontrado' }), { status: 404 });
    }

    return new Response(JSON.stringify(result[0]), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error: unknown) {
    console.error('Error al actualizar cliente:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), { status: 500 });
  }
}

// DELETE para eliminar un usuario
export async function DELETE(
  request: Request, context: RouteContext) {
  try {
    const { id} = await context.params
    const result = await sql`
      DELETE FROM users WHERE id = ${id} RETURNING id;
    `;

    if (result.length === 0) {
      return new Response(JSON.stringify({ message: 'Usuario no encontrado' }), { status: 404 });
    }

    return new Response(JSON.stringify({ message: 'Usuario eliminado correctamente' }), { status: 200 });
  } catch (error: unknown) {
    console.error('Error al eliminar usuario  :', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), { status: 500 });
  }
}