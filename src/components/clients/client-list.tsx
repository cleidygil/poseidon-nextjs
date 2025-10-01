"use client";

import { Badge } from "../ui/badge";

const ClientList = () => {
  return (
    <div className="p-4 border-t-2 border-gray-200">
      <h2 className="text-base font-bold mb-4">Ultimos 5 cambios</h2>
      <ul className="space-y-2">
        <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
          <div>
            <p className="font-medium">Juan Pérez</p>
            <p className="text-sm text-gray-500">Hora: 10:00 AM</p>
          </div>
          <div>
            <Badge className="bg-green-500 text-white">Principal</Badge>
          </div>
        </li>
        <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
          <div>
            <p className="font-medium">María Gómez</p>
            <p className="text-sm text-gray-500">Hora: 11:30 AM</p>
          </div>
          <div>
            <Badge className="bg-green-500 text-white">General</Badge>
          </div>
        </li>
        <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
          <div>
            <p className="font-medium">Carlos López</p>
            <p className="text-sm text-gray-500">Hora: 12:45 PM</p>
          </div>
          <div>
            <Badge className="bg-green-500 text-white">General</Badge>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default ClientList;
