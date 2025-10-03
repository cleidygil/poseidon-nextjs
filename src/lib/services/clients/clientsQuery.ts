// services/client.service.ts

// Suponiendo que tienes un cliente de base de datos inicializado en lib/db.ts
// Ejemplo: import { db } from '../db';
// Nota: Usar un ORM como Prisma o Drizzle simplifica esto
import { db } from '../../db'; // Supuesto

// ----------------------------------------------------------------------
// Función: GET - Obtener todos los clientes
// ----------------------------------------------------------------------
export async function getAllClients() {
  // Lógica de DB pura. No conoce Next.js o HTTP.
  try {
    const clients = await db.query('SELECT * FROM clients');
    return clients.rows;
  } catch (error) {
    console.error("Error al obtener clientes:", error);
    // Podrías lanzar un error personalizado para que la ruta lo maneje
    throw new Error("Fallo en la base de datos al obtener clientes.");
  }
}

// ----------------------------------------------------------------------
// Función: GET - Obtener un cliente por ID (Manejo de Parámetros)
// ----------------------------------------------------------------------
export async function getClientById(clientId: string) {
  // Recibe un parámetro limpio
  const Client = await db.query('SELECT * FROM clients WHERE id = $1', [clientId]);

  if (!Client.rows.length) {
    // Es mejor que el servicio lance errores de "negocio"
    throw new Error("Cliente no encontrado");
  }

  return Client.rows[0];
}

// ----------------------------------------------------------------------
// Función: POST - Crear un nuevo usuario (Manejo de Cuerpo/Body)
// ----------------------------------------------------------------------
interface CreateClientData {
  name: string;
  email: string;
  // ... otros campos
} 

export async function createClient(data: CreateClientData) {
  // Aquí puedes poner lógica de negocio, como validar si el email existe,
  // hashear la contraseña, etc., antes de insertar.

  const result = await db.query(
    'INSERT INTO clients (name, email) VALUES ($1, $2) RETURNING *',
    [data.name, data.email]
  );

  return result.rows[0];
}