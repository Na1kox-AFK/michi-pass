const STORAGE_KEY = "michiPassSave_v1";

// Configuración de los 4 gatitos (cambia los fragmentos por tu código real del Brawl Pass)
const GATOS = {
  pantalones: {
    id: "pantalones",
    slotIndex: 0,
    nombre: "PANTALONES",
    titulo: "SALA DE PANTALONES",
    fragmento: "BRAW", // <-- Reemplazar por la parte 1 real
    spriteClass: "sprite-pantalones",
    foto: "https://na1kox-afk.github.io/assets/fotos/pantalones.jpg",
    fraseFoto: "El más elegante de la casa. Siempre vigilando el sofá.",
    dialogo: "¡Miau! Si quieres mi parte del código, repite mi secuencia en blanco y negro."
  },
  babycat: {
    id: "babycat",
    slotIndex: 1,
    nombre: "BABY CAT",
    titulo: "SALA DE BABY CAT",
    fragmento: "L-20", // <-- Reemplazar por la parte 2 real
    spriteClass: "sprite-babycat",
    foto: "https://na1kox-afk.github.io/assets/fotos/baby y pantalones2.jpg",
    fraseFoto: "Puro pelo esponjoso y travesuras naranjas.",
    dialogo: "¡Ayuda! Se cayeron todas las croquetas. ¡Atrápalas rápido!"
  },
  alma: {
    id: "alma",
    slotIndex: 2,
    nombre: "ALMA",
    titulo: "SALA DE ALMA",
    fragmento: "26-M", // <-- Reemplazar por la parte 3 real
    spriteClass: "sprite-alma",
    foto: "https://na1kox-afk.github.io/assets/fotos/Alma.jpg",
    fraseFoto: "La sombra oficial de la casa (con lengüita incluida).",
    dialogo: "Apagué la luz... usa tu linterna para encontrarme en la oscuridad."
  },
  balti: {
    id: "balti",
    slotIndex: 3,
    nombre: "BALTI",
    titulo: "SALA DE BALTI",
    fragmento: "ICHI", // <-- Reemplazar por la parte 4 real
    spriteClass: "sprite-balti",
    foto: "https://na1kox-afk.github.io/assets/fotos/chanchibalti.jpg",
    fraseFoto: "La jefa calicó felpudita y guardiana final.",
    dialogo: "Última prueba: demuestra cuánto conoces a tus michis y a Brawl Stars."
  }
};

const ESTADO_INICIAL = {
  completados: {
    pantalones: false,
    babycat: false,
    alma: false,
    balti: false
  },
  fragmentos: ["", "", "", ""]
};

let estado = cargarProgreso();
let gatoActualId = null;

// ========== LOCALSTORAGE ==========
function cargarProgreso() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    return guardado ? JSON.parse(guardado) : structuredClone(ESTADO_INICIAL);
  } catch {
    return structuredClone(ESTADO_INICIAL);
  }
}

function guardarProgreso() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
}

function reiniciarProgreso() {
  if (!confirm("¿Segura que quieres borrar el progreso y empezar de nuevo?")) return;
  localStorage.removeItem(STORAGE_KEY);
  estado = structuredClone(ESTADO_INICIAL);
  actualizarHUD();
  actualizarHub();
  mostrarPantalla("screen-start");
  actualizarBotonInicio();
}

// ========== NAVEGACIÓN ==========
function mostrarPantalla(idPantalla) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(idPantalla).classList.add("active");

  const hud = document.getElementById("hud-bar");
  if (idPantalla === "screen-start") {
    hud.classList.add("hidden");
  } else {
    hud.classList.remove("hidden");
  }
}

function actualizarBotonInicio() {
  const hechos = Object.values(estado.completados).filter(Boolean).length;
  const btnPlay = document.getElementById("btn-play");
  const note = document.getElementById("save-indicator");

  if (hechos > 0) {
    btnPlay.textContent = "▶ CONTINUAR";
    note.textContent = `Progreso guardado encontrado: ${hechos}/4 michis completados.`;
  } else {
    btnPlay.textContent = "▶ JUGAR";
    note.textContent = "";
  }
}

