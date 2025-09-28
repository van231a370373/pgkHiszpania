import React from 'react';
import { Helmet } from 'react-helmet-async';

const PolitykaPrywatnosci: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Polityka Prywatności - Polska Grupa Konsultingowa</title>
        <meta name="description" content="Conozca la política de privacidad de Polska Grupa Konsultingowa. Información sobre el tratamiento de sus datos personales y sus derechos." />
        <link rel="canonical" href="https://pgkhiszpania.com/polityka-prywatnosci" />
      </Helmet>
      <div class="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Política de Privacidad</h1>

        <h2 className="text-2xl font-semibold mb-2 mt-4">1. Responsable del Tratamiento de sus Datos Personales</h2>
        <p>
          El responsable del tratamiento de los datos recabados a través de este sitio web es:
          <br />
          <strong>Nombre o Razón Social:</strong> Polska Grupa Konsultingowa
          <br />
          <strong>NIF/CIF:</strong> B22682827
          <br />
          <strong>Domicilio Social:</strong> Calle Matilde Peñaranda, 27, 03183 Torrevieja (Alicante), España
          <br />
          <strong>Correo Electrónico:</strong> info@pgkhiszpania.com
          <br />
          <strong>Teléfono:</strong> 644 106 222
          <br />
          <strong>Sitio Web:</strong> www.pgkhiszpania.com
        </p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">2. Finalidad del Tratamiento de sus Datos Personales</h2>
        <p>
          En Polska Grupa Konsultingowa tratamos la información que nos facilitan las personas interesadas con los siguientes fines:
          <ul>
            <li>Gestionar las solicitudes de información, consultas o cualquier tipo de petición que sea realizada por el usuario a través de cualquiera de las formas de contacto puestas a su disposición.</li>
            <li>Envío de comunicaciones comerciales sobre nuestros productos y servicios, siempre que se haya obtenido el consentimiento expreso del usuario.</li>
            <li>Realizar análisis estadísticos y estudios de mercado.</li>
            <li>Gestionar la relación contractual o precontractual con nuestros clientes y proveedores.</li>
          </ul>
        </p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">3. Legitimación para el Tratamiento de sus Datos</h2>
        <p>
          La base legal para el tratamiento de sus datos es el consentimiento del interesado, la ejecución de un contrato o precontrato, o el interés legítimo del responsable.
          <br />
          En el caso de las comunicaciones comerciales, la base legal es el consentimiento que se le solicita.
        </p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">4. Conservación de sus Datos</h2>
        <p>
          Los datos personales proporcionados se conservarán mientras se mantenga la relación con el usuario, no se solicite su supresión por el interesado, o durante los años necesarios para cumplir con las obligaciones legales.
        </p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">5. Destinatarios de sus Datos</h2>
        <p>
          Sus datos no se cederán a terceros, salvo obligación legal.
          <br />
          No obstante, para la prestación de determinados servicios, es posible que sus datos sean tratados por terceros que actúan como encargados del tratamiento, bajo las instrucciones de Polska Grupa Konsultingowa y con las garantías adecuadas.
        </p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">6. Derechos del Interesado</h2>
        <p>
          Cualquier persona tiene derecho a obtener confirmación sobre si en Polska Grupa Konsultingowa estamos tratando datos personales que les conciernan, o no.
          <br />
          Las personas interesadas tienen derecho a acceder a sus datos personales, así como a solicitar la rectificación de los datos inexactos o, en su caso, solicitar su supresión cuando, entre otros motivos, los datos ya no sean necesarios para los fines que fueron recogidos.
          <br />
          En determinadas circunstancias, los interesados podrán solicitar la limitación del tratamiento de sus datos, en cuyo caso únicamente los conservaremos para el ejercicio o la defensa de reclamaciones.
          <br />
          En determinadas circunstancias y por motivos relacionados con su situación particular, los interesados podrán oponerse al tratamiento de sus datos. Polska Grupa Konsultingowa dejará de tratar los datos, salvo por motivos legítimos imperiosos, o el ejercicio o la defensa de posibles reclamaciones.
          <br />
          Los interesados también tienen derecho a la portabilidad de sus datos.
          <br />
          Finalmente, los interesados tienen derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD), especialmente cuando no haya obtenido satisfacción en el ejercicio de sus derechos.
        </p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">7. ¿Cómo puede ejercer sus Derechos?</h2>
        <p>
          Puede ejercer sus derechos enviando un escrito a Polska Grupa Konsultingowa, a la dirección postal Calle Matilde Peñaranda, 27, 03183 Torrevieja (Alicante), España, o a la dirección de correo electrónico info@pgkhiszpania.com, adjuntando fotocopia de su DNI o documento identificativo equivalente.
        </p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">8. Cambios en la Política de Privacidad</h2>
        <p>
          Polska Grupa Konsultingowa se reserva el derecho a modificar la presente Política de Privacidad para adaptarla a novedades legislativas o jurisprudenciales, así como a prácticas de la industria. En dichos supuestos, anunciará en esta página los cambios introducidos con razonable antelación a su puesta en práctica.
        </p>
      </div>
    </>
  );
};

export default PolitykaPrywatnosci;
