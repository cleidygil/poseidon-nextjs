import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const date = new Date().getFullYear();
export const metadata: Metadata = {
  title: "Poseidon App - Recordatorios",
  description: "Sistema de recordatorios y gestión de clientes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} relative min-h-screen`}>
        {children}
        <footer className=" absolute bottom-0 left-0 right-0 text-center p-2 mt-2 bg-gray-50">
          <span className="text-sm text-gray-500">
            © {date} Poseidon App V.1.0.1
          </span>
        </footer>
      </body>
    </html>
  );
}
