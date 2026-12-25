"use client"

import TurnstileScript from "./TurnstileScript"
import { useRef, useState } from "react"
import styles from "./home.module.css"

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          callback: (token: string) => void
          "expired-callback": () => void
          "error-callback": () => void
        }
      ) => string
      reset: (widgetId?: string) => void
    }
  }
}

export default function ContactForm({ home = false }: { home?: boolean }) {
  const formRef = useRef<HTMLFormElement | null>(null)
  const turnstileRef = useRef<HTMLDivElement | null>(null)
  const widgetIdRef = useRef<string | null>(null)

  const [turnstileToken, setTurnstileToken] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formMessage, setFormMessage] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  function renderTurnstile() {
  if (!turnstileRef.current || !window.turnstile || widgetIdRef.current) {
    return
  }

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

    if (!siteKey) {
    setIsSuccess(false)
    setFormMessage("El captcha no está configurado correctamente.")
    return
  }

  widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
    sitekey: siteKey,
    callback: (token: string) => {
      setTurnstileToken(token)
    },
    "expired-callback": () => {
      setTurnstileToken("")
    },
    "error-callback": () => {
      setTurnstileToken("")
      setIsSuccess(false)
      setFormMessage("No se pudo validar el captcha. Inténtalo nuevamente.")
    },
  })
}

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setIsSuccess(false)
    setFormMessage("")

    if (!turnstileToken) {
      setIsSubmitting(false)
      setFormMessage("Por favor completa la validación de seguridad.")
      return
    }

    try {
      const formData = new FormData(event.currentTarget)
      // Catalog and case data are needed only when preparing a submission.
      const { browserContactContext } = await import("@/lib/contact-context")

      const payload = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        ruc: formData.get("ruc"),
        message: formData.get("message"),
        turnstileToken,
        ...browserContactContext(window.location.pathname, new URLSearchParams(window.location.search)),
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      let data: { success?: boolean; error?: string; message?: string } | null = {}

      try {
        data = await response.json()
      } catch {
        data = {}
      }

      if (!response.ok || data?.success !== true) {
        setIsSuccess(false)
        setFormMessage(data?.error ?? "No se pudo enviar la solicitud.")
        return
      }

      formRef.current?.reset()

      setIsSuccess(true)
      setFormMessage("Solicitud enviada correctamente. Te contactaremos pronto.")
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: "formulario_enviado",
        form_name: "contacto_cotton_country",
      })
    } catch {
      setIsSuccess(false)
      setFormMessage("No se pudo enviar la solicitud. Inténtalo nuevamente.")
    } finally {
      setTurnstileToken("")
      setIsSubmitting(false)
      if (widgetIdRef.current !== null) {
        window.turnstile?.reset(widgetIdRef.current)
      }
    }
  }

  return (
    <>

      <section id="contacto" data-reveal={home ? "" : undefined} aria-labelledby="contact-title" className={home ? styles.contact : "w-full bg-white py-24"}>
        <div className={home ? styles.contactGrid : "max-w-5xl mx-auto px-6"}>
          <div className={home ? styles.contactIntro : "max-w-3xl mb-14"}>
            {home && <p className={styles.eyebrow}>Contacto</p>}
            <h2 id="contact-title" className="text-3xl md:text-4xl font-semibold text-gray-900">
              Solicita una propuesta personalizada
            </h2>
            <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
              Los modelos que ves en nuestra web fueron desarrollados para distintos equipos y operaciones. También podemos confeccionar cualquier diseño desde cero según lo que necesite tu organización. Cuéntanos tu idea y te preparamos una propuesta.
            </p>
          </div>

          <form
            ref={formRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Nombre y Apellido
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#01018B]"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Teléfono
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#01018B]"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Correo corporativo
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="nombre@empresa.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#01018B]"
              />
            </div>

            <div>
              <label htmlFor="ruc" className="block text-sm font-medium text-gray-700 mb-1">
                RUC
              </label>
              <input
                id="ruc"
                name="ruc"
                type="text"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#01018B]"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Cuéntanos qué tipo de uniformes necesitas
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Ejemplo: camisas corporativas, casacas o un diseño especial para tu equipo; cantidades aproximadas, colores o referencias..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#01018B]"
              />
            </div>

            <div className={home ? styles.captchaRow : "md:col-span-2"}>
              <TurnstileScript onReady={renderTurnstile} />
              <div ref={turnstileRef} />
            </div>

            {formMessage && (
              <div data-nosnippet className="md:col-span-2">
                <p className={isSuccess ? "text-sm text-green-700" : "text-sm text-red-700"}>
                  {formMessage}
                </p>
              </div>
            )}

            <div className={home ? styles.submitRow : "md:col-span-2 mt-4"}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-lg bg-[#01018B] px-8 py-4 text-white text-sm font-medium hover:bg-[#0202a8] transition disabled:opacity-60"
              >
                {isSubmitting ? "Enviando..." : "Solicitar propuesta"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
