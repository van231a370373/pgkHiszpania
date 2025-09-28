import React from 'react';
import { CheckCircleIcon } from './Icons';
import useScrollAnimation from './useScrollAnimation';

interface ServiceCardProps {
    title: string;
    price: string;
    priceDescription?: string;
    features: string[];
    ctaText: string;
    highlighted?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, price, priceDescription, features, ctaText, highlighted }) => {
    const { ref, isVisible } = useScrollAnimation();

    return (
        <div
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`group relative border rounded-2xl p-8 flex flex-col transition-all duration-700 transform hover:scale-105 ${
                highlighted
                    ? 'bg-gradient-to-br from-pgk-blue via-pgk-blue-dark to-pgk-gradient-end text-white border-pgk-gold/50 scale-105 shadow-luxury backdrop-blur-sm'
                    : 'bg-white/90 backdrop-blur-sm shadow-premium border-gray-200/50 hover:shadow-luxury hover:bg-white'
            } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} hover:border-pgk-gold/30`}
        >
            {/* Premium decorative elements */}
            {highlighted && (
                <>
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-pgk-gold rounded-full animate-pulse"></div>
                    <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-pgk-gold-light rounded-full animate-pulse"></div>
                </>
            )}

            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div className="relative z-10">
                <h3 className={`font-display text-xl font-bold mb-2 ${
                    highlighted ? 'text-pgk-gold bg-gradient-to-r from-pgk-gold-light to-pgk-gold bg-clip-text text-transparent' : 'text-pgk-blue'
                }`}>{title}</h3>

                <div className={`mt-6 mb-4 ${highlighted ? '' : 'border-l-4 border-pgk-gold pl-4'}`}>
                    <p className={`text-6xl font-black tracking-tight ${
                        highlighted ? 'text-white drop-shadow-lg' : 'text-pgk-blue'
                    }`} style={{ color: highlighted ? '#ffffff' : '#102A43', textShadow: highlighted ? '0 0 10px rgba(180, 147, 93, 0.3)' : 'none' }}>
                        {price}
                    </p>
                    {priceDescription && (
                        <p className={`text-sm mt-2 font-medium ${
                            highlighted ? 'text-gray-300' : 'text-pgk-gray'
                        }`}>{priceDescription}</p>
                    )}
                </div>

                <ul className="mt-8 space-y-4 text-sm flex-grow">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-start group/feature">
                            <div className={`relative flex-shrink-0 mr-3 mt-0.5 ${
                                highlighted ? '' : ''
                            }`}>
                                <CheckCircleIcon className={`h-5 w-5 transition-colors duration-300 ${
                                    highlighted ? 'text-pgk-gold group-hover/feature:text-pgk-gold-light' : 'text-green-500 group-hover/feature:text-pgk-gold'
                                }`} />
                            </div>
                            <span className={`transition-colors duration-300 ${
                                highlighted ? 'text-gray-100' : 'text-gray-700'
                            }`}>{feature}</span>
                        </li>
                    ))}
                </ul>

                <a
                    href="mailto:info@pgkhiszpania.com"
                    className={`group/btn relative mt-10 block text-center w-full font-bold py-4 px-6 rounded-xl transition-all duration-300 transform overflow-hidden ${
                        highlighted
                            ? 'bg-gradient-to-r from-pgk-gold via-pgk-gold-light to-pgk-gold-dark text-pgk-blue-dark hover:shadow-glow-gold hover:scale-105'
                            : 'bg-gradient-to-r from-pgk-blue to-pgk-blue-light text-white hover:shadow-premium hover:scale-105'
                    }`}
                >
                    <span className="relative z-10">{ctaText}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                </a>
            </div>
        </div>
    );
};

const ServicesSection: React.FC = () => {
    const services = [
        {
            title: "KONSULTACJA PODSTAWOWA",
            price: "250€",
            priceDescription: "Cena jednorazowa",
            features: [
                "Analiza Twojej sytuacji podatkowej Hiszpania-Polska",
                "Spersonalizowane pisemne rekomendacje",
                "1 godzina konsultacji telefonicznej",
            ],
            ctaText: "KONSULTACJA PODSTAWOWA - 250€"
        },
        {
            title: "STRATEGIA BIZNESOWA",
            price: "800€ - 1.200€",
            priceDescription: "W zależności od złożoności",
            features: [
                "Strategie optymalizacji podatkowej",
                "Analiza złożonych struktur korporacyjnych",
                "Spersonalizowany plan dostosowany do Twojego majątku",
                "Wsparcie wdrożeniowe w cenie",
            ],
            highlighted: true,
            ctaText: "STRATEGIA BIZNESOWA - 800€-1.200€"
        },
        {
            title: "PRZYPADEK ZŁOŻONY",
            price: "1.500€",
            priceDescription: "Od",
            features: ["Wiele jurysdykcji", "Uregulowanie zaległości historycznych", "Obrona przed organami", "Reprezentacja prawna", "Pełne wsparcie"],
            ctaText: "Wiążąca Interpretacja - od 1.500€"
        }
    ];

    return (
        <section id="services" className="relative py-32 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
            {/* Premium background elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-64 h-64 bg-pgk-gold/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-pgk-blue/5 rounded-full blur-3xl"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Enhanced header */}
                <div className="text-center mb-20">
                    <div className="inline-block p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-premium border border-pgk-gold/20">
                        <h2 className="text-4xl font-black font-display bg-gradient-to-r from-pgk-blue-dark via-pgk-blue to-pgk-gold bg-clip-text text-transparent leading-tight">
                            Inwestycja w Twoje bezpieczeństwo podatkowe:
                        </h2>
                        <div className="mt-6 flex justify-center">
                            <div className="flex items-center space-x-2 bg-pgk-blue/10 px-6 py-3 rounded-full border border-pgk-blue/30">
                                <span className="text-2xl font-bold text-pgk-blue">📊</span>
                                <p className="text-lg text-pgk-gray font-semibold">
                                    Análisis profesional de riesgos fiscales
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Premium service cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch mb-20">
                    {services.map((service, i) => <ServiceCard key={i} {...service} />)}
                </div>

                {/* Enhanced risk calculator section */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-red-500/5 to-red-400/10 rounded-3xl blur-2xl"></div>
                    <div className="relative bg-gradient-to-br from-white to-red-50 backdrop-blur-sm border-l-8 border-red-500 shadow-luxury p-8 md:p-12 rounded-3xl">
                        <div className="flex items-center justify-center mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                                    <span className="text-white text-xl font-bold">⚠️</span>
                                </div>
                                <h4 className="text-2xl font-black text-red-700">Szybki Kalkulator Ryzyka</h4>
                            </div>
                        </div>

                        <div className="text-center">
                            <blockquote className="text-xl md:text-2xl text-red-800 font-medium leading-relaxed mb-6">
                                "Kara za nieprawidłowe rozliczenie: <strong className="text-3xl text-red-600 bg-red-100 px-2 py-1 rounded-lg">150%</strong> należnego podatku."
                            </blockquote>
                            <p className="text-2xl font-black text-red-700 bg-red-100 px-6 py-3 rounded-2xl inline-block">
                                Ile może Cię kosztować BRAK konsultacji z nami?
                            </p>
                        </div>

                        {/* Premium CTA in risk section */}
                        <div className="mt-8 text-center">
                            <a
                                href="mailto:info@pgkhiszpania.com"
                                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg rounded-xl shadow-luxury hover:shadow-glow-gold transition-all duration-300 hover:scale-105 transform"
                            >
                                <span>🔥 Uratuj swoje pieniądze TERAZ</span>
                                <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
