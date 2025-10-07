// app/api/login/route.ts
'use server';
import { neon } from '@neondatabase/serverless';
import 'dotenv/config';
import bcrypt from 'bcryptjs'; // Asegúrate de instalar bcryptjs

// Inicializa el cliente de Neon con la URL de tu base de datos desde las variables de entorno
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL no está definida en las variables de entorno.');
}
const sql = neon(process.env.DATABASE_URL);

export async function POST(request: Request) {
  try {
    const { email, password_hash } = await request.json();
    if (!email || !password_hash) {
      return new Response(JSON.stringify({ message: 'Corrreo y contraseña son requeridos.' }), { status: 400 });
    }
    // 1. Buscar el usuario en la base de datos
    const [user] = await sql`
      SELECT id, email, username, role, password_hash
      FROM users
      WHERE email = ${email} 
    `;
    // 2. Si no se encuentra el usuario, devolver un error
    if (!user) {
      return new Response(JSON.stringify({ message: 'Usuario no encontrado' }), { status: 401 });
    }
     
    // 3. Comparar la contraseña ingresada con el hash almacenado
    // Nota: Asume que las contraseñas ya están hasheadas al crearse el usuario
    const isPasswordCorrect = await bcrypt.compare(password_hash, user.password_hash);
    if (!isPasswordCorrect) {
      return new Response(JSON.stringify({ message: 'Credenciales inválidas, verifica tu correo y contraseña.' }), { status: 400 });
    }
    // 4. Si la contraseña es correcta, el login es exitoso
    return new Response(JSON.stringify({
      message: 'Inicio de sesión exitoso.',
      user: { id: user.id, username: user.username, email: user.email, role: user.role },
      token: bcrypt.genSaltSync() // Genera un token simulado
    }), { status: 200 });

  } catch (error) {
    console.error('Error en el login:', error);
    return new Response(JSON.stringify({ message: 'Ha ocurrido un error en el servidor.' }), { status: 500 });
  }
}