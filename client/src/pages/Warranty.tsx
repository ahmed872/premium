import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Warranty() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    serialNumber: '',
    email: '',
    phone: '',
    purchaseDate: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to a server
    console.log('Warranty registration:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ serialNumber: '', email: '', phone: '', purchaseDate: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            {t('warranty.title')}
          </h1>
          <p className="text-xl text-center text-muted-foreground">
            {t('warranty.subtitle')}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="container max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <Card className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('warranty.form.serialNumber')}
                    </label>
                    <input
                      type="text"
                      name="serialNumber"
                      value={formData.serialNumber}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={t('warranty.form.serial.placeholder')}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('warranty.form.email')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('warranty.form.phone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={t('warranty.form.phone.placeholder')}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('warranty.form.purchaseDate')}
                    </label>
                    <input
                      type="date"
                      name="purchaseDate"
                      value={formData.purchaseDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    {t('warranty.form.submit')}
                  </Button>

                  {submitted && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-green-900">
                          {t('warranty.form.success')}
                        </p>
                        <p className="text-sm text-green-700 mt-1">
                          {t('warranty.form.successDetails')}
                        </p>
                      </div>
                    </div>
                  )}
                </form>
              </Card>
            </div>

            {/* Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">{t('warranty.coverage')}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('warranty.coverage.text')}
                </p>
              </div>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h3 className="font-semibold mb-4">{t('warranty.coverage.what')}</h3>
                <ul className="space-y-3">
                  {[
                    t('warranty.coverage.item1'),
                    t('warranty.coverage.item2'),
                    t('warranty.coverage.item3'),
                    t('warranty.coverage.item4'),
                  ].map((item, index) => (
                    <li key={index} className="flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6 bg-amber-50 border-amber-200">
                <h3 className="font-semibold mb-4 text-amber-900">{t('warranty.exclusions.title')}</h3>
                <ul className="space-y-2 text-sm text-amber-800">
                  <li>• {t('warranty.exclusions.item1')}</li>
                  <li>• {t('warranty.exclusions.item2')}</li>
                  <li>• {t('warranty.exclusions.item3')}</li>
                  <li>• {t('warranty.exclusions.item4')}</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-muted/50">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">{t('warranty.process.title')}</h2>
          <div className="space-y-6">
            {[
              {
                step: 1,
                title: t('warranty.process.step1.title'),
                description: t('warranty.process.step1.desc'),
              },
              {
                step: 2,
                title: t('warranty.process.step2.title'),
                description: t('warranty.process.step2.desc'),
              },
              {
                step: 3,
                title: t('warranty.process.step3.title'),
                description: t('warranty.process.step3.desc'),
              },
              {
                step: 4,
                title: t('warranty.process.step4.title'),
                description: t('warranty.process.step4.desc'),
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

