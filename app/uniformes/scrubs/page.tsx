import { garmentMetadata } from "@/lib/garment-metadata"
import { garments, modelPath } from "@/lib/uniforms"
import { contactHref } from "@/lib/contact-context"
import Image from "next/image"
import Link from "next/link"

const items = garments.filter(item => item.category === "scrubs")

export const metadata = garmentMetadata(
  "scrubs", items[0],
  "Scrubs y uniformes para salud | Cotton Country",
  "Scrubs para equipos de odontología, clínicas y centros de salud. Explora diseños y acabados para la jornada de atención.",
  "/uniformes/scrubs",
)

export default function ScrubsPage() {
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
            Uniformes / Scrubs
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
            Scrubs y uniformes para salud
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Prendas diseñadas para profesionales de salud que requieren
            comodidad, higiene, libertad de movimiento y una presentación
            profesional durante toda la jornada laboral.
          </p>
        </div>

        <div className="max-w-md">
          {items.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
            >
              <div className="relative h-[520px] w-full">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="p-6">
                <h2 id={`modelo-${item.number}`} className="scroll-mt-24 text-xl font-semibold text-gray-900">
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
              ¿Necesitas uniformes para profesionales de salud?
            </h2>
            <p className="mt-2 text-white/80">
              Solicita una propuesta según el diseño, tejido, cantidad y uso requerido.
            </p>
          </div>

          <a
            href={contactHref({ source_path: "/uniformes/scrubs" })}
            className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-medium text-[#01018B] hover:bg-gray-100 transition"
          >
            Solicitar propuesta
          </a>
        </div>
      </section>
    </div>
  )
}