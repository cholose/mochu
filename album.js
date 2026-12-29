// ==================== MI ÁLBUM DE VIAJE (TIPO GOOGLE FOTOS / APPLE MEMORIES) ====================
// 100% local en el celular del turista (IndexedDB + Canvas 9:16 + Web Audio + MediaRecorder)

const MOCHU_ALBUM_DB = "mochu_travel_album_db";
const MOCHU_ALBUM_STORE = "photos";

let mochuAlbumPhotos = [];
let mochuAlbumPresetPlace = "";
let mochuMovieAnimId = null;
let mochuMovieRunning = false;
let mochuMovieRecorder = null;
let mochuAudioCtx = null;
let mochuMusicInterval = null;
let mochuMusicDest = null;

// -------------------- 1. INDEXEDDB (SOPORTA CIENTOS DE FOTOS PRIVADAS) --------------------
function openAlbumDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB no disponible"));
      return;
    }
    const req = indexedDB.open(MOCHU_ALBUM_DB, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(MOCHU_ALBUM_STORE)) {
        db.createObjectStore(MOCHU_ALBUM_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = (e) => reject(e.target.error);
  });
}

async function loadAlbumPhotosFromDB() {
  try {
    const db = await openAlbumDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MOCHU_ALBUM_STORE, "readonly");
      const store = tx.objectStore(MOCHU_ALBUM_STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = (req.result || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    console.warn("Aviso cargando álbum:", e);
    return [];
  }
}

async function savePhotoToAlbumDB(photoObj) {
  const db = await openAlbumDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MOCHU_ALBUM_STORE, "readwrite");
    tx.objectStore(MOCHU_ALBUM_STORE).put(photoObj);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function deletePhotoFromAlbumDB(id) {
  const db = await openAlbumDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MOCHU_ALBUM_STORE, "readwrite");
    tx.objectStore(MOCHU_ALBUM_STORE).delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

// -------------------- 2. ABRIR / CERRAR MODAL DEL ÁLBUM --------------------
async function openTravelAlbumModal(presetPlaceName = "") {
  if (typeof closeSidebarDrawer === "function") closeSidebarDrawer();
  mochuAlbumPresetPlace = presetPlaceName || "";

  const modal = document.getElementById("travel-album-modal");
  if (!modal) return;
  modal.style.display = "flex";
  modal.classList.add("active");

  const floatOrb = document.getElementById("mochu-floating-orb");
  if (floatOrb) floatOrb.classList.add("orb-hidden");

  const captionInp = document.getElementById("album-photo-caption");
  if (captionInp && mochuAlbumPresetPlace) {
    captionInp.value = mochuAlbumPresetPlace;
  }

  mochuAlbumPhotos = await loadAlbumPhotosFromDB();
  renderAlbumGrid();
}

function openTravelAlbumForCurrentPlace() {
  const placeName = (typeof state !== "undefined" && state.selectedPlace && state.selectedPlace.name)
    ? state.selectedPlace.name
    : "";
  if (typeof closePlaceModal === "function") closePlaceModal();
  openTravelAlbumModal(placeName);
}

function closeTravelAlbumModal() {
  stopAlbumMovie();
  const modal = document.getElementById("travel-album-modal");
  if (modal) {
    modal.classList.remove("active");
    modal.style.display = "none";
  }
  const floatOrb = document.getElementById("mochu-floating-orb");
  if (floatOrb) floatOrb.classList.remove("orb-hidden");
}

// -------------------- 3. SUBIR Y COMPRIMIR FOTOS EN EL CELULAR --------------------
function compressAlbumPhotoFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1080;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      };
      img.onerror = reject;
      img.src = evt.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleAlbumPhotoFiles(event) {
  const files = event.target && event.target.files ? Array.from(event.target.files) : [];
  if (!files.length) return;

  const captionInp = document.getElementById("album-photo-caption");
  const baseCaption = (captionInp && captionInp.value.trim()) ? captionInp.value.trim() : "Buenos Aires";
  const statusEl = document.getElementById("album-status-msg");
  if (statusEl) statusEl.textContent = `⏳ Guardando ${files.length} foto${files.length > 1 ? "s" : ""}...`;

  const now = new Date();
  const dateStr = now.toLocaleDateString("es-AR", { day: "numeric", month: "short" });

  for (const file of files) {
    try {
      const dataUrl = await compressAlbumPhotoFile(file);
      const photoObj = {
        id: "mem_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        dataUrl,
        title: baseCaption,
        dateStr,
        createdAt: Date.now()
      };
      await savePhotoToAlbumDB(photoObj);
      mochuAlbumPhotos.push(photoObj);
    } catch (err) {
      console.warn("No se pudo procesar una foto:", err);
    }
  }

  event.target.value = "";
  if (captionInp && !mochuAlbumPresetPlace) captionInp.value = "";
  if (statusEl) statusEl.textContent = `✅ ¡${mochuAlbumPhotos.length} recuerdo${mochuAlbumPhotos.length === 1 ? "" : "s"} guardados en tu celular!`;
  renderAlbumGrid();
}

