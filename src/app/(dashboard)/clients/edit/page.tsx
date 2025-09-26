"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const EditClientPage = () => {
  const route = useRouter();

  const toBack = () => {
    route.back();
  };
  return (
    <div>
      <div className="flex items-center mb-4">
        <Button onClick={toBack} className="size-8" size={"icon"} variant="ghost">
        <ArrowLeft />
        </Button>
        <h1>Editar Cliente</h1>
      </div>
      {/* Add your form or other components here */}
    </div>
  );
};
export default EditClientPage;
