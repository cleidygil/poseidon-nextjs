"use client";
import ClientListApp from "@/components/clients/clientListApp";
import SearchClients from "@/components/clients/searchClients";
import { fetchAllClientss } from "@/lib/services/clients/clientsServices";
import { useStore } from "@/lib/stores/store";
import { PlusIcon, Search, UsersIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const ClientsPage = () => {
  const { clients, setClients } = useStore();
    const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const handleClients = async () => {
    try {
      const res = await fetchAllClientss();
        setClients(res);
      } catch (err: any) {
        setError(err.message || "Fallo al cargar la lista.");
      } finally {
        setIsLoading(false);
      }
  };
  useEffect(() => {
    handleClients();
  }, []);
  
  return (
    <div>
      <div className="flex items-center mb-4 space-x-2">
        <UsersIcon className="h-5 w-5 text-gray-500 " />
        <span className="text-lg text-gray-600">Clientes</span>
      </div>
      <div className="p-4 border-t-2 border-gray-200">
        <SearchClients handleSearch={handleClients} />
        <ClientListApp items={clients} loading={isLoading} />
        <Link
          href="/clients/add"
          className="rounded-full bg-poseidon text-white p-2 fixed bottom-20 right-4"
        >
          <PlusIcon className="h-8 w-8" />
        </Link>
      </div>
    </div>
  );
};

export default ClientsPage;