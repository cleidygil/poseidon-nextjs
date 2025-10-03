import { db } from '../../db'; // Supuesto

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

interface CreateTariffData {
  name: string;
  description: string;
  cost: number;
  // ... otros campos
}

export async function createTariffs(data: CreateTariffData) {
  // Aquí puedes poner lógica de negocio, como validar si el email existe,
  // hashear la contraseña, etc., antes de insertar.

  const result = await db.query(
    'INSERT INTO tariffs (name, description, cost) VALUES ($1, $2,$3) RETURNING *',
    [data.name, data.description, data.cost]
  );

  return result.rows[0];
}