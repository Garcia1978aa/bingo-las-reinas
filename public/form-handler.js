// Este script se encarga de sincronizar los campos del formulario
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("preventaForm")

  if (form) {
    // Sincronizar campos antes del envío
    form.addEventListener("submit", () => {
      try {
        // Obtener valores de los campos visibles
        const nombreValue = document.getElementById("nombre").value
        const emailValue = document.getElementById("email").value
        const telefonoValue = document.getElementById("telefono").value

        // Asignar valores a todos los posibles campos que Google Sheets podría estar esperando
        if (document.getElementById("name")) document.getElementById("name").value = nombreValue
        if (document.getElementById("phone")) document.getElementById("phone").value = telefonoValue
        if (document.getElementById("Nombre")) document.getElementById("Nombre").value = nombreValue
        if (document.getElementById("Teléfono")) document.getElementById("Teléfono").value = telefonoValue
        if (document.getElementById("Telefono")) document.getElementById("Telefono").value = telefonoValue
        if (document.getElementById("Email")) document.getElementById("Email").value = emailValue

        console.log("Formulario preparado para envío con los siguientes datos:")
        console.log("Nombre:", nombreValue)
        console.log("Email:", emailValue)
        console.log("Teléfono:", telefonoValue)
      } catch (error) {
        console.error("Error al sincronizar campos:", error)
      }
    })
  }
})
