'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';

export default function LanguageSelector() {
  return (
    <div className="fixed bottom-6 left-6 z-50">
       <motion.div
          initial={{ scale: 0, y: 50 }}
          animate={{ scale: 1, y: 0 }}
        >
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <Button
                size="icon"
                variant="outline"
                className="w-16 h-16 rounded-full shadow-lg bg-card hover:bg-muted"
                aria-label="Select Language"
            >
                <Globe className="h-8 w-8" />
            </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="mb-2">
            <DropdownMenuItem onSelect={() => console.log('English selected')}>
                English
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => console.log('Hindi selected')}>
                हिंदी (Hindi)
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => console.log('Kashmiri selected')}>
                कॉशुर (Kashmiri)
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => console.log('Dogri selected')}>
                डोगरी (Dogri)
            </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>
    </div>
  );
}
