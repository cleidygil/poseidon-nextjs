// components/layout/TabBar.jsx o .tsx

import Link from 'next/link';
import { Home, Calendar, DollarSign } from 'lucide-react'; // Puedes usar iconos de Lucide o cualquier librería

const TabBar = () => {
  return (
    // Estilos basados en Tailwind CSS para el diseño que mostraste
    <div className="flex justify-around items-center h-16  bg-poseidon text-white shadow-lg">
      
      {/* Ícono de Calendario */}
      <Link href="/calendar" className="flex flex-col items-center p-2">
        <Calendar size={24} />
      </Link>
      
      {/* Ícono de Home (Centro) */}
      <Link href="/home" className="flex flex-col items-center p-2">
        <Home size={24} />
      </Link>

      {/* Ícono de Facturación */}
      <Link href="/billing" className="flex flex-col items-center p-2">
        <DollarSign size={24} />
      </Link>
      
    </div>
  );
};

export default TabBar;