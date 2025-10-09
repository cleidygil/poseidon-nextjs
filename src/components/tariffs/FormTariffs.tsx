"use client";
import { useAuth } from "@/context/auth-context";
import { formSchemaTariff } from "@/lib/schemas/TariffSchema";
import { Tariff } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/router";
import { FunctionComponent } from "react";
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
import { Label } from "../ui/label";
import { Button } from "../ui/button";

interface FormTariffProps {
  data?: Tariff | undefined;
}

const FormTariff: FunctionComponent<FormTariffProps> = ({ data }) => {
  const { user } = useAuth();
  //   const router = useRouter();
  const form = useForm<z.infer<typeof formSchemaTariff>>({
    resolver: zodResolver(formSchemaTariff),
    defaultValues: {
      name: "",
      description: "",
      cost: "",
      status_id: false,
    },
  });
  const onSubmit = async (values: z.infer<typeof formSchemaTariff>) => {
    console.log(values);
    //   try {
    //     const body = { ...values, user_id: user?.id, status_id: 1 };
    //     let result;
    //     if (data) {
    //       result = await updateClient(body, String(data.id));
    //     } else {
    //       result = await postClients(body);
    //     }
    //     if (result.success) {
    //       toast.success(result.message);
    //       router.back();
    //     } else {
    //       toast.error(result.message || "Error al registrar");
    //     }
    //   } catch (error: unknown) {}
  };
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
                  type="text"
                  placeholder="Costo"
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
          render={({ field }) => (
            <FormItem className="flex ">
              <div className="flex items-center space-x-2">
                <FormControl>
                  <Switch checked={field.value}
                      onCheckedChange={field.onChange} />
                </FormControl>
                <Label htmlFor="status">Estado</Label>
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
