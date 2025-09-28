import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Zakup Nieruchomości przez Firmę w Hiszpanii: Zalety, VAT vs. ITP</h1>

    
    <p className="mt-8 text-xl text-pgk-gray leading-8">Nabycie nieruchomości w Hiszpanii, czy to domów, mieszkań, czy innych nieruchomości, to duża decyzja, ale zrobienie tego jako osoba prywatna lub poprzez spółkę ma bardzo różne konsekwencje podatkowe. Dla inwestora, zakup przez firmę jest zazwyczaj najinteligentniejszą opcją. W tym przewodniku przedstawiamy zalety i kluczowy wybór między płaceniem VAT a ITP.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Główne Zalety Zakupu przez Spółkę</h2>
    <p className="mt-4 text-lg text-pgk-gray">Wykorzystanie struktury korporacyjnej do inwestycji w nieruchomości oferuje znaczące korzyści:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong className="text-pgk-blue">Odliczenie kosztów:</strong> Spółka może odliczyć wszystkie koszty związane z eksploatacją nieruchomości (odsetki od kredytu hipotecznego, IBI, naprawy, ubezpieczenia itp.) w podatku dochodowym od osób prawnych.</li>
      <li><strong className="text-pgk-blue">Amortyzacja:</strong> Wartość budowy nieruchomości może być amortyzowana rocznie, zmniejszając podstawę opodatkowania.</li>
      <li><strong className="text-pgk-blue">Odliczenie VAT:</strong> Jak zobaczymy, jeśli zakup podlega VAT, firma może go w pełni odliczyć, co jest niemożliwe dla osoby prywatnej.</li>
      <li><strong className="text-pgk-blue">Ochrona majątku:</strong> Nieruchomość należy do spółki, a nie do wspólników, chroniąc ich osobisty majątek przed ewentualnymi długami.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Wielka Wątpliwość: VAT czy ITP?</h2>
    <p className="mt-4 text-lg text-pgk-gray">Te dwa podatki są niekompatybilne. Wiedza o tym, który z nich ma zastosowanie, jest kluczowa, ponieważ traktowanie podatkowe jest radykalnie różne.</p>

    <h3 className="mt-8 text-2xl font-bold text-pgk-blue">Kiedy płaci się VAT (Podatek od Wartości Dodanej)</h3>
    <p className="mt-4 text-lg text-pgk-gray">Zakup nieruchomości podlega VAT, gdy sprzedawca jest przedsiębiorcą lub profesjonalistą i jest to <strong className="text-pgk-blue">pierwsze dostarczenie budynku (nowa budowa)</strong>. Na przykład, zakup nowego mieszkania bezpośrednio od dewelopera.</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Stawki VAT:</strong> 10% dla mieszkań, 21% dla lokali użytkowych i gruntów.</li>
      <li><strong>Zaleta dla firm:</strong> Jeśli firma będzie wykorzystywać nieruchomość do działalności podlegającej VAT (np. wynajem biur), <strong className="text-pgk-blue">może odliczyć 100% naliczonego VAT</strong>. To znacznie zmniejsza koszt inwestycji.</li>
    </ul>

    <h3 className="mt-8 text-2xl font-bold text-pgk-blue">Kiedy płaci się ITP (Podatek od Przeniesienia Praw Majątkowych)</h3>
    <p className="mt-4 text-lg text-pgk-gray">Zakup podlega ITP, gdy jest to <strong className="text-pgk-blue">drugie lub kolejne dostarczenie (rynek wtórny)</strong>, lub gdy sprzedawca jest osobą prywatną.</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Stawki ITP:</strong> Różnią się w zależności od wspólnoty autonomicznej, ale zazwyczaj wynoszą od 6% do 10%.</li>
      <li><strong>Wada dla firm:</strong> ITP <strong className="text-pgk-blue">nie podlega odliczeniu</strong>. Jest to traktowane jako większy koszt nabycia nieruchomości, co pogarsza rentowność operacji.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Zrzeczenie się Zwolnienia z VAT: Kluczowa Strategia</h2>
    <p className="mt-4 text-lg text-pgk-gray">Tutaj leży jedna z największych zalet dla firm. Przy zakupie nieruchomości z rynku wtórnego (lokalu, biura), gdzie zarówno sprzedawca, jak i kupujący są przedsiębiorcami, można <strong className="text-pgk-blue">zrzec się zwolnienia z VAT</strong>.</p>
    <p className="mt-4 text-lg text-pgk-gray">Oznacza to, że dobrowolnie strony zgadzają się, aby transakcja była opodatkowana VAT zamiast ITP. Dlaczego? Ponieważ w ten sposób kupujący <strong className="text-pgk-blue">może odliczyć ten VAT</strong>, unikając martwego kosztu, jakim byłby ITP. W tym celu, kupujący musi mieć prawo do odliczenia VAT, a zrzeczenie się musi być zawarte w akcie notarialnym.</p>

    <h3 className="mt-8 text-2xl font-bold text-pgk-blue">Przykład: Zrzeczenie się zwolnienia z VAT przy zakupie biura</h3>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Sytuacja:</strong> Firma "Inwestycje PL" chce kupić biuro w Barcelonie za 500 000 € od innej firmy.
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Problem:</strong> Standardowo transakcja podlegałaby ITP (np. 10% w Katalonii), co oznaczałoby 50 000 € nieodliczalnego kosztu para "Inwestycje PL".
    </p>
    <p className="mt-4 text-lg text-pgk-gray">
      <strong>Rozwiązanie:</strong> Obie firmy zgadzają się na zrzeczenie się zwolnienia z VAT. Transakcja podlega VAT (21%), czyli 105 000 €. Sin embargo, "Inwestycje PL" puede deducir este IVA en su totalidad, lo que significa que el coste fiscal efectivo es de 0 € en lugar de 50 000 € de ITP. ¡Esto representa un ahorro significativo!
    </p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Wniosek: Kiedy warto kupować przez firmę?</h2>
    <p className="mt-4 text-lg text-pgk-gray">Zakup nieruchomości poprzez spółkę jest szczególnie interesujący dla inwestorów, którzy będą ekonomicznie eksploatować nieruchomość. Możliwość odliczenia kosztów, a przede wszystkim odliczenia VAT (lub uniknięcia ITP poprzez zrzeczenie się zwolnienia) to decydujące korzyści podatkowe, które poprawiają rentowność i wykonalność każdego projektu nieruchomościowego.</p>
    <p className="mt-4 text-lg text-pgk-gray">Analiza każdego przypadku, rodzaju nieruchomości i charakteru sprzedawcy jest kluczowa dla optymalizacji obciążenia podatkowego. Jeśli rozważasz inwestycję w nieruchomości, skonsultuj się z nami, aby strukturyzować operację w najbardziej efektywny sposób.</p>
  </>
);

export default Post;
