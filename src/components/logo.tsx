import { cn } from '@/lib/utils';
import { Layers } from 'lucide-react';
import Link from 'next/link';

const Logo = ({ className }: { className?: string }) => (
  <Link href="/" className={cn('flex items-center space-x-2', className)}>
    <div className="bg-primary p-2 rounded-md">
      <Layers className="h-5 w-5 text-primary-foreground" />
    </div>
    <span className="text-xl font-bold text-foreground font-headline hidden sm:inline-block">
      Aarambh
    </span>
  </Link>
);

export default Logo;
