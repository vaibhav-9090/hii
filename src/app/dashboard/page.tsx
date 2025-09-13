'use client';

import { useAuth } from '@/components/auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { userRole, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && userRole) {
      router.replace(`/dashboard/${userRole}`);
    } else if(!isAuthenticated) {
        router.replace('/login');
    }
  }, [userRole, isAuthenticated, router]);

  return null; // Or a loading spinner
}
