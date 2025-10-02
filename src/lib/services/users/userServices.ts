// lib/client-services/userClientService.ts

// Define las URL base para tus API Routes
const API_BASE_URL = '/api/users';

// ----------------------------------------------------------------------
// Función: GET - Obtener todos los usuarios
// ----------------------------------------------------------------------
export async function fetchAllUsers() {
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
      throw new Error(errorData.message || `Error al obtener usuarios: ${response.status}`);
    }

    const result = await response.json();
    return result.data; // Devolvemos solo la data útil
    
  } catch (error) {
    console.error("Error en la consulta de usuarios:", error);
    throw error; // Propagar el error para que el componente lo maneje
  }
}

// ----------------------------------------------------------------------
// Función: POST - Crear un nuevo usuario
// ----------------------------------------------------------------------
interface UserData {
  name: string;
  email: string;
}

export async function createNewUser(userData: UserData) {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData), // Envías los datos limpios en el body
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Error al crear usuario: ${response.status}`);
    }

    const result = await response.json();
    return result.data; // Devolvemos el usuario creado
  } catch (error) {
    console.error("Error al crear usuario:", error);
    throw error;
  }
}

// ----------------------------------------------------------------------
// Función: PATCH o PUT - Actualizar un usuario por ID
// ----------------------------------------------------------------------
export async function updateExistingUser(userId: string, updates: Partial<UserData>) {
    const response = await fetch(`${API_BASE_URL}/${userId}`, {
        method: 'PATCH', // O 'PUT'
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
    });
    
    // ... lógica de manejo de errores
}