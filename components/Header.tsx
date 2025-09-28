import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from './logopolskagrupakonsultingowaWEBP.webp';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-28">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-6 group" aria-label="Polska Grupa Konsultingowa Strona główna">
                            <img src={logo} alt="Polska Grupa Konsultingowa Logo" className="h-20 w-auto" />
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center space-x-10">
                        <a href="/#services" className="text-lg font-medium text-pgk-gray hover:text-pgk-gold transition-colors">Usługi</a>
                        <a href="/#cases" className="text-lg font-medium text-pgk-gray hover:text-pgk-gold transition-colors">Rozwiązane Przypadki</a>
                        <Link to="/blog" className="text-lg font-medium text-pgk-gray hover:text-pgk-gold transition-colors">Blog</Link>
                        <a href="mailto:info@pgkhiszpania.com" className="text-lg font-bold text-pgk-blue bg-pgk-gold/20 px-6 py-3 rounded-md hover:bg-pgk-gold/30 transition-colors">Natychmiastowa Konsultacja</a>
                    </nav>
                     <div className="hidden md:flex items-center space-x-6">
                        
                        <a href="https://wa.link/gw9h0a" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-pgk-blue">Whatsapp</a>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-pgk-blue" aria-label="Otwórz menu">
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden">
                    <nav className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
                        <a href="/#services" className="block px-3 py-2 rounded-md text-base font-medium text-pgk-gray hover:text-pgk-gold hover:bg-gray-50 transition-colors" onClick={() => setIsMenuOpen(false)}>Usługi</a>
                        <a href="/#cases" className="block px-3 py-2 rounded-md text-base font-medium text-pgk-gray hover:text-pgk-gold hover:bg-gray-50 transition-colors" onClick={() => setIsMenuOpen(false)}>Rozwiązane Przypadki</a>
                        <Link to="/blog" className="block px-3 py-2 rounded-md text-base font-medium text-pgk-gray hover:text-pgk-gold hover:bg-gray-50 transition-colors" onClick={() => setIsMenuOpen(false)}>Blog</Link>
                        <a href="mailto:info@pgkhiszpania.com" className="block px-3 py-2 rounded-md text-base font-medium text-pgk-blue bg-pgk-gold/20 hover:bg-pgk-gold/30 transition-colors" onClick={() => setIsMenuOpen(false)}>Natychmiastowa Konsultacja</a>
                        <a href="https://wa.link/gw9h0a" target="_blank" rel="noopener noreferrer" className="block px-3 py-2 rounded-md text-base font-medium text-pgk-blue" onClick={() => setIsMenuOpen(false)}>Whatsapp</a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