function actualizarHUD() {
  estado.fragmentos.forEach((frag, index) => {
    const slot = document.getElementById(`slot-${index}`);
    if (frag) {
      slot.textContent = frag;
      slot.classList.add("unlocked");
    } else {
      slot.textContent = "????";
      slot.classList.remove("unlocked");
    }
  });
}

function actualizarHub() {
  let todosListos = true;

  Object.values(GATOS).forEach((gato) => {
    const card = document.querySelector(`.room-card[data-room="${gato.id}"]`);
    const badge = document.getElementById(`status-${gato.id}`);
    const completado = estado.completados[gato.id];

    if (completado) {
      card.classList.add("completed");
      badge.textContent = "✔ COMPLETADO";
    } else {
      card.classList.remove("completed");
      badge.textContent = "PENDIENTE";
      todosListos = false;
    }
  });

  const bannerFinal = document.getElementById("final-reward-banner");
  bannerFinal.classList.toggle("hidden", !todosListos);
}

function abrirHabitacion(catId) {
  gatoActualId = catId;
  const gato = GATOS[catId];

  document.getElementById("active-room-title").textContent = gato.titulo;
  document.getElementById("active-cat-dialogue").textContent = gato.dialogo;

  const spriteEl = document.getElementById("active-cat-sprite");
  spriteEl.className = `gato-sprite ${gato.spriteClass}`;

  mostrarPantalla("screen-room");
}

function desbloquearFragmento(catId) {
  const gato = GATOS[catId];
  estado.completados[catId] = true;
  estado.fragmentos[gato.slotIndex] = gato.fragmento;
  guardarProgreso();
  actualizarHUD();
  actualizarHub();
  alert(`¡${gato.nombre} te entregó el fragmento: ${gato.fragmento}!`);
  mostrarPantalla("screen-hub");
}

function abrirPantallaFinal() {
  const codigoCompleto = estado.fragmentos.join("-");
  document.getElementById("full-code-display").textContent = codigoCompleto;
  mostrarPantalla("screen-final");
  lanzarConfeti();
}

// ========== MINIJUEGO 4: BALTI (TRIVIA PERSONALIZADA) ==========
function iniciarMinijuegoBalti(container) {
  // Edita estas preguntas y respuestas con tus chistes internos reales
  const PREGUNTAS = [
    {
      texto: "¿Cuál de los 4 michis es oficialmente la sombra?",
      opciones: ["Pantalones", "Baby Cat", "Alma", "Balti"],
      correcta: 2
    },
    {
      texto: "¿Quién tiene más pinta de andar siempre a la moda?",
      opciones: ["Baby Cat", "Pantalones", "Balti", "Alma"],
      correcta: 1
    },
    {
      texto: "¿Cuál es la gatita felpudita y mas llorona?",
      opciones: ["Balti", "Alma", "Pantalones", "Baby Cat"],
      correcta: 0
    },
    {
      texto: "En Brawl Stars, ¿Cual es el personaje favorito del Nico?",
      opciones: ["EEEEEl PRIMOOO", "Shelly", "Edgar", "Gus"],
      correcta: 2
    }
  ];

  let indice = 0;
  let bloqueado = false;

  function renderPregunta() {
    const p = PREGUNTAS[indice];
    bloqueado = false;

    container.innerHTML = `
      <div class="balti-game">
        <div class="trivia-progress">PREGUNTA ${indice + 1} / ${PREGUNTAS.length}</div>
        <div class="trivia-question">${p.texto}</div>
        <div class="trivia-options">
          ${p.opciones
            .map((op, i) => `<button class="trivia-btn" data-opt="${i}">${op}</button>`)
            .join("")}
        </div>
        <div id="trivia-feedback" class="trivia-feedback"></div>
      </div>
    `;

    const feedback = container.querySelector("#trivia-feedback");
    const buttons = Array.from(container.querySelectorAll(".trivia-btn"));

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (bloqueado) return;
        const elegida = Number(btn.dataset.opt);

        if (elegida === p.correcta) {
          bloqueado = true;
          btn.classList.add("correct");
          tocarNota(587.33, 0.16);
          feedback.textContent = "¡CORRECTO! ✨";

          setTimeout(() => {
            indice++;
            if (indice < PREGUNTAS.length) {
              renderPregunta();
            } else {
              tocarNota(783.99, 0.3);
              feedback.textContent = "¡LO LOGRASTE! MIAU 💖";
              setTimeout(() => desbloquearFragmento("balti"), 600);
            }
          }, 700);
        } else {
          btn.classList.add("wrong");
          tocarNota(150, 0.25);
          feedback.textContent = "¡NOP! PRUEBA OTRA VEZ";
          setTimeout(() => btn.classList.remove("wrong"), 500);
        }
      });
    });
  }

  renderPregunta();
}

