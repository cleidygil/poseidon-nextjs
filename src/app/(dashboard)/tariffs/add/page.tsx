"use client";
import FormClient from "@/components/clients/FormClient";
import FormTariff from "@/components/tariffs/FormTariffs";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const AddTariffPage = () => {
  const route = useRouter();

  const toBack = () => {
    route.back();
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
        <h1>Registrar Tarifas</h1>
      </div>
      {/* Add your form or other components here */}
      <FormTariff />
    </div>
  );
};

export default AddTariffPage;
