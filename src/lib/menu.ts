import { SidebarItem } from "@/components/layout/menu";

export const items: SidebarItem[] = [
	{
		title: "Clientes",
		url: "/clients",
		icon: "users-round",
	},
	{
		title: "Tarifas",
		url: "/tariffs",
		icon: "tariffs",
	},
	{
		title: "Tasas bancarias",
		url: "/rates",
		icon: "rates",
	},
	{
		title: "Ajustes",
		url: "/settings",
		icon: "settings",
	},
];

export const menuFooter: SidebarItem[] = [
	{
		title: "Perfil",
		url: "/profile",
		icon: "profile",
	},
	{
		title: "Cerrar sesión",
		url: "/login",
		icon: "logout",
	},
]