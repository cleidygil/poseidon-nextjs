import ClientListApp from "@/components/clients/clientListApp";
import SearchClients from "@/components/clients/searchClients";
import { Button } from "@/components/ui/button";
import Loading from "@/components/ui/Loading";
import { PlusCircle, PlusIcon, Search, UsersIcon } from "lucide-react";
import Link from "next/link";

const ClientsPage = () => {
  return (
    <div>
      <div className="flex items-center mb-4 space-x-2">
        <UsersIcon className="h-5 w-5 text-gray-500 " />
        <span className="text-lg text-gray-600">Clientes</span>
      </div>
      <div className="p-4 border-t-2 border-gray-200">
        <SearchClients />
        <ClientListApp />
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
