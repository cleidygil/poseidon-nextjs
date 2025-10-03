"use client";

import FormAuth from "@/components/auth/FormLogin";
import { useAuth } from "@/context/auth-context";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated, router]);

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-screen w-full space-y-3">
      <div className="mb-4 rounded-full bg-gray-400 w-32 h-32 flex items-center justify-center">
        <Image
          src="/next.svg"
          alt="Logo"
          width={100}
          height={100}
          className="p-2"
        />
      </div>
      <h1 className="text-xl font-semibold">Ingresar a Poseidon</h1>
      <FormAuth />
      <p className="mt-4">
        ¿No tienes una cuenta?{" "}
        <a href="/register" className="text-poseidon hover:underline">
          Regístrate aquí
        </a>
      </p>
    </div>
  );
}
