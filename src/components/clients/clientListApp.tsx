import { Badge } from "../ui/badge";
import { ActionsClients } from "./actionsClients";
import ClientList from "./client-list";

const ClientListApp = () => {
  return (
   <div className=" my-4 border-gray-200">
      <ul className="space-y-2">
        <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
          <div>
            <p className="font-medium">Juan Pérez</p>
            <p className="text-sm text-gray-500">juan@example.com</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500 text-white">Principal</Badge>
            <ActionsClients />
          </div>
        </li>
        <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
          <div>
            <p className="font-medium">María Gómez</p>
            <p className="text-sm text-gray-500">maria@example.com</p>
          </div>
          <div>
            <Badge className="bg-green-500 text-white">General</Badge>
          </div>
        </li>
        <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
          <div>
            <p className="font-medium">Carlos López</p>
            <p className="text-sm text-gray-500">carlos@example.com</p>
          </div>
          <div>
            <Badge className="bg-green-500 text-white">General</Badge>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default ClientListApp;
