"use client";
import { useAuth } from "@/context/auth-context";
import { formSchemaTariff } from "@/lib/schemas/TariffSchema";
import { Tariff } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FunctionComponent, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "../ui/button";
import { toast } from "sonner";
import {
  postTariff,
  updateTariff,
} from "@/lib/services/tariffs/tariffServices";

interface FormTariffProps {
  data?: Tariff | undefined;
}

const FormTariff: FunctionComponent<FormTariffProps> = ({ data }) => {
  const { user } = useAuth();
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchemaTariff>>({
    resolver: zodResolver(formSchemaTariff),
    defaultValues: {
      status_id: true,
      cost: 1,
    },
  });
  const onSubmit = async (values: z.infer<typeof formSchemaTariff>) => {
    try {
      const body = {
        ...values,
        status_id: values.status_id ? 1 : 2,
      };
      let result;
      if (data) {
        result = await updateTariff(body, String(data.id));
      } else {
        result = await postTariff(body);
      }
      if (result.success) {
        toast.success(result.message);
        router.back();
      } else {
        toast.error(result.message || "Error al registrar");
      }
    } catch (error: unknown) {}
  };
  useEffect(() => {
    if (data) {
      form.setValue("name", data.name || "");
      form.setValue("description", data.description || "");
      form.setValue("cost", Number(data.cost));
      form.setValue("status_id", data.status_id == 1 ? true : false);
    }
  }, [data, form]);
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Tarifa"
                  value={field.value?.toUpperCase()}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="cost"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Costo</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  placeholder="Costo"
                  value={Number(field.value)}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descripcion</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Breve descripcion"
                  value={field.value?.toUpperCase()}
                  onChange={field.onChange}
                  className="resize-none"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="status_id"
          render={({ field, fieldState }) => (
            <FormItem className="flex " data-invalid={fieldState.invalid}>
              <div className="flex items-center space-x-2">
                <FormControl >
                  <Switch
                    id="status"
                    name={field.name}
                    checked={field.value}
                    aria-invalid={fieldState.invalid}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel htmlFor="status" >Estado</FormLabel>
              </div>
            </FormItem>
          )}
        ></FormField>
        <Button type="submit" className="py-4 w-full btn-poseidon">
          Guardar
        </Button>
      </form>
    </Form>
  );
};
export default FormTariff;
