'use client';

import { usePathname } from 'next/navigation';
import { Navigation } from '@/components/Navigation';

export function NavigationWrapper() {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith('/admin');
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');

  if (isAdminRoute || isAuthRoute) {
    return null;
  }

  return <Navigation />;
}
