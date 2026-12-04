const escena = document.querySelector("a-scene");
const objetos = [...document.querySelectorAll(".objeto-museo")];
const panelTitulo = document.querySelector("#panelTitulo");
const panelTexto = document.querySelector("#panelTexto");
const panelEstado = document.querySelector("#panelEstado");
const contador = document.querySelector("#contador");
const panelFinal = document.querySelector("#panelFinal");
const botonReiniciar = document.querySelector("#botonReiniciar");
const botonSilencio = document.querySelector("#botonSilencio");
const botonInicio = document.querySelector("#iniciar");
const capaInicio = document.querySelector("#capaInicio");
const capaFinal = document.querySelector("#capaFinal");
const audioAmbiente = document.querySelector("#audioAmbiente");
const visitados = new Set();
let silenciado = false;
let audioIniciado = false;

const fichas = {
  "OBJETO1": {
    "titulo": "EL ÁRBOL DE NAVIDAD",
    "texto": "El árbol decorado reúne luces, esferas y una estrella. Su tradición recuerda la reunión, la esperanza y los buenos deseos que se comparten durante las fiestas. Cada adorno puede representar un recuerdo familiar o un momento especial.",
    "estado": "Las luces se encienden con un tintineo."
  },
  "OBJETO2": {
    "titulo": "LA ESFERA NAVIDEÑA",
    "texto": "Las esferas comenzaron como adornos que evocan frutos y pequeños regalos para el árbol. Hoy existen en muchos colores y estilos; cada una aporta brillo y puede conservar el recuerdo de una celebración.",
    "estado": "La esfera responde con un suave cascabel."
  },
  "OBJETO3": {
    "titulo": "EL REGALO",
    "texto": "Un obsequio representa atención y generosidad. Más allá de su contenido, envolver y entregar un regalo expresa el deseo de compartir algo con otra persona y crear un momento significativo.",
    "estado": "El lazo resuena con una campanita."
  }
};

function actualizarContador() {
  const texto = `OBJETOS DESCUBIERTOS: ${visitados.size}/3`;
  contador.setAttribute("text", "value", texto);
  panelEstado.setAttribute("text", "value", texto);
}

function reproducirSeleccion(objeto) {
  const sonido = objeto.querySelector(".sonidoObjeto");
  if (sonido && sonido.components.sound) {
    sonido.components.sound.stopSound();
    sonido.components.sound.playSound();
  }
}

function mostrarFicha(objeto) {
  const id = objeto.dataset.objeto;
  const ficha = fichas[id];
  if (!ficha) return;
  panelTitulo.setAttribute("text", "value", ficha.titulo);
  panelTexto.setAttribute("text", "value", ficha.texto);
  panelEstado.setAttribute("text", "value", `${ficha.estado}\nDESCUBIERTOS: ${visitados.size + (visitados.has(id) ? 0 : 1)}/3`);
  objeto.setAttribute("animation__pulso", {
    property: "scale",
    from: objeto.getAttribute("scale").x,
    to: objeto.getAttribute("scale").x * 1.09,
    dur: 220,
    direction: "alternate",
    loop: 2,
    easing: "easeInOutSine"
  });
  reproducirSeleccion(objeto);
  if (!visitados.has(id)) {
    visitados.add(id);
    actualizarContador();
  }
  if (visitados.size === 3) {
    panelTitulo.setAttribute("text", "value", "COLECCION COMPLETADA");
    panelTexto.setAttribute("text", "value", "Has explorado los tres objetos.\nPuedes volver a recorrer el museo cuando quieras.");
    panelEstado.setAttribute("text", "value", "RECORRIDO FINALIZADO");
    panelFinal.setAttribute("visible", true);
    capaFinal.classList.add("visible");
  }
}

function seleccionar(objeto) {
  if (!objeto || !objeto.classList.contains("objeto-museo")) return;
  mostrarFicha(objeto);
}

objetos.forEach((objeto) => {
  objeto.addEventListener("click", () => seleccionar(objeto));
  objeto.addEventListener("mouseenter", () => {
    objeto.setAttribute("data-escala-original", objeto.getAttribute("scale").x);
    const s = objeto.getAttribute("scale").x * 1.045;
    objeto.setAttribute("scale", `${s} ${s} ${s}`);
  });
  objeto.addEventListener("mouseleave", () => {
    const s = objeto.getAttribute("data-escala-original");
    if (s) objeto.setAttribute("scale", `${s} ${s} ${s}`);
  });
});

