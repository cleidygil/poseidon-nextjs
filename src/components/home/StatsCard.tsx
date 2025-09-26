import { Coins, DollarSign, User, UsersIcon } from "lucide-react";

const StatsCards = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center  bg-white p-4 rounded-lg shadow">
          <DollarSign className="h-6 w-6 text-gray-500 mb-2" />
          <div className="ml-2">
            <p className="text-2xl font-bold">10,000</p>
            <span className="text-base">Total deuda</span>
          </div>
        </div>
        <div className="flex bg-white items-center p-4 rounded-lg shadow">
          <UsersIcon className="h-6 w-6 text-gray-500 mb-2" />
          <div className="ml-2">
            <p className="text-2xl font-bold">150</p>
            <span className="text-base">Total Clientes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
