"use client";

import FormClient from "@/components/clients/FormClient";
import LoadingSpinner from "@/components/layout/loadingSpinner";
import FormTariff from "@/components/tariffs/FormTariffs";
import { Button } from "@/components/ui/button";
import { fetchClientByID } from "@/lib/services/clients/clientsServices";
import { fetchTariffByID } from "@/lib/services/tariffs/tariffServices";
import {  Tariff } from "@/types";
import { ArrowLeft } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const EditTariffPage = () => {
  const route = useRouter();
  const params = useParams();
  const [tariffId, setTariffId] = useState<Tariff>();
  const toBack = () => {
    route.back();
  };
  const getTariffId = async (id: string) => {
    try {
      const res = await fetchTariffByID(id);
      setTariffId(res);
    } catch (error: any) {
      toast.error(error.message || "Ocurrio un error");
    }
  };
  useEffect(() => {
    if (params && params.id) {
      const { id } = params;
      getTariffId(id?.toString());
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
        <h1>Editar tarifa</h1>
      </div>
      {tariffId ? <FormTariff data={tariffId} /> : <LoadingSpinner />}
    </div>
  );
};
export default EditTariffPage;
