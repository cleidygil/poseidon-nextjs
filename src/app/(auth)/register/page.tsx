import FormRegister from "@/components/auth/FormRegister";
import Image from "next/image";

export default function RegisterPage() {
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
