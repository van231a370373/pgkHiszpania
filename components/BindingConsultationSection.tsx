import React from 'react';
import { CheckCircleIcon, AlertTriangleIcon } from './Icons';

const BindingConsultationSection: React.FC = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl font-extrabold font-display text-pgk-blue">Czym jest <span className="text-pgk-gold">WIĄŻĄCA INTERPRETACJA PODATKOWA</span>?</h2>
                    <p className="mt-4 text-xl text-pgk-gray max-w-3xl mx-auto">Wiążąca interpretacja podatkowa to jedno z najskuteczniejszych narzędzi systemu podatkowego, gwarantujące bezpieczeństwo prawne Twoich decyzji.</p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Left Column */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold font-display text-pgk-blue">DLACZEGO JEST TAK CENNA?</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                                <p className="text-pgk-gray">
                                    Odpowiedź hiszpańskiego urzędu skarbowego ma <span className="font-bold text-pgk-blue">charakter wiążący</span> dla administracji w Twojej konkretnej sprawie.
                                </p>
                            </li>
                            <li className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                                <p className="text-pgk-gray">
                                    Ciesz się <span className="font-bold text-pgk-blue">spokojem podatkowym</span>, dopóki okoliczności i przepisy prawne pozostają niezmienione.
                                </p>
                            </li>
                            <li className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold">ZERO RYZYKA SANKCJI</h4>
                                    <p className="text-sm text-pgk-gray">Jeśli postępujesz zgodnie z interpretacją urzędu, nałożenie na Ciebie sankcji jest niemożliwe.</p>
                                </div>
                            </li>
                             <li className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                                <p className="text-pgk-gray">
                                    Ma <span className="font-bold text-pgk-blue">ogromną wagę prawną</span> i jest decydująca w kontaktach z administracją, a nawet w sądzie w większości przypadków.
                                </p>
                            </li>
                        </ul>
                    </div>

                    {/* Right Column */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 space-y-6">
                         <h3 className="text-2xl font-bold font-display text-pgk-blue">PRAWDZIWY PRZYKŁAD:</h3>
                         <div className="space-y-4">
                            <div className="flex items-start">
                                <AlertTriangleIcon className="h-8 w-8 text-red-500 mr-4 flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-red-700">BEZ wiążącej interpretacji:</h4>
                                    <ul className="list-disc list-inside text-sm text-pgk-gray space-y-1 mt-1">
                                        <li>Twój doradca mówi: "Myślę, że powinieneś płacić podatki w Hiszpanii"</li>
                                        <li>Urząd Skarbowy mówi: "Nie, w Polsce"</li>
                                        <li className="font-bold">TY PŁACISZ: Kara + odsetki + opłaty dodatkowe = 50.000€+</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <CheckCircleIcon className="h-8 w-8 text-green-600 mr-4 flex-shrink-0" />
                                 <div>
                                    <h4 className="font-bold text-green-700">Z wiążącą interpretacją:</h4>
                                    <ul className="list-disc list-inside text-sm text-pgk-gray space-y-1 mt-1">
                                        <li>Urząd Skarbowy oficjalnie stwierdza: "Musi Pan płacić podatki w Hiszpanii"</li>
                                        <li>Później zmieniają zdanie</li>
                                        <li className="font-bold">TY PŁACISZ: 0€ (jesteś chroniony ich poprzednią odpowiedzią)</li>
                                    </ul>
                                </div>
                            </div>
                         </div>
                    </div>
                </div>
                
                {/* Bottom Section */}
                <div className="mt-20 text-center bg-pgk-blue text-white rounded-lg p-8">
                     <h3 className="text-3xl font-extrabold font-display text-pgk-gold">WOLISZ RYZYKOWAĆ CZY MIEĆ PEWNOŚĆ?</h3>
                     <div className="mt-6 space-y-2 text-lg">
                        <p><span className="font-semibold">Ryzyko:</span> Zaufanie opinii doradców</p>
                        <p><span className="font-semibold text-pgk-gold">Pewność:</span> Oficjalna, wiążąca odpowiedź z Urzędu Skarbowego</p>
                     </div>
                     <p className="mt-6 text-xl font-display font-medium">
                        Różnica to <span className="font-bold">1.500€</span>. Ryzyko, <span className="font-bold text-red-400">Twój majątek.</span>
                     </p>
                     <div className="mt-8">
                        <a href="mailto:info@pgkhiszpania.com" className="inline-block bg-pgk-gold text-white font-bold text-lg px-12 py-4 rounded-lg shadow-lg hover:opacity-90 transition-all transform hover:scale-105">
                            Wybieram Pewność - od 1.500€
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BindingConsultationSection;
