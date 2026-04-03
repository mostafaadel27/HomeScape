import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/ui/Navigation';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'HomeScape | Premium Real Estate',
  description: 'Find your dream home with HomeScape. A premium real estate platform.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.style.colorScheme = 'light';
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}>
        <LoadingScreen />
        <Navigation />
        <main className="flex-grow flex flex-col pt-16">
          {children}
        </main>
        
        {/* Simple Global Footer */}
        <footer className="border-t border-border py-12 mt-auto bg-card">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 mb-0.5">
                  <path d="M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                <span className="text-xl font-bold tracking-tight text-foreground">Home<span className="font-light">Scape</span></span>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm">
                Redefining the way you discover, explore, and find your perfect home. 
                Experience premium real estate.
              </p>
            </div>
            
            <div className="flex gap-8 text-sm font-medium">
              <div className="flex flex-col gap-2">
                <span className="text-muted-foreground uppercase tracking-wider text-xs font-semibold">Platform</span>
                <a href="/properties" className="hover:text-primary transition-colors">Find a Home</a>
                <a href="/favorites" className="hover:text-primary transition-colors">Saved Homes</a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-muted-foreground uppercase tracking-wider text-xs font-semibold">Company</span>
                <span className="cursor-not-allowed text-muted-foreground opacity-50">About Us</span>
                <span className="cursor-not-allowed text-muted-foreground opacity-50">Contact</span>
              </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 md:px-6 mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} HomeScape. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
