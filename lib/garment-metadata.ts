import type { Metadata } from "next"
import { socialImageUrl } from "./social"
import { modelPath, type GarmentCategory } from "./uniforms"
import type { GarmentModel } from "./garment-models"

export function garmentMetadata(
  category: GarmentCategory,
  model: Pick<GarmentModel, "slug" | "alt">,
  title: string,
  description: string,
  path = modelPath(category, model.slug),
): Metadata {
  const image = {
    url: socialImageUrl(`/og${modelPath(category, model.slug)}.jpg`),
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: model.alt,
  }
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, images: [image],
      type: "website", siteName: "Cotton Country", locale: "es_PE",
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
