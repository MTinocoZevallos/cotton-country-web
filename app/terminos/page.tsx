import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  alternates: { canonical: "https://cottoncountry.com.pe/terminos" },
}

export default function TerminosYCondiciones() {
  return (
    <section className="w-full bg-white text-gray-900 px-6 pt-32 pb-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#01018B]">
            Información legal
          </p>

          <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-gray-950">
            Términos y Condiciones
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            Estos términos regulan el acceso y uso del sitio web de Cotton
            Country y la información comercial disponible a través de este.
          </p>
        </header>

        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8 mb-12">
          <p className="text-gray-700 leading-7">
            El sitio web https://cottoncountry.com.pe/ es operado por SANTELA
            S.A.C., identificada con RUC N.º 20611504951, titular de la marca
            Cotton Country, con domicilio en Av. Los Mochicas 179,
            Urbanización Salamanca de Monterrico, Ate, Lima, Perú.
          </p>

          <p className="mt-4 text-gray-700 leading-7">
            Cotton Country desarrolla soluciones de uniformes corporativos
            dirigidas principalmente a empresas y organizaciones. El sitio tiene
            carácter informativo y comercial y permite, entre otras funciones,
            conocer nuestros productos y servicios y solicitar información o
            propuestas comerciales.
          </p>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              1. Uso del sitio web
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              El acceso y navegación por este sitio supone la aceptación de los
              presentes Términos y Condiciones en aquello que resulte aplicable
              al uso de la web.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              El usuario se compromete a utilizar el sitio de forma lícita y a
              no realizar acciones que puedan dañar, interrumpir, sobrecargar o
              comprometer su funcionamiento, seguridad o disponibilidad.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              2. Información y solicitudes comerciales
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              La información publicada en este sitio tiene carácter general y
              busca facilitar el conocimiento de las capacidades, productos y
              servicios de Cotton Country.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              El envío de un formulario, correo electrónico u otra solicitud de
              contacto no implica por sí mismo la celebración de un contrato ni
              obliga a Cotton Country a aceptar un pedido o prestar un servicio.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Cada requerimiento podrá ser evaluado considerando sus
              características, cantidades, especificaciones técnicas, plazos,
              ubicación, disponibilidad y demás condiciones relevantes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              3. Cotizaciones y condiciones de cada proyecto
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Las condiciones específicas de cada operación comercial serán las
              establecidas en la cotización, propuesta, orden de compra,
              contrato, ficha técnica u otros documentos o comunicaciones
              aceptados entre las partes, según corresponda.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Entre dichas condiciones pueden encontrarse precios, impuestos,
              cantidades, especificaciones de las prendas, materiales, colores,
              tallas, personalizaciones, muestras, condiciones de pago, plazos
              de producción, fechas y condiciones de entrega.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              En caso de diferencia entre la información general publicada en
              este sitio y las condiciones expresamente acordadas para un
              proyecto, prevalecerán las condiciones particulares aceptadas por
              las partes para dicho proyecto.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              4. Cobertura y entregas
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Cotton Country atiende requerimientos de empresas y organizaciones
              en todo el territorio peruano y puede evaluar proyectos para
              clientes ubicados en el extranjero.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Las condiciones de transporte, despacho, entrega, exportación,
              costos logísticos, responsabilidades y documentación aplicable se
              determinarán para cada proyecto de acuerdo con el destino y las
              condiciones comerciales acordadas.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Los plazos informados para fabricación o entrega dependerán de las
              características de cada pedido y de las condiciones expresamente
              acordadas con el cliente.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              5. Información proporcionada por el cliente
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              El cliente es responsable de proporcionar información suficiente
              y correcta para la evaluación y ejecución de su requerimiento,
              incluyendo, cuando corresponda, especificaciones, cantidades,
              tallas, artes, logotipos, colores, direcciones de entrega y demás
              información necesaria para el proyecto.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Las modificaciones posteriores a una aprobación o al inicio de la
              producción podrán afectar precios, cantidades, especificaciones o
              fechas de entrega y deberán ser evaluadas según las circunstancias
              de cada proyecto.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              6. Propiedad intelectual
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Los contenidos propios del sitio, incluyendo textos, fotografías,
              diseños, elementos gráficos, marcas, logotipos y demás materiales,
              están protegidos por la legislación aplicable sobre propiedad
              intelectual e industrial.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Su publicación en este sitio no concede autorización para
              reproducirlos, distribuirlos, modificarlos o utilizarlos
              comercialmente sin autorización del titular correspondiente,
              salvo los usos permitidos por ley.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Las marcas, logotipos, diseños u otros materiales proporcionados
              por clientes para la ejecución de un proyecto seguirán siendo
              responsabilidad de quien los proporcione respecto de los derechos
              necesarios para su utilización.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              7. Disponibilidad y funcionamiento del sitio
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Cotton Country procura mantener el sitio disponible y actualizado,
              pero no garantiza que su funcionamiento sea permanente,
              ininterrumpido o libre de errores.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              El sitio podrá ser modificado, actualizado o temporalmente
              interrumpido por razones técnicas, de seguridad, mantenimiento o
              por circunstancias ajenas al control razonable de Cotton Country.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              8. Enlaces y servicios de terceros
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              El sitio puede contener enlaces o utilizar servicios tecnológicos
              proporcionados por terceros. Cuando el usuario accede a sitios
              externos, su utilización se encuentra sujeta a las condiciones y
              políticas del tercero correspondiente.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Cotton Country no controla el contenido, disponibilidad o
              funcionamiento de sitios web externos enlazados desde esta web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              9. Protección de datos personales
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              El tratamiento de datos personales realizado a través del sitio se
              encuentra descrito en nuestra Política de Privacidad.
            </p>

            <Link
              href="/privacidad"
              className="mt-5 inline-flex font-medium text-[#01018B] hover:underline"
            >
              Consultar Política de Privacidad
            </Link>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              10. Libro de Reclamaciones
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Cuando resulte aplicable conforme a la legislación peruana de
              protección al consumidor, los consumidores podrán utilizar el
              Libro de Reclamaciones puesto a su disposición por Cotton Country.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Esta disposición no modifica la naturaleza ni las condiciones de
              las relaciones comerciales celebradas entre empresas cuando estas
              se encuentren fuera del ámbito de aplicación de la normativa de
              protección al consumidor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              11. Legislación aplicable y relaciones comerciales
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Estos Términos y Condiciones se rigen por la legislación peruana.
            </p>

            <p className="mt-4 text-gray-700 leading-7">
              Las controversias relacionadas con una operación comercial
              específica se atenderán conforme a las condiciones contractuales
              acordadas entre Cotton Country y el cliente y a los mecanismos
              previstos por la legislación aplicable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              12. Modificaciones
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Cotton Country podrá actualizar estos Términos y Condiciones para
              reflejar cambios en sus servicios, procesos, funcionamiento del
              sitio o normativa aplicable. La versión vigente será la publicada
              en este sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-950">
              13. Contacto
            </h2>

            <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-gray-700 leading-7">
                Para consultas relacionadas con este sitio o con nuestros
                servicios puedes escribir a{" "}
                <a
                  href="mailto:info@cottoncountry.com.pe"
                  className="font-medium text-[#01018B] hover:underline"
                >
                  info@cottoncountry.com.pe
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}