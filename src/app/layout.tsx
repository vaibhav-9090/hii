import type { Metadata } from 'next';
import { PT_Sans } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Chatbot from '@/components/chatbot';
import { ThemeProvider } from '@/components/theme-provider';
import LanguageSelector from '@/components/language-selector';
import Script from 'next/script';
import { AuthProvider } from '@/components/auth-provider';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
  display: 'swap',
});


export const metadata: Metadata = {
  title: 'Aarambh - Your Career Journey Starts Here',
  description:
    'Aarambh is a one-stop personalized career & education advisor for students and parents.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head/>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased flex flex-col',
          ptSans.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <Chatbot />
            <LanguageSelector />
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
        
        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              new window.google.translate.TranslateElement({pageLanguage: 'en', layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE}, 'google_translate_element');
            }
          `}
        </Script>
      </body>
    </html>
  );
}
