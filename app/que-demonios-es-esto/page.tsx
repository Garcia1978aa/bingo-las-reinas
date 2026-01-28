"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

export default function QueDemoniosEsEstoPage() {
  // Añadir fuente Playfair Display
  useEffect(() => {
    const link = document.createElement("link")
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Montserrat:wght@400;700&display=swap"
    link.rel = "stylesheet"
    document.head.appendChild(link)

    return () => {
      document.head.removeChild(link)
    }
  }, [])

  // Función para trackear la conversión en Meta Pixel
  const handlePreventaClick = () => {
    if (typeof window !== "undefined" && (window as any).fbq) {
      console.log("Tracking InitiateCheckout event")
      ;(window as any).fbq("track", "InitiateCheckout")
    }
  }

  return (
    <div
      className="min-h-screen text-white py-6 relative"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        background: "#000000", // Fondo negro sólido en lugar de imagen
      }}
    >
      {/* Eliminada la imagen de fondo */}

      {/* Reducir el espacio adicional en la parte superior */}
      <div className="h-8 md:h-12"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Título H1 - ACTUALIZADO Y REDUCIDO */}
        <h1
          className="text-xl md:text-3xl font-bold text-center mb-3 text-[#E6E18F] bg-black/60 p-3 rounded-lg"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Esto no es solo un bingo. Es una ceremonia. Un delirio colectivo. Un pacto silencioso entre mujeres que saben
          lo que hacen cuando entran a un sitio como este.
        </h1>

        {/* Subtítulo H2 - ACTUALIZADO */}
        <h2 className="text-sm md:text-lg text-center mb-4 text-white bg-black/60 p-3 rounded-lg">
          Bingo Las Reinas del Cartón es un lugar donde el cartón importa, pero tú mucho más. Una noche donde los
          números se cruzan con la nostalgia, el humor con el champán, el azar con el arte de estar divina. Aquí se
          viene a jugar, sí. Pero también a lucirse, a gritar con estilo, a dejar claro que lo tuyo no es una fase: es
          un estilo de vida.
        </h2>

        {/* Reducir el tamaño de las imágenes para que ocupen menos espacio vertical */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* Imagen 1 - ACTUALIZADA CON NUEVO TEXTO Y ALTURA REDUCIDA */}
          <div className="bg-black/30 p-2 rounded-xl overflow-hidden group cursor-pointer border border-[#d63400]/30 hover:border-[#d63400] transition-all duration-300">
            <div className="relative h-48 md:h-56 rounded overflow-hidden">
              <Image
                src="/images/reina-grito-pelao.png"
                alt="Reina a Grito Pelao"
                fill
                style={{ objectFit: "cover" }}
                className="transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4"></div>
              </div>
            </div>
            <div className="text-center mt-2">
              <p className="text-[#E6E18F] font-medium text-sm">
                Ya sabemos quién entra cuando suena un aplauso que no estaba previsto. Puro pecho, puro arte, pura rabia
                elegante.
              </p>
            </div>
          </div>

          {/* Imagen 2 - ACTUALIZADA CON NUEVO TEXTO Y ALTURA REDUCIDA */}
          <div className="bg-black/30 p-2 rounded-xl overflow-hidden group cursor-pointer border border-[#d63400]/30 hover:border-[#d63400] transition-all duration-300">
            <div className="relative h-48 md:h-56 rounded overflow-hidden">
              <Image
                src="/images/reina-copita-veneno.png"
                alt="Reina de la Copita y el Veneno"
                fill
                style={{ objectFit: "cover", objectPosition: "center 30%" }}
                className="transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4"></div>
              </div>
            </div>
            <div className="text-center mt-2">
              <p className="text-[#E6E18F] font-medium text-sm">
                Siempre impecable, siempre afilada. Va vestida de verdad incómoda con abrigo de ironía.
              </p>
            </div>
          </div>

          {/* Imagen 3 - ACTUALIZADA CON NUEVO TEXTO Y ALTURA REDUCIDA */}
          <div className="bg-black/30 p-2 rounded-xl overflow-hidden group cursor-pointer border border-[#d63400]/30 hover:border-[#d63400] transition-all duration-300">
            <div className="relative h-48 md:h-56 rounded overflow-hidden">
              <Image
                src="/images/reina-perfil-irrepetible.png"
                alt="Reina del Perfil Irrepetible"
                fill
                style={{ objectFit: "cover" }}
                className="transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4"></div>
              </div>
            </div>
            <div className="text-center mt-2">
              <p className="text-[#E6E18F] font-medium text-sm">
                No se parece a nadie. Por eso es inolvidable. Cuando entra, nadie sabe qué va a pasar. Pero pasa algo.
                Siempre.
              </p>
            </div>
          </div>

          {/* Imagen 4 - ACTUALIZADA CON NUEVO TEXTO Y ALTURA REDUCIDA */}
          <div className="bg-black/30 p-2 rounded-xl overflow-hidden group cursor-pointer border border-[#d63400]/30 hover:border-[#d63400] transition-all duration-300">
            <div className="relative h-48 md:h-56 rounded overflow-hidden">
              <Image
                src="/images/reina-humo-desden.png"
                alt="Reina del Humo y del Desdén"
                fill
                style={{ objectFit: "cover" }}
                className="transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4"></div>
              </div>
            </div>
            <div className="text-center mt-2">
              <p className="text-[#E6E18F] font-medium text-sm">
                Silenciosa, impenetrable, glacialmente elegante. Tacones de aguja y paciencia corta. Su mejor arma: la
                indiferencia.
              </p>
            </div>
          </div>
        </div>

        {/* Nuevo texto descriptivo con fondo semitransparente para mejor legibilidad */}
        <div className="mt-6 mb-8 bg-black/70 p-5 rounded-xl border border-[#d63400]/30">
          <p className="text-white mb-3 text-sm md:text-base">
            La inspiración viene de nuestras grandes —las folclóricas de plató y escándalo, las divas de barrio, las
            musas del VHS—, pero también de ti, que llevas años queriendo un evento donde tus vestidos y tu look
            encuentren por fin su público adecuado.
          </p>

          <p className="text-white mb-3 text-sm md:text-base">
            Hay dress code, y no es negociable: gafas de sol aunque sea invierno, actitud de novela, uñas rojas,
            cigarrillos de postín, dorados, perlas y mirada de femme fatale que sabe cuándo callar y cuándo incendiarlo
            todo. Porque si no vas a convertirte en el recuerdo de alguien, ¿para qué sales de casa?
          </p>

          <p className="text-white mb-3 text-sm md:text-base">
            Monólogos, premios, DJ Set, karaoke, lip sync, pasarela fatal… La energía ya está servida. Las que saben, lo
            sienten. Lo cuentan por ESE grupo de WhatsApp, lo susurran en cenas, lo marcan en el calendario con un
            corazón rojo. Y tú, que has llegado hasta aquí, ya lo sabes: esto va contigo. Después de esta noche, nada
            volverá a ser igual. Y todo el mundo sabrá que tú estuviste allí.
          </p>

          <p className="text-[#E6E18F] font-medium text-center text-base mt-4">
            ¿Que qué demonios es esto? Esto no es un bingo cariño, es tu nueva obsesión.
          </p>
        </div>

        {/* Caja para texto debajo de las imágenes - MEJORADO EL COLOR */}
        <div className="max-w-md ml-0 mr-auto bg-[#ff00aa]/20 p-4 rounded-xl mb-8 border border-[#ff00aa]/50 shadow-[0_5px_15px_rgba(255,0,170,0.2)]">
          <h3 className="text-lg font-bold mb-3 text-[#d4af37]">Lo que te espera en Bingo Las Reinas del Cartón:</h3>

          <ul className="space-y-1 text-white text-sm">
            <li className="flex items-start">
              <div className="bg-[#d4af37] text-white rounded-full w-2 h-2 flex-shrink-0 mt-2 mr-3"></div>
              <span>
                Rondas de bingo, conciertos de las artistas más icónicas, premios, lip sync, concurso de outfits, show
                drag
              </span>
            </li>
            <li className="flex items-start">
              <div className="bg-[#d4af37] text-white rounded-full w-2 h-2 flex-shrink-0 mt-2 mr-3"></div>
              <span>Miradas de desaprobación (aka de envidia)</span>
            </li>
            <li className="flex items-start">
              <div className="bg-[#d4af37] text-white rounded-full w-2 h-2 flex-shrink-0 mt-2 mr-3"></div>
              <span>Complots de vestuario en el baño</span>
            </li>
            <li className="flex items-start">
              <div className="bg-[#d4af37] text-white rounded-full w-2 h-2 flex-shrink-0 mt-2 mr-3"></div>
              <span>Una noche de la que hablarán hasta tus nietas</span>
            </li>
            <li className="flex items-start">
              <div className="bg-[#d4af37] text-white rounded-full w-2 h-2 flex-shrink-0 mt-2 mr-3"></div>
              <span>Amistades espontáneas que durarán toda la vida</span>
            </li>
            <li className="flex items-start">
              <div className="bg-[#d4af37] text-white rounded-full w-2 h-2 flex-shrink-0 mt-2 mr-3"></div>
              <span>Y mucha resaca emocional</span>
            </li>
          </ul>
        </div>

        {/* Botón de reserva - Actualizado para dirigir a la página de preventa */}
        <div className="text-center mb-16">
          <Link
            href="/preventa"
            onClick={handlePreventaClick}
            className="inline-block bg-[#d63400] text-white px-6 py-3 rounded-full text-base font-bold hover:bg-[#d63400]/80 transition-all duration-300 hover:-translate-y-1"
          >
            RESERVA TU CARTÓN
          </Link>
        </div>
      </div>
    </div>
  )
}
