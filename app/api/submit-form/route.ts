import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Obtener los datos del formulario
    const formData = await request.formData()

    // Extraer los valores
    const nombre = formData.get("nombre")
    const email = formData.get("email")
    const telefono = formData.get("telefono")

    console.log("Datos recibidos:", { nombre, email, telefono })

    // URL del script de Google Sheets actualizada
    const scriptURL =
      "https://script.google.com/macros/s/AKfycbz7xavXU2RrsE8uVK1EJX6NtjkBapt0GvN-SF8AD1qngoXWIYJZeNz-4VyrS_ehekMW/exec"

    // Enviar los datos a Google Sheets
    const response = await fetch(scriptURL, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Error en la respuesta: ${response.status}`)
    }

    // Devolver respuesta exitosa
    return NextResponse.json({ success: true, message: "Datos enviados correctamente" })
  } catch (error) {
    console.error("Error al procesar el formulario:", error)
    return NextResponse.json({ success: false, message: "Error al procesar el formulario" }, { status: 500 })
  }
}
