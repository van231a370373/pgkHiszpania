import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Modelo 210: Krok po kroku, jak wypełnić i złożyć deklarację podatkową nierezydenta</h1>

    
    <p className="mt-8 text-xl text-pgk-gray leading-8">Formularz Modelo 210 to kluczowy dokument dla nierezydentów posiadających nieruchomości lub uzyskujących inne dochody w Hiszpanii. Jego prawidłowe i terminowe złożenie jest niezbędne, aby uniknąć problemów z hiszpańskim urzędem skarbowym (Agencia Tributaria). Poniżej znajdziesz praktyczny przewodnik, jak to zrobić.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Krok 1: Zrozumienie, kiedy musisz złożyć Modelo 210</h2>
    <p className="mt-4 text-lg text-pgk-gray">Musisz złożyć ten formularz, jeśli jako nierezydent uzyskujesz dochód w Hiszpanii, w tym:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Dochód z wynajmu nieruchomości:</strong> Rozliczany kwartalnie.</li>
      <li><strong>Dochód z samego posiadania nieruchomości (na własny użytek):</strong> Rozliczany rocznie.</li>
      <li><strong>Dochód ze sprzedaży nieruchomości:</strong> Zyski kapitałowe.</li>
      <li>Inne dochody, np. z odsetek czy dywidend.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Krok 2: Gromadzenie niezbędnych informacji</h2>
    <p className="mt-4 text-lg text-pgk-gray">Zanim przystąpisz do wypełniania, przygotuj następujące dane:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Numer NIE (Número de Identificación de Extranjero):</strong> Twój hiszpański numer identyfikacyjny.</li>
      <li><strong>Dane nieruchomości:</strong> Adres oraz numer referencyjny katastralny (referencia catastral).</li>
      <li><strong>Wartość katastralna (Valor Catastral):</strong> Znajdziesz ją na rachunku za podatek IBI.</li>
      <li><strong>Dane dotyczące dochodu:</strong> Jeśli wynajmujesz, potrzebujesz kwot przychodu brutto oraz zestawienia kosztów, które chcesz odliczyć.</li>
      <li><strong>Dane konta bankowego:</strong> Jeśli podatek do zapłaty ma być pobrany z konta.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Krok 3: Wypełnianie kluczowych pól formularza</h2>
    <p className="mt-4 text-lg text-pgk-gray">Formularz Modelo 210 można wypełnić online na stronie Agencia Tributaria. Najważniejsze sekcje to:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Devengo (Okres rozliczeniowy):</strong> Wpisujesz rok (dla rozliczenia rocznego) lub kwartał (dla najmu).</li>
      <li><strong>Datos del contribuyente (Dane podatnika):</strong> Twoje dane osobowe i numer NIE.</li>
      <li><strong>Renta obtenida (Uzyskany dochód):</strong> Tutaj wpisujesz podstawę opodatkowania. Dla nieruchomości na własny użytek będzie to 1,1% lub 2% wartości katastralnej. Dla najmu – dochód netto.</li>
      <li><strong>Cálculo de la base imponible (Obliczenie podstawy opodatkowania):</strong> System często oblicza to automatycznie po wprowadzeniu danych.</li>
      <li><strong>Liquidación (Rozliczenie):</strong> W tej sekcji pojawi się kwota podatku do zapłaty (19% dla obywateli UE).</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Krok 4: Złożenie i płatność</h2>
    <p className="mt-4 text-lg text-pgk-gray">Po wypełnieniu formularza masz kilka opcji jego złożenia i opłacenia:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Złożenie elektroniczne z certyfikatem cyfrowym:</strong> Najszybsza metoda, wymaga posiadania hiszpańskiego certyfikatu cyfrowego (certificado digital).</li>
      <li><strong>Złożenie z użyciem numeru referencyjnego:</strong> Możesz uzyskać numer referencyjny (pre-declaración) i dokonać płatności w banku.</li>
      <li><strong>Skorzystanie z usług profesjonalnego biura:</strong> Reprezentant podatkowy, taki jak my, może złożyć deklarację w Twoim imieniu, co jest najbezpieczniejszym i najwygodniejszym rozwiązaniem.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Podsumowanie</h2>
    <p className="mt-4 text-lg text-pgk-gray">Wypełnienie Modelo 210 może wydawać się skomplikowane, ale jest to rutynowy obowiązek. Kluczem jest terminowość i dokładność. Jeśli czujesz się niepewnie, warto powierzyć to zadanie specjalistom, aby mieć pewność, że wszystko zostało wykonane zgodnie z przepisami.</p>
  </>
);

export default Post;
