import { z } from "zod";

export const formSchemaTariff = z.object({
    name: z.string({ message: "Campo obligatorio" }),
    description: z
        .string({ message: "Campo obligatorio" })
        .max(100, { message: "Máximo 100 digítos" }),
    cost: z
        .string({ message: "Campo obligatorio" }),
    status_id: z
        .boolean({ message: "Campo obligatorio" })
});