
/* ==================================
   DATOS DE LA INVITACIÓN
================================== */

const CONFIG = {

    nombre: "Silvana",

    // Fecha en formato AAAA-MM-DDTHH:MM
    fecha: "2026-12-08T17:00:00",

    fechaTexto: "MARTES 8 DE DICIEMBRE DE 2026",

    fechaLarga: "Martes 8 de Diciembre de 2026",

    horario: "17:00 hs",

    salon: "Mi casa",

    direccion: "Deoclesio Garia 364 - Timbre 3",



    // Número con código de país y área
    whatsapp: "5492604677107",

    album: ""

};


/* ==================================
   MOSTRAR LOS DATOS
================================== */

document.getElementById("nombrePortada").textContent =
    CONFIG.nombre;

document.getElementById("nombreFirma").textContent =
    CONFIG.nombre;

document.getElementById("nombreFinal").textContent =
    CONFIG.nombre;

document.getElementById("fechaPortada").textContent =
    CONFIG.fechaTexto;

document.getElementById("fechaEvento").textContent =
    CONFIG.fechaLarga;

document.getElementById("horarioEvento").textContent =
    CONFIG.horario;

document.getElementById("salonEvento").textContent =
    CONFIG.salon;

document.getElementById("direccionEvento").textContent =
    CONFIG.direccion;


document.getElementById("enlaceAlbum").href =
    CONFIG.album;


/* ==================================
   ABRIR INVITACIÓN
================================== */

const botonAbrir =
    document.getElementById("botonAbrir");

const invitacion =
    document.getElementById("invitacion");

botonAbrir.addEventListener("click", function() {

    invitacion.classList.remove("oculto");

    invitacion.scrollIntoView({
        behavior: "smooth"
    });

});


/* ==================================
   CUENTA REGRESIVA
================================== */

function actualizarContador() {

    const fechaEvento = new Date(CONFIG.fecha).getTime();

    const ahora = new Date().getTime();

    const diferencia = fechaEvento - ahora;

    if (isNaN(fechaEvento) || diferencia <= 0) {

        document.getElementById("dias").textContent = "00";
        document.getElementById("horas").textContent = "00";
        document.getElementById("minutos").textContent = "00";
        document.getElementById("segundos").textContent = "00";

        return;
    }

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    document.getElementById("dias").textContent =
        String(dias).padStart(2, "0");

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");

}


// Actualizar inmediatamente
actualizarContador();

// Actualizar cada segundo
setInterval(actualizarContador, 1000);


/* ==================================
   CONFIRMAR ASISTENCIA POR WHATSAPP
================================== */

const formulario =
    document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre =
        document.getElementById("nombreInvitado").value;

    const asistencia =
        document.getElementById("asistencia").value;

    const cantidad =
        document.getElementById("cantidad").value;

    if (!/^549\d{10}$/.test(CONFIG.whatsapp)) {

        alert("Primero configurá el número de WhatsApp.");

        return;
    }

    const mensaje =
        `Hola! Soy ${nombre}. ${asistencia}. ` +
        `Cantidad de personas: ${cantidad}. ` +
        `Confirmo para los XV de ${CONFIG.nombre}.`;

    const enlace =
        "https://wa.me/" +
        CONFIG.whatsapp +
        "?text=" +
        encodeURIComponent(mensaje);

    window.open(enlace, "_blank");

});


/* ==================================
   ÁLBUM DE FOTOS
================================== */

document.getElementById("enlaceAlbum")
    .addEventListener("click", function(event) {

        if (CONFIG.album === "") {

            event.preventDefault();

            alert(
                "Todavía no se configuró el enlace del álbum."
            );

        }

    });
