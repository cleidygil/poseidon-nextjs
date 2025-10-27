import { date, z } from "zod";

export const formSchemaCalendar = z.object({
    client_id: z.string("Campo obligatorio"),
    description: z
        .string("Campo obligatorio")
        .max(100, { message: "Máximo 100 digítos" }),
    until: date("Campo requerido"),
    since: date("Campo requerido"),
    status_reminder: z
        .boolean().refine((val) => val === true, {
            message: "Campo requerido",
        })
});
