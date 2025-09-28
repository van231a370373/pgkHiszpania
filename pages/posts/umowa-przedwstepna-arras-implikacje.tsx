import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Nie podpisuj umowy przedwstępnej (arras) bez przeczytania tego! Implikacje prawne i podatkowe w Hiszpanii</h1>

    
    <p className="mt-8 text-xl text-pgk-gray leading-8">Umowa przedwstępna, znana w Hiszpanii jako "contrato de arras", jest kluczowym dokumentem w procesie zakupu nieruchomości. Choć wydaje się być prostym zabezpieczeniem transakcji, jej niewłaściwe zrozumienie lub zignorowanie pewnych klauzul może prowadzić do poważnych konsekwencji prawnych i finansowych. Zanim złożysz swój podpis, upewnij się, że wiesz, co on oznacza.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Czym jest "Contrato de Arras"?</h2>
    <p className="mt-4 text-lg text-pgk-gray">"Contrato de arras" to umowa prywatna, którą kupujący i sprzedający podpisują przed finalizacją transakcji kupna-sprzedaży nieruchomości. Służy ona jako zabezpieczenie dla obu stron i zazwyczaj wiąże się z wpłatą przez kupującego określonej kwoty pieniędzy (arras) na rzecz sprzedającego.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Rodzaje umów "Arras" i ich konsekwencje</h2>
    <p className="mt-4 text-lg text-pgk-gray">Wyróżniamy trzy główne typy umów arras, a każdy z nich ma inne konsekwencje w przypadku niewykonania umowy:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong className="text-pgk-blue">Arras Confirmatorias:</strong> Potwierdzają zawarcie umowy i stanowią część ceny zakupu. Jeśli jedna ze stron nie wywiąże się z umowy, druga strona może żądać jej wykonania lub rozwiązania umowy z odszkodowaniem za poniesione straty.</li>
      <li><strong className="text-pgk-blue">Arras Penales:</strong> Działają jako klauzula karna. Jeśli kupujący nie wywiąże się z umowy, traci wpłaconą kwotę. Jeśli sprzedający nie wywiąże się, musi zwrócić podwójną kwotę. Dodatkowo, strona poszkodowana może żądać wykonania umowy.</li>
      <li><strong className="text-pgk-blue">Arras Penitenciales (lub de Desistimiento):</strong> Najczęściej spotykane. Pozwalają obu stronom na odstąpienie od umowy. Jeśli kupujący odstąpi, traci wpłaconą kwotę. Jeśli sprzedający odstąpi, musi zwrócić kupującemu podwójną kwotę. W tym przypadku nie można żądać wykonania umowy.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Kluczowe elementy, na które należy zwrócić uwagę</h2>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong className="text-pgk-blue">Rodzaj umowy arras:</strong> Upewnij się, że wiesz, który typ umowy podpisujesz i jakie są jego konsekwencje.</li>
      <li><strong className="text-pgk-blue">Dokładny opis nieruchomości:</strong> Adres, dane rejestrowe, powierzchnia, stan prawny.</li>
      <li><strong className="text-pgk-blue">Cena zakupu i sposób płatności:</strong> Jasno określona cena i harmonogram płatności.</li>
      <li><strong className="text-pgk-blue">Termin podpisania aktu notarialnego:</strong> Konkretna data lub warunki, po spełnieniu których akt zostanie podpisany.</li>
      <li><strong className="text-pgk-blue">Obciążenia nieruchomości:</strong> Upewnij się, że nieruchomość jest wolna od długów, hipotek i innych obciążeń.</li>
      <li><strong className="text-pgk-blue">Warunki zawieszające:</strong> Klauzule, które pozwalają na odstąpienie od umowy bez utraty arras, jeśli nie spełnią się określone warunki (np. uzyskanie kredytu hipotecznego, uzyskanie pozwolenia na budowę).</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Implikacje podatkowe</h2>
    <p className="mt-4 text-lg text-pgk-gray">Kwota wpłacona jako arras jest zazwyczaj traktowana jako zaliczka na poczet ceny zakupu i może mieć wpływ na podstawę opodatkowania podatku od przeniesienia własności (ITP) dla kupującego. W przypadku odstąpienia od umowy, konsekwencje podatkowe mogą być różne w zależności od rodzaju umowy arras i statusu stron.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Wnioski: Nie ryzykuj, skonsultuj się!</h2>
    <p className="mt-4 text-lg text-pgk-gray">Podpisanie umowy arras to poważny krok w procesie zakupu nieruchomości w Hiszpanii. Niewłaściwie sporządzona lub niezrozumiana umowa może prowadzić do utraty znacznych środków finansowych lub konieczności dochodzenia swoich praw w sądzie. Zawsze, ale to zawsze, zaleca się zasięgnięcie profesjonalnej porady prawnej przed podpisaniem jakiejkolwiek umowy przedwstępnej. Prawnik pomoże Ci zrozumieć wszystkie klauzule, zabezpieczyć Twoje interesy i upewnić się, że umowa jest zgodna z obowiązującym prawem.</p>
  </>
);

export default Post;
