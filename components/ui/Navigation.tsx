'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useFavorites } from '@/store/useFavorites';

export function Navigation() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { favoriteIds } = useFavorites();

  // Hydration fix for client-only state vs server
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Properties', href: '/properties' },
    { label: 'About', href: '/about' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? 'bg-background/80 backdrop-blur-md border-border py-3 shadow-sm' : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group relative z-50">
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110 mb-1.5"
          >
            <path d="M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Home<span className="font-light">Scape</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className="relative py-1 text-sm font-medium transition-colors hover:text-primary"
              >
                <span className={isActive ? 'text-primary' : 'text-muted-foreground'}>{link.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 relative z-50">
          <button 
            onClick={toggleTheme}
            className="flex p-2 text-muted-foreground hover:text-primary transition-colors hover:bg-muted rounded-full"
            aria-label="Toggle theme"
          >
            {mounted && theme === 'dark' ? <Sun className="w-5 h-5" /> : mounted ? <Moon className="w-5 h-5" /> : <div className="w-5 h-5" />}
          </button>
          
          <Link href="/favorites" className="relative p-2 text-muted-foreground hover:text-primary transition-colors hover:bg-muted rounded-full">
            <Heart className={`w-5 h-5 ${pathname === '/favorites' ? 'fill-primary text-primary' : ''}`} />
            {mounted && favoriteIds.length > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-background">
                {favoriteIds.length}
              </span>
            )}
          </Link>

          <button 
            className="md:hidden p-2 text-muted-foreground hover:bg-muted rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        className="md:hidden fixed inset-0 z-40 bg-background pt-24 px-6 flex flex-col gap-6"
        initial={{ opacity: 0, y: '-100%' }}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : '-100%' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {navLinks.map((link) => (
          <Link 
            key={link.href} 
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`text-2xl font-bold tracking-tight ${pathname === link.href ? 'text-primary' : 'text-foreground'}`}
          >
            {link.label}
          </Link>
        ))}
      </motion.div>
    </header>
  );
}
