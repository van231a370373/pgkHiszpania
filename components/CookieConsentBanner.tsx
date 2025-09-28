import React, { useState, useEffect } from 'react';

const CookieConsentBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    const loadGoogleAnalytics = () => {
        const script1 = document.createElement('script');
        script1.async = true;
        script1.src = "https://www.googletagmanager.com/gtag/js?id=G-VWNF58LDBB";
        document.head.appendChild(script1);

        const script2 = document.createElement('script');
        script2.innerHTML = `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-VWNF58LDBB');
        `;
        document.head.appendChild(script2);
    };

    useEffect(() => {
        const consent = localStorage.getItem('cookie_consent');
        if (consent === 'accepted') {
            loadGoogleAnalytics();
        } else if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie_consent', 'accepted');
        setIsVisible(false);
        loadGoogleAnalytics(); // Enable analytics
        console.log('Cookies accepted. Non-essential cookies can now be enabled.');
    };

    const handleReject = () => {
        localStorage.setItem('cookie_consent', 'rejected');
        setIsVisible(false);
        console.log('Cookies rejected. Non-essential cookies should remain disabled.');
    };

    if (!isVisible) {
        return null;
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 flex flex-col md:flex-row items-center justify-between shadow-lg z-50">
            <p className="text-sm text-center md:text-left mb-3 md:mb-0">
                Utilizamos cookies propias y de terceros para mejorar nuestros servicios y mostrarle publicidad relacionada con sus preferencias mediante el análisis de sus hábitos de navegación. Si continúa navegando, consideramos que acepta su uso.
                <a href="https://www.pgkhiszpania.com/polityka-prywatnosci" className="text-pgk-gold underline ml-1">Más información sobre nuestra política de cookies.</a>
            </p>
            <div className="flex space-x-2">
                <button
                    onClick={handleAccept}
                    className="bg-pgk-gold text-white px-4 py-2 rounded hover:bg-pgk-dark transition-colors duration-300"
                >
                    Aceptar
                </button>
                <button
                    onClick={handleReject}
                    className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors duration-300"
                >
                    Rechazar
                </button>
            </div>
        </div>
    );
};

export default CookieConsentBanner;
