"use client";

import * as React from "react";
import { MoreVertical } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

interface Props{
  id: number | string
  delete: (id: number | string)=> void
}
export function ActionsClients({id, delete: onDelete}:Props) {
  const [open, setOpen] = React.useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <MoreVertical className="h-6 w-6 text-gray-500" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[200px]">
        <DropdownMenuGroup>
          <DropdownMenuItem  >
            <Link className="w-full" href={'/clients/'+id} >Editar</Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
           <button
              className="w-full text-left"
              type="button"
              onClick={() => onDelete(id)}
            >
              Eliminar
            </button>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
