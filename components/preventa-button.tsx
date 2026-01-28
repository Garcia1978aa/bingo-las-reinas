"use client"

import Link from "next/link"

export function PreventaButton() {
  const handleClick = () => {
    // Trackeo de conversiones
    if (typeof window !== "undefined") {
      if ((window as any).fbq) {
        ;(window as any).fbq("track", "InitiateCheckout")
      }
      if (typeof (window as any).gtag !== "undefined") {
        ;(window as any).gtag("event", "conversion", { send_to: "AW-1013912855350245/preventa" })
      }
    }
  }

  return (
    <Link href="/preventa" onClick={handleClick} className="btn-glam">
      RESERVA EN PREVENTA
    </Link>
  )
}
