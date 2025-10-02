const API_BASE_URL = '/api/clients';

// ----------------------------------------------------------------------
// Función: GET - Obtener todos los clientes
// ----------------------------------------------------------------------
export async function fetchAllClientss() {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // Puedes agregar caché si es necesario, pero fetch por defecto hace esto
      // cache: 'no-store', 
    });

    if (!response.ok) {
      // Si el backend devuelve un 4xx o 5xx, lanzamos un error
      const errorData = await response.json();
      throw new Error(errorData.message || `Error al obtener clientes: ${response.status}`);
    }

    const result = await response.json();
    return result.data; // Devolvemos solo la data útil
    
  } catch (error) {
    console.error("Error en la consulta de clientes:", error);
    throw error; // Propagar el error para que el componente lo maneje
  }
}