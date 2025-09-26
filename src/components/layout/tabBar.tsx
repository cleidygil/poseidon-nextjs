// components/layout/TabBar.jsx o .tsx
"use client"; // ¡Importante! usePathname es un hook de cliente
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Calendar, DollarSign } from "lucide-react"; // Puedes usar iconos de Lucide o cualquier librería

const TabBar = () => {
  const pathname = usePathname(); // Obtiene la ruta actual
  // Función auxiliar para determinar si un enlace está activo
  const isActive = (path: string) => pathname === path;

  // Clases base para los íconos (color por defecto)
  const baseIconClass = "text-white opacity-70";
  // Clases para el ícono activo (color brillante y opacidad completa)
  const activeIconClass = "text-poseidon"; // O cualquier color que desees para el activo

  // Clases base para el contenedor del enlace
  const baseLinkClass =
    "flex flex-col items-center p-2 transition-all duration-200";
  // Clases para el contenedor del enlace activo (si quieres algún cambio en el fondo, etc.)
  const activeLinkClass = "border-2 border-gray-200 bg-white rounded-full"; // Ejemplo: borde inferior

  return (
     <div className="flex justify-around items-center h-16 bg-poseidon text-white shadow-lg">
      {/* Calendario */}
      <Link 
        href="/calendar" 
        className={`${baseLinkClass} ${isActive('/calendar') ? activeLinkClass : ''}`}
      >
        <Calendar 
          size={24} 
          className={`${baseIconClass} ${isActive('/calendar') ? activeIconClass : ''}`} 
        />
      </Link>
      
      {/* Home */}
      <Link 
        href="/home" 
        className={`${baseLinkClass} ${isActive('/home') ? activeLinkClass : ''}`}
      >
        <Home 
          size={24} 
          className={`${baseIconClass} ${isActive('/home') ? activeIconClass : ''}`} 
        />
      </Link>

      {/* Facturación */}
      <Link 
        href="/invoices" 
        className={`${baseLinkClass} ${isActive('/invoices') ? activeLinkClass : ''}`}
      >
        <DollarSign 
          size={24} 
          className={`${baseIconClass} ${isActive('/invoices') ? activeIconClass : ''}`} 
        />
      </Link>
      
    </div>
  );
};

export default TabBar;