const URL_YOUTUBE = "https://www.youtube.com/watch?v=QDia3e12czc";

function abrirPantallaFinal() {
  const codigoCompleto = estado.fragmentos.join("-");
  document.getElementById("full-code-display").textContent = codigoCompleto;
  mostrarPantalla("screen-final");
  lanzarConfeti();

  // Redirige automáticamente después de 5 segundos
  setTimeout(() => {
    window.location.href = URL_YOUTUBE;
  }, 5000);
}

// ========== CONFETI PARA LA PANTALLA FINAL ==========
function lanzarConfeti() {
  const colores = ["#ffcc00", "#ff4d6d", "#2a9d8f", "#9ef01a", "#ffffff"];
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
    piece.style.animationDuration = `${2.2 + Math.random() * 2.5}s`;
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5500);
  }
}

// ========== MODAL DE FOTO REAL ==========
function abrirModalFoto(catId) {
  const gato = GATOS[catId];
  const modal = document.getElementById("photo-modal");
  const img = document.getElementById("modal-cat-img");
  const fallback = document.getElementById("modal-img-fallback");

  document.getElementById("modal-cat-name").textContent = gato.nombre;
  document.getElementById("modal-cat-caption").textContent = gato.fraseFoto;
  document.getElementById("modal-img-path").textContent = gato.foto;

  img.classList.remove("hidden");
  fallback.classList.add("hidden");
  img.src = gato.foto;
  img.onerror = () => {
    img.classList.add("hidden");
    fallback.classList.remove("hidden");
  };

  modal.classList.remove("hidden");
}

// ========== GENERADOR DE NIEVE ==========
function crearNieve() {
  const layer = document.getElementById("snow-layer");
  for (let i = 0; i < 36; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.animationDuration = `${4 + Math.random() * 6}s`;
    flake.style.animationDelay = `${Math.random() * 5}s`;
    const size = Math.random() > 0.5 ? 6 : 4;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    layer.appendChild(flake);
  }
}

// ========== AUDIO RETRO (WEB AUDIO API) ==========
let audioCtx = null;
function tocarNota(freq, duracion = 0.22) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "square";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duracion);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duracion);
}

