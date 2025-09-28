import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Sprzedaż nieruchomości w Hiszpanii: Jak rozliczyć podatek od zysków kapitałowych?</h1>

    
    <p className="mt-8 text-xl text-pgk-gray leading-8">Sprzedaż nieruchomości w Hiszpanii, czy to domów, mieszkań, czy innych nieruchomości, wiąże się z obowiązkiem zapłaty podatku od zysków kapitałowych (ganancia patrimonial). Jest to podatek od różnicy między ceną sprzedaży a ceną nabycia nieruchomości. Zasady jego rozliczania różnią się w zależności od statusu rezydencji.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Jak obliczyć zysk kapitałowy?</h2>
    <p className="mt-4 text-lg text-pgk-gray">Zysk kapitałowy to fundamentalnie:</p>
    <p className="mt-4 text-lg text-pgk-gray font-semibold">Wartość sprzedaży - Wartość nabycia = Zysk podlegający opodatkowaniu</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Wartość sprzedaży:</strong> To cena, za którą sprzedałeś nieruchomość, pomniejszona o koszty związane ze sprzedażą (np. prowizja agencji nieruchomości, opłaty notarialne).</li>
      <li><strong>Wartość nabycia:</strong> To cena, za którą kupiłeś nieruchomość, powiększona o koszty związane z zakupem (np. zapłacone podatki, koszty notarialne, koszty remontów i modernizacji).</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Stawki podatkowe dla nierezydentów</h2>
    <p className="mt-4 text-lg text-pgk-gray">Jeśli jesteś nierezydentem podatkowym w Hiszpanii, ale obywatelem kraju Unii Europejskiej (w tym Polski), obowiązuje Cię stała stawka podatku od zysków kapitałowych w wysokości <strong>19%</strong>.</p>
    <p className="mt-4 text-lg text-pgk-gray">Podatek ten deklaruje się za pomocą formularza Modelo 210 w ciągu 4 miesięcy od daty sprzedaży.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Mechanizm zatrzymania 3% (Retención)</h2>
    <p className="mt-4 text-lg text-pgk-gray">To bardzo ważny mechanizm dotyczący nierezydentów. W momencie sprzedaży, kupujący ma obowiązek zatrzymać <strong>3% ceny sprzedaży</strong> i wpłacić tę kwotę do hiszpańskiego urzędu skarbowego (Agencia Tributaria) w Twoim imieniu. Jest to forma zaliczki na poczet Twojego podatku od zysku kapitałowego.</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>Jeśli obliczony podatek od zysku jest wyższy niż 3% zatrzymanej kwoty, będziesz musiał dopłacić różnicę.</li>
      <li>Jeśli podatek jest niższy, możesz ubiegać się o zwrot nadpłaty.</li>
      <li>Jeśli sprzedałeś nieruchomość ze stratą, możesz ubiegać się o zwrot całej zatrzymanej kwoty 3%.</li>
    </ul>

    <h3 className="mt-8 text-2xl font-bold text-pgk-blue">Przykład: Sprzedaż nieruchomości przez nierezydenta</h3>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Sytuacja:</strong> Pan Jan, nierezydent podatkowy w Hiszpanii, sprzedaje mieszkanie w Torrevieja za 200 000 €. Nieruchomość nabył za 150 000 €.
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Problem:</strong> Kupujący, zgodnie z przepisami, zatrzymuje 3% ceny sprzedaży (6 000 €) i wpłaca tę kwotę do hiszpańskiego urzędu skarbowego w imieniu Pana Jana.
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Rozwiązanie:</strong> Zysk kapitałowy Pana Jana wynosi 50 000 € (200 000 € - 150 000 €). Podatek od tego zysku, przy stawce 19% dla nierezydentów, to 9 500 €. Ponieważ zatrzymana kwota wynosiła 6 000 €, Pan Jan będzie musiał dopłacić 3 500 € (9 500 € - 6 000 €). Gdyby Pan Jan sprzedał nieruchomość ze stratą, mógłby ubiegać się o zwrot całej zatrzymanej kwoty 6 000 €.
    </p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Stawki podatkowe dla rezydentów</h2>
    <p className="mt-4 text-lg text-pgk-gray">Rezydenci podatkowi w Hiszpanii rozliczają zyski kapitałowe w ramach rocznej deklaracji IRPF, stosując progresywną skalę podatkową dla dochodów z oszczędności:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>Do 6 000 € zysku: <strong>19%</strong></li>
      <li>Od 6 000 € do 50 000 € zysku: <strong>21%</strong></li>
      <li>Powyżej 50 000 € zysku: <strong>23%</strong></li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Zwolnienia z podatku dla rezydentów</h2>
    <p className="mt-4 text-lg text-pgk-gray">Rezydenci mogą skorzystać z ważnych zwolnień:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Zwolnienie dla osób powyżej 65. roku życia:</strong> Jeśli sprzedajesz swoje główne miejsce zamieszkania (vivienda habitual), jesteś w pełni zwolniony z podatku.</li>
      <li><strong>Zwolnienie z tytułu reinwestycji:</strong> Jeśli w ciągu dwóch lat od sprzedaży przeznaczysz cały uzyskany zysk na zakup nowej nieruchomości, która będzie Twoim głównym miejscem zamieszkania, również jesteś zwolniony z podatku.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Podsumowanie</h2>
    <p className="mt-4 text-lg text-pgk-gray">Podatek od zysków kapitałowych jest nieuniknionym elementem sprzedaży nieruchomości w Hiszpanii. Dla nierezydentów kluczowy jest mechanizm zatrzymania 3% i stała stawka 19%. Rezydenci z kolei mają możliwość skorzystania z atrakcyjnych zwolnień, jeśli sprzedają swoje główne miejsce zamieszkania. Dokładne obliczenie wartości nabycia i sprzedaży jest kluczowe dla prawidłowego rozliczenia.</p>
  </>
);

export default Post;
