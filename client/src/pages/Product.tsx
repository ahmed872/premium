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
    { label: 'الوزن', value: '250 جرام' },
    { label: 'الأبعاد', value: '15 × 10 × 5 سم' },
    { label: 'البطارية', value: '48 ساعة' },
    { label: 'الاتصال', value: 'Bluetooth 5.0' },
    { label: 'المواد', value: 'معادن وبلاستيك عالي الجودة' },
    { label: 'الضمان', value: 'سنتان' },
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
                  منتج ثوري يجمع بين التصميم الحديث والأداء العالي. تم تطويره بعناية فائقة لتلبية احتياجات العملاء الأكثر تطلباً. يتميز بجودة عالية وموثوقية استثنائية.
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
          <h2 className="text-3xl font-bold mb-8 text-center">ضمان الجودة</h2>
          <div className="space-y-6">
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-3">✓ اختبار صارم</h3>
              <p className="text-muted-foreground">
                يخضع كل منتج لاختبارات صارمة ومتعددة المراحل للتأكد من الجودة والأداء
              </p>
            </Card>
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-3">✓ مواد عالية الجودة</h3>
              <p className="text-muted-foreground">
                نستخدم أفضل المواد المتاحة في السوق لضمان المتانة والموثوقية
              </p>
            </Card>
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-3">✓ دعم ما بعد البيع</h3>
              <p className="text-muted-foreground">
                فريق دعم متخصص متاح للإجابة على جميع استفساراتك وحل أي مشاكل
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

