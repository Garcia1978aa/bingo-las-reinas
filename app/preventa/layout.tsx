import type React from "react"
import Script from "next/script"

export default function PreventaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <Script src="/form-handler.js" strategy="afterInteractive" />
    </>
  )
}
