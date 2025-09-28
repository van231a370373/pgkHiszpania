import React from 'react';
import { AlertTriangleIcon } from './Icons';

interface ProblemCardProps {
    title: string;
    description: string;
    risk: string;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ title, description, risk }) => (
    <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-xl font-bold font-display text-pgk-blue">{title}</h3>
        <p className="mt-4 text-pgk-gray">{description}</p>
        <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex">
                <div className="flex-shrink-0">
                    <AlertTriangleIcon className="h-5 w-5 text-red-500" />
                </div>
                <div className="ml-3">
                    <p className="text-sm text-red-700">
                        <span className="font-bold">Ryzyko:</span> {risk}
                    </p>
                </div>
            </div>
        </div>
    </div>
);

const ProblemsSection: React.FC = () => {
    const problems = [
        {
            title: "PRACA ZDALNA Z HISZPANII",
            description: "Pracujesz dla polskiej firmy z Hiszpanii i nie wiesz, czy hiszpański urząd skarbowy wezwie Cię do zapłaty.",
            risk: "Do 150% kary za spóźnione zeznanie."
        },
        {
            title: "POLSKA SPÓŁKA + ŻYCIE W HISZPANII",
            description: "Twoja spółka może zostać uznana za hiszpańskiego rezydenta podatkowego, a Ty o tym nie wiesz.",
            risk: "Z 9% w Polsce na 25% w Hiszpanii + sankcje wsteczne."
        },
        {
            title: "NIEJASNE CENTRUM INTERESÓW ŻYCIOWYCH",
            description: "Mieszkasz między oboma krajami, a każdy doradca mówi co innego.",
            risk: "Podwójna rezydencja podatkowa = podwójne opodatkowanie."
        },
        {
            title: "NIERUCHOMOŚCI W OBU KRAJACH",
            description: "Dochody z najmu, zyski kapitałowe, spadki... gdzie i ile płacić?",
            risk: "Dobrowolne uregulowanie vs. kontrola z urzędu skarbowego."
        }
    ];

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl font-extrabold font-display text-pgk-blue">W której z tych sytuacji się znajdujesz?</h2>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {problems.map((problem, index) => (
                        <ProblemCard key={index} {...problem} />
                    ))}
                </div>
                <div className="mt-16 text-center">
                    <p className="text-2xl font-bold text-red-600 font-display">"Każdy dzień zwłoki może kosztować Cię tysiące euro"</p>
                </div>
            </div>
        </section>
    );
};

export default ProblemsSection;
