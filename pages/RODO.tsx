import React from 'react';
import { Helmet } from 'react-helmet-async';

const RODO: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>RODO - Polska Grupa Konsultingowa</title>
        <meta name="description" content="Información detallada sobre el cumplimiento del RODO (GDPR) por Polska Grupa Konsultingowa. Conozca sus derechos de protección de datos." />
        <link rel="canonical" href="https://pgkhiszpania.com/rodo" />
      </Helmet>
      <div class="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Información sobre RODO (GDPR)</h1>

      <h2 className="text-2xl font-semibold mb-2 mt-4">1. Introducción al RODO (Reglamento General de Protección de Datos)</h2>
      <p>
        El Reglamento General de Protección de Datos (RGPD), conocido en Polonia como RODO (Rozporządzenie Ogólne o Ochronie Danych Osobowych), es una normativa de la Unión Europea que unifica la protección de datos para todos los individuos dentro de la UE. Su objetivo es proteger la privacidad y los datos personales de los ciudadanos.
      </p>

      <h2 className="text-2xl font-semibold mb-2 mt-4">2. Responsable del Tratamiento de sus Datos Personales</h2>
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

      <h2 className="text-2xl font-semibold mb-2 mt-4">3. Principios del Tratamiento de Datos según el RODO</h2>
      <p>
        Según el RODO, el tratamiento de datos personales se rige por los siguientes principios:
        <ul>
          <li><strong>Licitud, lealtad y transparencia:</strong> Los datos deben ser tratados de manera lícita, leal y transparente en relación con el interesado.</li>
          <li><strong>Limitación de la finalidad:</strong> Los datos deben ser recogidos con fines determinados, explícitos y legítimos, y no serán tratados ulteriormente de manera incompatible con dichos fines.</li>
          <li><strong>Minimización de datos:</strong> Los datos deben ser adecuados, pertinentes y limitados a lo necesario en relación con los fines para los que son tratados.</li>
          <li><strong>Exactitud:</strong> Los datos deben ser exactos y, si fuera necesario, actualizados.</li>
          <li><strong>Limitación del plazo de conservación:</strong> Los datos deben ser conservados de forma que se permita la identificación de los interesados durante no más tiempo del necesario para los fines del tratamiento.</li>
          <li><strong>Integridad y confidencialidad:</strong> Los datos deben ser tratados de tal manera que se garantice una seguridad adecuada de los datos personales, incluida la protección contra el tratamiento no autorizado o ilícito y contra su pérdida, destrucción o daño accidental, mediante la aplicación de medidas técnicas u organizativas apropiadas.</li>
          <li><strong>Responsabilidad proactiva:</strong> El responsable del tratamiento será responsable del cumplimiento de los principios y de poder demostrarlo.</li>
        </ul>
      </p>

      <h2 className="text-2xl font-semibold mb-2 mt-4">4. Derechos del Interesado según el RODO</h2>
      <p>
        El RODO otorga a los individuos una serie de derechos sobre sus datos personales:
        <ul>
          <li><strong>Derecho de acceso:</strong> A obtener confirmación de si se están tratando o no datos personales que le conciernen y, en tal caso, derecho de acceso a los mismos.</li>
          <li><strong>Derecho de rectificación:</strong> A obtener sin dilación indebida la rectificación de los datos personales inexactos que le conciernan.</li>
          <li><strong>Derecho de supresión (derecho al olvido):</strong> A obtener sin dilación indebida la supresión de los datos personales que le conciernan.</li>
          <li><strong>Derecho a la limitación del tratamiento:</strong> A obtener la limitación del tratamiento de sus datos.</li>
          <li><strong>Derecho a la portabilidad de los datos:</strong> A recibir los datos personales que le incumban, que haya facilitado a un responsable del tratamiento, en un formato estructurado, de uso común y lectura mecánica, y a transmitirlos a otro responsable del tratamiento sin impedimento.</li>
          <li><strong>Derecho de oposición:</strong> A oponerse en cualquier momento, por motivos relacionados con su situación particular, a que datos personales que le conciernan sean objeto de un tratamiento.</li>
          <li><strong>Derecho a no ser objeto de decisiones individuales automatizadas:</strong> Incluida la elaboración de perfiles.</li>
        </ul>
      </p>

      <h2 className="text-2xl font-semibold mb-2 mt-4">5. ¿Cómo puede ejercer sus Derechos?</h2>
      <p>
        Puede ejercer sus derechos enviando un escrito a Polska Grupa Konsultingowa, a la dirección postal Calle Matilde Peñaranda, 27, 03183 Torrevieja (Alicante), España, o a la dirección de correo electrónico info@pgkhiszpania.com, adjuntando fotocopia de su DNI o documento identificativo equivalente.
      </p>

      <h2 className="text-2xl font-semibold mb-2 mt-4">6. Derecho a presentar una Reclamación</h2>
      <p>
        Si considera que el tratamiento de sus datos personales infringe la normativa, tiene derecho a presentar una reclamación ante una autoridad de control, en España, la Agencia Española de Protección de Datos (AEPD).
      </p>
    </div>
    </>
  );
};

export default RODO;
