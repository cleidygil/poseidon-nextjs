// api/users/route.ts (Route Handlers en Next.js App Router)
import { createTariffs, getAllTariffs } from '@/lib/services/tariffs/tariffsQuery';
import { NextRequest, NextResponse } from 'next/server';
 
// ----------------------------------------------------------------------
// MANEJADOR GET: Para obtener TODOS los usuarios (GET /api/users)
// ----------------------------------------------------------------------
export async function GET(request: NextRequest) {
  try {
    const tariffs = await getAllTariffs(); // Llama a la función de servicio sin parámetros de Next.js
    return NextResponse.json({ data: tariffs }, { status: 200 });
  } catch (error) {
    console.error("Error en el manejador GET /api/tariff:", error);
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------
// MANEJADOR POST: Para crear un usuario (POST /api/users)
// ----------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    // 1. Extraer y Validar el cuerpo de la petición (Lógica HTTP)
    const body = await request.json();
    const { name, description, cost } = body;

    if (!name || !description || !cost) {
      return NextResponse.json({ message: 'Faltan campos requeridos' }, { status: 400 });
    }

    // 2. Llamar a la función del servicio con los datos limpios
    const newUser = await createTariffs({ name, description, cost });

    // 3. Devolver la respuesta de éxito
    return NextResponse.json({ data: newUser, message: 'Tarifa creado exitosamente' }, { status: 201 });

  } catch (error) {
    // 4. Manejar errores
    console.error("Error en el manejador POST /api/tariff:", error);
    // Errores específicos (ej. usuario ya existe) pueden mapearse a 400 o 409
    if (error instanceof Error && error.message.includes("Tarifa no encontrado")) {
        return NextResponse.json({ message: error.message }, { status: 404 });
    }
    return NextResponse.json(
      { message: 'Error al procesar la solicitud' },
      { status: 500 }
    );
  }
}

// Para rutas con parámetros dinámicos (ej: /api/users/[id]/route.ts),
// la función GET, PATCH o DELETE recibe el objeto 'params' de Next.js:
/*
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = params.id; // Extrae el parámetro de la ruta
    const user = await getUserById(userId);
    return NextResponse.json({ data: user }, { status: 200 });
  } catch (error) {
    // ... manejo de errores
  }
}
*/