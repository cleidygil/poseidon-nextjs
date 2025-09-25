// lib/authService.js

export async function AuthServices(body:any) {
  try {
    const response = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error en el inicio de sesión.');
    }

    // Aquí manejas el token JWT. Por ahora, solo devolvemos los datos.
    return { success: true, user: data.user, token: data.token };

  } catch (error) {
    return { success: false, message: error.message };
  }
}
export async function RegisterServices(body:any) {
  try {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error al registrar usuario.');
    }
    return { success: true, message: data.message };

  } catch (error) {
    return { success: false, message: error.message };
  }
}