import React from 'react';

const UrgencySection: React.FC = () => {
    return (
        <section className="bg-pgk-blue text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl font-extrabold font-display"><span className="text-red-500">UWAGA:</span> Obsługujemy tylko 7 nowych spraw miesięcznie</h2>
                    <div className="mt-8 max-w-2xl mx-auto">
                        <h3 className="text-xl font-semibold text-pgk-gold">Dlaczego ograniczamy liczbę klientów?</h3>
                        <ul className="mt-4 text-left space-y-2 text-gray-300 list-disc list-inside">
                            <li>Każdy przypadek wymaga wyczerpującej i spersonalizowanej analizy.</li>
                            <li>Utrzymujemy najwyższą jakość usług, nie jesteśmy masowym biurem.</li>
                            <li>Gwarantujemy indywidualne podejście i bezpośredni kontakt.</li>
                            <li>Zapewniamy pełną dostępność w pilnych sprawach naszych klientów.</li>
                        </ul>
                    </div>
                     <a href="mailto:info@pgkhiszpania.com" className="mt-10 inline-block bg-pgk-gold text-white font-bold text-lg px-12 py-4 rounded-lg shadow-lg hover:opacity-90 transition-opacity">
                        Zarezerwuj swoje miejsce, zanim będzie za późno
                    </a>
                </div>
                <div className="mt-20 border-t border-pgk-gold/30 pt-12">
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                         <div className="border-l-4 border-pgk-gold pl-6 text-left">
                            <p className="italic text-lg">"Uchronili moją firmę przed stratą. Ich strategia podatkowa była kluczowa."</p>
                            <p className="mt-2 font-bold text-pgk-gold">- Przedsiębiorca, Malaga</p>
                         </div>
                         <div className="border-l-4 border-pgk-gold pl-6 text-left">
                            <p className="italic text-lg">"Dzięki ich planowaniu legalnie oszczędzam 30.000€ rocznie."</p>
                            <p className="mt-2 font-bold text-pgk-gold">- Inwestor, Madryt</p>
                         </div>
                         <div className="border-l-4 border-pgk-gold pl-6 text-left">
                            <p className="italic text-lg">"Ocalili mój rodzinny majątek przed rujnującym podwójnym opodatkowaniem."</p>
                            <p className="mt-2 font-bold text-pgk-gold">- Spadkobierca, Barcelona</p>
                         </div>
                     </div>
                </div>
            </div>
        </section>
    );
};

export default UrgencySection;
