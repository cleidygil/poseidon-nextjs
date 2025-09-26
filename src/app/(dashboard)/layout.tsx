import Header from "@/components/layout/header";
import SidebarLayout from "@/components/layout/sidebar";
import { SidebarProvider,  } from "@/components/ui/sidebar";
import items from "@/lib/menu";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background">
      <SidebarProvider>
        <SidebarLayout items={items} />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-auto p-6">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
