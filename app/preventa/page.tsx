"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const PreVentaForm = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState("")

  // Actualiza los nombres de los campos en el formulario para que coincidan exactamente con lo que espera el script
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError("")

    try {
      // Obtener el formulario
      const form = e.currentTarget as HTMLFormElement
      const formData = new FormData()

      // Asegurarnos de que los nombres de los campos coincidan con lo que espera el script
      formData.append("nombre", name) // Usar "nombre" en lugar de "name"
      formData.append("email", email)
      formData.append("telefono", phone) // Usar "telefono" en lugar de "phone"

      console.log("Enviando datos:", { nombre: name, email, telefono: phone })

      // URL actualizada del script de Google Apps Script
      const scriptURL =
        "https://script.google.com/macros/s/AKfycbz7xavXU2RrsE8uVK1EJX6NtjkBapt0GvN-SF8AD1qngoXWIYJZeNz-4VyrS_ehekMW/exec"

      // Enviar datos directamente al script de Google
      const response = await fetch(scriptURL, {
        method: "POST",
        body: formData,
        mode: "no-cors", // Importante para evitar errores CORS
      })

      console.log("Respuesta recibida", response)

      // Como usamos no-cors, no podemos leer la respuesta
      // Asumimos éxito si no hay error
      setSubmitSuccess(true)
      setName("")
      setEmail("")
      setPhone("")

      // Trackear conversión si está disponible
      if (typeof window !== "undefined") {
        if ((window as any).fbq) {
          ;(window as any).fbq("track", "Lead")
        }
      }
    } catch (error) {
      console.error("Error:", error)
      setSubmitError("Hubo un error al enviar el formulario. Por favor inténtalo de nuevo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Actualiza los nombres de los campos en el formulario
  return (
    <div className="min-h-screen bg-black py-16 px-4">
      <div className="max-w-[500px] mx-auto">
        <Link href="/" className="flex items-center text-[#ff00aa] hover:text-[#d4af37] transition-colors mb-6">
          <ArrowLeft size={16} className="mr-1" />
          <span>Volver a la página principal</span>
        </Link>

        <div className="bg-gradient-to-br from-[#ff00aa] via-[#ff5722] to-[#d4af37] p-1 rounded-[12px] shadow-[0_0_30px_rgba(255,0,170,0.5)] mt-[40px]">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-[30px]">
            {submitSuccess ? (
              // Mensaje de éxito
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[#ff00aa] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-[#ff00aa] mb-4">¡Registro confirmado! 🎯</h2>
                <div className="space-y-4 text-gray-800">
                  <p className="font-medium">Estás oficialmente en la lista VIP.</p>
                  <div className="bg-[#ff00aa]/10 p-4 rounded-lg">
                    <p className="font-bold mb-2">
                      ¡LISTO! 🎉<br />
                      Tu acceso VIP está confirmado. Recibirás tu enlace exclusivo el día 21/04/2025 a las 12:00, ¡24
                      horas antes que nadie!
                      <br />
                      <br />
                      Revisa tu correo (y spam) ese día. ¡Las entradas vuelan!
                    </p>
                  </div>
                </div>
                <Link
                  href="/"
                  className="inline-block mt-6 bg-gradient-to-r from-[#ff00aa] to-[#d4af37] text-white py-2 px-6 rounded-full font-bold hover:opacity-90 transition-all"
                >
                  Volver al inicio
                </Link>
              </div>
            ) : (
              // Formulario cuando aún no se ha enviado con éxito
              <>
                <h1 className="text-[28px] text-[#ff00aa] text-center mb-[25px] font-bold">
                  🎟️ REGISTRO PARA PREVENTA 👑
                </h1>

                {/* Formulario con nombres de campos actualizados */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-[20px]">
                    <label htmlFor="nombre" className="block mb-[8px] font-semibold text-[#495057]">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej: María González"
                      className="w-full p-[12px_15px] border-2 border-[#ff00aa]/30 rounded-[8px] text-[16px] transition-colors focus:border-[#ff00aa] focus:outline-none"
                    />
                  </div>

                  <div className="mb-[20px]">
                    <label htmlFor="email" className="block mb-[8px] font-semibold text-[#495057]">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ej: tu@email.com"
                      className="w-full p-[12px_15px] border-2 border-[#ff00aa]/30 rounded-[8px] text-[16px] transition-colors focus:border-[#ff00aa] focus:outline-none"
                    />
                  </div>

                  <div className="mb-[20px]">
                    <label htmlFor="telefono" className="block mb-[8px] font-semibold text-[#495057]">
                      Teléfono (opcional)
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej: +34 600 000 000"
                      className="w-full p-[12px_15px] border-2 border-[#ff00aa]/30 rounded-[8px] text-[16px] transition-colors focus:border-[#ff00aa] focus:outline-none"
                    />
                  </div>

                  {submitError && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">{submitError}</div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#ff00aa] to-[#d4af37] text-white border-none p-[14px] rounded-[8px] cursor-pointer text-[16px] font-semibold mt-[10px] transition-all hover:shadow-[0_5px_15px_rgba(255,0,170,0.4)] transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? "ENVIANDO..." : "ENVIAR"}
                  </button>
                </form>

                {/* Texto final */}
                <p className="text-sm text-center mt-4 font-medium text-[#ff00aa]">
                  ¡Las entradas están a punto de volar! 🎟️✨ Apúntate ahora y serás la primera en saber CUÁNDO (y dónde)
                  lanzamos las entradas ¡No te quedes fuera, reina! 👑
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PreVentaForm
