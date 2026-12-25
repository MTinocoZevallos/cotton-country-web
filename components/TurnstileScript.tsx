"use client"

import Script from "next/script"
import { useState } from "react"

export default function TurnstileScript({ onReady }: { onReady: () => void }) {
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)
  const url = "https://challenges.cloudflare.com/turnstile/v0/api.js"

  return <>
    <Script
      key={attempt}
      src={attempt ? `${url}?render=explicit&retry=${attempt}` : url}
      strategy="afterInteractive"
      onReady={onReady}
      onError={() => setFailed(true)}
    />
    {failed && <div data-nosnippet>
      <p role="alert">No se pudo cargar la validación de seguridad. Comprueba tu conexión y vuelve a intentarlo.</p>
      <button type="button" className="underline" onClick={() => {
        setFailed(false)
        setAttempt(previous => previous + 1)
      }}>Reintentar validación</button>
    </div>}
  </>
}
