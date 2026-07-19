const fechaReporte = document.getElementById("fecha-reporte");
const botonRecomendaciones = document.getElementById("toggle-recomendaciones");
const listaRecomendaciones = document.getElementById("lista-recomendaciones");
const mensajeReplicas = document.getElementById("mensaje-replicas");
const imagenRecomendaciones = document.getElementById("imagen-recomendaciones");

// Inserta la fecha actual en formato local de Guatemala.
const fechaActual = new Date().toLocaleDateString("es-GT", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});

fechaReporte.textContent = `Reporte actualizado: ${fechaActual}`;

// Alterna la visibilidad de la lista y la imagen de recomendaciones.
botonRecomendaciones.addEventListener("click", () => {
    const estaOculto = listaRecomendaciones.classList.toggle("hidden");
    imagenRecomendaciones.classList.toggle("hidden", estaOculto);

    botonRecomendaciones.textContent = estaOculto
        ? "Mostrar recomendaciones"
        : "Ocultar recomendaciones";
});

// Cambia el texto de replicas para dar un aviso mas claro.
setTimeout(() => {
    mensajeReplicas.textContent =
        "Recuerda: las replicas pueden ocurrir minutos, horas o dias despues. Mantente atento a comunicados oficiales y evita zonas con danos visibles.";
}, 2500);
