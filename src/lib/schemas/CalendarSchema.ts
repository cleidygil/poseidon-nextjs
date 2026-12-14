import { date, z } from "zod";

export const formSchemaCalendar = z.object({
    client_id: z.string("Campo obligatorio"),
    description: z
        .string("Campo obligatorio")
        .max(100, { message: "Máximo 100 digítos" }),
    until: date("Campo requerido"),
    since: date("Campo requerido"),
    start_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "Indica una hora de inicio válida",
    }),
    end_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "Indica una hora de finalización válida",
    }),
    recurrence: z.enum(["none", "daily", "weekly", "monthly", "yearly"]),
    status_reminder: z
        .boolean().refine((val) => val === true, {
            message: "Campo requerido",
        }),
}).refine(
    ({ since, until, start_time, end_time }) =>
        since.toDateString() !== until.toDateString() || end_time > start_time,
    {
        message: "La hora final debe ser posterior a la hora de inicio",
        path: ["end_time"],
    }
);
