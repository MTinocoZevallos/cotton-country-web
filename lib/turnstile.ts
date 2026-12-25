import { NextResponse } from "next/server"

const tokenErrors = new Set(["missing-input-response", "invalid-input-response", "timeout-or-duplicate"])
const serviceErrors = new Set(["missing-input-secret", "invalid-input-secret", "bad-request", "internal-error"])

export async function verifyTurnstile(secret: string, token: string) {
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    })
    const data = await response.json()
    if (response.ok && data?.success === true) return null

    const codes: unknown[] = Array.isArray(data?.["error-codes"]) ? data["error-codes"] : []
    console.error("Turnstile Siteverify", response.status, codes.map(code =>
      typeof code === "string" && (tokenErrors.has(code) || serviceErrors.has(code)) ? code : "unknown-code"
    ))
    if (response.ok && codes.length && codes.every(code => typeof code === "string" && tokenErrors.has(code))) {
      return NextResponse.json({ error: "La validación de seguridad falló. Inténtalo nuevamente." }, { status: 400 })
    }
  } catch {
    console.error("Turnstile Siteverify: servicio sin respuesta válida")
  }
  return NextResponse.json({ error: "La validación de seguridad no está disponible. Inténtalo nuevamente en unos momentos." }, { status: 503 })
}
