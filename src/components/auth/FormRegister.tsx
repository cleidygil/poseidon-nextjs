// app/login/page.jsx
"use client";

import { RegisterServices } from "@/lib/services/authServices";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { Alert, AlertTitle } from "../ui/alert";
import { AlertCircle } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { toast } from "sonner";

export default function FormRegister() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formValues = new FormData(e.currentTarget);
    const username = String(formValues.get("username") ?? "").trim();
    const email = String(formValues.get("email") ?? "").trim();
    const password = String(formValues.get("password") ?? "");
    const confirmPassword = String(formValues.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      setMessage("Las contraseñas no coinciden.");
      setLoading(false);
      return;
    }

    const body = {
      username,
      email,
      password_hash: password,
      role: 2,
    };
    const result = await RegisterServices(body);

    if (result.success) {
      setMessage(result.message || "¡Registro exitoso!");
      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      router.push("/login");
      toast.success("¡Registro exitoso! Por favor, inicia sesión.");
    } else {
       toast.error("Error al registrar usuario.", {
        description: result.message || "Ocurrió un error durante el registro.",
      });
      setMessage(result.message || "Error al registrar usuario.");
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full max-w-md p-4 my-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="space-y-2">
                   <Label htmlFor="username">Nombre de usuario</Label>
          <Input
            id="username"
            name="username"
            placeholder="Ingrese su nombre de usuario"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Correo electrónico</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Ingrese su contraseña"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div  className="space-y-2">
          <Label htmlFor="confirm-password">Confirmar Contraseña</Label>
          <Input
            id="confirm-password"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirme su contraseña"
            required
          />
        </div>
        <Button
          type="submit"
          className="w-full btn-poseidon"
          disabled={loading}
        >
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
