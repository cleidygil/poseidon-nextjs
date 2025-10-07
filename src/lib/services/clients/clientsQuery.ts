// services/client.service.ts

// Suponiendo que tienes un cliente de base de datos inicializado en lib/db.ts
// Ejemplo: import { db } from '../db';
// Nota: Usar un ORM como Prisma o Drizzle simplifica esto
import { ParamsClient } from '@/types/params';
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
// Función: GET - Obtener clientes filtrados por search y status
// ----------------------------------------------------------------------
export async function getClientsBySearchAndStatus(params: ParamsClient) {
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
interface CreateClientData {
  name: string
  phone: string
  address: string
  status_id: number
  client_type: string
  days_service: string
  tariff_id: number
}

export async function createClient(data: CreateClientData) {

  const result = await db.query(
    'INSERT INTO clients (name, phone, address, client_type, days_service, tariff_id, status_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
    [data.name, data.phone, data.address, data.client_type, data.days_service, data.tariff_id, data.status_id]
  );

  return result.rows[0];
}