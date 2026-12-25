import { garmentMetadata } from "@/lib/garment-metadata"
import { garments, modelPath } from "@/lib/uniforms"
import { contactHref } from "@/lib/contact-context"
import Image from "next/image"
import Link from "next/link"

const items = [
  "pantalon-corte-chino-caballero", "pantalon-corte-chino-dama",
  "pantalon-corte-jean-caballero", "pantalon-corte-jean-dama",
].map(slug => garments.find(item => item.slug === slug)!)

export const metadata = garmentMetadata(
  items[0].category, items[0],
  "Pantalones corporativos | Cotton Country",
  "Pantalones de corte chino y jean para dama y caballero. Encuentra opciones para equipos administrativos, comerciales y operativos.",
  "/uniformes/pantalones",
)

export default function PantalonesPage() {
  return (
    <div className="pt-20 bg-white">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-10">
          <Link href="/uniformes" className="text-sm text-[#01018B] hover:underline">
            ← Volver a uniformes
          </Link>
        </div>

        <div className="max-w-3xl mb-14">
          <p className="text-sm font-medium text-[#01018B] mb-3">
            Uniformes / Pantalones
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
            Pantalones corporativos
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Pantalones diseñados para complementar uniformes corporativos,
            comerciales y operativos, combinando presentación profesional,
            comodidad y resistencia para el uso diario.
          </p>
        </div>

        <nav aria-label="Pantalones por categoría" className="mb-10 flex flex-wrap gap-6 text-[#01018B] underline underline-offset-4">
          <Link href="/uniformes/pantalones-dama">Pantalones de dama</Link>
          <Link href="/uniformes/pantalones-caballero">Pantalones de caballero</Link>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
            >
              <div className="relative h-[420px] w-full">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {item.name}
                </h2>

                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
                <Link className="mt-5 inline-block text-sm text-[#01018B] underline underline-offset-4" href={modelPath(item.category, item.slug)}>
                  Ver modelo →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-[#01018B] px-8 py-10 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold">
              ¿Necesitas pantalones corporativos para tu equipo?
            </h2>
            <p className="mt-2 text-white/80">
              Solicita una propuesta según el diseño, tejido, cantidad y uso requerido.
            </p>
          </div>

          <a
            href={contactHref({ source_path: "/uniformes/pantalones" })}
            className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#01018B] hover:bg-gray-100 transition"
          >
            Solicitar propuesta
          </a>
        </div>
      </section>
    </div>
  )
}