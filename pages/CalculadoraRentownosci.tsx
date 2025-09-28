import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const CalculadoraRentownosci: React.FC = () => {
  const [calculatorHeight, setCalculatorHeight] = useState(600);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Auto-resize for iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'resize' && event.data.height) {
        setCalculatorHeight(event.data.height);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <>
      <Helmet>
        <title>Kalkulator Rentowności Biznesu w Hiszpanii | PGK Konsulting</title>
        <meta name="description" content="Oblicz rentowność swojego biznesu w Hiszpanii. Darmowa kalkulacja z danymi podatkowymi i kosztami prowadzenia firmy. Narzędzie od ekspertów PGK Konsulting." />
        <link rel="canonical" href="https://pgkhiszpania.com/calculadora-rentownosci" />
        <meta property="og:title" content="Kalkulator Rentowności Hiszpańskiej | PGK" />
        <meta property="og:description" content="Oblicz rentowność biznesu w Hiszpanii za darmo z kalkulatorem PGK" />
        <meta name="keywords" content="kalkulator rentowności, biznes hiszpania, rentowność spółki, koszty prowadzenia firmy, podatki hiszpania" />
      </Helmet>

      {/* Premium Header Section */}
      <section className="bg-gradient-to-br from-pgk-blue via-pgk-blue-dark to-pgk-gradient-end text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-pgk-gold rounded-xl flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <span className="text-pgk-gold text-sm font-bold uppercase tracking-wide">❌ Kalkulator Zaufany ❌</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black mb-4">
              Kalkulator
              <span className="block text-pgk-gold">
                Rentowności Biznesu
              </span>
            </h1>

            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Oblicz rzeczywistą rentowność Twojej firmy w Hiszpanii. Narzędzie wysokiej jakości opracowane przez ekspertów PGK Konsulting z uwzględnieniem wszystkich podatków i kosztów.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <span className="text-pgk-gold">✅</span>
                <span className="text-sm">Dane podatkowe 2025</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <span className="text-pgk-gold">📊</span>
                <span className="text-sm">Over 95% accuracy</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <span className="text-pgk-gold">🔒</span>
                <span className="text-sm">Confidential & Safe</span>
              </div>
            </div>

            {/* KEY USPs Above Calculator */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/20 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-pgk-gold mb-2">📊</div>
                  <h3 className="font-bold mb-1">Dokładne obliczenia</h3>
                  <p className="text-sm text-gray-200">Uwzględnia wszystkie koszty i podatki 2025</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pgk-gold mb-2">🧠</div>
                  <h3 className="font-bold mb-1">Wiedza ekspercka</h3>
                  <p className="text-sm text-gray-200">Opracowane przez ekspertów PGK Konsulting</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pgk-gold mb-2">💷</div>
                  <h3 className="font-bold mb-1">Bez zobowiązań</h3>
                  <p className="text-sm text-gray-200">Kalkulacja darmowa dla wszystkich</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <div className="bg-gradient-to-b from-white to-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Calculator Container */}
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-luxury overflow-hidden border border-gray-100">
              {/* Warning About External Source */}
              <div className="bg-amber-50 border-b border-amber-200 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="text-amber-600 text-lg">⚠️</span>
                  <p className="text-amber-800 text-sm">
                    <strong>Nota:</strong> Esta calculadora proviene de una fuente externa confiable. Si encuentra algún probléma técnico, contáctenos y lo resolveremos.
                  </p>
                </div>
              </div>

              {/* Embedded Calculator */}
              <div className="relative">
                <iframe
                  src="https://www.bizneswhiszpanii.com/kalkulator-rentownosci/"
                  width="100%"
                  height={calculatorHeight}
                  style={{ border: 'none', minHeight: '600px' }}
                  title="Kalkulator Rentowności Biznesu w Hiszpanii | PGK Konsulting"
                  loading="lazy"
                  onLoad={() => {
                    // Send message to iframe to resize
                    const iframe = document.querySelector('iframe');
                    if (iframe && iframe.contentWindow) {
                      iframe.contentWindow.postMessage({ type: 'request-resize' }, '*');
                    }
                  }}
                />
              </div>
            </div>
          </div>

          {/* Premium CTA Section After Calculator */}
          <div className="max-w-4xl mx-auto mt-16">
            <div className="bg-gradient-to-r from-pgk-blue to-pgk-blue-dark rounded-3xl p-8 md:p-12 text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pgk-gold/10 to-transparent opacity-50"></div>
              <div className="relative z-10">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-4">🎯</div>
                  <h3 className="text-3xl font-bold mb-4">
                    Potrzebujesz wsparcia z uruchomieniem biznesu?
                  </h3>
                  <p className="text-lg text-gray-100 mb-6 max-w-2xl mx-auto">
                    Nasi eksperci PGK Konsulting pomogą Ci z pełnym pakietem usług: rejestrację spółki, optymalizację podatkową i bieżące doradztwo.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 max-w-xl mx-auto">
                    <a
                      href="mailto:info@pgkhiszpania.com?subject=Potrzebuję pomocy z inwestycją w Hiszpanii"
                      className="group inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-pgk-gold to-pgk-gold-light text-pgk-blue font-bold rounded-xl shadow-luxury hover:shadow-glow-gold transition-all duration-300 hover:scale-105 transform"
                    >
                      <span className="flex items-center">
                        📧 Skontaktuj się z nami
                        <svg className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                    </a>

                    <a
                      href="tel:+34644106222"
                      className="inline-flex items-center justify-center px-6 py-4 bg-white/20 backdrop-blur-sm text-white font-bold rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-300"
                    >
                      <span className="flex items-center">
                        📞 +34 644 106 222
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Email Capture Notice */}
          <div className="max-w-2xl mx-auto mt-16">
            <div className="bg-gradient-to-r from-pgk-gold/10 to-pgk-gold-light/10 rounded-2xl p-6 border border-pgk-gold/20 text-center">
              <div className="text-2xl font-bold text-pgk-gold mb-2">💡</div>
              <h4 className="text-lg font-bold text-pgk-blue mb-2">
                ¿Te gustaría recibir más herramientas útiles?
              </h4>
              <p className="text-gray-600 mb-4">
                Suscríbete para llamadas y nuevas calculadoras cuando tengamos más ganancias
              </p>
              {!isSubscribed ? (
                <div className="flex gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Tu email profesional"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pgk-gold focus:border-transparent"
                  />
                  <button
                    onClick={() => setIsSubscribed(true)}
                    className="px-6 py-2 bg-pgk-gold text-pgk-blue font-bold rounded-lg hover:bg-pgk-gold-light transition-colors"
                  >
                    Suscribir
                  </button>
                </div>
              ) : (
                <p className="text-green-600 font-semibold">
                  ✅ ¡Gracias! Te mantendremos informado con nuevas herramientas.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CalculadoraRentownosci;
