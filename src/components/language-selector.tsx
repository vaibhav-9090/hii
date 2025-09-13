'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useEffect } from 'react';

export default function LanguageSelector() {

  useEffect(() => {
    // This logic ensures the default Google Translate toolbar is hidden.
    const interval = setInterval(() => {
      const googleTranslateBar = document.querySelector('.goog-te-banner-frame');
      if (googleTranslateBar) {
        (googleTranslateBar as HTMLElement).style.display = 'none';
        document.body.style.top = '0px'; // Prevent page from shifting down
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50">
       <motion.div
          initial={{ scale: 0, y: 50 }}
          animate={{ scale: 1, y: 0 }}
        >
        <div id="google_translate_element" className="w-16 h-16 rounded-full shadow-lg bg-card hover:bg-muted flex items-center justify-center cursor-pointer overflow-hidden relative">
            <Globe className="h-8 w-8 text-foreground" />
        </div>
      </motion.div>
    </div>
  );
}