// ========== MINIJUEGO 2: BABY CAT ==========
function iniciarMinijuegoBabyCat(container) {
  const META = 12;
  const VIDAS_INICIALES = 3;

  let puntos = 0;
  let vidas = VIDAS_INICIALES;
  let jugando = false;
  let jugadorX = 50; // porcentaje (0 a 100)
  let items = [];
  let spawnTimer = null;
  let rafId = null;
  let teclas = { left: false, right: false };

  container.innerHTML = `
    <div class="babycat-game">
      <div class="catch-hud">
        <span id="bc-score">🍖 0 / ${META}</span>
        <span id="bc-lives">❤️❤️❤️</span>
      </div>
      <div id="bc-arena" class="catch-arena">
        <div id="bc-player" class="catch-player"></div>
        <div id="bc-overlay" class="catch-overlay">
          <div id="bc-msg" class="catch-overlay-msg">
            ATRAPA ${META} PREMIOS<br>Y ESQUIVA LOS 🥒
          </div>
          <button id="btn-bc-start" class="pixel-btn btn-gold">▶ EMPEZAR</button>
        </div>
      </div>
      <p class="catch-controls-hint">Mueve con el mouse, dedo o flechas ◀ ▶</p>
    </div>
  `;

  const arena = container.querySelector("#bc-arena");
  const player = container.querySelector("#bc-player");
  const scoreEl = container.querySelector("#bc-score");
  const livesEl = container.querySelector("#bc-lives");
  const overlay = container.querySelector("#bc-overlay");
  const msgEl = container.querySelector("#bc-msg");
  const btnStart = container.querySelector("#btn-bc-start");

  function actualizarHUD() {
    scoreEl.textContent = `🍖 ${puntos} / ${META}`;
    livesEl.textContent = "❤️".repeat(Math.max(0, vidas));
  }

  function moverJugador(porcentaje) {
    jugadorX = Math.max(8, Math.min(92, porcentaje));
    player.style.left = `${jugadorX}%`;
  }

  // Controles de mouse y pantalla táctil
  function moverConPuntero(clientX) {
    if (!jugando) return;
    const rect = arena.getBoundingClientRect();
    const rel = ((clientX - rect.left) / rect.width) * 100;
    moverJugador(rel);
  }

  arena.addEventListener("mousemove", (e) => moverConPuntero(e.clientX));
  arena.addEventListener("touchmove", (e) => {
    if (e.touches[0]) moverConPuntero(e.touches[0].clientX);
  }, { passive: true });

  // Controles de teclado
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.right = true;
  };
  const onKeyUp = (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.right = false;
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  function limpiarLoops() {
    jugando = false;
    clearInterval(spawnTimer);
    cancelAnimationFrame(rafId);
    items.forEach((it) => it.el.remove());
    items = [];
  }

  function detenerPorSalida() {
    limpiarLoops();
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
  }

  // Si vuelven al mapa en medio de la partida, detenemos el loop
  document.getElementById("btn-back-hub").addEventListener("click", detenerPorSalida, { once: true });

  function crearItem() {
    if (!jugando) return;
    const esMalo = Math.random() < 0.3; // 30% pepinos
    const buenos = ["🍖", "🐟", "🍤"];
    const emoji = esMalo ? "🥒" : buenos[Math.floor(Math.random() * buenos.length)];

    const el = document.createElement("div");
    el.className = "falling-item";
    el.textContent = emoji;

    const x = 8 + Math.random() * 84;
    el.style.left = `${x}%`;
    el.style.transform = "translateX(-50%)";
    arena.appendChild(el);

    items.push({
      el,
      x,
      y: -30,
      vel: 2.2 + Math.random() * 1.6,
      esMalo
    });
  }

  function loop() {
    if (!jugando) return;

    // Movimiento suave por teclado
    if (teclas.left) moverJugador(jugadorX - 1.6);
    if (teclas.right) moverJugador(jugadorX + 1.6);

    const arenaH = arena.clientHeight;
    const playerRect = player.getBoundingClientRect();

    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.y += it.vel;
      it.el.style.top = `${it.y}px`;

      const itemRect = it.el.getBoundingClientRect();
      const colisiona =
        itemRect.bottom >= playerRect.top + 10 &&
        itemRect.top <= playerRect.bottom - 6 &&
        itemRect.right >= playerRect.left + 10 &&
        itemRect.left <= playerRect.right - 10;

      if (colisiona) {
        it.el.remove();
        items.splice(i, 1);

        if (it.esMalo) {
          vidas--;
          tocarNota(140, 0.35);
          actualizarHUD();
          if (vidas <= 0) {
            limpiarLoops();
            overlay.classList.remove("hidden");
            msgEl.innerHTML = "¡OH NO, UN PEPINO!<br>INTENTA DE NUEVO";
            btnStart.textContent = "↺ REINTENTAR";
            return;
          }
        } else {
          puntos++;
          tocarNota(587.33, 0.12); // Re agudo
          actualizarHUD();
          if (puntos >= META) {
            detenerPorSalida();
            overlay.classList.remove("hidden");
            msgEl.innerHTML = "¡BABY CAT ESTÁ FELIZ!<br>MIAU 🧡";
            btnStart.classList.add("hidden");
            setTimeout(() => desbloquearFragmento("babycat"), 700);
            return;
          }
        }
        continue;
      }

      if (it.y > arenaH + 30) {
        it.el.remove();
        items.splice(i, 1);
      }
    }

    rafId = requestAnimationFrame(loop);
  }

  btnStart.addEventListener("click", () => {
    limpiarLoops();
    puntos = 0;
    vidas = VIDAS_INICIALES;
    moverJugador(50);
    actualizarHUD();
    overlay.classList.add("hidden");
    jugando = true;
    spawnTimer = setInterval(crearItem, 650);
    loop();
  });
}

