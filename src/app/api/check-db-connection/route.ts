// app/api/check-db-connection/route.ts

import { neon } from '@neondatabase/serverless';

// Inicializa el cliente de Neon con la URL de tu base de datos desde las variables de entorno
// Inicializa el cliente de Neon
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in the environment.');
}
const sql = neon(process.env.DATABASE_URL);

// Una función asíncrona que responde a las peticiones GET
export async function GET(request: Request) {
  try {
    // Intenta ejecutar una consulta simple.
    // SELECT 1 es una consulta estándar que no devuelve datos,
    // pero verifica que la conexión con la base de datos sea exitosa.
    const result = await sql`SELECT 1`;

    // Si la consulta es exitosa, se enviará un mensaje de éxito.
    // El objeto 'result' debería contener un 'rows' con al menos un valor.
    if (result.length > 0) {
      return new Response(JSON.stringify({
        message: 'Conexión a la base de datos exitosa.',
        details: result[0]
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } else {
      return new Response(JSON.stringify({
        message: 'Conexión establecida, pero la consulta no devolvió resultados.',
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

  } catch (error:unknown) {
    // Si hay un error, se capturará aquí y se enviará una respuesta con el error.
    console.error('Error al conectar con la base de datos:', error);
    return new Response(JSON.stringify({
      message: 'Error al conectar con la base de datos.',
      error:(error as Error).message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}