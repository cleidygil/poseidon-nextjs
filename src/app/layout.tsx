import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-ignore: Next.js provides the CSS module declarations for global styles.
import "./globals.css";
import { AuthProvider } from "@/context/auth-context";
import { ModeToggle } from "@/components/layout/theme";
import { ThemeProvider } from "@/context/theme-context";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });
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
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.className} antialiased relative min-h-screen m-0 p-0`}
      >
        <ThemeProvider
          attribute="class"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <div className="fixed top-[5rem] right-0 z-50">
              <ModeToggle />
            </div>
            {/* <ErrorBoundary fallback={<ErrorFallback />}>{children}</ErrorBoundary> */}
            {children}
            <Toaster position="top-center" expand={true} richColors />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
