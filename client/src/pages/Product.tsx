import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';
import { Check } from 'lucide-react';

export default function Product() {
  const { t } = useLanguage();

  const features = [
    t('product.feature1'),
    t('product.feature2'),
    t('product.feature3'),
    t('product.feature4'),
  ];

  const specs = [
    { label: t('product.specs.weight'), value: t('product.specs.weight.value') },
    { label: t('product.specs.dimensions'), value: t('product.specs.dimensions.value') },
    { label: t('product.specs.battery'), value: t('product.specs.battery.value') },
    { label: t('product.specs.connectivity'), value: t('product.specs.connectivity.value') },
    { label: t('product.specs.materials'), value: t('product.specs.materials.value') },
    { label: t('product.specs.warrantyYears'), value: t('product.specs.warrantyYears.value') },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            {t('product.title')}
          </h1>
          <p className="text-xl text-center text-muted-foreground max-w-2xl mx-auto">
            {t('home.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-96 md:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl" />
              <img
                src="/product-hero.jpg"
                alt="Product"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">{t('product.description')}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t('product.longDescription')}
                </p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-2xl font-bold mb-4">{t('product.features')}</h3>
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex gap-3 items-start">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Link href="/warranty">
                <Button size="lg" className="w-full sm:w-auto">
                  {t('product.warranty.btn')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-20 md:py-32 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">
            {t('product.specs')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {specs.map((spec, index) => (
              <Card key={index} className="p-6">
                <p className="text-sm text-muted-foreground mb-2">{spec.label}</p>
                <p className="text-lg font-semibold">{spec.value}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 md:py-32">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold mb-8 text-center">{t('product.qa.title')}</h2>
          <div className="space-y-6">
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-3">{t('product.qa.test.title')}</h3>
              <p className="text-muted-foreground">
                {t('product.qa.test.text')}
              </p>
            </Card>
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-3">{t('product.qa.materials.title')}</h3>
              <p className="text-muted-foreground">
                {t('product.qa.materials.text')}
              </p>
            </Card>
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-3">{t('product.qa.support.title')}</h3>
              <p className="text-muted-foreground">
                {t('product.qa.support.text')}
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

