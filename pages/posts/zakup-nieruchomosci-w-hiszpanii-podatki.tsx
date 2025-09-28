import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Zakup nieruchomości w Hiszpanii: Przewodnik po podatkach i opłatach dla Polaków</h1>
    <p className="mt-8 text-xl text-pgk-gray leading-8">Zakup nieruchomości w Hiszpanii, czy to domów, mieszkań, czy innych nieruchomości, to marzenie wielu Polaków. Proces ten wiąże się jednak z koniecznością uiszczenia szeregu podatków i opłat, o których warto wiedzieć z góry, aby dobrze zaplanować budżet. Poniżej przedstawiamy kompleksowy przewodnik po kosztach transakcyjnych.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Podatki przy zakupie – rynek pierwotny vs. wtórny</h2>
    <p className="mt-4 text-lg text-pgk-gray">Rodzaj i wysokość podatków zależą od tego, czy kupujesz nową nieruchomość od dewelopera (rynek pierwotny), czy używaną od poprzedniego właściciela (rynek wtórny).</p>
    <p className="mt-4 text-lg text-pgk-gray"><strong className="text-pgk-blue">1. Rynek pierwotny (nieruchomości nowe):</strong></p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>VAT (IVA):</strong> Główny podatek przy zakupie nowej nieruchomości. Stawka wynosi <strong>10%</strong> ceny zakupu.</li>
      <li><strong>Podatek od czynności cywilnoprawnych (AJD - Actos Jurídicos Documentados):</strong> Dodatkowy podatek, którego stawka zależy od wspólnoty autonomicznej i wynosi zazwyczaj od <strong>1% do 1,5%</strong> ceny zakupu.</li>
    </ul>

    <p className="mt-6 text-lg text-pgk-gray"><strong className="text-pgk-blue">2. Rynek wtórny (nieruchomości używane):</strong></p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Podatek od przeniesienia własności (ITP - Impuesto de Transmisiones Patrimoniales):</strong> Zastępuje VAT i AJD. Jego wysokość również zależy od regionu i wynosi zazwyczaj od <strong>6% do 10%</strong> ceny zakupu.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Inne koszty związane z transakcją</h2>
    <p className="mt-4 text-lg text-pgk-gray">Oprócz głównych podatków, należy liczyć się z dodatkowymi, obowiązkowymi opłatami, które łącznie mogą wynieść ok. 2-3% wartości nieruchomości:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Opłaty notarialne (Notaría):</strong> Koszty sporządzenia aktu notarialnego kupna-sprzedaży. Są regulowane ustawowo i zależą od ceny nieruchomości.</li>
      <li><strong>Opłaty za wpis do rejestru nieruchomości (Registro de la Propiedad):</strong> Koszt zarejestrowania nowego właściciela w oficjalnym rejestrze.</li>
      <li><strong>Koszty obsługi prawnej (Abogado/Gestoría):</strong> Wynagrodzenie dla prawnika lub biura (gestor), które pomaga w przeprowadzeniu transakcji, weryfikacji dokumentów i załatwieniu formalności. Jest to wydatek opcjonalny, ale wysoce zalecany.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Całkowity koszt zakupu – co warto zapamiętać?</h2>
    <p className="mt-4 text-lg text-pgk-gray">Planując budżet na zakup nieruchomości w Hiszpanii, należy przyjąć, że całkowite koszty transakcyjne (podatki + opłaty) wyniosą orientacyjnie:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Ok. 12-14%</strong> ceny zakupu dla nieruchomości z rynku pierwotnego.</li>
      <li><strong>Ok. 8-12%</strong> ceny zakupu dla nieruchomości z rynku wtórnego.</li>
    </ul>

    <h3 className="mt-8 text-2xl font-bold text-pgk-blue">Przykład: Całkowity koszt zakupu nieruchomości</h3>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Sytuacja:</strong> Pan Adam kupuje mieszkanie z rynku wtórnego w Walencji za 250 000 €.
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Problem:</strong> Ile wyniosą całkowite koszty zakupu?
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Rozwiązanie:</strong>
    </p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>ITP (10% w Walencji): 25 000 €</li>
      <li>Opłaty notarialne i rejestracyjne (ok. 2%): 5 000 €</li>
      <li>Koszty prawne (opcjonalnie, np. 1%): 2 500 €</li>
      <li><strong>Całkowity koszt zakupu:</strong> 250 000 € (cena nieruchomości) + 25 000 € (ITP) + 5 000 € (opłaty) + 2 500 € (prawnik) = <strong>282 500 €</strong></li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Podsumowanie</h2>
    <p className="mt-4 text-lg text-pgk-gray">Zakup nieruchomości w Hiszpanii to nie tylko cena samej nieruchomości. Kluczowe jest uwzględnienie dodatkowych podatków (VAT/ITP) oraz opłat notarialnych i rejestracyjnych. Dokładne oszacowanie tych kosztów na wczesnym etapie pozwoli uniknąć nieprzyjemnych niespodzianek i cieszyć się nowym nabytkiem bez stresu.</p>
  </>
);

export default Post;