// ========== ACTUALIZAR abrirHabitacion ==========
function abrirHabitacion(catId) {
  gatoActualId = catId;
  const gato = GATOS[catId];

  document.getElementById("active-room-title").textContent = gato.titulo;
  document.getElementById("active-cat-dialogue").textContent = gato.dialogo;

  const spriteEl = document.getElementById("active-cat-sprite");
  spriteEl.className = `gato-sprite ${gato.spriteClass}`;

const mount = document.getElementById("minigame-mount");
  if (catId === "pantalones") {
    iniciarMinijuegoPantalones(mount);
  } else if (catId === "babycat") {
    iniciarMinijuegoBabyCat(mount);
  } else if (catId === "alma") {
    iniciarMinijuegoAlma(mount);
  } else if (catId === "balti") {
    iniciarMinijuegoBalti(mount);
  }

  mostrarPantalla("screen-room");
}

// ========== MINIJUEGO 3: ALMA ==========
function iniciarMinijuegoAlma(container) {
  const pistas = [
    { id: "pista-1", emoji: "🧶", label: "Ovillo" },
    { id: "pista-2", emoji: "🐾", label: "Huella" },
    { id: "pista-3", emoji: "🔑", label: "Llave" }
  ];

  // Posiciones aleatorias sin quedar pegadas a los bordes ni muy juntas
  const spots = [
    { x: 18, y: 26 },
    { x: 80, y: 24 },
    { x: 22, y: 76 },
    { x: 76, y: 74 },
    { x: 50, y: 50 }
  ].sort(() => Math.random() - 0.5);

  let encontradas = 0;
  let almaDesbloqueada = false;

  container.innerHTML = `
    <div class="alma-game">
      <div class="alma-hud">
        <span id="alma-clues">🔍 PISTAS: 0 / ${pistas.length}</span>
        <span id="alma-hint">BUSCA EN LA OSCURIDAD</span>
      </div>
      <div id="alma-arena" class="alma-arena">
        ${pistas
          .map(
            (p, idx) => `
          <button
            class="alma-secret"
            data-id="${p.id}"
            aria-label="${p.label}"
            style="left:${spots[idx].x}%; top:${spots[idx].y}%;"
          >${p.emoji}</button>`
          )
          .join("")}

        <button
          id="alma-cat-btn"
          class="alma-secret alma-target-cat"
          aria-label="Alma"
          style="left:${spots[3].x}%; top:${spots[3].y}%;"
        ></button>

        <div id="alma-darkness" class="alma-darkness"></div>
        <div
          id="alma-eyes"
          class="alma-eyes-glow"
          style="left:${spots[3].x}%; top:${spots[3].y - 6}%;"
        ><span></span><span></span></div>
      </div>
      <p class="catch-controls-hint">Mueve la linterna con el mouse o tu dedo y haz clic en los objetos</p>
    </div>
  `;

  const arena = container.querySelector("#alma-arena");
  const darkness = container.querySelector("#alma-darkness");
  const cluesEl = container.querySelector("#alma-clues");
  const hintEl = container.querySelector("#alma-hint");
  const eyesEl = container.querySelector("#alma-eyes");
  const catBtn = container.querySelector("#alma-cat-btn");

  function moverLinterna(clientX, clientY) {
    const rect = arena.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    darkness.style.setProperty("--lx", `${x}px`);
    darkness.style.setProperty("--ly", `${y}px`);
  }

  arena.addEventListener("mousemove", (e) => moverLinterna(e.clientX, e.clientY));
  arena.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches[0]) moverLinterna(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );

  pistas.forEach((p) => {
    const btn = container.querySelector(`[data-id="${p.id}"]`);
    btn.addEventListener("click", () => {
      if (btn.classList.contains("found")) return;
      btn.classList.add("found");
      encontradas++;
      tocarNota(440 + encontradas * 90, 0.14);
      cluesEl.textContent = `🔍 PISTAS: ${encontradas} / ${pistas.length}`;

      if (encontradas >= pistas.length) {
        almaDesbloqueada = true;
        hintEl.textContent = "¡ATRAPAA A ALMA!";
      }
    });
  });

  catBtn.addEventListener("click", () => {
    if (!almaDesbloqueada) {
      tocarNota(180, 0.18);
      hintEl.textContent = "¡PRIMERO LAS 3 PISTAS!";
      return;
    }
    tocarNota(659.25, 0.25);
    darkness.classList.add("revealed");
    eyesEl.style.display = "none";
    hintEl.textContent = "¡ME ENCONTRASTE! MIAU 💚";
    setTimeout(() => desbloquearFragmento("alma"), 800);
  });
}

