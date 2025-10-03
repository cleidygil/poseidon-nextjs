"use client";
import { NextPage } from "next";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarTrigger,
} from "../ui/sidebar";
import { SidebarGroupContent } from "../ui/sidebar";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "../ui/sidebar";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { LogOut, User } from "lucide-react";
import React from "react";
import {items, menuFooter} from "@/lib/menu";
import MenuItems from "./menu";
import { Separator } from "../ui/separator";
import Link from "next/link";
import clsx from "clsx";

// Mapeo de strings a componentes de iconos
const SidebarLayout: NextPage = () => {
  const date = new Date().getFullYear();

  const { user, logout } = useAuth();
  const [userName, setUserName] = useState<string>("Usuario");
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };
  useEffect(() => {
    if (user) {
      setUserName(user.username);
    }
  }, [user]);
  return (
    <Sidebar className="h-screen sticky top-0 left-0 z-50 w-64 overflow-y-auto bg-white border-r dark:bg-gray-900 dark:border-gray-700 hidden md:block">
      <SidebarHeader className="flex">
        <Link
          href="/home"
          className={clsx(
            "flex items-center p-2.5 text-lg font-medium rounded-md transition-colors text-gray-600 dark:text-gray-300"
            // Estilo para el link activo (verde sólido)
          )}
        >
          <User className="ml-3" />
          <span>{userName}</span>
        </Link>
        <Separator />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <MenuItems items={items} />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="mb-4">
        <SidebarMenu>
        <MenuItems items={menuFooter}/>
        </SidebarMenu>
        <span className="text-xs md:text-sm text-gray-500">
          © {date} Poseidon App V.1.0.1
        </span>
      </SidebarFooter>
    </Sidebar>
  );
};
export default SidebarLayout;
