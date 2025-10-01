'use client'
import DashboardComponent from "@/components/dashboard/dashboard";
import Loading from "@/components/ui/Loading";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const DashboardLayout=({children}: {children: React.ReactNode}) => {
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
  return <DashboardComponent>{children}</DashboardComponent>;
};

export default DashboardLayout;
