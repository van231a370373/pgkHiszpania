import React from 'react';

const Post = () => (
  <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl text-center mb-8">
      IBI, czyli podatek od nieruchomości w Hiszpanii: Jak go obliczyć i zapłacić?
    </h1>

    <p className="text-pgk-blue text-xl leading-8 mb-8">
      Każdy właściciel nieruchomości w Hiszpanii, niezależnie od tego, czy jest rezydentem, czy nie, jest zobowiązany do płacenia rocznego podatku od nieruchomości, znanego jako IBI (Impuesto sobre Bienes Inmuebles). Jest to podatek lokalny, zarządzany przez urząd miasta (ayuntamiento).
    </p>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Jak obliczany jest podatek IBI?</h2>
      <p className="text-base leading-relaxed mb-4">Podstawą do obliczenia IBI jest <strong>wartość katastralna (valor catastral)</strong> Twojej nieruchomości. Wartość ta jest ustalana przez urząd i zazwyczaj jest znacznie niższa od wartości rynkowej. Można ją znaleźć na rocznym rachunku za IBI lub uzyskać w urzędzie miasta.</p>
      <p className="text-base leading-relaxed mb-4"><strong>Wzór na obliczenie:</strong> IBI = Wartość katastralna × Stawka podatkowa</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Kto i kiedy płaci IBI?</h2>
      <p className="text-base leading-relaxed mb-4">Obowiązek zapłaty podatku IBI spoczywa na osobie, która jest właścicielem nieruchomości na dzień <strong>1 stycznia</strong> danego roku. Nawet jeśli sprzedasz nieruchomość w ciągu roku, to Ty jesteś zobowiązany do uregulowania płatności za cały rok.</p>

      <p className="text-base leading-relaxed mb-4">Jeśli jesteś właścicielem nieruchomości w Hiszpanii, musisz pamiętać o:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li>Złóż deklarację w urzędzie miasta (okresowo będą przesyłane powiadomienia)</li>
        <li>Termin płatności: zazwyczaj od lipca do listopada danego roku</li>
        <li>Opóźnienia płatności generują odsetki</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Jak zapłacić podatek IBI?</h2>
      <p className="text-base leading-relaxed mb-4">Istnieje kilka sposobów na uregulowanie płatności:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Przez internet:</strong> Portale urzędów miast umożliwiają płatność online</li>
        <li><strong>Przez bank:</strong> Większość banków hiszpańskich umożliwia opłacanie podatków</li>
        <li><strong>Osobiście:</strong> W urzędzie miasta lub punktach odbioru</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Przykładowe stawki podatku IBI</h2>
      <p className="text-base leading-relaxed">W Hiszpanii stawki podatku IBI różnią się w zależności od wspólnoty autonomicznej i typu nieruchomości. Przykładowe stawki:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li>Madrzyt: 0.4-0.7% wartości katastralnej</li>
        <li>Barcelona: 0.40-1.10% wartości katastralnej</li>
        <li>Wyspy Kanaryjskie: 0.3-0.7% wartości katastralnej</li>
        <li>Kost Region: 0.4-0.8% wartości katastralnej</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Podsumowanie</h2>
      <p className="text-base leading-relaxed mb-12">IBI to coroczny, obowiązkowy podatek dla każdego właściciela nieruchomości w Hiszpanii. Jego wysokość zależy od wartości katastralnej i lokalnych stawek. Pamiętaj, aby co roku sprawdzać terminy płatności w swoim urzędzie miasta i regulować należność na czas.</p>
    </section>

    <div className="bg-gray-50 p-6 rounded-lg text-center mb-8">
      <h3 className="text-2xl font-bold text-pgk-blue mb-4">Potrzebujesz pomocy z podatkiem IBI?</h3>
      <p className="text-pgk-blue mb-6">Skontaktuj się z Polska Grupa Konsultingowa i otrzymaj fachowe doradztwo podatkowe.</p>
      <a href="/kontakt" className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
        Kontakt
      </a>
    </div>

  </div>
);

export default Post;
