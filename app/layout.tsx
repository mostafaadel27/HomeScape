import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/ui/Navigation';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'], 
  variable: '--font-jakarta',
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: 'HomeScape | Premium Real Estate',
  description: 'Find your dream home with HomeScape. A premium real estate platform built for modern living.',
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
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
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
      <body className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
        <a 
          href="#main-content" 
          className="absolute top-4 left-4 z-[100] bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold -translate-y-20 focus:translate-y-0 transition-transform duration-200 outline-none shadow-2xl"
        >
          Skip to main content
        </a>
        <LoadingScreen />
        <Navigation />
        <main id="main-content" className="flex-grow flex flex-col pt-16">
          {children}
        </main>

        
        {/* Premium Global Footer */}
        <footer className="border-t border-border/50 py-24 mt-auto bg-card relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 relative z-10">
            <div className="md:col-span-12 lg:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-3 text-primary">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d="M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                </div>
                <span className="text-3xl font-extrabold tracking-tighter text-foreground font-jakarta">Home<span className="font-light text-primary">Scape</span></span>
              </div>
              <p className="text-base text-muted-foreground/80 max-w-md leading-relaxed">
                We believe that finding a home should be an experience as premium as the properties themselves. 
                Our platform blends high-end technology with meticulous curation.
              </p>
              <div className="flex gap-4 mt-2">
                {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                  <span key={social} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-pointer">
                    <span className="sr-only">{social}</span>
                    <div className="w-4 h-4 rounded-sm border-2 border-current opacity-60" />
                  </span>
                ))}
              </div>
            </div>
            
            <div className="md:col-span-4 lg:col-span-2 flex flex-col gap-6">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground/70 font-jakarta">Properties</h4>
              <nav className="flex flex-col gap-4 text-sm font-medium">
                <a href="/properties" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group/link">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  All Listings
                </a>
                <a href="/properties?type=Villa" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group/link">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  Premium Villas
                </a>
                <a href="/properties?type=Penthouse" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group/link">
                  <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  City Penthouses
                </a>
              </nav>
            </div>

            <div className="md:col-span-4 lg:col-span-2 flex flex-col gap-6">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground/70 font-jakarta">Company</h4>
              <nav className="flex flex-col gap-4 text-sm font-medium">
                <span className="text-muted-foreground/40 cursor-not-allowed flex items-center gap-2">About Us <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded border border-border/50 text-muted-foreground">Soon</span></span>
                <span className="text-muted-foreground/40 cursor-not-allowed flex items-center gap-2">Our Mission</span>
                <span className="text-muted-foreground/40 cursor-not-allowed flex items-center gap-2">Contact</span>
              </nav>
            </div>

            <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-6">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground/70 font-jakarta">Newsletter</h4>
              <p className="text-sm text-muted-foreground/80">Get curated property updates and real estate insights weekly.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-muted border border-border/50 rounded-xl px-4 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  aria-label="Email address for newsletter"
                />
                <button 
                  className="bg-primary text-primary-foreground p-2.5 rounded-xl hover:opacity-90 transition-opacity"
                  aria-label="Subscribe"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 md:px-6 mt-24 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] text-muted-foreground/60 font-medium tracking-wide">
            <div className="flex items-center gap-6">
              <p>© {new Date().getFullYear()} HOMESCAPE</p>
              <span className="w-1 h-1 rounded-full bg-border" />
              <p>LONDON • NEW YORK • DUBAI</p>
            </div>
            <div className="flex gap-8 uppercase">
              <span className="hover:text-primary transition-colors cursor-pointer">Privacy</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Terms</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Cookies</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

