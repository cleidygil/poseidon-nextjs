'use client';
import React, { Suspense, useEffect, useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Loading from "../ui/Loading";
import Header from "../layout/header";
import SidebarLayout from "../layout/sidebar";
import TabBar from "../layout/tabBar";
import { useRouter } from "next/navigation";

const DashboardComponent =({children}: {children: React.ReactNode}) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula la carga inicial (puedes reemplazarlo por tu lógica real)
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [router]);

  if (loading) return <Loading />;

  return (
    <SidebarProvider>
      <SidebarLayout />
      <SidebarInset>
        <Header />
        {/* <div className="flex flex-col w-full min-h-screen"> */}
        <Suspense fallback={<p>Esta es una prueba</p>}>
          <main className="flex-1 overflow-auto p-4 pb-16 ">{children}</main>
        </Suspense>
        <div className="sticky bottom-0 left-0 right-0 z-50">
          <TabBar />
        </div>
        {/* </div> */}
      </SidebarInset>
    </SidebarProvider>
  );
};

// const AdminLayout = withAuth(AdminLayoutComponent);

export default DashboardComponent;
