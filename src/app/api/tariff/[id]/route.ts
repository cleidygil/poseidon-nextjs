import { getTariffByIdSql, updateTariffSql } from "@/lib/services/tariffs/tariffsQuery";
import { NextResponse } from "next/server";

// El handler recibe { params } como segundo argumento
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await context.params; // Espera la promesa
        const tariff = await getTariffByIdSql(id);
        return NextResponse.json({ data: tariff }, { status: 200 });
    } catch (error) {
        console.error("Error en el manejador GET /api/tariff/[id]:", error);
        if (error instanceof Error && error.message.includes("tarifa no encontrado")) {
            return NextResponse.json({ message: error.message }, { status: 404 });
        }
        return NextResponse.json(
            { message: error instanceof Error && error.message || 'Error al procesar la solicitud' },
            { status: 500 }
        );
    }
}
export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
    try {
        const body = await request.json();
        const { id } = await context.params; // Espera la promesa
        const tariff = await updateTariffSql(body, id);
        return NextResponse.json({ data: tariff, message: "Actualizacion exitosa" }, { status: 200 });
    } catch (error) {
        console.error("Error en el manejador GET /api/tariff/[id]:", error);
        if (error instanceof Error && error.message.includes("Tarifa no encontrado")) {
            return NextResponse.json({ message: error.message }, { status: 404 });
        }
        return NextResponse.json(
            { message: error instanceof Error && error.message || 'Error al procesar la solicitud' },
            { status: 500 }
        );
    }
}