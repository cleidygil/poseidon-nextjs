"use client";
import SearchClients from "@/components/layout/search";
import { ListAllTariffs } from "@/components/tariffs/listAllTariffs";
import { fetchAllTariffs } from "@/lib/services/tariffs/tariffServices";
import { useStore } from "@/lib/stores/store";
import { Award, PlusIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const TariffsPage = () => {
  const { tariffs, setTariff } = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const handleTariffs = async () => {
    try {
      const res = await fetchAllTariffs();
      setTariff(res);
    } catch (err: any) {
      console.log(err, "error");

      setError(err.message || "Fallo al cargar la lista.");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    handleTariffs();
  }, []);

  return (
    <div>
      <div className="flex items-center my-4 space-x-2">
        <Award className="h-5 w-5 text-gray-500 " />
        <span className="text-lg text-gray-600">Tarifas</span>
      </div>
      <div className="p-4 border-t-2 border-gray-200">
        <SearchClients handleSearch={handleTariffs} />
        <ListAllTariffs items={tariffs} loading={isLoading} />
        <Link
          href="/tariffs/add"
          className="rounded-full bg-poseidon text-white p-2 fixed bottom-20 right-4"
        >
          <PlusIcon className="h-8 w-8" />
        </Link>
      </div>
    </div>
  );
};

export default TariffsPage;
