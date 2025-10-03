"use client";
import FormClient from "@/components/clients/FormClient";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const AddClientPage = () => {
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
        <h1>Registrar Cliente</h1>
      </div>
      {/* Add your form or other components here */}
      <FormClient />
    </div>
  );
};

export default AddClientPage;