function dispararControlador(controlador) {
  const componente = controlador.components.raycaster;
  if (!componente || !componente.intersectedEls.length) return;
  const objetivo = componente.intersectedEls[0].closest(".objeto-museo");
  seleccionar(objetivo);
  const control = componente.intersectedEls[0].closest(".control-museo");
  if (control && control.id === "botonSilencioVR") cambiarSilencio();
  if (control && control.id === "botonReiniciarVR") reiniciarMuseo();
}

["#manoDerecha", "#manoIzquierda"].forEach((selector) => {
  const mano = document.querySelector(selector);
  mano.addEventListener("triggerdown", () => dispararControlador(mano));
});

function cambiarSilencio() {
  silenciado = !silenciado;
  audioAmbiente.setAttribute("sound", "volume", silenciado ? 0 : 0.24);
  botonSilencio.textContent = silenciado ? "Activar audio" : "Silenciar audio";
  document.querySelector("#textoSilencioVR").setAttribute("text", "value", silenciado ? "AUDIO: OFF" : "AUDIO: ON");
}

function iniciarExperiencia() {
  if (!audioIniciado) {
    audioIniciado = true;
    audioAmbiente.setAttribute("sound", "volume", silenciado ? 0 : 0.24);
    if (audioAmbiente.components.sound) {
      audioAmbiente.components.sound.playSound();
    }
  }
  capaInicio.classList.add("oculta");
}

function reiniciarMuseo() {
  visitados.clear();
  objetos.forEach((objeto) => {
    objeto.removeAttribute("animation__pulso");
    const s = objeto.dataset.escala;
    objeto.setAttribute("scale", s);
  });
  panelTitulo.setAttribute("text", "value", "SELECCIONA UN OBJETO");
  panelTexto.setAttribute("text", "value", "Apunta a cualquiera de las tres piezas y activa el gatillo del control.\nEscucha su sonido y descubre su historia.");
  panelEstado.setAttribute("text", "value", "INICIA TU RECORRIDO");
  panelFinal.setAttribute("visible", false);
  capaFinal.classList.remove("visible");
  actualizarContador();
}

botonInicio.addEventListener("click", iniciarExperiencia);
botonSilencio.addEventListener("click", cambiarSilencio);
botonReiniciar.addEventListener("click", reiniciarMuseo);
document.querySelector("#botonReiniciarVR").addEventListener("click", reiniciarMuseo);
document.querySelector("#botonSilencioVR").addEventListener("click", cambiarSilencio);
actualizarContador();


function crearParticulas(cantidad, archivo, brillantes) {
  const contenedor = document.querySelector("#particulas");
  for (let i = 0; i < cantidad; i++) {
    const particula = document.createElement("a-entity");
    const escala = brillantes ? 0.035 + Math.random() * 0.055 : 0.035 + Math.random() * 0.045;
    particula.setAttribute("gltf-model", archivo);
    particula.setAttribute("scale", `${escala} ${escala} ${escala}`);
    particula.object3D.position.set((Math.random() - 0.5) * 12, Math.random() * 5.7 + 0.5, -4.2 + Math.random() * 7);
    particula.dataset.velocidad = String(0.12 + Math.random() * 0.28);
    particula.dataset.fase = String(Math.random() * Math.PI * 2);
    contenedor.appendChild(particula);
  }
}

function animarParticulas() {
  const tiempo = performance.now();
  const contenedor = document.querySelector("#particulas");
  const elementos = contenedor.children;
  for (let i = 0; i < elementos.length; i++) {
    const p = elementos[i];
    const velocidad = Number(p.dataset.velocidad || 0.2);
    p.object3D.position.y -= velocidad / 60;
    p.object3D.rotation.y += 0.0035;
    p.object3D.position.x += Math.sin(tiempo * 0.00035 + Number(p.dataset.fase || 0)) * 0.0013;
    if (p.object3D.position.y < 0.2) {
      p.object3D.position.y = 5.9 + Math.random() * 1.8;
      p.object3D.position.x = (Math.random() - 0.5) * 12;
      p.object3D.position.z = -4.2 + Math.random() * 7;
    }
  }
  requestAnimationFrame(animarParticulas);
}

function iniciarParticulas(cantidad, archivo, brillantes) {
  const iniciar = () => {
    crearParticulas(cantidad, archivo, brillantes);
    animarParticulas();
  };
  if (escena.hasLoaded) iniciar();
  else escena.addEventListener("loaded", iniciar, { once: true });
}

const archivo = "#modeloParticulas";
  iniciarParticulas(70, archivo, false);
