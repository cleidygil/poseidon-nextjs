"use client";
import { Client } from "@/types";
import { Badge } from "../ui/badge";
import { ActionsClients } from "./actionsClients";
import { Skeleton } from "../ui/skeleton";
import React from "react";
import LoadingSpinner from "../layout/loadingSpinner";

interface Props {
  items: Client[];
  loading: boolean;
}
const ClientListApp = ({ items, loading }: Props) => {
  const handleDelete = (id: number | string) => {
    console.log(id, "id");
  };
  return (
    <div className=" my-4 border-gray-200">
      <ul className="space-y-2">
        {loading ? (
          <div>
            <LoadingSpinner />
          </div>
        ) : items.length > 0 && !loading ? (
          items.map((client, key) => {
            return (
              <div key={key}>
                <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
                  <div>
                    <p className="font-medium">{client.name}</p>
                    <p className="text-sm text-gray-500">{client.phone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-500 text-white">
                      {client.client_type}
                    </Badge>
                    <ActionsClients id={client.id} delete={handleDelete} />
                  </div>
                </li>
              </div>
            );
          })
        ) : (
          <div className="flex justify-center items-center">
            <div className="flex items-center justify-center space-x-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-[50]" />
              </div>
            </div>
          </div>
        )}
      </ul>
    </div>
  );
};

export default ClientListApp;
