// services/client.service.ts

// Suponiendo que tienes un cliente de base de datos inicializado en lib/db.ts
// Ejemplo: import { db } from '../db';
// Nota: Usar un ORM como Prisma o Drizzle simplifica esto
import { ParamsClient } from '@/types/params';
import { db } from '../../db'; // Supuesto
import { CreateClientData } from '@/types/interface';

// ----------------------------------------------------------------------
// Función: GET - Obtener todos los clientes
// ----------------------------------------------------------------------
export async function getAllClientsSql() {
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
export async function getClientByIdSql(clientId: string) {
  // Recibe un parámetro limpio
  const Client = await db.query('SELECT * FROM clients WHERE id = $1', [clientId]);

  if (!Client.rows.length) {
    // Es mejor que el servicio lance errores de "negocio"
    throw new Error("Cliente no encontrado");
  }

  return Client.rows[0];
}

// ----------------------------------------------------------------------
// Función: GET - Obtener clientes filtrados por search y status
// ----------------------------------------------------------------------
export async function getClientsBySearchAndStatusSql(params: ParamsClient) {
  const { search, status } = params;

  let query = 'SELECT * FROM clients WHERE 1=1';
  const values: (string)[] = [];
  let paramIndex = 1;

  // 1. FILTRO DE BÚSQUEDA (search): Busca en campos clave como 'name' o 'phone'
  if (search) {
    // Para buscar coincidencias flexibles en el nombre O teléfono
    query += ` AND (name ILIKE $${paramIndex} OR phone ILIKE $${paramIndex})`;
    values.push(`%${search}%`);
    paramIndex++;
  }

  // 2. FILTRO DE ESTADO (status)
  if (status) {
    query += ` AND status = $${paramIndex}`;
    values.push(status);
    paramIndex++;
  }
  // 3. Ejecución
  try {
    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      // Es bueno devolver un array vacío si no hay resultados, a menos que
      // la ruta espere un error 404, en cuyo caso lanzarías el error aquí.
      // Para filtros, es común devolver []:
      return [];
    }

    return result.rows;

  } catch (error) {
    console.error("Error de DB en getClientsBySearchAndStatus:", error);
    throw new Error("Fallo en la base de datos al aplicar filtros.");
  }
}
// ----------------------------------------------------------------------
// Función: POST - Crear un nuevo usuario (Manejo de Cuerpo/Body)
// ----------------------------------------------------------------------

export async function createClientSql(data: CreateClientData) {
  const result = await db.query(
    'INSERT INTO clients (name, phone, address, client_type, days_service, tariff_id, status_id, user_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
    [data.name, data.phone, data.address, data.client_type, data.days_service, data.tariff_id, data.status_id, data.user_id]
  );

  return result.rows[0];
}

// ----------------------------------------------------------------------
// Función: UPDATE - Actualizar un usuario (Manejo de Cuerpo/Body)
// ----------------------------------------------------------------------

export async function updateClientSql(data: CreateClientData, id: string) {
  try {
    const result = await db.query(
      `UPDATE clients SET name = $2, phone =$3, address = $4, client_type = $5, days_service = $6, tariff_id = $7, status_id = $8, user_id = $9 , updated_at = NOW() WHERE  id= $1 RETURNING *`,
      [id, data.name, data.phone, data.address, data.client_type, data.days_service, data.tariff_id, data.status_id, data.user_id]
    );
    if (result.rows.length === 0) {
      throw new Error(`No se encontró el cliente con ID: ${id} para actualizar.`);
    }
    return result.rows[0]; // Devuelve el cliente actualizado (si usaste RETURNING)
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
    throw new Error("Fallo en la base de datos al actualizar el cliente.");
  }
}