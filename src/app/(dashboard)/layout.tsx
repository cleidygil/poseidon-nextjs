import Header from "@/components/layout/header";
import SidebarLayout from "@/components/layout/sidebar";
import TabBar from "@/components/layout/tabBar";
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
          <main className="flex-1 overflow-auto p-4 pb-16">
            {children}
          </main>
          <div className="fixed bottom-0 left-0 right-0 z-50">
        <TabBar />
      </div>
        </div>
      </SidebarProvider>
    </div>
  );
}
