import { getClientById } from "@/lib/services/clients/clientsQuery";
import { NextResponse } from "next/server";

// El handler recibe { params } como segundo argumento
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await context.params; // Espera la promesa
        const client = await getClientById(id);
        return NextResponse.json({ data: client }, { status: 200 });
    } catch (error) {
        console.error("Error en el manejador GET /api/clients/[id]:", error);
        if (error instanceof Error && error.message.includes("Cliente no encontrado")) {
            return NextResponse.json({ message: error.message }, { status: 404 });
        }
        return NextResponse.json(
            { message: error instanceof Error && error.message || 'Error al procesar la solicitud' },
            { status: 500 }
        );
    }
}