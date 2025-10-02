// app/login/page.jsx
"use client";

import { useAuthStore } from "@/lib/stores/authStore";
import { AuthServices, RegisterServices } from "@/lib/services/authServices";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { Alert, AlertTitle } from "../ui/alert";
import { AlertCircle } from "lucide-react";

export default function FormRegister() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    //Aqui se validara si las contraseñas coinciden
    if (password !== confirmPassword) {
      setMessage("Las contraseñas no coinciden.");
      setLoading(false);
      return;
    }
    // Aquí puedes agregar validaciones adicionales si es necesario

    // Preparar el cuerpo de la solicitud
    // Nota: Asegúrate de que el backend acepte estos campos

    const body = { username, email, password_hash: password, role: "user" };
    const result = await RegisterServices(body);

    if (result.success) {
      setMessage(result.message || "¡Registro exitoso!");
      //Formater el formulario
      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      //Redirigir al usuario al login
      router.push('/login');
      // Aquí, en lugar de solo un mensaje, puedes actualizar un store global
    } else {
      setMessage(result.message || "Error al registrar usuario.");
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-md p-4 my-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="username"
            className="block mb-1 text-gray-700 text-sm"
          >
            Nombre de usuario:
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingrese su nombre de usuario"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block mb-1 text-gray-700 text-sm">
            Correo electrónico:
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ingrese su correo electrónico"
            required
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block mb-1 text-gray-700 text-sm"
          >
            Contraseña:
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese su contraseña"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block mb-1 text-gray-700 text-sm"
          >
            Confirmar Contraseña:
          </label>
          <input
            type="password"
            id="confirm-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirme su contraseña"
          />
        </div>
       <Button type="submit" className="w-full btn-poseidon" disabled={loading}>
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Cargando...
              </>
            ) : (
              "Registrarse"
            )}
          </Button>
          {message && (
            <Alert className="my-4  item-center">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>{message}</AlertTitle>
            </Alert>
          )}
      </form>
    </div>
  );
}
