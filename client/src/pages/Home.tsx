import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';
import { Zap, Shield, Headphones, Star, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const { t, language } = useLanguage() as any;

  const formatPrice = (amount: number) => {
    // Assuming SAR currency
    return new Intl.NumberFormat(language === 'ar' ? 'ar-SA' : 'en-SA', {
      style: 'currency',
      currency: 'SAR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const features = [
    {
      icon: Zap,
      title: t('home.features.quality'),
      description: t('home.features.quality.desc'),
    },
    {
      icon: Shield,
      title: t('home.features.warranty'),
      description: t('home.features.warranty.desc'),
    },
    {
      icon: Headphones,
      title: t('home.features.support'),
      description: t('home.features.support.desc'),
    },
  ];

  const products = [
    {
      id: 1,
      nameKey: 'products.smart-pro.name',
      descKey: 'products.smart-pro.desc',
      price: 2999,
      image: '/product-1.jpg',
      rating: 4.8,
    },
    {
      id: 2,
      nameKey: 'products.smart-max.name',
      descKey: 'products.smart-max.desc',
      price: 3499,
      image: '/product-2.jpg',
      rating: 4.9,
    },
    {
      id: 3,
      nameKey: 'products.smart-lite.name',
      descKey: 'products.smart-lite.desc',
      price: 1999,
      image: '/product-3.jpg',
      rating: 4.6,
    },
    {
      id: 4,
      nameKey: 'products.smart-plus.name',
      descKey: 'products.smart-plus.desc',
      price: 2499,
      image: '/product-4.jpg',
      rating: 4.7,
    },
    {
      id: 5,
      nameKey: 'products.smart-ultra.name',
      descKey: 'products.smart-ultra.desc',
      price: 4299,
      image: '/product-5.jpg',
      rating: 5.0,
    },
    {
      id: 6,
      nameKey: 'products.smart-mini.name',
      descKey: 'products.smart-mini.desc',
      price: 1499,
      image: '/product-6.jpg',
      rating: 4.5,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-28">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(99,102,241,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.08),transparent_50%)]" />
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>{t('home.hero.newProducts')}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                <span className="bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
                  {t('home.hero.title')}
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {t('home.hero.subtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/product">
                  <Button size="lg" className="w-full sm:w-auto group shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                    {t('home.hero.cta')}
                    <Zap className="w-4 h-4 mr-2 group-hover:animate-pulse" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 hover:bg-primary/5 hover:border-primary/50 transition-all">
                    {t('nav.contact')}
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">{t('home.hero.stats.customers')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">{t('home.hero.stats.satisfaction')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">{t('home.hero.stats.support')}</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-[500px] md:h-[600px] animate-scale-in">
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
              
              <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border border-primary/10">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-transparent" />
                <img
                  src="/product-hero.jpg"
                  alt="Product"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-background" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px)] bg-[size:48px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />
        
        <div className="container relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Shield className="w-4 h-4" />
              <span>{t('home.features.whyBest')}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              {t('home.features.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('home.features.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 rounded-2xl border border-border/50 bg-card hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:via-purple-500/5 group-hover:to-primary/10 transition-all duration-500" />
                  
                  <div className="relative">
                    <div className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-primary/10 to-purple-500/10 group-hover:from-primary/20 group-hover:to-purple-500/20 shadow-lg shadow-primary/5 group-hover:shadow-primary/20 transition-all duration-300 group-hover:scale-110">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    
                    <div className="mt-4 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-sm font-medium">{t('home.features.learnMore')}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        
        <div className="container relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Star className="w-4 h-4 fill-primary" />
              <span>{t('home.products.featured')}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              {t('home.products.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('home.products.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card 
                key={product.id} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 bg-card/50 backdrop-blur"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Product Badge */}
                {index === 4 && (
                  <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    {t('home.products.bestSeller')}
                  </div>
                )}
                
                <div className="relative h-64 overflow-hidden">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-transparent z-[1]" />
                  
                  <img
                    src={product.image}
                    alt={t(product.nameKey)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = '/product-hero.jpg';
                    }}
                  />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 z-10 glass px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-bold">{product.rating}</span>
                  </div>
                  
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-[2] flex items-end justify-center pb-4">
                    <Link href="/product">
                      <Button size="sm" className="shadow-xl">
                        <span>{t('home.products.quickView')}</span>
                        <ArrowRight className="w-4 h-4 mr-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{t(product.nameKey)}</h3>
                    <p className="text-sm text-muted-foreground">{t(product.descKey)}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-border/50">
                    <div>
                      <div className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                        {formatPrice(product.price)}
                      </div>
                      <div className="text-xs text-muted-foreground">{t('home.products.taxIncluded')}</div>
                    </div>
                    <Link href="/product">
                      <Button variant="outline" size="sm" className="group/btn">
                        {t('home.products.details')}
                        <ArrowRight className="w-4 h-4 mr-2 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/product">
              <Button size="lg" variant="outline" className="group border-primary/30 hover:bg-primary/5 hover:border-primary/50">
                {t('home.products.viewAll')}
                <ArrowRight className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/10 to-primary/5" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(99,102,241,0.15),transparent_50%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        
        <div className="container relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-primary text-sm font-medium">
              <Shield className="w-4 h-4" />
              <span>{t('home.cta.warranty')}</span>
            </div>
            
            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
              <span className="bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
                {t('warranty.subtitle')}
              </span>
            </h2>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {t('warranty.coverage.text')}
            </p>
            
            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="flex flex-col items-center gap-3 p-6 rounded-xl glass border border-primary/20">
                <CheckCircle2 className="w-8 h-8 text-primary" />
                <div className="text-sm font-medium">{t('home.cta.replacement')}</div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-xl glass border border-primary/20">
                <CheckCircle2 className="w-8 h-8 text-primary" />
                <div className="text-sm font-medium">{t('home.cta.freeMaintenance')}</div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-xl glass border border-primary/20">
                <CheckCircle2 className="w-8 h-8 text-primary" />
                <div className="text-sm font-medium">{t('home.cta.support247')}</div>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/warranty">
                <Button size="lg" className="group shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all">
                  {t('product.warranty.btn')}
                  <Shield className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/5 hover:border-primary/50">
                  {t('home.cta.talkExpert')}
                  <ArrowRight className="w-5 h-5 mr-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

