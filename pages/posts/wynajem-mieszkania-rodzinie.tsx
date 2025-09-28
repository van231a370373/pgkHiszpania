import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Wynajem mieszkania rodzinie w Hiszpanii: Czy muszę to zgłosić, jeśli płacą w Polsce lub gotówką?</h1>
    <p className="mt-8 text-xl text-pgk-gray leading-8">Wynajem nieruchomości, nawet najbliższej rodzinie, zawsze wiąże się z obowiązkami podatkowymi w Hiszpanii. Niezależnie od tego, czy płatności są dokonywane w Polsce, w gotówce, czy przelewem, hiszpański Urząd Skarbowy (Agencia Tributaria) oczekuje, że dochody z najmu zostaną prawidłowo zadeklarowane. Ignorowanie tych obowiązków może prowadzić do poważnych konsekwencji prawnych i finansowych. Dowiedz się, jak prawidłowo rozliczyć wynajem nieruchomości rodzinie.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Dochód z najmu zawsze podlega opodatkowaniu</h2>
    <p className="mt-4 text-lg text-pgk-gray">Zgodnie z hiszpańskim prawem podatkowym, wszelkie dochody uzyskane z wynajmu nieruchomości położonej w Hiszpanii podlegają opodatkowaniu. Nie ma znaczenia, kto jest najemcą (czy to członek rodziny, czy osoba trzecia) ani w jaki sposób dokonywane są płatności.</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong className="text-pgk-blue">Dla rezydentów podatkowych w Hiszpanii:</strong> Dochody z najmu należy zadeklarować w rocznym zeznaniu podatkowym IRPF (Impuesto sobre la Renta de las Personas Físicas).</li>
      <li><strong className="text-pgk-blue">Dla nierezydentów podatkowych w Hiszpanii:</strong> Dochody z najmu podlegają podatkowi IRNR (Impuesto sobre la Renta de No Residentes) i muszą być deklarowane kwartalnie za pomocą formularza Modelo 210.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Płatności w Polsce lub gotówką: Czy to zmienia sytuację?</h2>
    <p className="mt-4 text-lg text-pgk-gray">Absolutnie nie. Miejsce ani forma płatności nie zwalniają Cię z obowiązku deklarowania dochodów z najmu w Hiszpanii. Hiszpański system podatkowy opiera się na zasadzie terytorialności w przypadku nieruchomości, co oznacza, że dochód generowany przez nieruchomość położoną w Hiszpanii jest tam opodatkowany, niezależnie od rezydencji podatkowej właściciela czy najemcy, oraz od sposobu przepływu pieniędzy.</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong className="text-pgk-blue">Płatności w Polsce:</strong> Jeśli najemca przelewa pieniądze na polskie konto bankowe, nadal jest to dochód z hiszpańskiej nieruchomości i musi być zadeklarowany w Hiszpanii.</li>
      <li><strong className="text-pgk-blue">Płatności gotówką:</strong> Płatności gotówkowe są trudniejsze do śledzenia, ale nie zwalniają z obowiązku deklaracji. Co więcej, w Hiszpanii istnieją limity na płatności gotówkowe w transakcjach między przedsiębiorcami i profesjonalistami, a także w niektórych przypadkach między osobami fizycznymi. Ukrywanie dochodów poprzez płatności gotówkowe jest formą oszustwa podatkowego.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Konsekwencje niezgłoszenia dochodów z najmu</h2>
    <p className="mt-4 text-lg text-pgk-gray">Niezgłoszenie dochodów z najmu może prowadzić do poważnych konsekwencji, w tym:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong className="text-pgk-blue">Kary finansowe:</strong> Wysokie grzywny od Urzędu Skarbowego, które mogą wynosić od 50% do 150% niezapłaconego podatku, plus odsetki za zwłokę.</li>
      <li><strong className="text-pgk-blue">Kontrole podatkowe:</strong> Urząd Skarbowy ma dostęp do wielu źródeł informacji (np. zużycie mediów, dane z katastru, informacje od sąsiadów), które mogą wskazywać na niezadeklarowany najem.</li>
      <li><strong className="text-pgk-blue">Problemy prawne:</strong> W skrajnych przypadkach, ukrywanie dochodów może być traktowane jako przestępstwo skarbowe.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Jak prawidłowo rozliczyć wynajem rodzinie?</h2>
    <p className="mt-4 text-lg text-pgk-gray">Aby uniknąć problemów, zaleca się:</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong className="text-pgk-blue">Zawarcie pisemnej umowy najmu:</strong> Nawet z rodziną, umowa pisemna jest dowodem na istnienie najmu i jego warunki.</li>
      <li><strong className="text-pgk-blue">Deklarowanie dochodów:</strong> Regularne i terminowe deklarowanie dochodów z najmu w odpowiednich formularzach podatkowych.</li>
      <li><strong className="text-pgk-blue">Odliczenia:</strong> Pamiętaj, że możesz odliczyć pewne koszty związane z utrzymaniem nieruchomości (np. IBI, koszty remontów, ubezpieczenie), co zmniejszy podstawę opodatkowania.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Wnioski</h2>
    <p className="mt-4 text-lg text-pgk-gray">Wynajem nieruchomości rodzinie w Hiszpanii, niezależnie od formy płatności czy miejsca jej otrzymania, jest czynnością podlegającą opodatkowaniu. Przejrzystość i zgodność z przepisami podatkowymi są kluczowe, aby uniknąć nieprzyjemnych konsekwencji. W razie wątpliwości zawsze warto skonsultować się z doradcą podatkowym specjalizującym się w prawie hiszpańskim, aby upewnić się, że wszystkie obowiązki są spełnione prawidłowo.</p>
  </>
);

export default Post;