// ========== MINIJUEGO 1: PANTALONES ==========
function iniciarMinijuegoPantalones(container) {
  const NOTAS = [261.63, 329.63, 392.0, 523.25]; // Do, Mi, Sol, Do agudo
  const RONDA_OBJETIVO = 4; // Rondas para ganar (secuencias de 2 a 5 pasos)

  let secuencia = [];
  let indiceJugador = 0;
  let bloqueado = true;

  container.innerHTML = `
    <div class="pantalones-game">
      <div id="simon-status" class="simon-status">PULSA EMPEZAR</div>
      <div class="simon-grid">
        <button class="simon-pad" data-pad="0" disabled>🐾<br>BLANCO</button>
        <button class="simon-pad" data-pad="1" disabled>🎩<br>NEGRO</button>
        <button class="simon-pad" data-pad="2" disabled>🐟<br>GRIS</button>
        <button class="simon-pad" data-pad="3" disabled>✨<br>PERLA</button>
      </div>
      <div id="simon-round" class="simon-round">Ronda: 0 / ${RONDA_OBJETIVO}</div>
      <button id="btn-simon-start" class="pixel-btn btn-gold">▶ EMPEZAR</button>
    </div>
  `;

  const statusEl = container.querySelector("#simon-status");
  const roundEl = container.querySelector("#simon-round");
  const btnStart = container.querySelector("#btn-simon-start");
  const pads = Array.from(container.querySelectorAll(".simon-pad"));

  const setPadsDisabled = (val) => pads.forEach((p) => (p.disabled = val));

  function iluminarPad(index, duracion = 380) {
    return new Promise((resolve) => {
      const pad = pads[index];
      pad.classList.add("lit");
      tocarNota(NOTAS[index], duracion / 1000);
      setTimeout(() => {
        pad.classList.remove("lit");
        setTimeout(resolve, 140);
      }, duracion);
    });
  }

  async function reproducirSecuencia() {
    bloqueado = true;
    setPadsDisabled(true);
    statusEl.textContent = "OBSERVA A PANTALONES...";
    await new Promise((r) => setTimeout(r, 450));

    for (const idx of secuencia) {
      await iluminarPad(idx);
    }

    indiceJugador = 0;
    bloqueado = false;
    setPadsDisabled(false);
    statusEl.textContent = "¡TU TURNO!";
  }

  function siguienteRonda() {
    secuencia.push(Math.floor(Math.random() * 4));
    roundEl.textContent = `Ronda: ${secuencia.length - 1} / ${RONDA_OBJETIVO}`;
    reproducirSecuencia();
  }

  pads.forEach((pad) => {
    pad.addEventListener("click", async () => {
      if (bloqueado) return;
      const elegido = Number(pad.dataset.pad);
      await iluminarPad(elegido, 200);

      if (elegido !== secuencia[indiceJugador]) {
        tocarNota(140, 0.45);
        statusEl.textContent = "¡UPSS! INTENTA DE NUEVO";
        bloqueado = true;
        setPadsDisabled(true);
        btnStart.classList.remove("hidden");
        btnStart.textContent = "↺ REINTENTAR";
        return;
      }

      indiceJugador++;
      if (indiceJugador === secuencia.length) {
        if (secuencia.length - 1 >= RONDA_OBJETIVO) {
          statusEl.textContent = "¡PERFECTO! MIAU";
          roundEl.textContent = `Ronda: ${RONDA_OBJETIVO} / ${RONDA_OBJETIVO}`;
          bloqueado = true;
          setPadsDisabled(true);
          setTimeout(() => desbloquearFragmento("pantalones"), 600);
        } else {
          bloqueado = true;
          setPadsDisabled(true);
          statusEl.textContent = "¡BIEN! SIGUIENTE...";
          setTimeout(siguienteRonda, 700);
        }
      }
    });
  });

  btnStart.addEventListener("click", () => {
    secuencia = [Math.floor(Math.random() * 4)]; // Empieza con 2 pasos en ronda 1
    btnStart.classList.add("hidden");
    siguienteRonda();
  });
}

