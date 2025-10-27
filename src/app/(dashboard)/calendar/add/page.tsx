"use client";

import { Button } from "@/components/ui/button";
import { fetchAllClientss } from "@/lib/services/clients/clientsServices";
import { Client } from "@/types";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import SearchClients from "@/components/layout/search";
import FormCalendar from "@/components/calendar/FormCalendar";

const AddCalendarPage = () => {
  const route = useRouter();
  const [clients, setClients] = useState<Client[]>();
  const [isLoading, setIsLoading] = useState(true);
  const toBack = () => {
    route.back();
  };
  const searchClients = async (value: string) => {
    setIsLoading(true);
    try {
      let res;

      // Si el valor está vacío o solo tiene espacios, hacer reset
      if (value.trim() === "") {
        // RESET: Obtener todos los clientes sin filtros
        res = await fetchAllClientss();
      } else {
        // BÚSQUEDA: Obtener clientes filtrados
        res = await fetchAllClientss({ search: value });
      }
      setClients(res);
    } catch (err: any) {
      toast.error(err.message || "Fallo al cargar la lista.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
      <div className="flex items-center mb-4">
        <Button
          onClick={toBack}
          className="size-8"
          size={"icon"}
          variant="ghost"
        >
          <ArrowLeft />
        </Button>
        <h1>Agregar recordatorio</h1>
      </div>
      <div className="p-4 border-t-2 border-gray-200">
        <SearchClients handleSearch={searchClients} />
      </div>
      <div className="py-2">
        <FormCalendar clients={clients}/>
      </div>

      {/* Add your form or other components here */}
    </div>
  );
};

export default AddCalendarPage;
