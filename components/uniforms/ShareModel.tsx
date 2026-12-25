"use client"

import { useState } from "react"
import { Link2, MessageCircle } from "lucide-react"

export default function ShareModel({ url }: { url: string }) {
  const [result, setResult] = useState<"copied" | "manual" | null>(null)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setResult("copied")
    } catch {
      setResult("manual")
    }
  }

  const action = "inline-flex items-center gap-2 py-3 text-sm text-[#01018B] hover:underline cursor-pointer"
  return (
    <div className="mt-6 border-t border-stone-200 pt-2">
      <div className="flex flex-wrap gap-x-6">
        <button type="button" onClick={copyLink} className={action}>
          <Link2 size={17} aria-hidden /> Copiar enlace
        </button>
        <a href={`https://wa.me/?text=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className={action}>
          <MessageCircle size={17} aria-hidden /> Compartir por WhatsApp
        </a>
      </div>
      <div role="status" className="text-sm">
        {result === "copied" && "Enlace copiado"}
        {result === "manual" && (
          <label>Selecciona y copia el enlace
            <input readOnly value={url} onFocus={event => event.target.select()} className="mt-2 w-full rounded border p-2" />
          </label>
        )}
      </div>
    </div>
  )
}
