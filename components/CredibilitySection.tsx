import React from 'react';
import { AwardIcon, CheckCircleIcon, TrendingUpIcon, UsersIcon } from './Icons';
import useScrollAnimation from './useScrollAnimation'; // Import the hook

const CredibilitySection: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation(); // Use the hook
    return (
        <section 
            ref={ref} // Attach the ref
            className={`bg-pgk-blue text-white py-20 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-lg font-semibold tracking-wider uppercase text-pgk-gold">Liczby, które mają znaczenie:</h2>
                <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8">
                    
                    <div className="flex flex-col items-center">
                        <TrendingUpIcon className="h-12 w-12 text-pgk-gold" />
                        <p className="mt-4 text-4xl font-extrabold">200+ SPRAW</p>
                        <p className="mt-2 text-sm text-gray-300">Zakończonych Sukcesem</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <CheckCircleIcon className="h-12 w-12 text-pgk-gold" />
                        <p className="mt-4 text-xl font-semibold leading-relaxed px-2">Dzięki naszej metodzie minimalizujemy ryzyko błędów w interpretacjach podatkowych.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <UsersIcon className="h-12 w-12 text-pgk-gold" />
                        <p className="mt-4 text-4xl font-extrabold">1 ZESPÓŁ</p>
                        <p className="mt-2 text-sm text-gray-300">2 Zjednoczone Kraje</p>
                    </div>
                </div>
                <p className="mt-16 text-2xl font-display font-medium max-w-3xl mx-auto">
                    "Spokój jest bezcenny. <span className="text-pgk-gold">Błędy podatkowe kosztują.</span>"
                </p>
            </div>
        </section>
    );
};

export default CredibilitySection;
