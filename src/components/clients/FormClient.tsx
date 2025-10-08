"use client";

import { FunctionComponent, useEffect, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useStore } from "@/lib/stores/store";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { Client, Days } from "@/types";
import { daysItems } from "@/lib/days";
import { formSchemaClient } from "@/lib/schemas/ClientSchema";
import { fetchAllTariffs } from "@/lib/services/tariffs/tariffServices";
import { postClients } from "@/lib/services/clients/clientsServices";
import { toast } from "sonner";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

interface FormClientProps {
  data: Client | undefined;
}

const FormClient: FunctionComponent<FormClientProps> = ({ data }) => {
  const { user } = useAuth();
  const [days, setDays] = useState<Days[]>(daysItems);
  const { tariffs, setTariff } = useStore();
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchemaClient>>({
    resolver: zodResolver(formSchemaClient),
  });
  const getTariff = async () => {
    try {
      const res = await fetchAllTariffs();
      setTariff(res);
    } catch (err: any) {
      toast.error(err.message || "Fallo al cargar la lista.");
    }
  };
  const onSubmit = async (values: z.infer<typeof formSchemaClient>) => {
    try {

      const body = {...values, user_id: user?.id, status_id: 1 };
      const result = await postClients(body);
      if (result.success) {
        toast.success(result.message || "Registro exitoso");
        router.back()
      } else {
        toast.error(result.message || "Error al registrar");
      }
    } catch (error: unknown) {}
  };
  useEffect(() => {
    console.log(data, 'data')
    if (data) {
      form.setValue('name', data.name ||'')
    }
    getTariff();
  }, []);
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
                  placeholder="Nombre del Cliente"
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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Teléfono</FormLabel>
              <FormControl>
                <Input
                  placeholder="04XXXXXXXXX"
                  value={field.value}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Dirección</FormLabel>
              <FormControl>
                <Input
                  placeholder="Sector ..."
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
          name="client_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tipo de Cliente (Manguera)</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione el tipo de Cliente" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Principal">Principal</SelectItem>
                  <SelectItem value="Secundario">Secundario</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="tariff_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tarifa</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione la tarifa" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {tariffs && tariffs.length > 0
                    ? tariffs.map((tariff) => (
                        <SelectItem
                          key={tariff.id}
                          value={tariff.id.toString()}
                        >
                          {tariff.name + " / $" + tariff.cost}
                        </SelectItem>
                      ))
                    : ""}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="days_service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tarifa</FormLabel>
              <ToggleGroup
                variant="outline"
                type="multiple"
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                {days.map((day) => (
                  <ToggleGroupItem
                    key={day.id}
                    value={day.acronym}
                    aria-label={day.name}
                  >
                    {day.acronym}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <FormMessage />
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

export default FormClient;
