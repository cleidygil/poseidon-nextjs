import { Client } from "@/types";
import { Badge } from "../ui/badge";
import { ActionsClients } from "./actionsClients";
import { Skeleton } from "../ui/skeleton";
import React from "react";

interface Props {
  items: Client[];
  loading: boolean;
}
const ClientListApp = ({ items, loading }: Props) => {
  return (
    <div className=" my-4 border-gray-200">
      <ul className="space-y-2">
        {loading && (
          <div className="flex items-center space-x-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-[400px]" />
              <Skeleton className="h-4 w-[250px]" />
            </div>
          </div>
        )}
        {items.length > 0 && !loading ? (
          items.map((client, key) => {
            return (
              <React.Fragment>
                <li
                  key={key}
                  className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center"
                >
                  <div>
                    <p className="font-medium">{client.name}</p>
                    <p className="text-sm text-gray-500">{client.phone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-500 text-white">
                      {client.client_type}
                    </Badge>
                    <ActionsClients />
                  </div>
                </li>
              </React.Fragment>
            );
          })
        ) : (
          <div className="flex items-center space-x-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-[50]" />
            </div>
          </div>
        )}
      </ul>
    </div>
  );
};

export default ClientListApp;
