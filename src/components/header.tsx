'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import Logo from './logo';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';
import { useAuth } from './auth-provider';

const navItems = [
  { name: 'Career Quiz', href: '/quiz' },
  { name: 'Explorer', href: '/explorer' },
  { name: 'Compare', href: '/compare' },
  { name: 'Pathways', href: '/pathways' },
  { name: 'Counseling', href: '/counseling' },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, userRole, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };
  
  const dashboardHref = isAuthenticated ? `/dashboard/${userRole}` : '/dashboard';
  const showNav = isAuthenticated;
  const showAuthButtons = !isAuthenticated && pathname !== '/login';

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          {isAuthenticated && (
            <Link
              href={dashboardHref}
              className={cn(
                'text-sm font-medium transition-all duration-300 ease-in-out hover:text-primary hover:-translate-y-px',
                pathname.startsWith('/dashboard') ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              Dashboard
            </Link>
          )}
          {showNav &&
            navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-all duration-300 ease-in-out hover:text-primary hover:-translate-y-px',
                  pathname.startsWith(item.href) ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {item.name}
              </Link>
            ))}
        </nav>

        <div className="flex items-center space-x-2">
          <ThemeToggle />
          {showAuthButtons && (
            <div className="hidden md:flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/login">
                <Button>Sign Up</Button>
              </Link>
            </div>
          )}
           {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          )}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-6">
                    <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                      <Logo />
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <X className="h-6 w-6" />
                    </Button>
                  </div>

                  <nav className="flex flex-col space-y-4">
                    {isAuthenticated && (
                       <Link
                        href={dashboardHref}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          'text-lg font-medium transition-colors hover:text-primary',
                          pathname.startsWith('/dashboard')
                            ? 'text-primary'
                            : 'text-foreground'
                        )}
                      >
                        Dashboard
                      </Link>
                    )}
                    {showNav && navItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          'text-lg font-medium transition-colors hover:text-primary',
                          pathname.startsWith(item.href)
                            ? 'text-primary'
                            : 'text-foreground'
                        )}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-8 flex flex-col space-y-2">
                    {showAuthButtons && (
                      <>
                        <Link
                          href="/login"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <Button variant="ghost" className="w-full">Login</Button>
                        </Link>
                        <Link
                          href="/login"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <Button className="w-full">Sign Up</Button>
                        </Link>
                      </>
                    )}
                     {isAuthenticated && (
                        <Button variant="outline" className="w-full" onClick={handleLogout}>
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </Button>
                     )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
