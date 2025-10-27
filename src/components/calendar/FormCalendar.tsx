"use client";
import { useAuth } from "@/context/auth-context";
import { Client, Reminder, Tariff } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FunctionComponent, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { formSchemaCalendar } from "@/lib/schemas/CalendarSchema";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {  CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "path";
import { Calendar } from "../ui/calendar";

interface FormCalendarProps {
  data?: Reminder | undefined;
  clients?: Client[];
}

const FormCalendar: FunctionComponent<FormCalendarProps> = ({
  data,
  clients,
}) => {
  const { user } = useAuth();
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchemaCalendar>>({
    resolver: zodResolver(formSchemaCalendar),
    defaultValues: {
      client_id: "",
      description: "",
      status_reminder: false,
      since: new Date(),
      until: new Date(),
    },
  });
  const onSubmit = async (values: z.infer<typeof formSchemaCalendar>) => {
    try {
      const body = {
        ...values,
      };
      let result;
      if (data) {
        // result = await updateTariff(body, String(data.id));
      } else {
        // result = await postTariff(body);
      }
      //   if (result.success) {
      //     toast.success(result.message);
      //     router.back();
      //   } else {
      //     toast.error(result.message || "Error al registrar");
      //   }
    } catch (error: unknown) {}
  };
  useEffect(() => {
    if (data) {
      form.setValue("client_id", data.client_name || "");
      form.setValue("description", data.description || "");
      form.setValue("since", data.since);
      form.setValue("until", data.until);
      form.setValue("status_reminder", data.status_reminder);
    }
  }, [data, form]);
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="client_id"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel>Cliente</FormLabel>
              {data ? (
                ""
              ) : (
                <Select
                  {...field}
                  onValueChange={field.onChange}
                  value={field.value}
                  aria-invalid={fieldState.invalid}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione el cliente" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {clients && clients.length > 0
                      ? clients.map((tariff) => (
                          <SelectItem key={tariff.id} value={String(tariff.id)}>
                            {tariff.name + " / " + tariff.client_type}
                          </SelectItem>
                        ))
                      : ""}
                  </SelectContent>
                </Select>
              )}
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="since"
          render={({ field }) => (
              <FormItem className="flex flex-col">
              <FormLabel>Date of birth</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-[240px] pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    captionLayout="dropdown"
                  />
                </PopoverContent>
              </Popover>
              <FormDescription>
                Your date of birth is used to calculate your age.
              </FormDescription>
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
          name="status_reminder"
          render={({ field, fieldState }) => (
            <FormItem className="flex justify-between px-1" data-invalid={fieldState.invalid}>
              <div className="flex flex-col items-start space-x-2">
                <FormLabel htmlFor="status">Estado del recordatorio</FormLabel>
                <FormDescription>
                  Cambiar el estado del recordatorio
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  id="status"
                  name={field.name}
                  checked={field.value}
                  aria-invalid={fieldState.invalid}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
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
export default FormCalendar;
