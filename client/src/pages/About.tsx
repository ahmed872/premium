import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const { t } = useLanguage();

  const values = [
    { title: t('about.values.innovation'), icon: '💡' },
    { title: t('about.values.quality'), icon: '⭐' },
    { title: t('about.values.trust'), icon: '🤝' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('about.title')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('about.intro')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-6">{t('about.mission')}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.mission.text')}
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-8 flex items-center justify-center min-h-80">
              <div className="text-center">
                <div className="text-6xl mb-4">🎯</div>
                <p className="text-sm text-muted-foreground">{t('about.mission')}</p>
              </div>
            </div>
          </div>

          {/* Vision Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-8 flex items-center justify-center min-h-80 order-2 md:order-1">
              <div className="text-center">
                <div className="text-6xl mb-4">🚀</div>
                <p className="text-sm text-muted-foreground">{t('about.vision')}</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold mb-6">{t('about.vision')}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.vision.text')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-muted/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('about.values')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold">{value.title}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold mb-12 text-center">
            لماذا تختار شركتنا؟
          </h2>

          <div className="space-y-6">
            {[
              'منتجات عالية الجودة مصنوعة بأعلى معايير الصناعة',
              'فريق متخصص ومحترف في خدمة العملاء',
              'ضمان شامل وسياسة استرجاع مرضية',
              'ابتكار مستمر وتطوير دائم للمنتجات',
              'أسعار تنافسية وقيمة ممتازة مقابل المال',
            ].map((item, index) => (
              <div key={index} className="flex gap-4 items-start">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

