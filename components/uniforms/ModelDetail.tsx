import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { contactHref } from "@/lib/contact-context"
import { garmentCategories, modelPath, type Garment } from "@/lib/uniforms"
import { editorialSerif } from "@/components/home-font"
import ShareModel from "./ShareModel"
import styles from "./uniforms.module.css"

export default function ModelDetail({ model }: { model: Garment }) {
  const category = garmentCategories.find(item => item.id === model.category)!
  const path = modelPath(model.category, model.slug)
  const back = category.id === "guardapolvos" ? model.id : `modelo-${model.number}`

  return (
    <div className={`${styles.page} ${editorialSerif.variable}`}>
      <div className={styles.container}>
        <div className="pt-8">
          <Link href={`${category.href}#${back}`} className={styles.link}>
            <ArrowLeft size={16} className="inline mr-2" aria-hidden />Ver {category.name.toLowerCase()}
          </Link>
        </div>
        <article className="grid items-center gap-8 pt-8 pb-20 md:grid-cols-2 lg:gap-20">
          <Image src={model.image} alt={model.alt} width={model.width} height={model.height}
            sizes="(max-width: 767px) 100vw, 50vw" preload
            className="mx-auto max-h-[70vh] w-full rounded-3xl object-contain" />
          <div className="min-w-0">
            <p className={styles.eyebrow}>{category.name} · Modelo {model.number}</p>
            <h1 className="break-words">{model.name}</h1>
            <p className={styles.copy}>{model.description}</p>
            {model.details?.length && (
              <ul className={styles.list}>
                {model.details.map(detail => <li key={detail}>{detail}</li>)}
              </ul>
            )}
            <Link className={`${styles.button} mt-8`} href={contactHref({ source_path: path })}>
              Solicitar propuesta <ArrowUpRight size={18} aria-hidden />
            </Link>
            <ShareModel key={path} url={`https://cottoncountry.com.pe${path}`} />
          </div>
        </article>
      </div>
    </div>
  )
}
