import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'wouter';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.product'), path: '/product' },
    { label: t('nav.warranty'), path: '/warranty' },
    { label: t('nav.contact'), path: '/contact' },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled 
          ? 'border-border/50 bg-background/80 backdrop-blur-xl shadow-lg' 
          : 'border-transparent bg-background/95 backdrop-blur-md'
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 font-bold text-xl group">
            <div className="relative w-9 h-9 bg-gradient-to-br from-primary via-purple-500 to-primary/60 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/25 transform transition-transform group-hover:scale-110 group-hover:rotate-3">
              <Sparkles className="w-5 h-5" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
            </div>
            <span className="hidden sm:inline bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent font-extrabold">
              Premium
            </span>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(link => {
            const isActive = location === link.path;
            return (
              <Link key={link.path} href={link.path}>
                <a className={`
                  relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }
                `}>
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                  )}
                </a>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="font-semibold hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all"
          >
            {language === 'ar' ? 'EN' : 'AR'}
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl animate-fade-in">
          <nav className="container py-4 flex flex-col gap-2">
            {navLinks.map(link => {
              const isActive = location === link.path;
              return (
                <Link key={link.path} href={link.path}>
                  <a
                    className={`
                      text-sm font-medium px-4 py-3 rounded-lg transition-all block
                      ${isActive 
                        ? 'text-primary bg-primary/10 border border-primary/20' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }
                    `}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

