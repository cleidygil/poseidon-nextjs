// app/login/page.jsx
"use client";

import { useAuthStore } from "@/lib/authStore";
import { AuthServices } from "@/services/authServices";
import { useState } from "react";

export default function FormAuth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const body = { email, password_hash: password };
    const result = await AuthServices(body);

    if (result.success) {
      setMessage(result.message || "¡Inicio de sesión exitoso!");
      login(result.token, result.user);
      // Aquí, en lugar de solo un mensaje, puedes actualizar un store global
    } else {
      setMessage(result.message || "Error en el inicio de sesión.");
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-sm p-4 my-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
        <button  type="submit" disabled={loading}>
          {loading ? "Cargando..." : "Entrar"}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
