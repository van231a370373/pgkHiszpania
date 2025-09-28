import React from 'react';

const AndaluzjaMapa = () => {
  return (
    <div className="bg-white text-gray-800 p-4 sm:p-6 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-pgk-blue">Andaluzja: Mapa, Przewodnik i Najważniejsze Miejsca do Odkrycia</h1>
        <p className="text-lg text-gray-600 mt-2">Odkryj serce Hiszpanii – krainę flamenco, białych miasteczek i niezwykłej historii.</p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-pgk-blue mb-4">Andaluzja – Wprowadzenie do Magicznego Regionu</h2>
        <p className="text-base leading-relaxed">
          Andaluzja, położona na południu Hiszpanii, to region, gdzie historia przeplata się z nowoczesnością, a arabska przeszłość wciąż jest widoczna w architekturze i kulturze. To największa wspólnota autonomiczna Hiszpanii, oferująca wszystko, czego można pragnąć: od ośnieżonych szczytów Sierra Nevada, przez tętniące życiem miasta, po niekończące się, złote plaże Costa del Sol i Costa de la Luz. Andaluzja to esencja hiszpańskiego stylu życia, pełna pasji, smaku i słońca.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-pgk-blue mb-4">Mapa Andaluzji: Jak Zaplanować Podróż?</h2>
        <p className="text-base leading-relaxed mb-4">
          Planując podróż, warto spojrzeć na <strong>mapę Andaluzji</strong>, aby zrozumieć jej geografię. Region dzieli się na osiem prowincji: Sewilla, Malaga, Kordoba, Granada, Kadyks, Huelva, Jaén i Almería. Główne lotniska znajdują się w Maladze i Sewilli, co czyni je doskonałymi punktami startowymi. Autostrady, takie jak A-92, łączą kluczowe miasta, ułatwiając podróżowanie samochodem.
        </p>
        <div className="bg-gray-100 p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-pgk-blue mb-2">Kluczowe punkty na mapie:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Zachód:</strong> Sewilla, Huelva (Park Narodowy Doñana)</li>
            <li><strong>Centrum:</strong> Kordoba, Malaga (Costa del Sol)</li>
            <li><strong>Wschód:</strong> Granada (Sierra Nevada), Almería (Park Cabo de Gata)</li>
            <li><strong>Południe:</strong> Kadyks (Costa de la Luz), Gibraltar</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-pgk-blue mb-4">Perły Andaluzji: Miasta, Które Musisz Zobaczyć</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-100 p-4 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-pgk-blue mb-2">Sewilla – Stolica Pełna Pasji</h3>
            <p>Stolica Andaluzji i kolebka flamenco. Koniecznie zobacz Katedrę Najświętszej Marii Panny z wieżą Giralda, królewski pałac Alcázar oraz malowniczą dzielnicę Santa Cruz.</p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-pgk-blue mb-2">Granada – Magia Alhambry</h3>
            <p>Miasto u stóp gór Sierra Nevada, którego największym skarbem jest Alhambra – zapierający dech w piersiach kompleks pałacowy z czasów Maurów. Warto również odwiedzić dzielnicę Albaicín.</p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-pgk-blue mb-2">Kordoba – Miasto Trzech Kultur</h3>
            <p>Słynie z Mezquita-Katedry, unikalnego meczetu-katedry. Spacer po historycznym centrum i urokliwych patiach (dziedzińcach) to podróż w czasie.</p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-pgk-blue mb-2">Malaga – Słońce i Sztuka</h3>
            <p>Rodzinne miasto Picassa, oferujące piękne plaże, odnowiony port i bogate życie kulturalne. Idealna baza wypadowa do zwiedzania Costa del Sol.</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-pgk-blue mb-4">Skarby Przyrody i Trasy Turystyczne</h2>
        <h3 className="text-xl font-semibold text-pgk-blue mb-2">Pueblos Blancos (Białe Miasteczka)</h3>
        <p className="text-base leading-relaxed mb-4">
          Trasa przez białe miasteczka, takie jak Ronda, Arcos de la Frontera czy Grazalema, to jedna z najpiękniejszych dróg w Hiszpanii. Malownicze domy, wąskie uliczki i spektakularne widoki na długo pozostają w pamięci.
        </p>
        <h3 className="text-xl font-semibold text-pgk-blue mb-2">Parki Narodowe</h3>
        <ul className="list-disc list-inside space-y-2 text-base">
          <li><strong>Sierra Nevada:</strong> Zimą raj dla narciarzy, latem idealne miejsce na piesze wędrówki.</li>
          <li><strong>Park Narodowy Doñana:</strong> Jeden z najważniejszych rezerwatów ptaków w Europie.</li>
          <li><strong>Cabo de Gata-Níjar:</strong> Dziewicze plaże i krajobrazy wulkaniczne.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-pgk-blue mb-4">Kultura i Gastronomia Andaluzji</h2>
        <p className="text-base leading-relaxed">
          Andaluzja to smak! Spróbuj orzeźwiającego **gazpacho**, gęstego **salmorejo**, smażonych rybek **(pescaíto frito)** oraz słynnej szynki **Jamón Ibérico**. Wieczorem daj się porwać magii flamenco, które narodziło się właśnie tutaj. Warto również wziąć udział w jednej z lokalnych fiest, np. Feria de Abril w Sewilli, aby poczuć prawdziwego ducha Andaluzji.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-pgk-blue mb-4">Nieruchomości w Andaluzji – Inwestycja w Słońce</h2>
        <p className="text-base leading-relaxed">
          Andaluzja to jeden z najpopularniejszych regionów do zakupu drugiej nieruchomości w Europie. Oferuje zróżnicowany rynek – od luksusowych willi w Marbelli, przez apartamenty z widokiem na morze na Costa del Sol, po tradycyjne fincas w głębi lądu. Inwestycja w **nieruchomości w Andaluzji** to nie tylko gwarancja doskonałej pogody, ale także stabilny zwrot z wynajmu turystycznego.
        </p>
        <p className="text-base leading-relaxed mt-2">
          Nasza firma specjalizuje się w doradztwie prawnym i podatkowym przy zakupie nieruchomości w Hiszpanii. Jeśli marzysz o własnym domu w Andaluzji, skontaktuj się z nami, a pomożemy Ci zrealizować to marzenie.
        </p>
      </section>

      <footer className="text-center mt-8 pt-4 border-t border-gray-300">
        <p className="text-lg">Andaluzja czeka na odkrycie. Mamy nadzieję, że nasz przewodnik i mapa pomogą Ci w zaplanowaniu niezapomnianej podróży!</p>
      </footer>
    </div>
  );
};

export default AndaluzjaMapa;
