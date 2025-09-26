// src/app/(dashboard)/not-found.tsx

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
      <h1 className="text-9xl font-extrabold text-poseidon">404</h1>
      <h2 className="text-3xl font-semibold mt-4 mb-2">Página No Encontrada</h2>
      <p className="text-gray-600 mb-8">
        Lo sentimos, no pudimos encontrar la página que buscas.
      </p>
      
      {/* Botón para volver a la página de inicio o al dashboard */}
      <Link 
        href="/home" 
        className="px-6 py-2 text-lg font-medium text-white bg-poseidon rounded-lg hover:bg-blue-600 transition duration-300"
      >
        Volver al Dashboard
      </Link>
    </div>
  );
}