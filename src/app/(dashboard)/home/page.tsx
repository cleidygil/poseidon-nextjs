'use client';
import ClientList from "@/components/clients/client-list";
import StatsCards from "@/components/home/StatsCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner"

const HomePage = () => {

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Bienvenido a tu panel de control</p>
      </div>

      <StatsCards />
     
      <div>
        <div className="mt-4">
          <ClientList />
        </div>
      </div>
    </div>
  );
};
export default HomePage;
