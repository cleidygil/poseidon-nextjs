"use client";

import FormClient from "@/components/clients/FormClient";
import LoadingSpinner from "@/components/layout/loadingSpinner";
import { Button } from "@/components/ui/button";
import { fetchClientByID } from "@/lib/services/clients/clientsServices";
import { useStore } from "@/lib/stores/store";
import { Client } from "@/types";
import { ArrowLeft } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const EditClientPage = () => {
  const route = useRouter();
  const params = useParams();
  const [clientId, setClientId] = useState<Client>();
  const toBack = () => {
    route.back();
  };
  const getClientById = async (id: string) => {
    try {
      const res = await fetchClientByID(id);
      setClientId(res);
    } catch (error: any) {
      toast.error(error.message || "Ocurrio un error");
    }
  };
  useEffect(() => {
    if (params && params.id) {
      const { id } = params;
      getClientById(id?.toString());
    }
  }, []);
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
        <h1>Editar Cliente</h1>
      </div>
      {clientId ? <FormClient data={clientId} /> : <LoadingSpinner />}
    </div>
  );
};
export default EditClientPage;
