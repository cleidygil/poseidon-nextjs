// services/user.service.ts

// Suponiendo que tienes un cliente de base de datos inicializado en lib/db.ts
// Ejemplo: import { db } from '../db';
// Nota: Usar un ORM como Prisma o Drizzle simplifica esto
import { db } from '../../db'; // Supuesto

// ----------------------------------------------------------------------
// Función: GET - Obtener todos los usuarios
// ----------------------------------------------------------------------
export async function getAllUsers() {
  // Lógica de DB pura. No conoce Next.js o HTTP.
  try {
    const users = await db.query('SELECT * FROM users');
    return users.rows;
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    // Podrías lanzar un error personalizado para que la ruta lo maneje
    throw new Error("Fallo en la base de datos al obtener usuarios.");
  }
}

// ----------------------------------------------------------------------
// Función: GET - Obtener un usuario por ID (Manejo de Parámetros)
// ----------------------------------------------------------------------
export async function getUserById(userId: string) {
  // Recibe un parámetro limpio
  const user = await db.query('SELECT * FROM users WHERE id = $1', [userId]);

  if (!user.rows.length) {
    // Es mejor que el servicio lance errores de "negocio"
    throw new Error("Usuario no encontrado");
  }

  return user.rows[0];
}

// ----------------------------------------------------------------------
// Función: POST - Crear un nuevo usuario (Manejo de Cuerpo/Body)
// ----------------------------------------------------------------------
interface CreateUserData {
  name: string;
  email: string;
  // ... otros campos
}

export async function createUser(data: CreateUserData) {
  // Aquí puedes poner lógica de negocio, como validar si el email existe,
  // hashear la contraseña, etc., antes de insertar.

  const result = await db.query(
    'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
    [data.name, data.email]
  );

  return result.rows[0];
}