"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { AuthServices } from "@/lib/services/authServices";
import { useAuthStore } from "@/lib/stores/authStore";
import { toast } from "sonner";

export default function LoginForm() {
  const { login } = useAuthStore();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const body = { email: formData.email, password_hash: formData.password };
    const result = await AuthServices(body);
    if (result.success) {
      toast.success("¡Inicio de sesión exitoso!", {
        description: "Bienvenido de nuevo.",
      });
      setMessage(result.message || "¡Inicio de sesión exitoso!");
      login(result.token, result.user);
    } else {
    
      toast.error("Error en el inicio de sesión.", {
        description: result.message || "Ocurrió un error durante el inicio de sesión.",
      });
      setMessage(result.message || "Error en el inicio de sesión.");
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
    <div className="w-full max-w-md">
      <div className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="Introduce tu contraseña"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <Button type="submit" className="w-full btn-poseidon" disabled={loading}>
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Cargando...
              </>
            ) : (
              "Iniciar Sesión"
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
    </div>
  );
}
