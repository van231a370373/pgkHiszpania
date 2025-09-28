import React from 'react';
import polskaGrupaKonsultingowaPodadki from '../assets/images/polskagrupakonsultingowapodadki.svg';
import useScrollAnimation from './useScrollAnimation'; // Import the hook

const HeroSection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation(); // Use the hook
    // Restore the original professional background image that was loved
    const backgroundImageUrl = polskaGrupaKonsultingowaPodadki;

    return (
        <section
            ref={ref} // Attach the ref
            className={`relative h-screen flex items-center justify-center text-center text-white overflow-hidden transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            style={{
                backgroundImage: `url(${backgroundImageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center center',
            }}
        >
            {/* Clean dark overlay preserving the original image visibility */}
            <div className="absolute inset-0 bg-pgk-blue opacity-70 z-0"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="font-display text-2xl font-black tracking-tight text-white xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-lg leading-tight">
                    <span className="block">Podatki w Hiszpanii dla Polaków -</span>
                    <span className="block text-pgk-gold font-bold text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl">Ekspercka pomoc podatkowa</span>
                </h1>

                <h2 className="mt-4 sm:mt-6 text-lg xs:text-xl md:text-2xl lg:text-3xl max-w-3xl mx-auto text-gray-100 drop-shadow-md font-medium leading-relaxed">
                    Czy płacisz podatki w niewłaściwym kraju?
                </h2>

                <div className="mt-8">
                    <a
                        href="mailto:info@pgkhiszpania.com"
                        className="inline-flex items-center px-12 py-4 bg-gradient-to-r from-pgk-gold to-pgk-gold-light text-pgk-blue font-bold text-xl rounded-xl shadow-xl hover:shadow-glow-gold transition-all duration-300 hover:scale-105 transform"
                    >
                        NATYCHMIASTOWA KONSULTACJA
                        <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* Simple scroll indicator */}
            <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                <div className="flex flex-col items-center text-white/70">
                    <span className="text-sm mb-2">Zobacz więcej</span>
                    <div className="animate-bounce">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
