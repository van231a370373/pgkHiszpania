import React from 'react';

const Post = () => (
  <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
    <header className="text-center mb-8">
      <h1 className="text-4xl font-bold text-pgk-blue">Umowa najmu z opcją zakupu w Hiszpanii: Kompletny przewodnik dla kupującego i sprzedającego</h1>
      <p className="text-lg text-gray-600 mt-2">Umowa najmu z opcją zakupu (arrendamiento con opción a compra) to elastyczne rozwiązanie na hiszpańskim rynku nieruchomości</p>
    </header>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Jak działa umowa najmu z opcją zakupu?</h2>
      <p className="text-base leading-relaxed mb-4">Umowa składa się z dwóch głównych części:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-4">
        <li><strong>Umowa najmu:</strong> Standardowa umowa najmu, określająca czynsz, czas trwania, prawa i obowiązki stron.</li>
        <li><strong>Opcja zakupu:</strong> Klauzula, która daje najemcy prawo (ale nie obowiązek) zakupu nieruchomości w określonym terminie i za ustaloną cenę.</li>
      </ul>
      <p className="text-base leading-relaxed">Zazwyczaj, przy podpisaniu umowy, najemca płaci właścicielowi premię za opcję zakupu (prima de la opción), która jest niezależna od czynszu i nie podlega zwrotowi, jeśli najemca nie zdecyduje się na zakup. Część lub całość czynszu płaconego w okresie najmu może być również odliczona od ostatecznej ceny zakupu.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Dla kupującego (najemcy z opcją zakupu)</h2>
      <h3 className="text-xl font-semibold text-pgk-blue mb-2">Zalety:</h3>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Testowanie nieruchomości:</strong> Możliwość zamieszkania w nieruchomości przed jej zakupem, aby upewnić się, że spełnia oczekiwania.</li>
        <li><strong>Gromadzenie kapitału:</strong> Czas na zgromadzenie środków na zakup lub uzyskanie finansowania.</li>
        <li><strong>Cena zablokowana:</strong> Cena zakupu jest ustalona z góry, co chroni przed wzrostem cen na rynku.</li>
      </ul>
      <h3 className="text-xl font-semibold text-pgk-blue mb-2">Wady i ryzyka:</h3>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Utrata premii:</strong> Jeśli nie zdecydujesz się na zakup, tracisz premię za opcję.</li>
        <li><strong>Cena rynkowa:</strong> Jeśli ceny nieruchomości spadną, możesz kupić drożej niż wartość rynkowa.</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Dla sprzedającego (właściciela)</h2>
      <h3 className="text-xl font-semibold text-pgk-blue mb-2">Zalety:</h3>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Dochód z najmu:</strong> Otrzymujesz czynsz w okresie oczekiwania na sprzedaż.</li>
        <li><strong>Premia za opcję:</strong> Dodatkowy dochód, który zatrzymujesz, nawet jeśli sprzedaż nie dojdzie do skutku.</li>
        <li><strong>Łatwiejsza sprzedaż:</strong> Atrakcyjna opcja dla potencjalnych kupujących, co może przyspieszyć sprzedaż.</li>
      </ul>
      <h3 className="text-xl font-semibold text-pgk-blue mb-2">Wady i ryzyka:</h3>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Zablokowanie nieruchomości:</strong> Nieruchomość jest zablokowana na określony czas, co uniemożliwia sprzedaż innym kupującym.</li>
        <li><strong>Cena rynkowa:</strong> Jeśli ceny nieruchomości wzrosną, możesz sprzedać taniej niż wartość rynkowa.</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Implikacje podatkowe i prawne</h2>
      <h3 className="text-xl font-semibold text-pgk-blue mb-2">Dla sprzedającego:</h3>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Podatek od premii:</strong> Premia za opcję zakupu jest opodatkowana jako dochód kapitałowy w momencie jej otrzymania.</li>
        <li><strong>Czynsz:</strong> Czynsz jest opodatkowany jako dochód z najmu.</li>
        <li><strong>Sprzedaż:</strong> Po sprzedaży nieruchomości, należy rozliczyć podatek od zysków kapitałowych.</li>
      </ul>
      <h3 className="text-xl font-semibold text-pgk-blue mb-2">Dla kupującego:</h3>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Podatek od przeniesienia własności (ITP):</strong> Jeśli kupujący zdecyduje się na zakup, będzie musiał zapłacić ITP od ceny zakupu.</li>
        <li><strong>Odliczenia:</strong> Część czynszu zaliczona na poczet ceny zakupu może być odliczona od podstawy opodatkowania ITP.</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Wnioski: Nie podpisuj bez zrozumienia!</h2>
      <p className="text-base leading-relaxed mb-12">Umowa najmu z opcją zakupu to złożony instrument prawny, który wymaga dokładnego zrozumienia wszystkich klauzul i implikacji. Zarówno kupujący, jak i sprzedający powinni zasięgnąć profesjonalnej porady prawnej i podatkowej przed podpisaniem takiej umowy, aby upewnić się, że ich interesy są odpowiednio chronione i uniknąć nieoczekiwanych konsekwencji. Pamiętaj, że każda umowa powinna być dostosowana do indywidualnych potrzeb i okoliczności.</p>
    </section>

    <div className="bg-gray-50 p-6 rounded-lg text-center mb-8">
      <h3 className="text-2xl font-bold text-pgk-blue mb-4">Potrzebujesz pomocy z umową najmu z opcją zakupu?</h3>
      <p className="text-pgk-blue mb-6">Skontaktuj się z Polska Grupa Konsultingowa i skorzystaj z profesjonalnego doradztwa prawnego.</p>
      <a href="/kontakt" className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
        Kontakt
      </a>
    </div>

  </div>
);

export default Post;
