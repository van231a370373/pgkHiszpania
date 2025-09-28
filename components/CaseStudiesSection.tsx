import React from 'react';

interface CaseStudyProps {
    title: string;
    situation: string;
    problem: string;
    solution: string;
    investment: string;
    saving: string;
}

const CaseStudyCard: React.FC<CaseStudyProps> = ({ title, situation, problem, solution, investment, saving }) => (
    <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4 h-full flex flex-col">
        <h3 className="text-xl font-bold font-display text-pgk-blue">{title}</h3>
        <div className="flex-grow space-y-4">
            <p><strong className="text-pgk-gray">Sytuacja:</strong> {situation}</p>
            <p className="text-red-600"><strong className="text-red-700">Problem:</strong> {problem}</p>
            <p className="text-green-600"><strong className="text-green-700">Rozwiązanie:</strong> {solution}</p>
        </div>
        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-md mt-4">
            <div>
                <p className="text-sm text-gray-500">Inwestycja</p>
                <p className="text-lg font-bold text-pgk-blue">{investment}</p>
            </div>
            <div className="text-right">
                <p className="text-sm text-green-500">Oszczędność</p>
                <p className="text-lg font-bold text-green-600">{saving}</p>
            </div>
        </div>
    </div>
);

const CaseStudiesSection: React.FC = () => {
    const cases = [
        {
            title: 'PRZYPADEK A: "Programista zdalny - Hiszpania czy Polska?"',
            situation: "Praca zdalna z Barcelony dla startupu z Warszawy.",
            problem: "Sprzeczne interpretacje dotyczące miejsca opodatkowania.",
            solution: "Wiążąca interpretacja podatkowa potwierdzająca opodatkowanie w Hiszpanii.",
            investment: "1.500€",
            saving: "25.000€ na Karach"
        },
        {
            title: 'PRZYPADEK B: "Przedsiębiorca z Malagi - polska spółka w strefie ryzyka"',
            situation: "Mieszka w Hiszpanii, jedyna spółka w Polsce.",
            problem: 'Ryzyko "siedziby faktycznego zarządu" = hiszpańska rezydencja podatkowa.',
            solution: "Struktura prawna utrzymująca polskie korzyści podatkowe.",
            investment: "1.200€",
            saving: "18.000€ Rocznie"
        },
        {
            title: 'PRZYPADEK C: "Inwestor nieruchomości - pilne uregulowanie"',
            situation: "Nieruchomości na wynajem w Hiszpanii, brak deklaracji w Polsce przez 4 lata.",
            problem: "Kontrola urzędu skarbowego, potencjalne kary w wysokości 80.000€.",
            solution: "Dobrowolne uregulowanie + planowanie podatkowe.",
            investment: "2.500€",
            saving: "65.000€ na Grzywnach"
        }
    ];

    return (
        <section id="cases" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl font-extrabold font-display text-pgk-blue">Ostatnio rozwiązane przypadki:</h2>
                </div>
                <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {cases.map((c, i) => <CaseStudyCard key={i} {...c} />)}
                </div>
                <div className="mt-16 text-center">
                     <p className="text-2xl font-display font-medium max-w-3xl mx-auto text-pgk-blue">
                       "Każde euro zainwestowane w doradztwo oszczędza <span className="text-pgk-gold font-bold">10€ na podatkach i karach</span>"
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CaseStudiesSection;
