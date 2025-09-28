import React from 'react';

const CtaSection: React.FC = () => {
    return (
        <section id="contact" className="bg-gray-50 py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-5xl font-extrabold font-display text-pgk-blue">Gotowy, aby zapewnić sobie spokój podatkowy?</h2>
                <p className="mt-4 text-xl text-pgk-gray">Pierwszy krok jest najważniejszy. Skontaktuj się z nami.</p>

                <div className="mt-12">
                    <a 
                        href="mailto:info@pgkhiszpania.com" 
                        className="inline-block bg-pgk-gold text-white font-bold text-xl px-16 py-5 rounded-lg shadow-lg hover:opacity-90 transition-all transform hover:scale-105"
                    >
                        Wyślij e-mail teraz
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CtaSection;
