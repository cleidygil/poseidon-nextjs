// api/users/route.ts (Route Handlers en Next.js App Router)
import { createClient, getAllClients, getClientsBySearchAndStatus } from '@/lib/services/clients/clientsQuery';
import { NextRequest, NextResponse } from 'next/server';

// ----------------------------------------------------------------------
// MANEJADOR GET: Para obtener TODOS los Clientes (GET /api/users)
// ----------------------------------------------------------------------
export async function GET(request: NextRequest) {
  try {
    // 1. Leer los parámetros de la URL de la petición entrante
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search') || undefined; // El valor, o undefined si no existe
    const status = searchParams.get('status') || undefined;
    console.log(searchParams.get('search'), 'searchParams')
    let clients;

    if (search || status) {
      // 2. Si hay parámetros, llama a la función de servicio con filtros
      clients = await getClientsBySearchAndStatus({ search, status });
    } else {
      // 3. Si no hay parámetros, llama a la función sin filtros
      clients = await getAllClients();
    }

    return NextResponse.json({ data: clients }, { status: 200 });
  } catch (error) {
    console.error("Error en el manejador GET /api/clients:", error);

    // Manejo de errores específico del servicio de DB (ej. 404/500)
    if (error instanceof Error && error.message.includes("Cliente no encontrado")) {
      return NextResponse.json({ message: error.message }, { status: 404 });
    }

    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------
// MANEJADOR POST: Para crear un Cliente (POST /api/clients)
// ----------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    // 1. Extraer y Validar el cuerpo de la petición (Lógica HTTP)
    const body = await request.json();
    const { name, phone, address, client_type, days_service, tariff_id } = body;

    if (!name || !phone || !address || !client_type || !days_service || !tariff_id) {
      return NextResponse.json({ message: 'Faltan campos requeridos' }, { status: 400 });
    }

    // 2. Llamar a la función del servicio con los datos limpios
    const newUser = await createClient({ name, phone, address, client_type, days_service, tariff_id, status_id: 1 });

    // 3. Devolver la respuesta de éxito
    return NextResponse.json({ data: newUser, message: 'Cliente creado exitosamente' }, { status: 201 });

  } catch (error) {
    // 4. Manejar errores
    console.error("Error en el manejador POST /api/clients:", error);
    // Errores específicos (ej. Cliente ya existe) pueden mapearse a 400 o 409
    if (error instanceof Error && error.message.includes("Cliente no encontrado")) {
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