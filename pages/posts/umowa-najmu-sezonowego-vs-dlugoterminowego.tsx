import React from 'react';

const UmowaNajmuSezonowego = () => (
  <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl text-center mb-8">
      Umowa najmu sezonowego a umowa najmu długoterminowego w Hiszpanii: Kluczowe różnice i konsekwencje
    </h1>

    

    <p className="text-pgk-blue text-xl leading-8 mb-8">
      W Hiszpanii, rynek nieruchomości oferuje różnorodne opcje najmu, z których dwie główne to najem sezonowy i najem długoterminowy. Choć na pierwszy rzut oka mogą wydawać się podobne, różnią się one znacząco pod względem prawnym, podatkowym i praktycznym.
    </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-pgk-blue mb-4">Umowa najmu długoterminowego (Vivienda Habitual)</h2>
          <p className="text-base leading-relaxed mb-4">
            Umowa najmu długoterminowego, znana również jako najem na cele mieszkaniowe (vivienda habitual), jest regulowana przez Ustawę o Najmie Miejskim (Ley de Arrendamientos Urbanos - LAU). Jej głównym celem jest zaspokojenie stałej potrzeby mieszkaniowej najemcy.
          </p>
    
          <ul className="list-disc list-inside space-y-2 text-base mb-6">
            <li><strong>Czas trwania:</strong> Minimalny obowiązkowy okres najmu dla właściciela wynosi 5 lat (lub 7 lat, jeśli właściciel jest osobą prawną), nawet jeśli umowa została zawarta na krótszy okres. Najemca może wypowiedzieć umowę po 6 miesiącach, z zachowaniem miesięcznego okresu wypowiedzenia.</li>
            <li><strong>Przedłużenie:</strong> Po upływie minimalnego okresu, umowa automatycznie przedłuża się na kolejne 3 lata, chyba że jedna ze stron powiadomi drugą o braku chęci przedłużenia z 4-miesięcznym wyprzedzeniem (dla właściciela) lub 2-miesięcznym (dla najemcy).</li>
            <li><strong>Kaucja:</strong> Obowiązkowa kaucja wynosi równowartość jednego miesiąca czynszu.</li>
            <li><strong>Podatki:</strong> Właściciel może skorzystać z ulg podatkowych w podatku dochodowym od osób fizycznych (IRPF) za wynajem na cele mieszkaniowe.</li>
          </ul>
        </section>
    
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-pgk-blue mb-4">Umowa najmu sezonowego (Arrendamiento de Temporada)</h2>
          <p className="text-base leading-relaxed mb-4">
            Najem sezonowy jest przeznaczony do zaspokojenia tymczasowych potrzeb najemcy, takich jak studia, praca sezonowa, wakacje, czy tymczasowe przeniesienie. Nie może być to stałe miejsce zamieszkania najemcy.
          </p>
    
          <ul className="list-disc list-inside space-y-2 text-base mb-6">
            <li><strong>Czas trwania:</strong> Okres najmu jest z góry określony i nie może być stałym miejscem zamieszkania. Zazwyczaj trwa od kilku dni do 11 miesięcy. Nie podlega obowiązkowym przedłużeniom LAU.</li>
            <li><strong>Kaucja:</strong> Obowiązkowa kaucja wynosi równowartość dwóch miesięcy czynszu.</li>
            <li><strong>Podatki:</strong> Właściciel nie może skorzystać z ulg podatkowych w IRPF, ponieważ nie jest to najem na cele mieszkaniowe.</li>
            <li><strong>Cel:</strong> Cel najmu musi być jasno określony w umowie (np. wakacje, studia, praca tymczasowa).</li>
          </ul>
        </section>
    
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-pgk-blue mb-4">Kluczowe różnice i konsekwencje</h2>
          <p className="text-base leading-relaxed mb-4">Główna różnica leży w celu najmu i jego konsekwencjach prawnych:</p>
    
          <ul className="list-disc list-inside space-y-2 text-base mb-6">
            <li><strong>Ochrona najemcy:</strong> Najem długoterminowy oferuje znacznie większą ochronę najemcy, z obowiązkowymi przedłużeniami i ograniczonymi możliwościami wypowiedzenia umowy przez właściciela. Najem sezonowy nie oferuje takiej ochrony.</li>
            <li><strong>Podatki:</strong> Różnice w ulgach podatkowych dla właściciela są znaczące.</li>
            <li><strong>Wypowiedzenie:</strong> W najmie sezonowym, po upływie ustalonego terminu, najemca musi opuścić nieruchomość. W najmie długoterminowym, właściciel ma ograniczone możliwości odzyskania nieruchomości przed upływem minimalnego okresu.</li>
          </ul>
        </section>
    
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-pgk-blue mb-4">Wnioski</h2>
          <p className="text-base leading-relaxed mb-12">
            Wybór odpowiedniego typu umowy najmu w Hiszpanii jest kluczowy dla obu stron. Niewłaściwe zastosowanie umowy sezonowej do celów długoterminowych może prowadzić do poważnych problemów prawnych i podatkowych dla właściciela, ponieważ sądy często interpretują takie umowy jako długoterminowe, przyznając najemcy pełną ochronę LAU.
          </p>
        </section>

        <div className="bg-gray-50 p-6 rounded-lg text-center mb-8">
          <h3 className="text-2xl font-bold text-pgk-blue mb-4">Potrzebujesz pomocy z umowami najmu?</h3>
          <p className="text-pgk-blue mb-6">Skontaktuj się z Polska Grupa Konsultingowa i skorzystaj z profesjonalnego doradztwa prawnego.</p>
          <a href="/kontakt" className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
            Kontakt
          </a>
        </div>

      </div>
);

export default UmowaNajmuSezonowego;
