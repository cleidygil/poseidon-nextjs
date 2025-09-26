import { SidebarItem } from "@/components/layout/sidebar";

const items: SidebarItem[] = [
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

export default items;
