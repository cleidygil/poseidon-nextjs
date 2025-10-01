"use client";
import React, { Suspense, useEffect, useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Loading from "../ui/Loading";
import Header from "../layout/header";
import SidebarLayout from "../layout/sidebar";
import TabBar from "../layout/tabBar";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

const AdminLayoutComponent = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  
  useEffect(() => {
      // Si el estado de autenticación está resuelto y es falso, redirigir.
      if (isAuthenticated === false) {
          router.replace("/login");
        }
    }, [isAuthenticated, router]);
    
    // Mientras se determina el estado o si el usuario no está autenticado, mostrar un loader.
    // Esto evita un "flash" del contenido protegido antes de la redirección.
    if (!isAuthenticated) {
      return <Loading />;
    }
  

  return (
    <SidebarProvider>
      <SidebarLayout />
      <SidebarInset>
        <Header />
        {/* <div className="flex flex-col w-full min-h-screen"> */}
        <main className="flex-1 overflow-auto p-4 pb-16 ">
          <Suspense fallback={<Loading />}>{children}</Suspense>
        </main>
        <div className="sticky bottom-0 left-0 right-0 z-50">
          <TabBar />
        </div>
        {/* </div> */}
      </SidebarInset>
    </SidebarProvider>
  );
};

// const AdminLayout = withAuth(AdminLayoutComponent);

export default AdminLayoutComponent;
