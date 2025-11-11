'use client';

import Link from 'next/link';
import { CheckCircle2, BarChart3, BookOpen, Award, ArrowRight, Users, FileText, Target, TrendingUp, Star, ChevronDown, ChevronUp, Sparkles, Shield, Clock } from 'lucide-react';
import Button from '@/components/ui/button';
import { useState } from 'react';

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Platform tamamen ücretsiz mi?',
      answer: 'Evet, Yaren Matematik platformu tamamen ücretsizdir. Kayıt olmak ve tüm içeriklere erişmek için herhangi bir ücret ödemeniz gerekmez.'
    },
    {
      question: 'Hangi sınıf seviyesi için uygundur?',
      answer: 'Platformumuz özellikle 7. sınıf öğrencileri için tasarlanmıştır ve 7. sınıf matematik müfredatına tam uyumludur. 6 ünite kapsamında kapsamlı ders içerikleri sunuyoruz.'
    },
    {
      question: 'Çocuğumun ilerlemesini nasıl takip edebilirim?',
      answer: 'Her ünite için detaylı ilerleme raporları ve performans analizi sunuyoruz. Çocuğunuzun hangi konularda başarılı olduğunu ve hangi konularda daha fazla çalışması gerektiğini kolayca görebilirsiniz.'
    },
    {
      question: 'Testler ne sıklıkla güncelleniyor?',
      answer: 'Soru bankamız sürekli genişletiliyor ve güncelleniyor. Her ünite için çeşitli zorluk seviyelerinde sorular bulunmaktadır. Öğrenciler istedikleri zaman test çözebilirler.'
    },
    {
      question: 'Liderlik tablosu nasıl çalışıyor?',
      answer: 'Her test sonrası kazandığınız puanlar toplam puanınıza eklenir. Liderlik tablosunda tüm öğrenciler puanlarına göre sıralanır. Bu sistem öğrencileri daha fazla çalışmaya teşvik eder.'
    },
    {
      question: 'Hesap güvenliği nasıl sağlanıyor?',
      answer: 'Tüm kullanıcı verileri güvenli bir şekilde saklanır ve korunur. Çocuğunuzun kişisel bilgileri ve performans verileri yalnızca sizin ve çocuğunuzun erişebileceği şekilde güvenli tutulur.'
    }
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
            {openIndex === index ? (
              <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
            )}
          </button>
          {openIndex === index && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-100 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="container mx-auto px-6 pt-8 pb-12 md:pt-12 md:pb-16 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Column - Content */}
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                <span>100% Ücretsiz • Müfredat Uyumlu</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
                7. Sınıf{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Matematik
                </span>{' '}
                Eğitimi
              </h1>

              {/* Subheading */}
              <p className="text-lg md:text-xl text-gray-600 mb-6 leading-relaxed">
                Çocuğunuzun matematik başarısını artırmak için tasarlanmış, 
                müfredat uyumlu ve kapsamlı bir öğrenme platformu.
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <Shield className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                  <span className="text-xs md:text-sm font-medium">Güvenli Platform</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                  <span className="text-xs md:text-sm font-medium">7/24 Erişim</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Users className="w-4 h-4 md:w-5 md:h-5 text-purple-600" />
                  <span className="text-xs md:text-sm font-medium">500+ Öğrenci</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Link href="/signup">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow">
                    Ücretsiz Başlayın
                    <ArrowRight className="w-5 h-5 text-white" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto border-2">
                    Giriş Yap
                  </Button>
                </Link>
              </div>

            </div>

            {/* Right Column - Visual Elements */}
            <div className="hidden lg:block relative">
              <div className="relative pb-12">
                {/* Main Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Ders İçeriği</div>
                      <div className="text-xs text-gray-600">6 Ünite • 50+ Ders</div>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-600 rounded-full" style={{ width: '70%' }}></div>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-600 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Floating Card 1 */}
                <div className="absolute top-0 right-0 bg-white rounded-xl shadow-lg p-3 border border-gray-200 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <div>
                      <div className="font-semibold text-xs text-gray-900">Liderlik Tablosu</div>
                      <div className="text-xs text-gray-600">1. Sırada</div>
                    </div>
                  </div>
                </div>

                {/* Floating Card 2 */}
                <div className="absolute bottom-0 left-0 bg-white rounded-xl shadow-lg p-3 border border-gray-200 transform rotate-6 hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="font-semibold text-xs text-gray-900">İlerleme</div>
                      <div className="text-xs text-gray-600">%85 Tamamlandı</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="container mx-auto px-6 py-20 max-w-6xl">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Neden Yaren Matematik?
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Çocuğunuzun akademik başarısını destekleyen, güvenilir ve etkili bir öğrenme çözümü
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="border-l-4 border-blue-600 pl-6">
            <div className="mb-4">
              <BookOpen className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Müfredat Uyumlu İçerik
            </h3>
            <p className="text-gray-600 leading-relaxed">
              7. sınıf matematik müfredatına tam uyumlu, 6 ünite kapsamında 
              kapsamlı ders içerikleri ve örnekler.
            </p>
          </div>

          <div className="border-l-4 border-blue-600 pl-6">
            <div className="mb-4">
              <BarChart3 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Detaylı İlerleme Takibi
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Çocuğunuzun gelişimini takip edin. Her ünite için ilerleme 
              raporları ve performans analizi.
            </p>
          </div>

          <div className="border-l-4 border-blue-600 pl-6">
            <div className="mb-4">
              <Award className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Ölçülebilir Sonuçlar
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Testler ve değerlendirmelerle öğrenme sürecini ölçün. 
              Başarı puanları ve sıralama sistemi ile motivasyon.
            </p>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-gray-50 rounded-lg p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Platform Özellikleri
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">6 kapsamlı matematik ünitesi</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">İnteraktif test ve quiz sistemi</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Gerçek zamanlı ilerleme takibi</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Detaylı performans raporları</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Öğrenci sıralama ve liderlik tablosu</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">Güvenli ve özel hesap yönetimi</span>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-blue-50 border-y border-blue-100">
        <div className="container mx-auto px-6 py-16 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Users className="w-10 h-10 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">500+</div>
              <div className="text-gray-600">Aktif Öğrenci</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <FileText className="w-10 h-10 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">1000+</div>
              <div className="text-gray-600">Soru Bankası</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Target className="w-10 h-10 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">6</div>
              <div className="text-gray-600">Matematik Ünitesi</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <TrendingUp className="w-10 h-10 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">95%</div>
              <div className="text-gray-600">Başarı Oranı</div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="container mx-auto px-6 py-20 max-w-6xl">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Nasıl Çalışır?
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Sadece birkaç adımda çocuğunuzun matematik öğrenme yolculuğuna başlayın
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-white">1</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Hesap Oluştur</h3>
            <p className="text-gray-600 leading-relaxed">
              Ücretsiz kayıt olun ve çocuğunuz için bir hesap oluşturun. 
              Sadece birkaç dakika sürer.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-white">2</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Dersleri Keşfedin</h3>
            <p className="text-gray-600 leading-relaxed">
              6 matematik ünitesini inceleyin, dersleri okuyun ve 
              konuları adım adım öğrenin.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-white">3</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Test Çözün</h3>
            <p className="text-gray-600 leading-relaxed">
              Her ünite sonunda test çözün, puan kazanın ve 
              liderlik tablosunda yerinizi alın.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-50">
        <div className="container mx-auto px-6 py-20 max-w-6xl">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              Öğrenci ve Veliler Ne Diyor?
            </h2>
            <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
              Platformumuzu kullanan öğrenci ve velilerin deneyimleri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "Oğlum matematik derslerinde çok daha başarılı oldu. Platform sayesinde 
                konuları daha iyi anlıyor ve testlerde yüksek puanlar alıyor."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">AY</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Ayşe Yılmaz</div>
                  <div className="text-sm text-gray-600">Veli</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "Liderlik tablosu beni çok motive ediyor. Her test sonrası puanımı 
                görünce daha çok çalışmak istiyorum. Matematik artık çok eğlenceli!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-semibold">MK</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Mehmet Kaya</div>
                  <div className="text-sm text-gray-600">Öğrenci</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "Kızımın ilerlemesini detaylı bir şekilde takip edebiliyorum. 
                Hangi konularda eksik olduğunu görmek çok faydalı. Teşekkürler!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-semibold">ZD</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Zeynep Demir</div>
                  <div className="text-sm text-gray-600">Veli</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Merak ettiğiniz soruların cevapları burada
          </p>
        </div>

        <FAQSection />
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white">
        <div className="container mx-auto px-6 py-16 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Çocuğunuzun Matematik Başarısını Destekleyin
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ücretsiz kayıt olun ve çocuğunuzun matematik yolculuğuna bugün başlayın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button variant="primary" size="lg" className="!bg-white !text-gray-900 hover:!bg-gray-100 !border-white">
                Hemen Başlayın
                <ArrowRight className="w-5 h-5 text-gray-900" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="lg" className="!bg-transparent !text-white hover:!bg-gray-800 !border-white">
                Giriş Yap
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
