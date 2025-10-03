import { z } from "zod";

export const formSchemaClient = z.object({
  name: z.string({ message: "Campo obligatorio" }),
  phone: z
    .string({ message: "Campo obligatorio" })
    .max(11, { message: "Máximo 11 digítos" }),
  address: z
    .string({ message: "Campo obligatorio" })
    .max(250, { message: "Excede el limite de cáracteres" }),
  client_type: z.string({ message: "Campo obligatorio" }),
  days_service: z.array(z.string({ message: "Campo obligatorio" }), {
    message: "Debe seleccionar al menos un día",
  }),
  tariff_id: z.string({ message: "Campo obligatorio" }),
});