async function removeAlbumPhoto(id) {
  await deletePhotoFromAlbumDB(id);
  mochuAlbumPhotos = mochuAlbumPhotos.filter(p => p.id !== id);
  renderAlbumGrid();
}

function escapeAlbumHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderAlbumGrid() {
  const grid = document.getElementById("album-photos-grid");
  const countBadge = document.getElementById("album-count-badge");
  const movieActions = document.getElementById("album-movie-controls");

  if (countBadge) {
    countBadge.textContent = `${mochuAlbumPhotos.length} foto${mochuAlbumPhotos.length === 1 ? "" : "s"}`;
  }
  if (movieActions) {
    movieActions.style.display = mochuAlbumPhotos.length > 0 ? "block" : "none";
  }
  if (!grid) return;

  if (mochuAlbumPhotos.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1 / -1; text-align:center; padding:26px 14px; background:rgba(255,255,255,0.03); border:1px dashed rgba(148,163,184,0.3); border-radius:16px; color:#94a3b8;">
        <div style="font-size:2.2rem; margin-bottom:6px;">📸✨</div>
        <div style="font-size:0.88rem; font-weight:700; color:#e2e8f0; margin-bottom:4px;">Tu Álbum de Buenos Aires está vacío</div>
        <div style="font-size:0.78rem; line-height:1.45;">Subí tus fotos del Obelisco, parrillas, tango o parques y creá tu <strong>video recuerdo con música</strong> para descargar y compartir.</div>
      </div>
    `;
    return;
  }

  grid.innerHTML = mochuAlbumPhotos.map(p => {
    const safeTitle = escapeAlbumHtml(p.title);
    const safeDate = escapeAlbumHtml(p.dateStr || "");
    const safeId = escapeAlbumHtml(p.id);
    return `
    <div class="album-thumb-card">
      <img src="${p.dataUrl}" alt="${safeTitle}" loading="lazy">
      <button type="button" class="album-thumb-del" onclick="removeAlbumPhoto('${safeId}')" title="Quitar foto">✕</button>
      <div class="album-thumb-caption">
        <span>📍 ${safeTitle}</span>
        <small>${safeDate}</small>
      </div>
    </div>
  `;
  }).join("");
}

// -------------------- 4. MÚSICA INSTRUMENTAL EN VIVO (WEB AUDIO API) --------------------
function startAlbumMusic(styleKey, captureStream = false) {
  stopAlbumMusic();
  if (styleKey === "none") return null;

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  mochuAudioCtx = new AudioCtx();
  const masterGain = mochuAudioCtx.createGain();
  masterGain.gain.value = 0.24;
  masterGain.connect(mochuAudioCtx.destination);

  let stream = null;
  if (captureStream && typeof mochuAudioCtx.createMediaStreamDestination === "function") {
    mochuMusicDest = mochuAudioCtx.createMediaStreamDestination();
    masterGain.connect(mochuMusicDest);
    stream = mochuMusicDest.stream;
  }

  // Progresiones musicales cálidas (frecuencias en Hz)
  const tracks = {
    tango: {
      tempoMs: 620,
      wave: "triangle",
      chords: [
        [220.0, 261.63, 329.63], // Am
        [220.0, 261.63, 329.63], // Am
        [293.66, 349.23, 440.0], // Dm
        [246.94, 329.63, 415.30], // E7
        [220.0, 261.63, 329.63], // Am
        [174.61, 220.0, 261.63], // F
        [293.66, 349.23, 440.0], // Dm
        [164.81, 246.94, 329.63] // E
      ],
      melody: [440, 523.25, 493.88, 440, 392, 440, 329.63, 329.63, 523.25, 587.33, 659.25, 587.33, 523.25, 493.88, 440, 329.63]
    },
    chill: {
      tempoMs: 760,
      wave: "sine",
      chords: [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 392.0]   // G6
      ],
      melody: [523.25, 659.25, 587.33, 493.88, 440, 523.25, 392, 440]
    },
    happy: {
      tempoMs: 480,
      wave: "triangle",
      chords: [
        [261.63, 329.63, 392.0], // C
        [196.0, 246.94, 392.0],  // G
        [220.0, 261.63, 329.63], // Am
        [174.61, 220.0, 261.63]  // F
      ],
      melody: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440, 523.25, 659.25, 587.33, 523.25]
    }
  };

  const tr = tracks[styleKey] || tracks.tango;
  let step = 0;

  function playNote(freq, durSec, gainPeak, type) {
    if (!mochuAudioCtx) return;
    const now = mochuAudioCtx.currentTime;
    const osc = mochuAudioCtx.createOscillator();
    const g = mochuAudioCtx.createGain();
    osc.type = type || tr.wave;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(gainPeak, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0008, now + durSec);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + durSec + 0.03);
  }

  function tick() {
    if (!mochuAudioCtx) return;
    const chord = tr.chords[Math.floor(step / 2) % tr.chords.length];
    if (step % 2 === 0) {
      // Bajo suave + acorde
      playNote(chord[0] / 2, (tr.tempoMs * 2) / 1000, 0.24, "sine");
      chord.forEach(f => playNote(f, (tr.tempoMs * 1.9) / 1000, 0.09, tr.wave));
    }
    const mel = tr.melody[step % tr.melody.length];
    if (mel) {
      playNote(mel, (tr.tempoMs * 0.95) / 1000, 0.14, "sine");
    }
    step++;
  }

  tick();
  mochuMusicInterval = setInterval(tick, tr.tempoMs);
  return stream;
}

function stopAlbumMusic() {
  if (mochuMusicInterval) {
    clearInterval(mochuMusicInterval);
    mochuMusicInterval = null;
  }
  if (mochuAudioCtx) {
    try { mochuAudioCtx.close(); } catch (e) {}
    mochuAudioCtx = null;
  }
  mochuMusicDest = null;
}

// -------------------- 5. GENERADOR DE VIDEO RECUERDO (CANVAS 9:16 + KEN BURNS) --------------------
function loadImageElement(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function stopAlbumMovie() {
  mochuMovieRunning = false;
  if (mochuMovieAnimId) {
    cancelAnimationFrame(mochuMovieAnimId);
    mochuMovieAnimId = null;
  }
  if (mochuMovieRecorder && mochuMovieRecorder.state !== "inactive") {
    try { mochuMovieRecorder.stop(); } catch (e) {}
  }
  mochuMovieRecorder = null;
  stopAlbumMusic();
  const stage = document.getElementById("album-movie-stage");
  if (stage) stage.style.display = "none";
}

async function startAlbumMovie(downloadVideo = false) {
  if (!mochuAlbumPhotos || mochuAlbumPhotos.length === 0) {
    alert("Agregá al menos 1 foto a tu álbum para crear el video recuerdo.");
    return;
  }

  stopAlbumMovie();
  mochuMovieRunning = true;

  const stage = document.getElementById("album-movie-stage");
  const canvas = document.getElementById("album-movie-canvas");
  const progressEl = document.getElementById("album-movie-progress");
  const titleInp = document.getElementById("album-movie-title");
  const musicSel = document.getElementById("album-music-select");

  if (!stage || !canvas) return;
  stage.style.display = "flex";

  const movieTitle = (titleInp && titleInp.value.trim()) ? titleInp.value.trim() : "Mi Viaje a Buenos Aires";
  const musicStyle = musicSel ? musicSel.value : "tango";

  canvas.width = 720;
  canvas.height = 1280;
  const ctx = canvas.getContext("2d");

  if (progressEl) progressEl.textContent = "⏳ Preparando tus recuerdos...";

  // Precargar todas las imágenes
  const loadedSlides = [];
  for (const p of mochuAlbumPhotos) {
    const img = await loadImageElement(p.dataUrl);
    if (img) loadedSlides.push({ img, title: p.title || "Buenos Aires", dateStr: p.dateStr || "" });
  }
  if (loadedSlides.length === 0) {
    stopAlbumMovie();
    return;
  }

  // Configurar grabación si el usuario tocó "Descargar Video"
  const audioStream = startAlbumMusic(musicStyle, downloadVideo);
  let recordedChunks = [];

  if (downloadVideo) {
    if (typeof canvas.captureStream !== "function" || typeof MediaRecorder === "undefined") {
      if (progressEl) progressEl.textContent = "▶️ Reproduciendo recuerdo (este navegador no soporta exportación directa)";
      downloadVideo = false;
    } else {
      try {
        const videoStream = canvas.captureStream(30);
        const tracks = [...videoStream.getVideoTracks()];
        if (audioStream) {
          audioStream.getAudioTracks().forEach(t => tracks.push(t));
        }
        const combinedStream = new MediaStream(tracks);
        const preferredTypes = [
          "video/mp4;codecs=avc1,mp4a.40.2",
          "video/mp4",
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=vp8,opus",
          "video/webm"
        ];
        const mimeType = preferredTypes.find(t => MediaRecorder.isTypeSupported(t)) || "";
        mochuMovieRecorder = mimeType
          ? new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond: 3200000 })
          : new MediaRecorder(combinedStream);

        mochuMovieRecorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
        };
        mochuMovieRecorder.onstop = () => {
          if (recordedChunks.length > 0 && downloadVideo) {
            const finalMime = (mochuMovieRecorder && mochuMovieRecorder.mimeType) || "video/webm";
            const ext = finalMime.includes("mp4") ? "mp4" : "webm";
            const blob = new Blob(recordedChunks, { type: finalMime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `Recuerdo_Buenos_Aires_Mochu.${ext}`;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            }, 1500);
            if (progressEl) progressEl.textContent = "✅ ¡Video descargado en tu celular!";
          }
        };
        mochuMovieRecorder.start(250);
      } catch (recErr) {
        console.warn("Aviso MediaRecorder:", recErr);
        downloadVideo = false;
      }
    }
  }

  const INTRO_MS = 2300;
  const SLIDE_MS = 3500;
  const OUTRO_MS = 2700;
  const totalMs = INTRO_MS + loadedSlides.length * SLIDE_MS + OUTRO_MS;
  const startTime = performance.now();

  function drawCoverPhoto(img, x, y, w, h, zoom, panX, panY) {
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let drawW, drawH;
    if (imgRatio > boxRatio) {
      drawH = h * zoom;
      drawW = drawH * imgRatio;
    } else {
      drawW = w * zoom;
      drawH = drawW / imgRatio;
    }
    const offsetX = x + (w - drawW) / 2 + panX;
    const offsetY = y + (h - drawH) / 2 + panY;
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }

  function drawFrame(now) {
    if (!mochuMovieRunning) return;
    const elapsed = now - startTime;
    const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));

    if (progressEl) {
      progressEl.textContent = downloadVideo
        ? `🎬 Generando video recuerdo con música... ${pct}%`
        : `▶️ Reproduciendo recuerdo... ${pct}%`;
    }

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // 1. INTRO
    if (elapsed < INTRO_MS) {
      const t = elapsed / INTRO_MS;
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#090d1f");
      grad.addColorStop(0.5, "#1e1b4b");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const alpha = t < 0.2 ? t / 0.2 : (t > 0.85 ? (1 - t) / 0.15 : 1);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.textAlign = "center";

      ctx.font = "76px sans-serif";
      ctx.fillText("🇦🇷", W / 2, H * 0.40);

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 44px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(movieTitle.slice(0, 26), W / 2, H * 0.49);

      ctx.fillStyle = "#7dd3fc";
      ctx.font = "700 24px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(`${loadedSlides.length} recuerdos inolvidables • ${new Date().getFullYear()}`, W / 2, H * 0.55);
      ctx.restore();
    }
    // 2. SLIDES DE FOTOS CON KEN BURNS
    else if (elapsed < INTRO_MS + loadedSlides.length * SLIDE_MS) {
      const slideElapsed = elapsed - INTRO_MS;
      const idx = Math.min(loadedSlides.length - 1, Math.floor(slideElapsed / SLIDE_MS));
      const localT = (slideElapsed % SLIDE_MS) / SLIDE_MS;
      const slide = loadedSlides[idx];

      // Fondo oscuro + foto principal con zoom suave Ken Burns
      ctx.fillStyle = "#090d1f";
      ctx.fillRect(0, 0, W, H);

      const zoom = 1.02 + localT * 0.11;
      const dir = idx % 2 === 0 ? 1 : -1;
      const panX = dir * (localT - 0.5) * 32;
      const panY = (localT - 0.5) * 18;

      ctx.save();
      drawCoverPhoto(slide.img, 0, 0, W, H, zoom, panX, panY);

      // Degradado elegante inferior para legibilidad del título
      const shade = ctx.createLinearGradient(0, H * 0.62, 0, H);
      shade.addColorStop(0, "rgba(9, 13, 31, 0)");
      shade.addColorStop(1, "rgba(9, 13, 31, 0.90)");
      ctx.fillStyle = shade;
      ctx.fillRect(0, H * 0.62, W, H * 0.38);

      // Fade suave al entrar y salir de cada foto
      const fadeAlpha = localT < 0.12 ? localT / 0.12 : (localT > 0.88 ? (1 - localT) / 0.12 : 1);
      ctx.globalAlpha = Math.max(0, Math.min(1, fadeAlpha));

      // Cápsula superior discreta
      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.beginPath();
      ctx.roundRect(W / 2 - 150, 56, 300, 44, 22);
      ctx.fill();
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 20px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`🇦🇷 Buenos Aires • ${idx + 1}/${loadedSlides.length}`, W / 2, 85);

      // Título del lugar abajo
      ctx.textAlign = "left";
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 38px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("📍 " + slide.title.slice(0, 24), 48, H - 125);

      ctx.fillStyle = "#7dd3fc";
      ctx.font = "600 22px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(slide.dateStr ? `${slide.dateStr} • Mochu Local Guide` : "Mochu • BsAs Local Guide", 54, H - 82);
      ctx.restore();

      // Transición negra suave entre fotos
      if (localT < 0.10 || localT > 0.90) {
        const dark = localT < 0.10 ? (1 - localT / 0.10) : ((localT - 0.90) / 0.10);
        ctx.fillStyle = `rgba(9, 13, 31, ${Math.min(0.85, dark)})`;
        ctx.fillRect(0, 0, W, H);
      }
    }
    // 3. PLACA FINAL VIRAL DE MOCHU
    else {
      const outroT = Math.min(1, (elapsed - INTRO_MS - loadedSlides.length * SLIDE_MS) / OUTRO_MS);
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#0f172a");
      grad.addColorStop(0.5, "#1e1b4b");
      grad.addColorStop(1, "#090d1f");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const alpha = outroT < 0.2 ? outroT / 0.2 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.textAlign = "center";

      ctx.font = "74px sans-serif";
      ctx.fillText("✨", W / 2, H * 0.39);

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 42px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("¡Gracias Buenos Aires!", W / 2, H * 0.47);

      ctx.fillStyle = "#34d399";
      ctx.font = "800 26px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("Explorado con Mochu 🇦🇷", W / 2, H * 0.54);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 20px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("BsAs Local Guide • Mapa 3D & IA", W / 2, H * 0.59);
      ctx.restore();
    }

    if (elapsed < totalMs) {
      mochuMovieAnimId = requestAnimationFrame(drawFrame);
    } else {
      mochuMovieRunning = false;
      stopAlbumMusic();
      if (mochuMovieRecorder && mochuMovieRecorder.state !== "inactive") {
        try { mochuMovieRecorder.stop(); } catch (e) {}
      } else if (progressEl) {
        progressEl.textContent = "✅ ¡Recuerdo finalizado! Podés descargarlo o reproducirlo otra vez.";
      }
    }
  }

  mochuMovieAnimId = requestAnimationFrame(drawFrame);
}
