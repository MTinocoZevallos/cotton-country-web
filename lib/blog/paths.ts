import { postCategoryIds } from "./taxonomy"
import { documentaryBlogAliases } from "./legacy-aliases"

export const BLOG_ORIGIN = "https://cottoncountry.com.pe"
const slugs = new Set(Object.keys(postCategoryIds))

const blogPrefixedSlugs = new Set([
  "empaques-sostenibles-y-bioseguridad-en-el-transporte-de-prendas",
  "materiales-textiles-inteligentes-segun-el-tipo-de-uniformes",
  "medalla-de-oro-en-uniformes",
  "por-que-destinen-los-uniformes",
  "por-que-encogen-las-telas",
  "que-significa-algodon-24-1-30-1",
  "ubicacion-cintas-reflectivas-uniformes",
  "un-tejido-llamado-gaza",
  "como-cuidar-tu-mascarilla-de-tela-certificada",
  "mascarillas-y-covid-19",
  "disenador-a-sus-disenos",
  "sector-textil-peruano-emergencia-productividad-2026",
])

export function postPath(post: { slug: string; canonicalPath?: string }) {
  if (blogPrefixedSlugs.has(post.slug)) return `/blog/${post.slug}`
  return post.canonicalPath ?? `/${post.slug}`
}

// Only aliases with an identified equivalent are normalized. Unknown URLs stay unknown.
export function normalizeBlogHref(href: string): string | undefined {
  const value = href.trim().replace(/&amp;/g, "&")
  if (/^[#?]/.test(value)) return value
  if (!value || value.startsWith("//") || /[\u0000-\u0020\u007f]/.test(value)) return undefined
  let url: URL
  try { url = new URL(value, BLOG_ORIGIN) } catch { return undefined }
  if (!["http:", "https:"].includes(url.protocol)) return undefined
  const local = ["cottoncountry.com.pe", "www.cottoncountry.com.pe"].includes(url.hostname)
  if (!local) return url.href
  const path = url.pathname.replace(/\/+$/, "") || "/"
  const slug = path.startsWith("/blog/") ? path.slice(6) : path.slice(1)
  const identifiedSlug = documentaryBlogAliases[slug] ?? slug
  const canonical = slugs.has(identifiedSlug) ? postPath({ slug: identifiedSlug }) : path
  return `${canonical}${url.search}${url.hash}`
}
