"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const isAuthenticated = false; // Reemplaza esto con el estado real de autenticación
  useEffect(() => {
    // No redirigir hasta que el estado de autenticación esté definido.
    if (typeof isAuthenticated === "undefined") {
      return; // Esperar a que el estado se resuelva
    }

    if (isAuthenticated) {
      router.replace("/");
    } else {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  // return <Loading />;
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
          Bienvenido a Poseidon App
        </h1>
        <p className="text-xl text-center text-gray-600">
          Sistema de recordatorios y gestión de clientes
        </p>
        <h1 className="text-blue-500">I m blue!</h1>
      </div>
    </main>
  );
}
