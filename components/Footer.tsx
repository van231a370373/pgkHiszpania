import React from 'react';
import { LogoIcon } from './Icons';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-pgk-blue-dark text-white">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div class="space-y-4 md:col-span-2">
                        <div class="flex items-center space-x-2">
                            <LogoIcon class="h-10 w-auto text-pgk-gold" />
                             <span class="font-display font-bold text-xl text-white">Polska Grupa Konsultingowa SL</span>
                        </div>
                        <p class="text-sm"><strong>CIF/VAT:</strong> B22682827</p>
                        <p class="text-sm"><strong>España:</strong> Calle Matilde Peñaranda, 27, 03183 Torrevieja (Alicante)</p>
                    </div>
                    
                    <div class="space-y-3">
                        <h4 class="font-bold text-white tracking-wider uppercase">Pilny Kontakt</h4>
                         <p>📧 <a href="mailto:info@pgkhiszpania.com" class="hover:text-pgk-gold">info@pgkhiszpania.com</a></p>
                         <p>📞 <a href="https://wa.link/gw9h0a" target="_blank" rel="noopener noreferrer" class="hover:text-pgk-gold">Tf: 644 106 222</a></p>
                    </div>

                    <div className="space-y-3">
                         <Link to="/informacje-prawne" className="font-bold text-white tracking-wider uppercase hover:text-pgk-gold">Informacje Prawne</Link>
                         <Link to="/nota-prawna" className="block hover:text-pgk-gold">Nota Prawna</Link>
                         <Link to="/polityka-prywatnosci" className="block hover:text-pgk-gold">Polityka Prywatności</Link>
                         <Link to="/rodo" className="block hover:text-pgk-gold">RODO</Link>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-700 pt-8 text-sm text-gray-400">
                    <p className="text-center">&copy; {new Date().getFullYear()} Polska Grupa Konsultingowa SL. Wszelkie prawa zastrzeżone.</p>
                    <p className="text-center mt-2"><a href="https://www.boe.es/borme/dias/2025/08/07/pdfs/BORME-A-2025-149-03.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-pgk-gold">Sprawdź nasz rejestr</a></p>
                    <div className="mt-8 max-w-5xl mx-auto text-xs text-gray-500 text-justify space-y-2">
                        <p className="font-bold text-center text-gray-400">Ważna Informacja Prawna:</p>
                        <p>Stwierdzenia zawarte na tej stronie internetowej dotyczące ochrony podatkowej, braku błędów i skutków wobec administracji lub sądów należy rozumieć w ramach prawnych ograniczeń wiążących interpretacji podatkowych: ich skuteczność zależy od braku istotnych zmian w stanie faktycznym, obowiązujących przepisach lub interpretacji administracyjnej i nie wykluczają one sankcji w przypadku zatajenia, oszustwa lub innych sytuacji uregulowanych prawem. Dla każdej konkretnej sytuacji zalecamy skonsultowanie się z profesjonalną opinią i obowiązującymi przepisami.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
