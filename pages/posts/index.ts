import React from 'react';

// Import post components
import RezydencjaPodatkowa from './rezydencja-podatkowa-w-hiszpanii';
import PodatkiDlaNierezydentow from './podatki-dla-nierezydentow-w-hiszpanii-irnr';
import IbiPodatekOdNieruchomosci from './ibi-czyli-podatek-od-nieruchomosci-w-hiszpanii';
import UnikaniePodwojnegoOpodatkowania from './jak-uniknac-podwojnego-opodatkowania-polska-hiszpania';
import PodatekDochodowyIRPF from './podatek-dochodowy-w-hiszpanii-irpf';
import Modelo210 from './modelo-210-krok-po-kroku';
import SprzedazNieruchomosciPodatek from './sprzedaz-nieruchomosci-w-hiszpanii-podatek';
import KwotaWolnaOdPodatku from './kwota-wolna-od-podatku-hiszpania';
import WynajemNieruchomosciPodatki from './wynajem-nieruchomosci-w-hiszpanii-podatki';
import ZakupNieruchomosciPrzezFirme from './zakup-nieruchomosci-przez-firme-w-hiszpanii-zalety-vat-vs-itp';
import OdwrotneObciazenieVAT from './odwrotne-obciazenie-w-podatku-vat-kompletny-przewodnik';
import UmowaNajmuSezonowego from './umowa-najmu-sezonowego-vs-dlugoterminowego';
import UmowaNajmuZOpcjaZakupu from './umowa-najmu-z-opcja-zakupu';
import UmowaPrzedwstepnaArras from './umowa-przedwstepna-arras-implikacje';
import UmowyZarzadzaniaApartamentami from './umowy-zarzadzania-apartamentami-turystycznymi';
import WynajemMieszkaniaRodzinie from './wynajem-mieszkania-rodzinie';
import ZnaczenieUmowWHiszpanii from './znaczenie-umow-w-hiszpanii';
import UmowySzyteNaMiare from './umowy-szyte-na-miare';
import RejestracjaSamochoduWHiszpanii from './rejestracja-samochodu-w-hiszpanii';
import TorreviejaPrzewodnik from './torrevieja-przewodnik-po-miescie-i-atrakcjach';
import AndaluzjaMapa from './andaluzja-mapa-i-najwazniejsze-miejsca-do-odkrycia'; // Added
import SantaPolaPrzewodnik from './santa-pola-co-warto-zobaczyc-i-dlaczego-warto-odwiedzic'; // Added
import RegionyHiszpaniiPrzewodnik from './regiony-hiszpanii-przewodnik-po-podziale-administracyjnym-i-charakterystyce'; // Added
import PracaWHiszpaniiDlaPolakow from './praca-w-hiszpanii-dla-polakow'; // Added
import MieszkaniaWHiszpaniiDlaPolakow from './mieszkania-w-hiszpanii-dla-polakow'; // Added
// import JakPracowacWHiszpaniiBezZnajomosciJezyka from './jak-pracowac-w-hiszpanii-bez-znajomosci-jezyka'; // REMOVED - Not aligned with services niche
import RezydencjaPodatkowaIPrawoPobytuWHiszpanii from './rezydencja-podatkowa-i-prawo-pobytu-w-hiszpanii'; // Added
import TanieNieruchomosciWHiszpaniiAktualneCenyILokalizacje from './tanie-nieruchomosci-w-hiszpanii-aktualne-ceny-i-lokalizacje'; // Added

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  component: React.FC;
  category: string;
  date: string;
  image: string;
  youtubeVideoId?: string;
}

