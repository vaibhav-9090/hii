'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import Logo from './logo';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Career Quiz', href: '/quiz' },
  { name: 'Explorer', href: '/explorer' },
  { name: 'Compare', href: '/compare' },
  { name: 'Pathways', href: '/pathways' },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === '/';
  const showAuthButtons = !['/login', '/dashboard'].some(path => pathname.startsWith(path));
  const showNav = !isHomePage && !pathname.startsWith('/login');


  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Logo />
        </Link>

        {showNav && (
            <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
                <Link
                key={item.name}
                href={item.href}
                className={cn(
                    'text-sm font-medium transition-colors hover:text-primary',
                    pathname === item.href ? 'text-primary' : 'text-muted-foreground'
                )}
                >
                {item.name}
                </Link>
            ))}
            </nav>
        )}

        <div className="flex items-center space-x-2">
           <ThemeToggle />
          {showAuthButtons && (
             <div className="hidden md:flex items-center space-x-2">
                <Link href="/login">
                    <Button>Login</Button>
                </Link>
                <Button variant="outline">Sign Up</Button>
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
                      <Logo />
                      <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                          <X className="h-6 w-6" />
                      </Button>
                  </div>

                  {showNav ? (
                    <nav className="flex flex-col space-y-4">
                        {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={cn(
                            'text-lg font-medium transition-colors hover:text-primary',
                            pathname === item.href ? 'text-primary' : 'text-foreground'
                            )}
                        >
                            {item.name}
                        </Link>
                        ))}
                    </nav>
                  ) : (
                    <div className="text-center text-muted-foreground">
                        <p>Welcome to Aarambh! Please login to continue.</p>
                    </div>
                  )}

                  {showAuthButtons && (
                    <div className="mt-8 flex flex-col space-y-2">
                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button className="w-full">Login</Button>
                        </Link>
                        <Button variant="outline" className="w-full">Sign Up</Button>
                    </div>
                  )}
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
