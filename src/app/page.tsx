"use client";
import Loading from "@/components/ui/Loading";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


const Page = () => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
 // No redirigir hasta que el estado de autenticación esté definido.
    if (typeof isAuthenticated === 'undefined') {
      return; // Esperar a que el estado se resuelva
    }

    if (isAuthenticated) {
      router.replace('/home');
    } else {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  return <Loading />;
}

export default Page;