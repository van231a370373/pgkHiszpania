import React from 'react';
import { Helmet } from 'react-helmet-async';

const InformacjePrawne: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Informacje Prawne - Polska Grupa Konsultingowa</title>
        <meta name="description" content="Información legal importante sobre Polska Grupa Konsultingowa. Conozca nuestros términos y condiciones." />
        <link rel="canonical" href="https://pgkhiszpania.com/informacje-prawne" />
      </Helmet>
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Informacje Prawne</h1>
        <p>Aquí irá el contenido de la página de Información Legal. Por favor, añade el texto legal relevante aquí.</p>
      </div>
    </>
  );
};

export default InformacjePrawne;
