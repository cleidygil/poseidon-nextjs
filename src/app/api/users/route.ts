// app/api/clients/route.ts

import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
// Importa `dotenv` solo si no lo has configurado globalmente para tus scripts
// import 'dotenv/config';

// Inicializa el cliente de Neon
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in the environment.');
}
const sql = neon(process.env.DATABASE_URL);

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
    }catch (error:unknown) {
        // Maneja cualquier error y envía una respuesta de error
        console.error('Error al obtener usuarios:', error);
        return new Response(JSON.stringify({
            message: 'Error al obtener los usuarios.',
            error:(error as Error).message 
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
        const { username, email, password_hash, role } = body;
        //1. Validar los datos recibidos que sean co`rrectos
        if (!email || !password_hash || !username || !role) {
            return Response.json(
                { success: false, message: 'Todos los campos son requeridos' },
                { status: 400 }
            );
        }
        // 2. Verificar si el usuario ya existe
        const existingUser = await sql`SELECT id FROM users WHERE email = ${email}`;
        if (existingUser.length > 0) {
            return Response.json(
                { success: false, message: 'Usuario ya existe' },
                { status: 400 }
            );
        }
        // 3. Insertar el nuevo usuario en la base de datos
        // Asegúrate de hashear la contraseña antes de almacenarla
        const hashPassword = (password: string) => bcrypt.hash(password, 10);
        const hashedPassword = await hashPassword(password_hash);
        const result = await sql`
      INSERT INTO users (username, email, password_hash, role)
      VALUES (${username}, ${email}, ${hashedPassword}, ${role})
      RETURNING *;
    `;
        return new Response(JSON.stringify({success: true, message: 'Usuario creado exitosamente'}), { status: 201 });
    } catch (error:unknown) {
        return new Response(JSON.stringify({ error: (error as Error).message  }), { status: 500 });
    }
}