// middleware.ts
import { useAuth } from '@/context/auth-context';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
    // Aquí puedes implementar la lógica para verificar si el usuario está autenticado
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { token } = useAuth();
    console.log('Middleware token:', token);
    // Rutas que no requieren autenticación (públicas)
    const publicRoutes = ['/login', '/register'];
    const isPublicRoute = publicRoutes.some(route => request.nextUrl.pathname.startsWith(route));

    // Si no hay token y no es una ruta pública, redirigir al login
    if (!token && !isPublicRoute) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Si ya hay un token y está en una ruta pública, redirigir al home
    if (token && isPublicRoute && request.nextUrl.pathname !== '/') {
        return NextResponse.redirect(new URL('/', request.url));
    }
}

// Configuración para el middleware
export const config = {
    // Aquí defines las rutas donde se ejecutará el middleware
    // Este ejemplo lo ejecuta en todas las rutas excepto en archivos estáticos
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
