'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useEffect } from 'react';

export default function LanguageSelector() {

  const handleLanguageSelectorClick = () => {
    const googleTranslateElement = document.getElementById('google_translate_element');
    const selectElement = googleTranslateElement?.querySelector('select.goog-te-combo');
    if (selectElement) {
        // The widget may be loaded but not immediately visible.
        // We trigger a mouse event to open the language dropdown.
        const event = new MouseEvent('mousedown', {
            bubbles: true,
            cancelable: true,
            view: window
        });
        selectElement.dispatchEvent(event);
    }
  }

  useEffect(() => {
    // This logic ensures the default Google Translate UI is hidden
    // and our custom button can take its place.
    const interval = setInterval(() => {
      const googleTranslateBar = document.querySelector('.goog-te-banner-frame');
      if (googleTranslateBar) {
        (googleTranslateBar as HTMLElement).style.display = 'none';
        document.body.style.top = '0px'; // Prevent page from shifting down
      }
      
      const googleTranslateElement = document.getElementById('google_translate_element');
      const selectElement = googleTranslateElement?.querySelector('select.goog-te-combo');
      
      if(googleTranslateElement){
         googleTranslateElement.style.display = 'block';
      }
      
      if(selectElement){
        clearInterval(interval);
      }
    }, 100); // Check more frequently

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50">
       <motion.div
          initial={{ scale: 0, y: 50 }}
          animate={{ scale: 1, y: 0 }}
        >
        <div id="google_translate_element" onClick={handleLanguageSelectorClick} className="w-16 h-16 rounded-full shadow-lg bg-card hover:bg-muted flex items-center justify-center cursor-pointer overflow-hidden">
            <Globe className="h-8 w-8 text-foreground" />
        </div>
      </motion.div>
    </div>
  );
}
