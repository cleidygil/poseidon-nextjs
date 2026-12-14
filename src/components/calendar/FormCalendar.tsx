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
import { format } from "date-fns";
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
      start_time: "08:00",
      end_time: "09:00",
      recurrence: "none",
    },
  });
  const onSubmit = async (values: z.infer<typeof formSchemaCalendar>) => {
    try {
      const body = {
        ...values,
      };
      let result;
      if (data) {
        console.log("Updating reminder with data:", body);
        // result = await updateTariff(body, String(data.id));
      } else {
        console.log("Creating new reminder with values:", body);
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
      form.setValue("start_time", data.start_time || "08:00");
      form.setValue("end_time", data.end_time || "09:00");
      form.setValue("recurrence", data.recurrence || "none");
      form.setValue("status_reminder", data.status_reminder);
    }
  }, [data, form]);
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col">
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
          name="start_time"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hora de inicio</FormLabel>
              <FormControl>
                <Input type="time" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="end_time"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hora de finalización</FormLabel>
              <FormControl>
                <Input type="time" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="recurrence"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel>Repetición</FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
                aria-invalid={fieldState.invalid}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione la repetición" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="none">No se repite</SelectItem>
                  <SelectItem value="daily">Diaria</SelectItem>
                  <SelectItem value="weekly">Semanal</SelectItem>
                  <SelectItem value="monthly">Mensual</SelectItem>
                  <SelectItem value="yearly">Anual</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="since"
          render={({ field }) => (
              <FormItem className="flex flex-col">
              <FormLabel>Seleccion el dia</FormLabel>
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
                <PopoverContent className="w-auto p-0" align="center">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date < new Date() 
                    }
                    captionLayout="dropdown"
                  />
                </PopoverContent>
              </Popover>
              <FormDescription>
                Selecciona la fecha de inicio del recordatorio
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
