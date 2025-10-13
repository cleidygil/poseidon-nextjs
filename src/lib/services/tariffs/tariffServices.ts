import { TariffData } from "@/types/interface";
import { ParamsTariff } from "@/types/params";

const API_BASE_URL = '/api/tariff';
const url = new URL(API_BASE_URL, process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000');

export async function fetchAllTariffs(params?: ParamsTariff) {
  url.search = ''
  if (params) {
    if (params.search) {
      url.searchParams.set('search', params.search);
    }
    if (params.status) {
      url.searchParams.set('status', params.status);
    }
  }
  // Convertimos la URL construida de nuevo a string para el fetch
  const finalUrl = url.toString().replace(url.origin, ''); // Mantener solo la parte relativa (/api/clients?...)
  try {
    // 2. Usar la URL completa con los parámetros
    const response = await fetch(finalUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // 'no-store' puede ser útil para asegurar datos frescos
      cache: 'no-store',
    });

    // ... El resto del manejo de la respuesta es correcto
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Error al obtener TARIFAS: ${response.status}`);
    }

    const result = await response.json();
    return result.data;

  } catch (error) {
    console.error("Error en la consulta de TARIFAS:", error);
    throw error;
  }

}

// ----------------------------------------------------------------------
// Función: POST - registrar TARIFAS
// ----------------------------------------------------------------------

export async function postTariff(body: TariffData) {
  try {
    const { name } = body
    const existing = await fetchAllTariffs({ search: name })

    if (existing.length > 0) {
      throw new Error(`Ya se encuentra registrado: ${existing[0].name}`,);
    }

    const response = await fetch('/api/tariff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error al registrar tarifa.');
    }
    return { success: true, message: data.message };
  } catch (error: unknown) {
    return { success: false, message: (error as Error).message };
  }
}

// ----------------------------------------------------------------------
// Función: GET - Obtener cliente ID
// ----------------------------------------------------------------------
export async function fetchTariffByID(id: string) {
  const finalUrl = url.toString().concat('/' + id);
  try {
    // 2. Usar la URL completa con los parámetros
    const response = await fetch(finalUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // 'no-store' puede ser útil para asegurar datos frescos
      cache: 'no-store',
    });

    // ... El resto del manejo de la respuesta es correcto
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Error al obtener tarifa: ${response.status}`);
    }

    const result = await response.json();
    return result.data;

  } catch (error) {
    console.error("Error en la consulta de tarifa:", error);
    throw error;
  }
}
// ----------------------------------------------------------------------
// Función: UPDATE - Actualizar tarifa
// ----------------------------------------------------------------------
export async function updateTariff(body: TariffData, id: string) {
  const finalUrl = `${API_BASE_URL}/${id}`;

  try {
    const response = await fetch(finalUrl, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Error al actualizar.');
    }
    return { success: true, message: data.message  };
  } catch (error: unknown) {
    return { success: false, message: (error as Error).message };
  }
}