import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/50 bg-gradient-to-b from-muted/30 to-muted/60 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.05),transparent_50%)]" />
      
      <div className="container relative z-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/">
              <a className="flex items-center gap-2 font-bold text-xl group">
                <div className="relative w-9 h-9 bg-gradient-to-br from-primary via-purple-500 to-primary/60 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/25">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent font-extrabold">
                  Premium
                </span>
              </a>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('about.intro')}
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all hover:scale-110">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all hover:scale-110">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all hover:scale-110">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all hover:scale-110">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 text-foreground">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 inline-block">
                    {t('nav.home')}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 inline-block">
                    {t('nav.about')}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/product">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 inline-block">
                    {t('nav.product')}
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-6 text-foreground">{t('footer.support')}</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/warranty">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 inline-block">
                    {t('nav.warranty')}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 inline-block">
                    {t('nav.contact')}
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 inline-block">
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 inline-block">
                  {t('footer.terms')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-6 text-foreground">{t('footer.contactUs')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium">{t('footer.email')}</div>
                  <a href="mailto:info@premium.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    info@premium.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium">{t('footer.phone')}</div>
                  <a href="tel:+966501234567" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    +966 50 123 4567
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium">{t('footer.address')}</div>
                  <p className="text-sm text-muted-foreground">{t('footer.location')}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Premium. {t('footer.rights')}
            </p>
            <p className="text-sm text-muted-foreground">
              {t('footer.madeWith')} <span className="text-red-500">❤️</span> {t('footer.in')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

