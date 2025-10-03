"use client";

import { FunctionComponent } from "react";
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
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const formShemaClient = z.object({
  name: z.string(),
  phone: z.string().max(11,{ message: 'Máximo 11 digítos'} )
});
interface FormClientProps {
  data?: Partial<unknown>;
}

const FormClient: FunctionComponent<FormClientProps> = ({ data }) => {
  const form = useForm<z.infer<typeof formShemaClient>>({
    resolver: zodResolver(formShemaClient),
    defaultValues: {
      name: "",
      phone: "",
    },
  });
  const onSubmit = (values: z.infer<typeof formShemaClient>) => {
    console.log(values);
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
                <Input placeholder="Nombre del Cliente" {...field} />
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
                <Input placeholder="04XXXXXXXXX" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <Button type="submit" className="w-full btn-poseidon">
          {" "}
          Guardar
        </Button>
      </form>
    </Form>
  );
};

export default FormClient;
