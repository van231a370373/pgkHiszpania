import React from 'react';

const Post = () => (
  <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl text-center mb-8">
      Kwota wolna od podatku w Hiszpanii 2024/2025: Ile wynosi i kto może z niej skorzystać?
    </h1>

    <p className="text-pgk-blue text-xl leading-8 mb-8">
      W hiszpańskim systemie podatkowym istnieje koncepcja kwoty wolnej od podatku, znana jako "mínimo personal y familiar". Jest to część dochodu, która nie podlega opodatkowaniu, ponieważ ustawodawca uznaje ją za niezbędną do pokrycia podstawowych potrzeb życiowych podatnika i jego rodziny. Jej wysokość nie jest stała i zależy od kilku czynników.
    </p>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Podstawowa kwota wolna (Mínimo del Contribuyente)</h2>
      <p className="text-base leading-relaxed mb-4">Każdemu podatnikowi będącemu rezydentem w Hiszpanii przysługuje podstawowa kwota wolna od podatku. Na rok 2024 wynosi ona <strong>5 550 € rocznie</strong>.</p>
      <p className="text-base leading-relaxed mb-6">Oznacza to, że jeśli Twój roczny dochód do opodatkowania nie przekracza tej kwoty, nie zapłacisz podatku dochodowego (IRPF).</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Zwiększenie kwoty wolnej ze względu na wiek</h2>
      <p className="text-base leading-relaxed mb-4">Podstawowa kwota wolna jest zwiększana dla osób starszych, aby uwzględnić ich potencjalnie wyższe koszty utrzymania:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li>Dla osób, które ukończyły <strong>65 lat</strong>, kwota wolna wzrasta o 1 150 € (łącznie <strong>6 700 €</strong>).</li>
        <li>Dla osób, które ukończyły <strong>75 lat</strong>, kwota wolna wzrasta o dodatkowe 1 400 € (łącznie <strong>8 100 €</strong>).</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Zwiększenie kwoty wolnej ze względu na osoby na utrzymaniu</h2>
      <p className="text-base leading-relaxed mb-4">Kwota wolna może być również powiększona, jeśli masz na utrzymaniu dzieci lub rodziców/dziadków.</p>
      <p className="text-base leading-relaxed mb-4"><strong>Ulga na dzieci (Mínimo por descendientes):</strong></p>
      <p className="text-base leading-relaxed mb-4">Przysługuje na każde dziecko poniżej 25. roku życia, które mieszka z podatnikiem i nie osiąga dochodów powyżej 8 000 € rocznie. Kwoty te wynoszą:</p>
      <ul className="list-disc list-inside space-y-2 text-base mb-6">
        <li><strong>2 400 €</strong> na pierwsze dziecko.</li>
        <li><strong>2 700 €</strong> na drugie dziecko.</li>
        <li><strong>4 000 €</strong> na trzecie dziecko.</li>
        <li><strong>4 500 €</strong> na czwarte i każde kolejne dziecko.</li>
        <li>Dodatkowe <strong>2 800 €</strong> na każde dziecko poniżej 3. roku życia.</li>
      </ul>

      <p className="text-base leading-relaxed mb-4"><strong>Ulga na wstępnych (Mínimo por ascendientes):</strong></p>
      <p className="text-base leading-relaxed mb-6">Przysługuje na rodzica lub dziadka powyżej 65. roku życia, który mieszka z podatnikiem i nie osiąga dochodów powyżej 8 000 €. Wynosi <strong>1 150 €</strong>. Jeśli osoba ta ma powyżej 75 lat, kwota wzrasta do <strong>2 550 €</strong>.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Kwota wolna a nierezydenci</h2>
      <p className="text-base leading-relaxed mb-6">Należy pamiętać, że opisane powyżej kwoty wolne od podatku i ulgi rodzinne <strong>dotyczą wyłącznie rezydentów podatkowych w Hiszpanii</strong>, którzy rozliczają się za pomocą deklaracji IRPF. Nierezydenci, składający deklarację IRNR (Modelo 210), co do zasady nie mają prawa do korzystania z tych odliczeń.</p>
    </section>

    <section className="mb-8">
      <h2 className="text-2xl font-bold text-pgk-blue mb-4">Podsumowanie</h2>
      <p className="text-base leading-relaxed mb-12">Hiszpańska kwota wolna od podatku jest elastyczna i dostosowana do sytuacji życiowej podatnika. Jej wysokość zależy od Twojego wieku oraz sytuacji rodzinnej. Prawidłowe zastosowanie wszystkich przysługujących Ci odliczeń może znacząco obniżyć Twój roczny podatek dochodowy.</p>
    </section>

    <div className="bg-gray-50 p-6 rounded-lg text-center mb-8">
      <h3 className="text-2xl font-bold text-pgk-blue mb-4">Potrzebujesz pomocy z deklaracją podatkową?</h3>
      <p className="text-pgk-blue mb-6">Skontaktuj się z Polska Grupa Konsultingowa i skorzystaj z profesjonalnego doradztwa przy rozliczaniu IRPF.</p>
      <a href="/kontakt" className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
        Kontakt
      </a>
    </div>

  </div>
);

export default Post;
