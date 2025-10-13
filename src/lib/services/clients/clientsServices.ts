import { CreateClientData } from "@/types/interface";
import { ParamsClient } from "@/types/params";

const API_BASE_URL = '/api/clients';
const url = new URL(API_BASE_URL, process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000');

// ----------------------------------------------------------------------
// Función: GET - Obtener todos los clientes y con Parametros
// ----------------------------------------------------------------------
export async function fetchAllClientss(params?: ParamsClient) {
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
      throw new Error(errorData.message || `Error al obtener clientes: ${response.status}`);
    }

    const result = await response.json();
    return result.data;

  } catch (error) {
    console.error("Error en la consulta de clientes:", error);
    throw error;
  }

}
// ----------------------------------------------------------------------
// Función: POST - registrar clientes
// ----------------------------------------------------------------------

export async function postClients(body: CreateClientData) {
  try {
    const { phone } = body
    const existing = await fetchAllClientss({ search: phone })

    if (existing.length > 0) {
      throw new Error(`Este Cliente ya se encuentra registrado: ${existing[0].name} / ${existing[0].phone}`,);
    }

    const response = await fetch('/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error al registrar usuario.');
    }
    return { success: true, message: data.message };
  } catch (error: unknown) {
    return { success: false, message: (error as Error).message };
  }
}
// ----------------------------------------------------------------------
// Función: GET - Obtener cliente ID
// ----------------------------------------------------------------------
export async function fetchClientByID(id: string) {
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
      throw new Error(errorData.message || `Error al obtener clientes: ${response.status}`);
    }

    const result = await response.json();
    return result.data;

  } catch (error) {
    console.error("Error en la consulta de clientes:", error);
    throw error;
  }
}
// ----------------------------------------------------------------------
// Función: UPDATE - Actualizar cliente
// ----------------------------------------------------------------------
export async function updateClient(body: CreateClientData, id: string) {
  const finalUrl = `${API_BASE_URL}/${id}`;

  try {
    const response = await fetch(finalUrl, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Error al actualizar usuario.');
    }
    return { success: true, message: data.message  };
  } catch (error: unknown) {
    return { success: false, message: (error as Error).message };
  }
}