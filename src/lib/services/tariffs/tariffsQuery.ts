import { TariffData } from '@/types/interface';
import { db } from '../../db'; // Supuesto
import { ParamsTariff } from '@/types/params';

export async function getAllTariffs() {
  // Lógica de DB pura. No conoce Next.js o HTTP.
  try {
    const tariffs = await db.query('SELECT * FROM tariff'); 
    return tariffs.rows;
  } catch (error) { 
    console.error("Error al obtener tarifas:", error);
    // Podrías lanzar un error personalizado para que la ruta lo maneje
    throw new Error("Fallo en la base de datos al obtener tarifas.");
  }
}
// ----------------------------------------------------------------------
// Función: GET - Obtener clientes filtrados por search y status
// ----------------------------------------------------------------------
export async function getParamsTariffSql(params: ParamsTariff) {
  const { search, status } = params;

  let query = 'SELECT * FROM tariff WHERE 1=1';
  const values: (string)[] = [];
  let paramIndex = 1;

  // 1. FILTRO DE BÚSQUEDA (search): Busca en campos clave como 'name' o 'phone'
  if (search) {
    // Para buscar coincidencias flexibles en el nombre O teléfono
    query += ` AND name ILIKE $${paramIndex}`;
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
    console.error("Error de DB en getParamsTariffSql:", error);
    throw new Error("Fallo en la base de datos al aplicar filtros.");
  }
}

export async function createTariffs(data: TariffData) {
  const result = await db.query(
    'INSERT INTO tariff (name, description, cost, status_id) VALUES ($1, $2,$3, $4) RETURNING *',
    [data.name, data.description, data.cost, data.status_id]
  );
  return result.rows[0];
}
// ----------------------------------------------------------------------
// Función: GET - Obtener tarifa por ID (Manejo de Parámetros)
// ----------------------------------------------------------------------
export async function getTariffByIdSql(clientId: string) {
  // Recibe un parámetro limpio
  const Client = await db.query('SELECT * FROM tariff WHERE id = $1', [clientId]);

  if (!Client.rows.length) {
    // Es mejor que el servicio lance errores de "negocio"
    throw new Error("Tarifa no encontrado");
  }

  return Client.rows[0];
}

// ----------------------------------------------------------------------
// Función: UPDATE - Actualizar un usuario (Manejo de Cuerpo/Body)
// ----------------------------------------------------------------------

export async function updateTariffSql(data: TariffData, id: string) {
  try {
    const result = await db.query(
      `UPDATE tariff SET name = $2, description =$3, cost= $4, status_id = $5, updated_at = NOW() WHERE  id= $1 RETURNING *`,
      [id, data.name, data.description, data.cost, data.status_id]
    );
    if (result.rows.length === 0) {
      throw new Error(`No se encontró tarifa con ID: ${id} para actualizar.`);
    }
    return result.rows[0]; // Devuelve el cliente actualizado (si usaste RETURNING)
  } catch (error) {
    console.error("Error al actualizar:", error);
    throw new Error("Fallo en la base de datos al actualizar  tarifa.");
  }
}