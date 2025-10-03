import {
  UsersRound,
  Settings,
  Award,
  DollarSign,
  User,
  LogOut,
} from "lucide-react";
import { NextPage } from "next";
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { useAuth } from "@/context/auth-context";

const iconMap = {
  "users-round": UsersRound,
  settings: Settings,
  tariffs: Award,
  rates: DollarSign,
  profile: User,
  logout: LogOut,
} as const;

export interface SidebarItem {
  title: string;
  url: string;
  icon: keyof typeof iconMap;
}

interface SidebarLayoutProps {
  items: SidebarItem[];
}
// Menu items.

const MenuItems: NextPage<SidebarLayoutProps> = ({ items }) => {
  const { logout } = useAuth();
  const router = useRouter()
  const path = usePathname();
  const isActiveRoute = (url: string) => path == url;
  const handleLogout = () => {
    logout();
    router.replace('/login')
  };
  const isLogout = (url: string) =>(url === "/login");
 
  return (
    <div className=" mt-1 space-y-1">
      {items.map((item) => {
        const Icon = iconMap[item.icon];
        return (
          <Link
            onClick={isLogout(item.url) ? handleLogout: ()=>('')}
            key={item.title}
            href={isLogout(item.url) ? '/': item.url}
            className={clsx(
              "flex items-center p-3 space-x-2 text-sm font-medium rounded-md transition-colors",
              // Estilo para el link activo (verde sólido)
              {
                "bg-cyan-600  text-gray-100 font-medium ": isActiveRoute(
                  item.url
                ),
                " text-gray-600 dark:text-gray-300": !isActiveRoute(item.url),
              }
            )}
          >
            <Icon className="-ml-1" />
            <span>{item.title}</span>
          </Link>
        );
      })}
    </div>
  );
};
export default MenuItems;
