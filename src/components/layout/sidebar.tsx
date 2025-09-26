"use client";
import { NextPage } from "next";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "../ui/sidebar";
import { SidebarGroupLabel, SidebarGroupContent } from "../ui/sidebar";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "../ui/sidebar";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Award,
  Calendar,
  DollarSign,
  Home,
  Inbox,
  LogOut,
  Search,
  Settings,
  User,
  UsersRound,
} from "lucide-react";
import React from "react";

// Mapeo de strings a componentes de iconos
const iconMap = {
  "users-round": UsersRound,
  settings: Settings,
  tariffs: Award,
  rates: DollarSign,
} as const;

export interface SidebarItem {
  title: string;
  url: string;
  icon: keyof typeof iconMap;
}

interface SidebarLayoutProps {
  items: SidebarItem[];
  openMobile: boolean;
}
// Menu items.

const SidebarLayout: NextPage<SidebarLayoutProps> = ({ items, openMobile }) => {
  const { user, logout } = useAuth();
  const [userName, setUserName] = useState<string>("Usuario");
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.replace("/login");
  };
  useEffect(() => {
    if (user) {
      setUserName(user.username || "Usuario");
    }
  }, [user]);
  return (
    <Sidebar variant="sidebar">
      <SidebarHeader className="flex items-center space-x-2 mt-4">
        <span className="text-lg font-medium">{userName}</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      {React.createElement(iconMap[item.icon])}
                      <span className="ml-2 text-lg font-light">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="mb-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="/profile">
                <User />
                <span>Perfil</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a onClick={handleLogout}>
                <LogOut />
                <span>Cerrar sesión</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default SidebarLayout;
