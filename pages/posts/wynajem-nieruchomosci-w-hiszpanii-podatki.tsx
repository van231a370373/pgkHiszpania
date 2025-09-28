import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Wynajem nieruchomości w Hiszpanii jako nierezydent: Jakie podatki musisz zapłacić?</h1>
    <p className="mt-8 text-xl text-pgk-gray leading-8">Wynajem nieruchomości w Hiszpanii, czy to domów, mieszkań, czy innych nieruchomości, to popularna forma inwestycji, również wśród Polaków. Jeśli jesteś nierezydentem podatkowym, musisz pamiętać o specyficznych obowiązkach związanych z rozliczaniem dochodów z najmu. Wszystkie te dochody podlegają opodatkowaniu w Hiszpanii.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Podatek IRNR od dochodów z najmu</h2>
    <p className="mt-4 text-lg text-pgk-gray">Głównym podatkiem, który musisz rozliczyć, jest podatek dochodowy od nierezydentów (IRNR). Kluczowe zasady to:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Stawka podatku:</strong> Dla obywateli Unii Europejskiej, Islandii i Norwegii stawka wynosi <strong>19%</strong>. Dla pozostałych osób – 24%.</li>
      <li><strong>Podstawa opodatkowania:</strong> Podatek naliczany jest od dochodu netto.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Jak obliczyć dochód netto? Możliwość odliczania kosztów</h2>
    <p className="mt-4 text-lg text-pgk-gray">Jako obywatel UE masz prawo do pomniejszenia przychodu brutto z najmu o koszty związane z utrzymaniem i zarządzaniem nieruchomością. Dzięki temu płacisz podatek tylko od realnego zysku. Do kosztów, które możesz odliczyć, należą między innymi:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Odsetki od kredytu hipotecznego</strong> zaciągniętego na zakup nieruchomości.</li>
      <li><strong>Podatek IBI</strong> oraz inne opłaty lokalne (np. za wywóz śmieci).</li>
      <li><strong>Opłaty za wspólnotę mieszkaniową</strong> (comunidad de propietarios).</li>
      <li><strong>Koszty remontów i konserwacji</strong> (np. malowanie, naprawy instalacji).</li>
      <li><strong>Amortyzacja nieruchomości:</strong> Zazwyczaj 3% od wartości konstrukcji (bez wartości gruntu).</li>
      <li><strong>Koszty ubezpieczenia</strong> nieruchomości.</li>
      <li><strong>Opłaty za media</strong> (prąd, woda, gaz), jeśli pokrywasz je Ty, a nie najemca.</li>
      <li><strong>Koszty zarządzania najmem</strong> przez agencję.</li>
    </ul>
    <p className="mt-4 text-lg text-pgk-gray">Ważne jest, aby wszystkie koszty były odpowiednio udokumentowane fakturami.</p>

    <h3 className="mt-8 text-2xl font-bold text-pgk-blue">Przykład: Obliczanie podatku IRNR od najmu</h3>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Sytuacja:</strong> Pani Anna, nierezydent, wynajmuje mieszkanie w Hiszpanii za 1 000 € miesięcznie.
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Koszty miesięczne:</strong>
    </p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>Kredyt hipoteczny (odsetki): 200 €</li>
      <li>IBI: 50 €</li>
      <li>Wspólnota: 100 €</li>
      <li>Amortyzacja: 50 €</li>
    </ul>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Problem:</strong> Jak obliczyć podatek IRNR?
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Rozwiązanie:</strong>
    </p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>Przychód roczny: 1 000 € * 12 = 12 000 €</li>
      <li>Koszty roczne: (200 + 50 + 100 + 50) * 12 = 400 * 12 = 4 800 €</li>
      <li>Dochód netto: 12 000 € - 4 800 € = 7 200 €</li>
      <li>Podatek IRNR (19%): 7 200 € * 0.19 = 1 368 € rocznie</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Terminy i sposób rozliczenia – Modelo 210</h2>
    <p className="mt-4 text-lg text-pgk-gray">Dochody z najmu jako nierezydent musisz deklarować <strong>kwartalnie</strong> za pomocą formularza Modelo 210.</p>
    <p className="mt-4 text-lg text-pgk-gray">Terminy na złożenie deklaracji i zapłatę podatku za poszczególne kwartały upływają:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>Za I kwartał (styczeń-marzec): <strong>do 20 kwietnia</strong></li>
      <li>Za II kwartał (kwiecień-czerwiec): <strong>do 20 lipca</strong></li>
      <li>Za III kwartał (lipiec-wrzesień): <strong>do 20 października</strong></li>
      <li>Za IV kwartał (październik-grudzień): <strong>do 20 stycznia</strong> następnego roku</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Podsumowanie</h2>
    <p className="mt-4 text-lg text-pgk-gray">Rozliczanie dochodów z najmu w Hiszpanii przez nierezydenta wymaga dyscypliny i znajomości przepisów. Pamiętaj o kwartalnych deklaracjach na formularzu Modelo 210 oraz o możliwości odliczania kosztów, co znacząco obniża podstawę opodatkowania. Prawidłowe prowadzenie dokumentacji kosztowej jest kluczowe dla bezpiecznego i optymalnego rozliczenia z hiszpańskim fiskusem.</p>
  </>
);

export default Post;
