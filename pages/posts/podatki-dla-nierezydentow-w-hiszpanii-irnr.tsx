import React from 'react';

const Post = () => (
  <>
    <h1 className="text-4xl font-extrabold text-pgk-blue sm:text-5xl">Podatki dla nierezydentów w Hiszpanii (IRNR): Wszystko, co musisz wiedzieć.</h1>

    
    <p className="mt-8 text-xl text-pgk-gray leading-8">Posiadanie nieruchomości w Hiszpanii bez bycia rezydentem podatkowym wiąże się ze specyficznymi obowiązkami. Podstawowym podatkiem, który Cię dotyczy, jest Podatek Dochodowy od Nierezydentów, czyli IRNR (Impuesto sobre la Renta de no Residentes). W tym artykule omawiamy jego najważniejsze aspekty.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Czym jest IRNR?</h2>
    <p className="mt-4 text-lg text-pgk-gray">IRNR to podatek, który obciąża dochody uzyskane na terytorium Hiszpanii przez osoby fizyczne i prawne, które nie mają tutaj swojej rezydencji podatkowej. Dla właścicieli nieruchomości, nawet jeśli nie czerpią z niej żadnych dochodów, powstaje obowiązek podatkowy.</p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Dwa scenariusze dla właścicieli nieruchomości</h2>
    <p className="mt-4 text-lg text-pgk-gray">Jako właściciel nieruchomości w Hiszpanii, podlegasz pod IRNR w dwóch głównych sytuacjach:</p>
    <p className="mt-4 text-lg text-pgk-gray"><strong className="text-pgk-blue">1. Nieruchomość na własny użytek (bez wynajmu):</strong></p>
    <p className="mt-4 text-lg text-pgk-gray">Nawet jeśli nie wynajmujesz swojej nieruchomości i korzystasz z niej tylko okazjonalnie, hiszpański urząd skarbowy uważa, że uzyskujesz z niej dochód w postaci tzw. "użyczenia na własne potrzeby".</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>Podstawą opodatkowania jest 1,1% lub 2% wartości katastralnej (valor catastral) nieruchomości.</li>
      <li>Stawka podatku dla obywateli UE (w tym Polski) wynosi <strong>19%</strong>.</li>
      <li>Podatek ten deklaruje się raz w roku za pomocą formularza Modelo 210.</li>
    </ul>

    <p className="mt-6 text-lg text-pgk-gray"><strong className="text-pgk-blue">2. Nieruchomość wynajmowana:</strong></p>
    <p className="mt-4 text-lg text-pgk-gray">Jeśli wynajmujesz swoją nieruchomość, musisz deklarować uzyskany dochód z najmu. W tym przypadku deklaracje składa się <strong>kwartalnie</strong>.</p>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li>Podstawą opodatkowania jest przychód brutto z najmu.</li>
      <li>Obywatele UE mogą odliczyć koszty związane z wynajmem (np. odsetki od kredytu, koszty remontów, opłaty za media).</li>
      <li>Stawka podatku wynosi <strong>19%</strong> od dochodu netto (po odliczeniu kosztów).</li>
      <li>Każdy kwartał rozliczasz na osobnym formularzu Modelo 210.</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Terminy składania deklaracji</h2>
    <ul className="mt-4 list-disc list-inside text-lg text-pgk-gray">
      <li><strong>Nieruchomość na własny użytek:</strong> Deklarację za cały poprzedni rok składasz do 31 grudnia roku następnego.</li>
      <li><strong>Nieruchomość wynajmowana:</strong> Deklaracje kwartalne składasz do 20. dnia miesiąca następującego po zakończeniu kwartału (kwiecień, lipiec, październik, styczeń).</li>
    </ul>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Fuente Oficial y Documentación</h2>
    <p className="mt-4 text-lg text-pgk-gray">La información más fiable sobre el IRNR se encuentra en las publicaciones de la Agencia Tributaria. Te recomendamos consultar su guía oficial para nierezidentes.
      <a href="https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-para-no-residentes.html" target="_blank" rel="noopener noreferrer" className="text-pgk-gold hover:underline">Puedes consultar aquí el Manual de Tributación para no Residentes</a>.
    </p>

    <h2 className="mt-12 text-3xl font-bold text-pgk-blue">Podsumowanie</h2>
    <p className="mt-4 text-lg text-pgk-gray">Podatek IRNR jest kluczowym obowiązkiem dla każdego polskiego właściciela nieruchomości w Hiszpanii, który nie jest rezydentem. Pamiętaj o terminowym składaniu deklaracji (Modelo 210), aby uniknąć problemów z hiszpańskim urzędem skarbowym. Zarówno przy wynajmie, jak i przy korzystaniu z nieruchomości na własne potrzeby, istnieją konkretne zasady, których należy przestrzegać.</p>
  </>
);

export default Post;
