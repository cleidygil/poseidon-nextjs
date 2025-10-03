"use client";
import Loading from "@/components/ui/Loading";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


const Page = () => {
  const { token,isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
 // No redirigir hasta que el estado de autenticación esté definido.
    if (typeof isAuthenticated === 'undefined') {
      router.replace('/not-found')
      return; // Esperar a que el estado se resuelva
    }

    if (isAuthenticated && token !=null) {
      router.replace('/home');
    } else {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  return <Loading />;
}

export default Page;