import FormRegister from "@/components/auth/FormRegister";
import Image from "next/image";

export default function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center bg-white p-4 min-h-screen w-full">
      <div className="flex items-center mb-4">
        <Image
          src="/next.svg"
          alt="Logo de Poseidon"
          width={100}
          height={100}
        />
      </div>
      <h1 className="text-xl font-semibold">Regístrate en Poseidon</h1>
      <FormRegister />
      <div className="mt-2 border-t border-gray-300 pt-4 text-center">
        <p>
          ¿Ya tienes una cuenta?{" "}
          <a href="/login" className="text-poseidon hover:underline">
            Inicia sesión
          </a>
        </p>
      </div>
    </div>
  );
}
