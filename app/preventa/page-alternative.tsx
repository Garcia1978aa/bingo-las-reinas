"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, CheckCircle } from "lucide-react"

export default function PreventaPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState("")

  // Función para manejar el envío del formulario
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError("")

    try {
      // Obtener el formulario
      const form = e.currentTarget as HTMLFormElement
      const formData = new FormData(form)

      // Enviar a través de nuestra API route
      const response = await fetch("/api/submit-form", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Error al enviar el formulario")
      }

      // Éxito
      setSubmitSuccess(true)
      form.reset()
    } catch (error) {
      console.error("Error:", error)
      setSubmitError("Hubo un error al enviar el formulario. Por favor inténtalo de nuevo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black py-16 px-4">
      <div className="max-w-md mx-auto">
        {/* Botón para volver */}
        <Link href="/" className="flex items-center text-[#ff00aa] hover:text-[#d4af37] transition-colors mb-6">
          <ArrowLeft size={16} className="mr-1" />
          <span>Volver a la página principal</span>
        </Link>

        {/* Contenedor del formulario o mensaje de agradecimiento */}
        <div className="bg-gradient-to-br from-[#ff00aa] via-[#ff5722] to-[#d4af37] p-1 rounded-xl shadow-[0_0_30px_rgba(255,0,170,0.5)]">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 md:p-8">
            {submitSuccess ? (
              // Mensaje de agradecimiento cuando el formulario se ha enviado con éxito
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-[#ff00aa] mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-[#ff00aa] mb-4">¡Registro confirmado! 🎯</h2>
                <div className="space-y-4 text-gray-800">
                  <p className="font-medium">Estás oficialmente en la lista VIP.</p>
                  <div className="bg-[#ff00aa]/10 p-4 rounded-lg">
                    <p className="font-bold mb-2">Cuando lancemos:</p>
                    <ul className="text-left space-y-2 pl-6">
                      <li className="list-disc">Recibirás nuestro email FIRST</li>
                      <li className="list-disc">Tendrás acceso 24h antes que el público</li>
                      <li className="list-disc">Posibilidad de descuento exclusivo</li>
                    </ul>
                  </div>
                  <p className="italic">¡Mantén tu teléfono cerca!</p>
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
                {/* Título */}
                <h1 className="text-2xl md:text-3xl font-bold text-center mb-6 text-[#ff00aa]">
                  ✍️ REGISTRO PARA PREVENTA
                </h1>

                {/* FORMULARIO CON NOMBRES ORIGINALES */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="nombre" className="block mb-2 font-bold text-gray-800">
                      Nombre completo:
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      placeholder="Ej: Juan Pérez"
                      className="w-full p-3 border border-[#ff00aa]/30 rounded-md text-base focus:border-[#ff00aa] focus:ring-2 focus:ring-[#ff00aa]/30 transition-all"
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="email" className="block mb-2 font-bold text-gray-800">
                      Correo electrónico:
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="Ej: tu@email.com"
                      className="w-full p-3 border border-[#ff00aa]/30 rounded-md text-base focus:border-[#ff00aa] focus:ring-2 focus:ring-[#ff00aa]/30 transition-all"
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="telefono" className="block mb-2 font-bold text-gray-800">
                      Teléfono (WhatsApp):
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      required
                      placeholder="Ej: +34 600 123 456"
                      className="w-full p-3 border border-[#ff00aa]/30 rounded-md text-base focus:border-[#ff00aa] focus:ring-2 focus:ring-[#ff00aa]/30 transition-all"
                    />
                  </div>

                  {/* Botón de envío */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-gradient-to-r from-[#ff00aa] to-[#d4af37] text-white py-3 px-4 rounded-md font-bold text-base hover:opacity-90 transition-opacity mt-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ${
                      isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                  >
                    {isSubmitting ? "ENVIANDO..." : "ENVIAR"}
                  </button>

                  {/* Mensaje de error */}
                  {submitError && <p className="text-red-500 text-sm mt-2 text-center">{submitError}</p>}
                </form>

                {/* Texto final */}
                <p className="text-sm text-center mt-4 font-medium text-[#ff00aa]">
                  ¡Las entradas están a punto de volar! 🎟️✨
                  <br />
                  Apúntate ahora y serás la primera en saber CUÁNDO (y dónde) lanzamos las entradas.
                  <br />
                  ¡No te quedes fuera, reina! 👑
                </p>
              </>
            )}
          </div>
        </div>

        {/* Elementos decorativos para hacerlo más divertido */}
        <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-[#ff00aa]/20 blur-xl animate-pulse hidden md:block"></div>
        <div className="absolute bottom-20 right-10 w-20 h-20 rounded-full bg-[#d4af37]/20 blur-xl animate-pulse hidden md:block"></div>
      </div>
    </div>
  )
}
