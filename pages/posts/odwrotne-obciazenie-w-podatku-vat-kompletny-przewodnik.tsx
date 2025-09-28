import React from 'react';

const Post = () => (
  <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
    <header className="text-center mb-8">
      <h1 className="text-4xl font-bold text-pgk-blue">Odwrotne Obciążenie w Podatku VAT: Kompletny Przewodnik</h1>
      <p className="text-lg text-gray-600 mt-2">Odwrotne obciążenie to specjalna zasada w przepisach dotyczących VAT</p>
    </header>

    <section className="mb-8">
      <p className="text-pgk-blue text-xl leading-8 mb-8">Odwrotne obciążenie to specjalna zasada w przepisach dotyczących VAT, która zmienia podmiot zobowiązany do deklarowania i wpłacania podatku. Choć może brzmieć skomplikowanie, jest to kluczowy mechanizm w niektórych sektorach, takich jak budownictwo, lub w transakcjach z firmami niezarejestrowanymi w Hiszpanii. W tym przewodniku wyjaśniamy wszystko, co musisz wiedzieć.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Czym dokładnie jest Odwrotne Obciążenie?</h2>
      <p className="text-base leading-relaxed mb-4">W normalnej operacji firma sprzedająca produkt lub świadcząca usługę wystawia fakturę z VAT, a następnie wpłaca ten VAT do Urzędu Skarbowego. W przypadku odwrotnego obciążenia, ten obowiązek jest odwrócony: sprzedawca wystawia fakturę BEZ VAT, a klient (pod warunkiem, że jest przedsiębiorcą lub profesjonalistą) jest odpowiedzialny za samodzielne rozliczenie podatku.</p>
      <p className="text-base leading-relaxed mb-6">W praktyce, klient oblicza kwotę VAT, deklaruje ją jako VAT należny (samonaliczenie) i w tej samej deklaracji odlicza ją jako VAT naliczony. Efekt dla płynności finansowej jest zazwyczaj neutralny, ponieważ kwota jest kompensowana, ale kluczowe jest prawidłowe jej zadeklarowanie.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Kiedy ma zastosowanie? Najczęstsze przypadki</h2>
      <p className="text-base leading-relaxed mb-4">Zgodnie z artykułem 84 ustawy o VAT, odwrotne obciążenie ma zastosowanie, między innymi, w następujących przypadkach:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Usługi budowlane w sektorze budowlanym:</strong> W umowach o budowę lub remont budynków, między deweloperem a wykonawcą.</li>
        <li><strong>Dostawy nieruchomości ze zrzeczeniem się zwolnienia:</strong> W sprzedaży nieruchomości z rynku wtórnego (które byłyby zwolnione), gdy zrzeka się tego zwolnienia.</li>
        <li><strong>Sprzedaż materiałów odzyskowych:</strong> Takich jak złom, papier, karton czy szkło. Ostatnio dodano tworzywa sztuczne i tekstylia.</li>
        <li><strong>Sprzedaż urządzeń elektronicznych:</strong> W sprzedaży telefonów komórkowych, laptopów lub tabletów, jeśli kupujący jest odsprzedawcą lub faktura przekracza 10 000 €.</li>
        <li><strong>Transakcje z firmami niezarejestrowanymi w Hiszpanii:</strong> Gdy dostawca usługi nie ma siedziby na terytorium Hiszpanii.</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Obowiązki stron</h2>
      <p className="text-base leading-relaxed mb-4"><strong>Dla wystawiającego fakturę (sprzedawcy):</strong></p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li>Wystawić fakturę bez VAT.</li>
        <li>Zawrzeć specjalną adnotację: "Operacja z odwrotnym obciążeniem zgodnie z art. 84.Ust.2º ustawy 37/1992".</li>
      </ul>
      <p className="text-base leading-relaxed mb-4"><strong>Dla odbiorcy faktury (klienta):</strong></p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li>Zarejestrować fakturę i obliczyć odpowiednią kwotę VAT.</li>
        <li>Zadeklarować operację w Modelu 303 VAT, zarówno w polach VAT należnego (samonaliczenie), jak i VAT naliczonego (do odliczenia).</li>
        <li>Poinformować o tych operacjach w rocznym podsumowaniu (Model 390).</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Praktyczny przykład w budownictwie</h2>
      <p className="text-base leading-relaxed mb-6">Deweloper zatrudnia firmę budowlaną. Firma budowlana z kolei podzleca prace elektrykowi. Elektryk wystawia fakturę firmie budowlanej bez VAT (z odwrotnym obciążeniem). Firma budowlana robi to samo z deweloperem. Zarówno firma budowlana, jak i deweloper będą musieli samodzielnie rozliczyć VAT w swoich deklaracjach.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Wniosek</h2>
      <p className="text-base leading-relaxed mb-12">Odwrotne obciążenie jest kluczową figurą w zapobieganiu oszustwom podatkowym w niektórych sektorach. Jeśli Twoja firma uczestniczy w tego typu operacjach, kluczowe jest zrozumienie Twoich obowiązków w zakresie fakturowania i deklarowania, aby uniknąć sankcji ze strony Urzędu Skarbowego. Jeśli masz wątpliwości, jak zastosować ten mechanizm, nasz zespół ekspertów może Ci pomóc.</p>
    </section>

    <div className="bg-gray-50 p-6 rounded-lg text-center mb-8">
      <h3 className="text-2xl font-bold text-pgk-blue mb-4">Potrzebujesz pomocy z VAT?</h3>
      <p className="text-pgk-blue mb-6">Skontaktuj się z Polska Grupa Konsultingowa i skorzystaj z profesjonalnego doradztwa podatkowego.</p>
      <a href="/kontakt" className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
        Kontakt
      </a>
    </div>

  </div>
);

export default Post;
