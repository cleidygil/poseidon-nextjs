// lib/utils/formatters.ts

/**
 * Convierte la representación de array de strings de PostgreSQL
 * (ej: "{\"D\",\"Mi\"}") a un array de strings de JavaScript (ej: ["D", "Mi"]).
 * @param psqlArrayString La string de array devuelta por PostgreSQL.
 * @returns Un array de strings, o un array vacío si el formato es inválido.
 */
export function parsePsqlArray(psqlArrayString: string | null | undefined): string[] {
    if (!psqlArrayString || typeof psqlArrayString !== 'string') {
        return [];
    }

    // 1. Quitar las llaves iniciales y finales: "{\"D\",\"Mi\"}" -> "\"D\",\"Mi\""
    const content = psqlArrayString.trim().slice(1, -1);

    if (content.length === 0) {
        return [];
    }

    // 2. Dividir por comas y quitar las comillas dobles ("):
    // "\"D\",\"Mi\"" -> ["D", "Mi"]
    return content.split(',')
        .map(item => item.trim().replace(/"/g, ''))
        .filter(item => item.length > 0);
}