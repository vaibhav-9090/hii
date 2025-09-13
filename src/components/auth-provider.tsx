'use client';

import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { Role } from '@/app/login/page';

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: Role | null;
  login: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<Role | null>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedRole = localStorage.getItem('userRole') as Role | null;
      if (storedRole) {
        setIsAuthenticated(true);
        setUserRole(storedRole);
      }
    } catch (error) {
      console.error('Could not access localStorage.');
    }
  }, []);

  const login = (role: Role) => {
    try {
      localStorage.setItem('userRole', role);
    } catch (error) {
      console.error('Could not access localStorage.');
    }
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const logout = () => {
    try {
      localStorage.removeItem('userRole');
    } catch (error) {
      console.error('Could not access localStorage.');
    }
    setIsAuthenticated(false);
    setUserRole(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userRole, login, logout }}>
      <AuthGuard>{children}</AuthGuard>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

const protectedRoutes = [
  '/dashboard',
  '/quiz',
  '/explorer',
  '/compare',
  '/pathways',
];

function AuthGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, userRole } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  useEffect(() => {
    // Only run this logic on the client-side
    if (typeof window === 'undefined') return;

    if (isProtectedRoute && !isAuthenticated) {
      router.replace('/login');
    }
    if (pathname === '/login' && isAuthenticated) {
      router.replace(`/dashboard/${userRole || 'student'}`);
    }
  }, [isAuthenticated, isProtectedRoute, pathname, router, userRole]);

  if (isProtectedRoute && !isAuthenticated) {
    return null; // or a loading spinner
  }

  return <>{children}</>;
}
