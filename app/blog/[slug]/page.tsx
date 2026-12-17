import { posts, postPath } from "@/lib/blog"

export { default, generateMetadata } from "../../[slug]/page"
export const dynamicParams = false

export function generateStaticParams() {
  return posts.filter(post => postPath(post).startsWith("/blog/")).map(post => ({ slug: post.slug }))
}
