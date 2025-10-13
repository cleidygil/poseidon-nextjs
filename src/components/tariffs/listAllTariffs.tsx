"use client";
import { Tariff } from "@/types";
import { Badge } from "../ui/badge";
import { Skeleton } from "../ui/skeleton";
import {ActionsButtons} from "../layout/actionButton";

type Props = {
  items: Tariff[];
  loading: boolean;
};

export const ListAllTariffs = ({ items, loading }: Props) => {
  const handleDelete = (id: number | string) => {
    console.log(id, "id");
  };
  return (
    <div className=" my-4 border-gray-200">
      <ul className="space-y-2">
        {loading && (
          <div className="flex items-center space-x-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-[300px]" />
              <Skeleton className="h-4 w-[250px]" />
            </div>
          </div>
        )}
        {items.length > 0 && !loading ? (
          items.map((tariff, key) => {
            return (
              <div key={key}>
                <li className="flex justify-between p-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer items-center">
                  <div>
                    <p className="font-medium">{tariff.name}</p>
                    <p className="text-sm text-gray-500">
                      {tariff.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-500 text-white p-2">
                      $ {tariff.cost}
                    </Badge>
                    <ActionsButtons id={String(tariff.id)} href={"/tariffs/"} delete={handleDelete} />
                  </div>
                </li>
              </div>
            );
          })
        ) : (
          <></>
        )}
      </ul>
    </div>
  );
};