export const posts: Post[] = [
  {
    slug: 'umowa-najmu-sezonowego-vs-dlugoterminowego',
    title: 'Umowa najmu sezonowego a umowa najmu długoterminowego w Hiszpanii: Kluczowe różnice i konsekwencje',
    excerpt: 'W Hiszpanii, rynek nieruchomości oferuje różnorodne opcje najmu, z których dwie główne to najem sezonowy i najem długoterminowy. Choć na pierwszy rzut oka mogą wydawać się podobne, różnią się one znacząco pod względem prawnym, podatkowym i praktycznym. Zrozumienie tych różnic jest kluczowe zarówno dla właścicieli, jak i najemców, aby uniknąć nieporozumień i problemów prawnych.',
    component: UmowaNajmuSezonowego,
    category: 'Nieruchomości', // Changed from 'Umowy'
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'umowa-najmu-z-opcja-zakupu',
    title: 'Umowa najmu z opcją zakupu w Hiszpanii: Kompletny przewodnik dla kupującego i sprzedającego',
    excerpt: 'Umowa najmu z opcją zakupu (arrendamiento con opción a compra) to elastyczne rozwiązanie na hiszpańskim rynku nieruchomości, które łączy cechy najmu i sprzedaży. Pozwala najemcy mieszkać w nieruchomości przez określony czas, płacąc czynsz, z możliwością zakupu jej w przyszłości, a część zapłaconego czynszu może zostać zaliczona na poczet ceny zakupu. Jest to atrakcyjna opcja zarówno dla kupujących, jak i sprzedających, ale wiąże się z pewnymi implikacjami prawnymi i podatkowymi, które należy dokładnie zrozumieć.',
    component: UmowaNajmuZOpcjaZakupu,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'umowa-przedwstepna-arras-implikacje',
    title: 'Nie podpisuj umowy przedwstępnej (arras) bez przeczytania tego! Implikacje prawne i podatkowe w Hiszpanii',
    excerpt: 'Umowa przedwstępna, znana w Hiszpanii jako \'contrato de arras\', jest kluczowym dokumentem w procesie zakupu nieruchomości. Choć wydaje się być prostym zabezpieczeniem transakcji, jej niewłaściwe zrozumienie lub zignorowanie pewnych klauzul może prowadzić do poważnych konsekwencji prawnych i finansowych. Zanim złożysz swój podpis, upewnij się, że wiesz, co on oznacza.',
    component: UmowaPrzedwstepnaArras,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'umowy-zarzadzania-apartamentami-turystycznymi',
    title: 'Umowy zarządzania apartamentami turystycznymi w Hiszpanii: Jak uchronić się przed złą obsługą?',
    excerpt: 'Inwestowanie w apartamenty turystyczne w Hiszpanii stało się popularne, ale zarządzanie nimi może być wyzwaniem. Wielu właścicieli decyduje się na delegowanie tej odpowiedzialności firmom zarządzającym. Kluczem do sukcesu i uniknięcia problemów jest jednak solidna umowa. Niewłaściwie skonstruowany kontrakt może narazić Cię na straty finansowe, brak kontroli nad nieruchomością, a nawet problemy prawne. Dowiedz się, na co zwrócić uwagę, aby Twój apartament był w dobrych rękach.',
    component: UmowyZarzadzaniaApartamentami,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'whJBxmm6msg',
  },
  {
    slug: 'wynajem-mieszkania-rodzinie',
    title: 'Wynajem mieszkania rodzinie w Hiszpanii: Czy muszę to zgłosić, jeśli płacą w Polsce lub gotówką?',
    excerpt: 'Wynajem nieruchomości, nawet najbliższej rodzinie, siempre conlleva obligaciones fiscales en España. Independientemente de si los pagos se realizan en Polonia, en efectivo o mediante transferencia, la Agencia Tributaria española espera que los ingresos por alquiler se declaren correctamente. Ignorar estas obligaciones puede acarrear graves konsekwencje prawne i finansowe. Descubre cómo declarar correctamente el alquiler de una propiedad a tu familia.',
    component: WynajemMieszkaniaRodzinie,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'znaczenie-umow-w-hiszpanii',
    title: 'Znaczenie umów w Hiszpanii: Dlaczego solidna umowa jest kluczem do bezpieczeństwa prawnego?',
    excerpt: 'W Hiszpanii, podobnie jak w wielu innych krajach, umowy stanowią fundament wszelkich relacji prawnych, zarówno w życiu prywatnym, jak i biznesowym. Od prostych transakcji handlowych po złożone operacje nieruchomościowe czy korporacyjne, solidna umowa jest nie tylko formalnością, ale przede wszystkim kluczem do bezpieczeństwa prawnego, ochrony interesów i uniknięcia przyszłych sporów. Zrozumienie ich znaczenia i prawidłowe sporządzanie jest absolutnie kluczowe.',
    component: ZnaczenieUmowWHiszpanii,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'umowy-szyte-na-miare',
    title: 'Umowy szyte na miarę w Hiszpanii: Jak chronić swoje interesy dzięki spersonalizowanym dokumentom?',
    excerpt: 'W dzisiejszym złożonym świecie prawnym i biznesowym, standardowe szablony umów często okazują się niewystarczające. Każda transakcja, każda relacja biznesowa, a nawet osobista, ma swoją specyfikę i unikalne potrzeby. W Hiszpanii, gdzie system prawny jest szczegółowy i wymaga precyzji, \'umowy szyte na miarę\' stają się nie tylko luksusem, ale koniecznością. Spersonalizowany dokument prawny to najlepsza tarcza ochronna dla Twoich interesów.',
    component: UmowySzyteNaMiare,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'Z7o5s9n7dOo',
  },
  {
    slug: 'zakup-nieruchomosci-przez-firme-w-hiszpanii-zalety-vat-vs-itp',
    title: 'Zakup Nieruchomości przez Firmę w Hiszpanii: Zalety, VAT vs. ITP',
    excerpt: 'Nabycie nieruchomości w Hiszpanii to duża decyzja, ale zrobienie tego jako osoba prywatna lub poprzez spółkę ma bardzo różne konsekwencje podatkowe. Dla inwestora, zakup przez firmę jest zazwyczaj najinteligentniejszą opcją. W tym przewodniku przedstawiamy zalety i kluczowy wybór między płaceniem VAT a ITP.',
    component: ZakupNieruchomosciPrzezFirme,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'odwrotne-obciazenie-w-podatku-vat-kompletny-przewodnik',
    title: 'Odwrotne Obciążenie w Podatku VAT: Kompletny Przewodnik',
    excerpt: 'Odwrotne obciążenie to specjalna zasada w przepisach dotyczących VAT, która zmienia podmiot zobowiązany do deklarowania i wpłacania podatku. Choć może brzmieć skomplikowanie, jest to kluczowy mechanizm w niektórych sektorach, takich such as budownictwo, lub w transakcjach z firmami niezarejestrowanymi w Hiszpanii. W tym przewodniku wyjaśniamy wszystko, co musisz wiedzieć.',
    component: OdwrotneObciazenieVAT,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'MIwUPqpGq_I',
  },
  
  {
    slug: 'rezydencja-podatkowa-w-hiszpanii',
    title: 'Rezydencja podatkowa w Hiszpanii: Kiedy stajesz się rezydentem i jakie masz obowiązki?',
    excerpt: 'Dowiedz się, jakie są zasady rezydencji podatkowej w Hiszpanii i jakie obowiązki podatkowe się z tym wiążą dla Polaków...',
    component: RezydencjaPodatkowa,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: '_J7fPvFJzQk',
  },
  {
    slug: 'podatki-dla-nierezydentow-w-hiszpanii-irnr',
    title: 'Podatki dla nierezydentow w Hiszpanii (IRNR): Wszystko, co musisz wiedzieć.',
    excerpt: 'Kompleksowy przewodnik po podatku dochodowym od nierezydentów (IRNR) w Hiszpanii, kluczowy dla właścicieli nieruchomości...',
    component: PodatkiDlaNierezydentow,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'ibi-czyli-podatek-od-nieruchomosci-w-hiszpanii',
    title: 'IBI, czyli podatek od nieruchomości w Hiszpanii: Jak go obliczyć i zapłacić?',
    excerpt: 'Podatek od nieruchomości (IBI) jest obowiązkowy dla każdego właściciela. Wyjaśniamy, jak jest obliczany i jakie są terminy płatności...',
    component: IbiPodatekOdNieruchomosci,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'jak-uniknac-podwojnego-opodatkowania-polska-hiszpania',
    title: 'Jak uniknac podwojnego opodatkowania? Umowa między Polską a Hiszpanią w praktyce.',
    excerpt: 'Dzięki umowie między Polską a Hiszpanią, nie musisz obawiać się podwojnego opodatkowania. Wyjaśniamy, jak to działa w praktyce...',
    component: UnikaniePodwojnegoOpodatkowania,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'podatek-dochodowy-w-hiszpanii-irpf',
    title: 'Podatek dochodowy w Hiszpanii (IRPF) dla rezydentów: Progi podatkowe i ulgi.',
    excerpt: 'System IRPF jest progresywny, co oznacza, że im więcej zarabiasz, tym wyższą stawkę podatku płacisz. Poznaj progi i ulgi...',
    component: PodatekDochodowyIRPF,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'modelo-210-krok-po-kroku',
    title: 'Modelo 210: Krok po kroku, jak wypełnić i złożyć deklarację podatkową nierezydenta.',
    excerpt: 'Formularz Modelo 210 to kluczowy dokument dla nierezydentów. Poniżej znajdziesz praktyczny przewodnik, jak to zrobić...',
    component: Modelo210,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'e5Omu4_g-6w',
  },
  {
    slug: 'sprzedaz-nieruchomosci-w-hiszpanii-podatek',
    title: 'Sprzedaz nieruchomosci w Hiszpanii: Jak rozliczyc podatek od zyskow kapitalowych?',
    excerpt: 'Sprzedaz nieruchomosci wiaze sie z obowiazkiem zaplaty podatku od zyskow kapitalowych. Zasady jego rozliczania roznia sie w zaleznosci od statusu rezydencji...',
    component: SprzedazNieruchomosciPodatek,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'kwota-wolna-od-podatku-hiszpania',
    title: 'Kwota wolna od podatku w Hiszpanii 2024/2025: Ile wynosi i kto moze z niej skorzystac?',
    excerpt: "W hiszpanskim systemie podatkowym istnieje kwota wolna od podatku, czyli 'minimo personal y familiar'. Jej wysokosc zalezy od kilku czynnikow...",
    component: KwotaWolnaOdPodatku,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'wynajem-nieruchomosci-w-hiszpanii-podatki',
    title: 'Wynajem nieruchomosci w Hiszpanii jako nierezydent: Jakie podatki musisz zaplacic?',
    excerpt: 'Wynajem nieruchomosci w Hiszpanii to popularna forma inwestycji. Jesli jestes nierezydentem, musisz pamietac o specyficznych obowiazkach podatkowych...',
    component: WynajemNieruchomosciPodatki,
    category: 'Podatki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'rejestracja-samochodu-w-hiszpanii',
    title: 'Rejestracja samochodu w Hiszpanii przy zmianie rezydencji: Jak uniknąć podatku?',
    excerpt: 'Przeprowadzka do Hiszpanii wiąże się z wieloma formalnościami, a jedną z nich jest rejestracja samochodu. Czy wiesz, że przy zmianie rezydencji możesz być zwolniony z podatku od rejestracji (Imuesto de Matriculación)? W tym artykule wyjaśniamy, jak skorzystać z tego przywileju i zaoszczędzić nawet kilka tysięcy euro.',
    component: RejestracjaSamochoduWHiszpanii,
    category: 'Życie w Hiszpanii',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'lY2WJK3QNrg',
  },
    {
    slug: 'torrevieja-przewodnik-po-miescie-i-atrakcjach',
    title: 'Torrevieja: Przewodnik po mieście i atrakcjach',
    excerpt: 'Torrevieja to popularne miasto na Costa Blanca, znane z pięknych plaż, słonych jezior i tętniącego życiem centrum. W tym przewodniku odkryjesz najważniejsze atrakcje, dowiesz się, gdzie zjeść i co robić w Torrevieja.',
    component: TorreviejaPrzewodnik,
    category: 'Przewodniki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'santa-pola-co-warto-zobaczyc-i-dlaczego-warto-odwiedzic',
    title: 'Santa Pola: Co warto zobaczyć i dlaczego warto odwiedzić?',
    excerpt: 'Santa Pola to urokliwe miasteczko na wybrzeżu Costa Blanca, słynące z długich, piaszczystych plaż, salin i bogatej historii. Idealne miejsce na rodzinne wakacje i dla miłośników sportów wodnych.',
    component: SantaPolaPrzewodnik,
    category: 'Przewodniki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'regiony-hiszpanii-przewodnik-po-podziale-administracyjnym-i-charakterystyce',
    title: 'Regiony Hiszpanii: Przewodnik po podziale administracyjnym i charakterystyce',
    excerpt: 'Hiszpania to kraj o bogatej historii i zróżnicowanej geografii, podzielony na 17 wspólnot autonomicznych i dwa miasta autonomiczne. Każdy region ma swoją unikalną kulturę, tradycje i krajobrazy.',
    component: RegionyHiszpaniiPrzewodnik,
    category: 'Przewodniki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'andaluzja-mapa-i-najwazniejsze-miejsca-do-odkrycia',
    title: 'Andaluzja: Mapa, Przewodnik i Najważniejsze Miejsca do Odkrycia',
    excerpt: 'Odkryj serce Hiszpanii – krainę flamenco, białych miasteczek i niezwykłej historii.',
    component: AndaluzjaMapa,
    category: 'Przewodniki',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
  },
  {
    slug: 'praca-w-hiszpanii-dla-polakow',
    title: 'Praca w Hiszpanii dla Polaków - Kompletny Przewodnik na 2025',
    excerpt: 'Odkryj najlepsze możliwości zatrudnienia w Hiszpanii. Dowiedz się o procedurach, wymaganiach prawnych, najlepszym płatne branże i korzyściach dla obywateli UE.',
    component: PracaWHiszpaniiDlaPolakow,
    category: 'Życie w Hiszpanii',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'T4lRes8jjWk',
  },
  {
    slug: 'mieszkania-w-hiszpanii-dla-polakow',
    title: 'Mieszkania w Hiszpanii dla Polaków - Kompletny Przewodnik po Nieruchomościach na Sprzedaż',
    excerpt: 'Odkryj możliwości zakupu nieruchomości w Hiszpanii. Dowiedz się o procedurach, podatkach, najlepszych lokalizacjach oraz korzyściach dla Polaków.',
    component: MieszkaniaWHiszpaniiDlaPolakow,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'Kf14N4x2QSE',
  },
  {
    slug: 'rezydencja-podatkowa-i-prawo-pobytu-w-hiszpanii',
    title: 'Rezydencja Podatkowa i Prawo Pobytu w Hiszpanii: Kompletny Przewodnik na 2025',
    excerpt: 'Wszystko, co musisz wiedzieć o ustanowieniu rezydencji podatkowej i uzyskaniu prawa pobytu w Hiszpanii. Przewodnik dla Polaków planujących przeprowadzkę.',
    component: RezydencjaPodatkowaIPrawoPobytuWHiszpanii,
    category: 'Życie w Hiszpanii',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'NIE_I_RezydencjaPodatkowa_Complice',
  },
  {
    slug: 'tanie-nieruchomosci-w-hiszpanii-aktualne-ceny-i-lokalizacje',
    title: 'Tanie Nieruchomości w Hiszpanii 2025: Najlepsze Lokalizacje i Aktualne Ceny',
    excerpt: 'Odkryj najtańsze nieruchomości w Hiszpanii. Porównaj ceny w różnych regionach, sprawdź najlepsze inwestycje i dowiedz się gdzie kupić tanie mieszkanie lub dom.',
    component: TanieNieruchomosciWHiszpaniiAktualneCenyILokalizacje,
    category: 'Nieruchomości',
    date: '2025-08-28',
    image: 'https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp',
    youtubeVideoId: 'FpD7fGuCzFA',
  },
  // ... Future posts will be added here
];
