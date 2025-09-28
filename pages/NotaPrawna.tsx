import React from 'react';
import { Helmet } from 'react-helmet-async';

const NotaPrawna: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Nota Prawna - Polska Grupa Konsultingowa</title>
        <meta name="description" content="Aviso legal de Polska Grupa Konsultingowa. Información sobre la propiedad intelectual, responsabilidad y legislación aplicable." />
        <link rel="canonical" href="https://pgkhiszpania.com/nota-prawna" />
      </Helmet>
      <div class="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Nota Prawna</h1>
        <div>
        <h2 className="text-2xl font-semibold mb-2">1. Datos Identificativos del Titular de la Web</h2>
        <p><strong>Nombre o Razón Social:</strong> Polska Grupa Konsultingowa</p>
        <p><strong>NIF/CIF:</strong> B22682827</p>
        <p><strong>Domicilio Social:</strong> Calle Matilde Peñaranda, 27, 03183 Torrevieja (Alicante), España</p>
        <p><strong>Correo Electrónico:</strong> info@pgkhiszpania.com</p>
        <p><strong>Teléfono:</strong> 644 106 222</p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">2. Objeto y Ámbito de la Web</h2>
        <p>El presente Aviso Legal regula el acceso y el uso de la página web www.pgkhiszpania.com, incluyendo los contenidos y servicios puestos a disposición de los usuarios en y/o a través de la misma.</p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">3. Condiciones de Acceso y Uso de la Web</h2>
        <p>El acceso a la web atribuye la condición de usuario e implica la aceptación plena y sin reservas de todas y cada una de las condiciones incluidas en este Aviso Legal. El usuario se compromete a utilizar la web, sus servicios y contenidos de forma lícita, diligente, correcta y de conformidad con la ley, la moral y el orden público.</p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">4. Propiedad Intelectual e Industrial</h2>
        <p>Todos los derechos de propiedad intelectual e industrial del contenido de esta página web (incluyendo, a título enunciativo, imágenes, sonido, audio, vídeo, software o textos; marcas o logotipos, combinaciones de colores, estructura y diseño, selección de materiales usados, programas de ordenador necesarios para su funcionamiento, acceso y uso, etc.) son titularidad de Polska Grupa Konsultingowa o bien de sus licenciantes. Quedan expresamente prohibidas la reproducción, la distribución y la comunicación pública, incluida su modalidad de puesta a disposición, de la totalidad o parte de los contenidos de esta página web, con fines comerciales, en cualquier soporte y por cualquier medio técnico, sin la autorización de Polska Grupa Konsultingowa.</p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">5. Exclusión de Garantías y Responsabilidad</h2>
        <p>Polska Grupa Konsultingowa no se hace responsable, en ningún caso, de los daños y perjuicios de cualquier naturaleza que pudieran ocasionar, a título enunciativo: errores u omisiones en los contenidos, falta de disponibilidad del portal o la transmisión de virus o programas maliciosos o lesivos en los contenidos, a pesar de haber adoptado todas las medidas tecnológicas necesarias para evitarlo.</p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">6. Política de Privacidad y Protección de Datos</h2>
        <p>La información sobre el tratamiento de datos personales se encuentra detallada en la Política de Privacidad de esta web, accesible en www.pgkhiszpania.com/polityka-prywatnosci.</p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">7. Política de Cookies</h2>
        <p>Esta web utiliza cookies propias y de terceros para mejorar la experiencia de navegación y ofrecer contenidos de interés. Para más información, consulte nuestra Política de Cookies en www.pgkhiszpania.com/polityka-prywatnosci.</p>

        <h2 className="text-2xl font-semibold mb-2 mt-4">8. Legislación Aplicable y Jurisdicción</h2>
        <p>El presente Aviso Legal se rige en todos y cada uno de sus extremos por la legislación española. Para la resolución de cualquier controversia que pudiera surgir de la interpretación o ejecución del presente Aviso Legal, las partes se someten a los Juzgados y Tribunales de Torrevieja (Alicante), salvo que la ley establezca lo contrario.</p>
      </div>
    </div>
    </>
  );
};

export default NotaPrawna;
