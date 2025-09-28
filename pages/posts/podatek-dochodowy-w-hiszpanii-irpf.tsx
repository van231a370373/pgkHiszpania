import React from 'react';

const Post = () => (
  <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
    <header className="text-center mb-8">
      <h1 className="text-4xl font-bold text-pgk-blue">Podatek dochodowy w Hiszpanii (IRPF) dla rezydentów: Progi podatkowe i ulgi</h1>
      <p className="text-lg text-gray-600 mt-2">Progi podatkowe i ulgi do declarar IRPF</p>
    </header>

    <section className="mb-8">
      <p className="text-pgk-blue text-xl leading-8 mb-8">Jeśli jesteś rezydentem podatkowym w Hiszpanii, Twoim głównym obowiązkiem jest roczne rozliczenie podatku dochodowego od osób fizycznych, czyli IRPF (Impuesto sobre la Renta de las Personas Físicas). System ten jest progresywny, co oznacza, że im więcej zarabiasz, tym wyższą stawkę podatku płacisz.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Progi podatkowe IRPF w Hiszpanii</h2>
      <p className="text-base leading-relaxed mb-4">Hiszpańska skala podatkowa jest podzielona na kilka progów dochodowych. Poniżej przedstawiamy stawki obowiązujące na poziomie krajowym. Pamiętaj, że każda wspólnota autonomiczna (Comunidad Autónoma) może stosować własne, nieznacznie różniące się stawki.</p>
      <p className="text-base leading-relaxed mb-4">Stawki podatkowe (państwowe) na rok 2024:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-4">
        <li>Do 12 450 €: <strong>19%</strong></li>
        <li>Od 12 450 € do 20 200 €: <strong>24%</strong></li>
        <li>Od 20 200 € do 35 200 €: <strong>30%</strong></li>
        <li>Od 35 200 € do 60 000 €: <strong>37%</strong></li>
        <li>Od 60 000 € do 300 000 €: <strong>45%</strong></li>
        <li>Powyżej 300 000 €: <strong>47%</strong></li>
      </ul>
      <p className="text-base leading-relaxed mb-6">Ważne jest, aby zrozumieć, że stawki te stosuje się progresywnie – każda kolejna stawka dotyczy tylko nadwyżki dochodu ponad poprzedni próg.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Najważniejsze ulgi i odliczenia</h2>
      <p className="text-base leading-relaxed mb-4">Hiszpański system podatkowy przewiduje szereg ulg, które mogą obniżyć Twój należny podatek. Do najpopularniejszych należą:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>Kwota wolna od podatku (Mínimo personal y familiar):</strong> Jej podstawowa wysokość to 5 550 €, ale wzrasta w zależności od wieku podatnika oraz posiadania na utrzymaniu dzieci lub rodziców.</li>
        <li><strong>Ulga na dzieci:</strong> Możliwość odliczenia określonych kwot na każde dziecko pozostające na utrzymaniu.</li>
        <li><strong>Ulga na wynajem mieszkania:</strong> Dla osób o niższych dochodach, które wynajmują swoje główne miejsce zamieszkania.</li>
        <li><strong>Ulga na zakup głównego miejsca zamieszkania:</strong> Dotyczy już tylko osób, które nabyły nieruchomość i rozpoczęły jej finansowanie przed 1 stycznia 2013 roku.</li>
        <li><strong>Składki na ubezpieczenie społeczne:</strong> Zapłacone składki (Seguridad Social) są kosztem uzyskania przychodu i obniżają podstawę opodatkowania.</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Termin rozliczenia</h2>
      <p className="text-base leading-relaxed mb-6">Kampania składania rocznych zeznań podatkowych (Declaración de la Renta) za poprzedni rok zazwyczaj rozpoczyna się w kwietniu i kończy 30 czerwca roku następnego.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Fuente Oficial y Documentación</h2>
      <p className="text-base leading-relaxed mb-4">Para obtener información detallada y oficial, siempre es recomendable consultar directamente la fuente. La Agencia Tributaria publica anualmente un completo manual de ayuda.
        <a href="https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-practico-renta-patrimonio-2023.html" target="_blank" rel="noopener noreferrer" className="text-pgk-blue hover:underline">Puedes consultar aquí el Manual práctico de Renta 2023</a>.
      </p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Podsumowanie</h2>
      <p className="text-base leading-relaxed mb-12">Rozliczenie IRPF jako rezydent w Hiszpanii wymaga znajomości obowiązujących progów podatkowych oraz dostępnych ulg. System jest złożony, ale daje możliwości optymalizacji podatkowej. Jeśli potrzebujesz pomocy w przygotowaniu rocznego zeznania podatkowego i maksymalnym wykorzystaniu dostępnych odliczeń, jesteśmy do Twojej dyspozycji.</p>
    </section>

    <div className="bg-gray-50 p-6 rounded-lg text-center mb-8">
      <h3 className="text-2xl font-bold text-pgk-blue mb-4">Potrzebujesz pomocy z rozliczeniem IRPF?</h3>
      <p className="text-pgk-blue mb-6">Skontaktuj się z Polska Grupa Konsultingowa i skorzystaj z profesjonalnego doradztwa podatkowego.</p>
      <a href="/kontakt" className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
        Kontakt
      </a>
    </div>

  </div>
);

export default Post;
