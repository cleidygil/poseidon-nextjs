import { Calendar } from "@/components/calendar/calendar";
import ClientList from "@/components/clients/client-list";
import StatsCards from "@/components/home/StatsCard";

const HomePage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Bienvenido a tu panel de control</p>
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