// ========== EVENTOS ==========
document.addEventListener("DOMContentLoaded", () => {
  crearNieve();
  actualizarHUD();
  actualizarHub();
  actualizarBotonInicio();

  document.getElementById("btn-play").addEventListener("click", () => {
    mostrarPantalla("screen-hub");
  });

  document.getElementById("btn-reset").addEventListener("click", reiniciarProgreso);
  document.getElementById("btn-back-hub").addEventListener("click", () => mostrarPantalla("screen-hub"));
  document.getElementById("btn-final-back").addEventListener("click", () => mostrarPantalla("screen-hub"));
  document.getElementById("btn-open-final").addEventListener("click", abrirPantallaFinal);

  document.querySelectorAll(".btn-enter").forEach((btn) => {
    btn.addEventListener("click", () => abrirHabitacion(btn.dataset.room));
  });

  document.querySelectorAll(".btn-photo").forEach((btn) => {
    btn.addEventListener("click", () => abrirModalFoto(btn.dataset.room));
  });

  document.getElementById("btn-room-photo").addEventListener("click", () => {
    if (gatoActualId) abrirModalFoto(gatoActualId);
  });

  document.getElementById("btn-close-modal").addEventListener("click", () => {
    document.getElementById("photo-modal").classList.add("hidden");
  });

  document.getElementById("btn-mock-win").addEventListener("click", () => {
    if (gatoActualId) desbloquearFragmento(gatoActualId);
  });

  document.getElementById("btn-copy-code").addEventListener("click", async () => {
    const code = document.getElementById("full-code-display").textContent;
    try {
      await navigator.clipboard.writeText(code);
      alert("¡Código copiado al portapapeles!");
    } catch {
      alert("No se pudo copiar automáticamente, selecciónalo manualmente.");
    }
  });
});
