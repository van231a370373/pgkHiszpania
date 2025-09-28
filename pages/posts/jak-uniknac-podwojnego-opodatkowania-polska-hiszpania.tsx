import React from 'react';

const Post = () => (
  <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl text-center mb-8">
      Jak uniknąć podwójnego opodatkowania? Umowa między Polską a Hiszpanią w praktyce.
    </h1>

    <p className="text-pgk-blue text-xl leading-8 mb-8">
      Jedną z największych obaw Polaków uzyskujących dochody w Hiszpanii jest ryzyko podwójnego opodatkowania – czyli zapłaty podatku od tego samego dochodu zarówno w Polsce, jak i w Hiszpanii. Na szczęście, dzięki specjalnej umowie międzynarodowej, taki scenariusz jest wykluczony. Wyjaśniamy, jak to działa.
    </p>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Kluczowa rola umowy o unikaniu podwójnego opodatkowania</h2>
      <p className="text-base leading-relaxed mb-4">
        Pomiędzy Polską a Hiszpanią obowiązuje <strong>Konwencja w sprawie unikania podwójnego opodatkowania i zapobiegania uchylaniu się od opodatkowania w zakresie podatków od dochodu i majątku</strong>. Jest to akt prawny, który ma pierwszeństwo przed wewnętrznymi przepisami obu krajów.
      </p>
      <p className="text-base leading-relaxed mb-6">Jej głównym celem jest jasne określenie, które państwo ma prawo do opodatkowania poszczególnych rodzajów dochodu, aby uniknąć sytuacji, w której podatnik płaci dwa razy.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Metoda wyłączenia z progresją – jak to działa w praktyce?</h2>
      <p className="text-base leading-relaxed mb-4">W przypadku dochodów uzyskanych w Hiszpanii przez polskiego rezydenta podatkowego, umowa stosuje tzw. <strong>metodę wyłączenia z progresją</strong>. Oznacza to, że:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li>Dochody uzyskane w Hiszpanii nie są opodatkowane w Polsce</li>
        <li>W tym przypadku polska skala podatkowa zostaje "przesunięta" o kwotę dochodu już opodatkowanego</li>
        <li>Pozwal zwykłych odliczeń jest jeden z głównych mechanizmów konwencji</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Gdzie płacisz podatek? Przykłady</h2>
      <p className="text-base leading-relaxed mb-4"><strong>Pensja z pracy:</strong> Jeśli pracujesz w Hiszpanii, Twój dochód z tego tytułu będzie opodatkowany w Hiszpanii.</p>
      <p className="text-base leading-relaxed mb-4"><strong>Dochód z nieruchomości:</strong> Dochód z wynajmu lub sprzedaży nieruchomości położonej w Hiszpanii zawsze podlega opodatkowaniu w Hiszpanii.</p>
      <p className="text-base leading-relaxed mb-4"><strong>Działalność gospodarcza:</strong> Zyski z przedsiębiorstwa są opodatkowane w tym kraju, w którym znajduje się jego "zakład" (stała placówka).</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Certyfikat rezydencji podatkowej</h2>
      <p className="text-base leading-relaxed mb-6">Aby skorzystać z postanowień umowy, kluczowe jest posiadanie <strong>certyfikatu rezydencji podatkowej</strong>. Jest to dokument wydawany przez urząd skarbowy, który potwierdza, w którym kraju jesteś rezydentem podatkowym. Posiadanie go jest niezbędne, aby udowodnić swoje prawa przed organami podatkowymi drugiego państwa.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Podsumowanie</h2>
      <p className="text-base leading-relaxed mb-12">Dzięki umowie między Polską a Hiszpanią, nie musisz obawiać się podwójnego opodatkowania. Kluczowe jest ustalenie swojej rezydencji podatkowej i zrozumienie, które dochody podlegają opodatkowaniu w którym kraju. Pamiętaj, że dochody z nieruchomości w Hiszpanii zawsze będą tam opodatkowane, a metoda wyłączenia z progresją ochroni Cię przed płaceniem podatku od tego dochodu również w Polsce.</p>
    </section>

    <div className="bg-gray-50 p-6 rounded-lg text-center mb-8">
      <h3 className="text-2xl font-bold text-pgk-blue mb-4">Potrzebujesz certyfikatu rezydencji podatkowej?</h3>
      <p className="text-pgk-blue mb-6">Skontaktuj się z Polska Grupa Konsultingowa i skorzystaj z pomocy w uzyskaniu dokumentów.</p>
      <a href="/kontakt" className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
        Kontakt
      </a>
    </div>

  </div>
);

export default Post;
