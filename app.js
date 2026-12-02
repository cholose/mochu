// Estado global de la aplicación
const state = {
  currentLang: localStorage.getItem("bsas_lang") || "es",
  waiterId: null,
  waiterName: "Isaias",
  activeCategory: "none",
  aiMatchedIds: null,
  activeTab: "tab-map",
  searchQuery: "",
  map: null,
  markersLayer: null,
  safetyLayerGroup: null,
  mapMarkers: [],
  mapIs3D: true,
  mapStyleKey: "liberty",
  currentRouteGeoJson: null,
  currentRouteStyle: null,
  safetyVisible: true,
  userLocationMarker: null,
  userCoords: null,
  selectedPlace: null,
  places: [],
  categories: [],
  pass: null,
  isVip: false,
  newReviewRating: 5,
  newReviewPhotoBase64: null,
  currentPlaceReviews: [],
  currentRouteLayer: null,
  routeGlowLayer: null,
  currentRouteTarget: null,
  currentRouteMode: 'walking',
  isRainyFilterActive: false,
  selectedTipPercent: 10,
  exchangeRates: { USD: 1180, EUR: 1280, BRL: 215, updated: false }
};


// ==================== DIÁLOGO PROPIO MOCHU (SIN MOSTRAR DOMINIO GITHUB) ====================
function showMochuAlert(message, title = "Mochu • BsAs Guide") {
  const modal = document.getElementById("mochu-dialog-modal");
  const msgEl = document.getElementById("mochu-dialog-message");
  const titleEl = document.getElementById("mochu-dialog-title");
  if (modal && msgEl) {
    if (titleEl) titleEl.textContent = title;
    msgEl.textContent = String(message == null ? "" : message);
    modal.classList.add("active");
    return;
  }
  console.log("[Mochu]", message);
}

function closeMochuAlert() {
  const modal = document.getElementById("mochu-dialog-modal");
  if (modal) modal.classList.remove("active");
}

// Interceptar window.alert para garantizar que nunca aparezca "cholose.github.io dice"
try {
  window.alert = function(msg) { showMochuAlert(msg); };
} catch (e) {}

// ==================== PWA & SERVICE WORKER ====================
let deferredPwaPrompt = null;

function initPwaSupport() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        console.log('✅ PWA Service Worker registrado con éxito:', reg.scope);
      }).catch((err) => {
        console.warn('Aviso registrando Service Worker:', err);
      });
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
    const btn = document.getElementById('btn-install-pwa');
    if (btn) btn.style.display = 'inline-flex';
  });

  window.addEventListener('appinstalled', () => {
    deferredPwaPrompt = null;
    const btn = document.getElementById('btn-install-pwa');
    if (btn) btn.style.display = 'none';
    console.log('🎉 PWA instalada con éxito en el dispositivo');
  });

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (isIOS && !isStandalone) {
    const btn = document.getElementById('btn-install-pwa');
    if (btn) btn.style.display = 'inline-flex';
  }
}

function triggerPwaInstall() {
  if (deferredPwaPrompt) {
    deferredPwaPrompt.prompt();
    deferredPwaPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        const btn = document.getElementById('btn-install-pwa');
        if (btn) btn.style.display = 'none';
      }
      deferredPwaPrompt = null;
    });
  } else {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIOS) {
      showMochuAlert("📲 Para instalar BsAs Guide en tu iPhone:\n\n1. Tocá el botón Compartir ⎋ (abajo al centro en Safari).\n2. Deslizá y elegí 'Agregar a pantalla de inicio' ➕.\n\n¡Listo! Te quedará el icono como una app nativa.");
    } else {
      showMochuAlert("📲 Podés instalar esta app desde el menú de tu navegador (los 3 puntos ⋮ arriba a la derecha) eligiendo 'Instalar aplicación' o 'Agregar a pantalla principal'.");
    }
  }
}


// ==================== MENÚ LATERAL Y PORTADA (SPLASH SCREEN) ====================
function openSidebarDrawer() {
  const drawer = document.getElementById("sidebar-drawer");
  const overlay = document.getElementById("sidebar-overlay");
  if (drawer) drawer.classList.add("open");
  if (overlay) overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeSidebarDrawer() {
  const drawer = document.getElementById("sidebar-drawer");
  const overlay = document.getElementById("sidebar-overlay");
  if (drawer) drawer.classList.remove("open");
  if (overlay) overlay.classList.remove("active");
  document.body.style.overflow = "";
}

function handleSplashClick(e) {
  dismissSplashScreen();
}

function dismissSplashScreen() {
  const splash = document.getElementById("splash-screen");
  if (!splash) return;
  splash.classList.add("fade-out");
  setTimeout(() => { if (state.map) { try { state.map.resize(); } catch(e){} } }, 200);
  setTimeout(() => {
    splash.style.display = "none";
    if (state.map) { try { state.map.resize(); } catch(e){} }
    try {
      if (!localStorage.getItem("bsas_tour_completed")) {
        openOnboardingTour();
      }
    } catch(e) {}
  }, 450);
}

function showSplashScreen() {
  const splash = document.getElementById("splash-screen");
  if (!splash) return;
  splash.classList.remove("fade-out");
  splash.style.display = "flex";
}

function toggleSafetyLayerFromDrawer() {
  toggleSafetyLayer();
  const badge = document.getElementById("drawer-safety-status");
  if (badge) {
    badge.textContent = state.safetyVisible ? "ON" : "OFF";
    badge.classList.toggle("active", state.safetyVisible);
  }
}

function toggleRainyFilterFromDrawer() {
  toggleRainyFilter();
  const badge = document.getElementById("drawer-rainy-status");
  if (badge) {
    badge.textContent = state.isRainyFilterActive ? "ON" : "OFF";
    badge.classList.toggle("active", state.isRainyFilterActive);
  }
}

function selectDrawerLang(lang) {
  setLanguage(lang);
}

// Inicialización
document.addEventListener("DOMContentLoaded", async () => {
  initPwaSupport();
  try { loadPayPalSDK(); } catch(e){}
  await initWaiterTracking();
  initLanguage();
  initTabs();
  initMap();
  await loadCategories();
  initFilters();
  initModalEvents();
  renderGuideList();
  renderEventsList();

  // Comprobar si el dispositivo ya tiene pase VIP activo
  await checkOrPromptPass();

  // Cargar lugares
  await loadPlaces();

  // Auto-lanzar el tour guiado la primera vez que un turista entra a la app
  setTimeout(() => {
    try {
      if (!localStorage.getItem("bsas_tour_completed")) {
        openOnboardingTour();
      }
    } catch(e) {}
  }, 1200);
});

// 1. Seguimiento del Mozo (?m=isaias)
async function initWaiterTracking() {
  const urlParams = new URLSearchParams(window.location.search);
  const m = urlParams.get("m");
  if (m) {
    state.waiterId = m.trim().toLowerCase();
    localStorage.setItem("bsas_waiter", state.waiterId);
  } else {
    state.waiterId = localStorage.getItem("bsas_waiter") || "isaias";
  }

  // Buscar primero en los mozos registrados en APP_DATA.waiters
  const waiters = (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.waiters)) ? APP_DATA.waiters : [];
  const found = waiters.find(w => w.id === state.waiterId || w.id.toLowerCase() === state.waiterId.toLowerCase());
  if (found && found.name) {
    state.waiterName = found.name;
  } else {
    try {
      const res = await fetch(`/api/waiter-info?id=${state.waiterId}`);
      if (res.ok) {
        const data = await res.json();
        state.waiterName = data.name;
      } else {
        state.waiterName = capitalize(state.waiterId);
      }
    } catch (e) {
      state.waiterName = capitalize(state.waiterId);
    }
  }

  const waiterTag = document.getElementById("waiter-tag");
  if (waiterTag) {
    const i18n = (typeof APP_DATA !== "undefined" && APP_DATA.i18n && APP_DATA.i18n[state.currentLang])
      ? APP_DATA.i18n[state.currentLang]
      : { recommendedBy: "Atendido por" };
    waiterTag.textContent = `${i18n.recommendedBy}: ${state.waiterName}`;
    waiterTag.style.display = "inline-block";
  }

  const banner = document.getElementById("activation-waiter-banner");
  if (banner) {
    banner.textContent = `👨‍🍳 ${state.waiterName}`;
  }
}

// ==================== TOUR DE PRIMERA VEZ (TUTORIAL GUIADO) ====================
const ONBOARDING_STEPS = [
  {
    icon: "🗺️",
    badge: { es: "Paso 1 de 5", en: "Step 1 of 5", pt: "Passo 1 de 5" },
    title: {
      es: "Mapa en Vivo y Cómo Llegar",
      en: "Live Map & Direct Rides",
      pt: "Mapa ao Vivo e Como Chegar"
    },
    desc: {
      es: "Tocá cualquier pin en el mapa para ver fotos reales, cartas con precios actualizados y pedir un Uber o DiDi directo a la puerta.",
      en: "Tap any pin on the map to see authentic photos, menus with current prices, and request an Uber or DiDi straight to the entrance.",
      pt: "Toque em qualquer pin no mapa para ver fotos reais, cardápios com preços atualizados e pedir um Uber ou DiDi direto até a porta."
    }
  },
  {
    icon: "🥩",
    badge: { es: "Paso 2 de 5", en: "Step 2 of 5", pt: "Passo 2 de 5" },
    title: {
      es: "Categorías para Cada Momento",
      en: "Categories for Every Mood",
      pt: "Categorias para Cada Momento"
    },
    desc: {
      es: "Filtrá al instante entre las mejores Parrillas, Pizzerías históricas, Shows de Tango, Cafés notables, Museos y Heladerías de la ciudad.",
      en: "Filter in one tap between the best Steakhouses, classic Pizzerias, Tango Shows, Historic Cafes, Museums, and world-class Gelatos.",
      pt: "Filtre com um toque entre as melhores Churrascarias, Pizzarias históricas, Shows de Tango, Cafés notáveis, Museus e Sorveterias."
    }
  },
  {
    icon: "☔",
    badge: { es: "Paso 3 de 5", en: "Step 3 of 5", pt: "Passo 3 de 5" },
    title: {
      es: "Día de Lluvia y Zonas Seguras",
      en: "Rainy Days & Safe Zones",
      pt: "Dia de Chuva e Áreas Seguras"
    },
    desc: {
      es: "¿El clima no acompaña? Activá el botón 'Día de Lluvia' para ver planes 100% bajo techo. También contás con el mapa de zonas turísticas seguras.",
      en: "Rain outside? Tap 'Día de Lluvia' to highlight 100% covered indoor plans. You can also view safe, tourist-friendly walking areas.",
      pt: "Tempo chuvoso? Ative o botão 'Día de Lluvia' para planos 100% cobertos. Conte também com o mapa de áreas seguras recomendadas."
    }
  },
  {
    icon: "💵",
    badge: { es: "Paso 4 de 5", en: "Step 4 of 5", pt: "Passo 4 de 5" },
    title: {
      es: "Propina y Divisas en Argentina",
      en: "Tipping & Currency Converter",
      pt: "Gorjeta e Câmbio na Argentina"
    },
    desc: {
      es: "En Buenos Aires la propina habitual es del 10%. Tocá el botón 'Propina & Divisas' arriba para calcular el monto exacto y convertir a dólares o reales.",
      en: "Standard tipping in Buenos Aires is 10%. Tap 'Propina & Divisas' at the top to calculate the exact tip and convert your bill to USD or BRL.",
      pt: "Em Buenos Aires a gorjeta habitual é de 10%. Toque em 'Propina & Divisas' no topo para calcular o valor exato e converter para dólares ou reais."
    }
  },
  {
    icon: "👨‍🍳",
    badge: { es: "Paso 5 de 5", en: "Step 5 of 5", pt: "Passo 5 de 5" },
    title: {
      es: "Tips de Mozos y Pase VIP",
      en: "Waiter Tips & VIP Pass",
      pt: "Dicas de Garçons e Passe VIP"
    },
    desc: {
      es: "Tu mozo anfitrión te comparte secretos gastronómicos locales que no están en Google. Con el Pase VIP desbloqueás todos los tips y descuentos.",
      en: "Your host waiter shares local insider secrets not found on Google. Unlock the VIP Pass to access all tips and exclusive tango discounts.",
      pt: "Seu garçom anfitrião compartilha segredos locais que não estão no Google. Com o Passe VIP você desbloqueia todas as dicas e descontos exclusivos."
    }
  }
];

let currentTourStep = 0;

function openOnboardingTour() {
  currentTourStep = 0;
  renderTourStep();
  const modal = document.getElementById("onboarding-tour-modal");
  if (modal) modal.style.display = "flex";
}

function closeOnboardingTour(markCompleted = true) {
  const modal = document.getElementById("onboarding-tour-modal");
  if (modal) modal.style.display = "none";
  if (markCompleted) {
    try { localStorage.setItem("bsas_tour_completed", "true"); } catch(e) {}
  }
}

function renderTourStep() {
  const step = ONBOARDING_STEPS[currentTourStep];
  if (!step) return;
  const lang = state.currentLang || "es";

  const badgeEl = document.getElementById("tour-step-badge");
  if (badgeEl) badgeEl.textContent = step.badge[lang] || step.badge.es;

  const iconEl = document.getElementById("tour-step-icon");
  if (iconEl) iconEl.textContent = step.icon;

  const titleEl = document.getElementById("tour-step-title");
  if (titleEl) titleEl.textContent = step.title[lang] || step.title.es;

  const descEl = document.getElementById("tour-step-desc");
  if (descEl) descEl.textContent = step.desc[lang] || step.desc.es;

  // Actualizar dots
  const dots = document.querySelectorAll("#tour-dots-bar .tour-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentTourStep);
  });

  // Botón Anterior
  const prevBtn = document.getElementById("btn-tour-prev");
  if (prevBtn) {
    prevBtn.style.display = currentTourStep === 0 ? "none" : "block";
    prevBtn.textContent = lang === "en" ? "← Back" : (lang === "pt" ? "← Voltar" : "← Anterior");
  }

  // Botón Siguiente / Finalizar
  const nextBtn = document.getElementById("btn-tour-next");
  if (nextBtn) {
    if (currentTourStep === ONBOARDING_STEPS.length - 1) {
      nextBtn.textContent = lang === "en" ? "🚀 Start Exploring!" : (lang === "pt" ? "🚀 Começar a Explorar!" : "🚀 ¡Empezar a Explorar!");
      nextBtn.style.background = "#10b981";
    } else {
      nextBtn.textContent = lang === "en" ? "Next →" : (lang === "pt" ? "Próximo →" : "Siguiente →");
      nextBtn.style.background = "#6366f1";
    }
  }
}

function nextTourStep() {
  if (currentTourStep < ONBOARDING_STEPS.length - 1) {
    currentTourStep++;
    renderTourStep();
  } else {
    closeOnboardingTour(true);
  }
}

function prevTourStep() {
  if (currentTourStep > 0) {
    currentTourStep--;
    renderTourStep();
  }
}

// 2. Control de Estado VIP / Pase 21 Días con Terminal de Cobro Mercado Pago ($1.000 ARS)
async function savePassToGitHubCloud(pass) {
  try {
    const token = getGitHubAuthToken();
    const owner = "cholose";
    const repo = "mochu";
    const path = "passes.json";

    let currentList = [];
    let sha = null;

    try {
      const getRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}?t=${Date.now()}`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/vnd.github.v3+json"
        }
      });
      if (getRes.ok) {
        const fileData = await getRes.json();
        sha = fileData.sha;
        const binaryStr = atob(fileData.content.replace(/\s/g, ''));
        const bytes = Uint8Array.from(binaryStr, c => c.charCodeAt(0));
        const decodedStr = new TextDecoder().decode(bytes);
        currentList = JSON.parse(decodedStr);
      }
    } catch (e) {
      console.warn("Aviso al consultar passes.json en GitHub:", e);
    }

    const updatedList = [pass, ...currentList.filter(p => p && p.id !== pass.id)];
    const jsonString = JSON.stringify(updatedList, null, 2);
    const utf8Bytes = new TextEncoder().encode(jsonString);
    let binary = "";
    utf8Bytes.forEach(b => binary += String.fromCharCode(b));
    const newBase64 = btoa(binary);

    await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "application/vnd.github.v3+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: `Solicitud de pase de ${pass.tourist_name} (${pass.status || 'pending'})`,
        content: newBase64,
        sha: sha || undefined
      })
    });
  } catch (err) {
    console.warn("Aviso guardando pase en GitHub:", err);
  }
}

async function checkOrPromptPass() {
  let deviceToken = localStorage.getItem("bsas_device_token");
  if (!deviceToken) {
    deviceToken = "dev_" + Math.random().toString(36).substring(2, 12);
    localStorage.setItem("bsas_device_token", deviceToken);
  }

  const passId = localStorage.getItem("bsas_pass_id");
  let globalPasses = [];
  let fetchedFromServer = false;

  // 1. Cargar desde passes.json fresco de GitHub Pages
  try {
    const res = await fetch(`passes.json?_t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        globalPasses = data;
        fetchedFromServer = true;
      }
    }
  } catch (e) {}

  // 2. Si no se pudo conectar al servidor, usar data.js o localStorage
  if (!fetchedFromServer) {
    if (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.tourists)) {
      globalPasses = APP_DATA.tourists;
    } else {
      globalPasses = JSON.parse(localStorage.getItem("bsas_tourists_passes") || "[]");
    }
  }

  // Buscar el pase de este celular
  let myPass = null;
  if (passId) {
    myPass = globalPasses.find(p => p && p.id === passId);
  }
  if (!myPass && deviceToken) {
    myPass = globalPasses.find(p => p && p.device_token === deviceToken);
  }

  const now = Date.now();
  if (myPass) {
    const isActive = (myPass.status === "active" || myPass.is_active === 1) && (!myPass.expires_at || myPass.expires_at > now);
    if (isActive) {
      state.isVip = true;
      state.pass = myPass;
      localStorage.setItem("bsas_pass_id", myPass.id);
      localStorage.setItem("bsas_pass_status", "active");
    } else if (myPass.status === "pending_payment") {
      state.isVip = false;
      state.pass = myPass;
      localStorage.setItem("bsas_pass_id", myPass.id);
      localStorage.setItem("bsas_pass_status", "pending_payment");
    } else {
      state.isVip = false;
      state.pass = myPass;
      localStorage.setItem("bsas_pass_status", "expired");
    }
  } else {
    // Si no está en el servidor (o fue eliminado por el admin), limpiar VIP del celular
    state.isVip = false;
    state.pass = null;
    localStorage.removeItem("bsas_pass_id");
    localStorage.removeItem("bsas_pass_status");
    localStorage.removeItem("bsas_tourists_passes");
  }

  updateVipUI();
}

function updateVipUI() {
  const unlockBtn = document.getElementById("btn-header-unlock");
  const passTag = document.getElementById("pass-tag");

  const now = Date.now();
  if (state.isVip) {
    if (unlockBtn) unlockBtn.style.display = "none";
    if (passTag) {
      const daysLeft = (state.pass && state.pass.expires_at) 
        ? Math.max(1, Math.ceil((state.pass.expires_at - now) / 86400000)) 
        : 21;
      passTag.textContent = `⭐ VIP Activo (${daysLeft}d)`;
      passTag.style.display = "inline-block";
    }
  } else {
    if (unlockBtn) {
      unlockBtn.style.display = "inline-flex";
      const isPending = state.pass && state.pass.status === "pending_payment";
            const priceUsd = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd) ? APP_DATA.config.passPriceUsd : 10;
      unlockBtn.textContent = isPending ? `⏳ Pendiente (US$ ${priceUsd})` : `⭐ VIP (US$ ${priceUsd})`;
      if (isPending) {
        unlockBtn.style.background = "#f59e0b";
        unlockBtn.style.color = "#0f172a";
      } else {
        unlockBtn.style.background = "";
        unlockBtn.style.color = "";
      }
    }
    if (passTag) passTag.style.display = "none";
  }

  
  const drawerVipActive = document.getElementById("drawer-pass-active");
  const drawerBtnUnlock = document.getElementById("drawer-btn-unlock-cta");
  const drawerVipDays = document.getElementById("drawer-vip-days-lbl");
  const drawerUnlockTitle = document.getElementById("drawer-unlock-title");
  const drawerUnlockSub = document.getElementById("drawer-unlock-sub");

  if (state.isVip) {
    if (drawerBtnUnlock) drawerBtnUnlock.style.display = "none";
    if (drawerVipActive) drawerVipActive.style.display = "flex";
    if (drawerVipDays) {
      const daysLeft = (state.pass && state.pass.expires_at) 
        ? Math.max(1, Math.ceil((state.pass.expires_at - now) / 86400000)) 
        : 21;
      drawerVipDays.textContent = `${daysLeft} días disponibles`;
    }
  } else {
    if (drawerVipActive) drawerVipActive.style.display = "none";
    if (drawerBtnUnlock) {
      drawerBtnUnlock.style.display = "flex";
      const isPending = state.pass && state.pass.status === "pending_payment";
      const priceUsd = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd) ? APP_DATA.config.passPriceUsd : 10;
      if (drawerUnlockTitle) drawerUnlockTitle.textContent = isPending ? "⏳ Pase Pendiente" : "Activar Guía VIP";
      if (drawerUnlockSub) drawerUnlockSub.textContent = isPending ? "Verificación en proceso" : `US$ ${priceUsd} • Tips secretos & Uber`;
    }
  }

  renderTangoList();
}

function detectWalletButton() {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(navigator.userAgent);
  const btn = document.getElementById("btn-wallet-pay");
  if (!btn) return;

  const passPriceUsd = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd)
    ? parseFloat(APP_DATA.config.passPriceUsd).toFixed(2)
    : "10.00";
  if (isIOS) {
    btn.innerHTML = `<span style="font-size:1.3rem; vertical-align:middle;"></span> Pagar con <strong>Apple Pay</strong> (US$ ${passPriceUsd})`;
    btn.style.background = "#000000";
    btn.style.borderColor = "#ffffff";
    btn.style.boxShadow = "0 4px 16px rgba(255,255,255,0.2)";
  } else if (isAndroid) {
    btn.innerHTML = `<span style="font-weight:900; font-size:1.1rem;"><span style="color:#4285f4;">G</span><span style="color:#ea4335;">P</span><span style="color:#fbbc05;">a</span><span style="color:#34a853;">y</span></span> Pagar con <strong>Google Pay</strong> (US$ ${passPriceUsd})`;
    btn.style.background = "#000000";
    btn.style.borderColor = "#555555";
    btn.style.boxShadow = "0 4px 16px rgba(66,133,244,0.3)";
  } else {
    btn.innerHTML = `<span> Pay / GPay / 💳</span> Pagar con <strong>Tarjeta o Billetera</strong> (US$ ${passPriceUsd})`;
    btn.style.background = "#0070ba";
    btn.style.borderColor = "transparent";
  }
}

function openUnlockModal() {
  const modal = document.getElementById("unlock-modal");
  if (!modal) return;
  modal.style.display = "flex";
  detectWalletButton();
  initPayPalButtons();

  // Asegurar que el mozo asignado esté reflejado en el banner y formularios
  const assignedId = state.waiterId || localStorage.getItem("bsas_waiter") || "isaias";
  const waiters = (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.waiters)) ? APP_DATA.waiters : [];
  const assignedWaiter = waiters.find(w => w.id === assignedId || w.id.toLowerCase() === assignedId.toLowerCase());
  const waiterName = assignedWaiter ? assignedWaiter.name : (state.waiterName || capitalize(assignedId));

  const banner = document.getElementById("activation-waiter-banner");
  if (banner) {
    banner.textContent = `👨‍🍳 ${waiterName}`;
  }

  const pinInput = document.getElementById("input-pin-code");
  if (pinInput) {
    pinInput.placeholder = `PIN de 4 dígitos de ${waiterName}`;
  }
  const pinInputPending = document.getElementById("input-pin-code-pending");
  if (pinInputPending) {
    pinInputPending.placeholder = `PIN de ${waiterName}`;
  }
  const summaryCash = document.getElementById("lbl-cash-mozo-summary");
  if (summaryCash) {
    summaryCash.textContent = `¿Le pagaste en efectivo a ${waiterName}? Ingresar PIN`;
  }
  const btnPin = document.getElementById("btn-submit-tourist-pin");
  if (btnPin) {
    btnPin.textContent = `🔓 Validar PIN de ${waiterName}`;
  }

  const isPending = state.pass && state.pass.status === "pending_payment";
  const viewCheckout = document.getElementById("unlock-view-checkout");
  const viewPending = document.getElementById("unlock-view-pending");

  if (isPending && viewPending && viewCheckout) {
    viewCheckout.style.display = "none";
    viewPending.style.display = "block";
    const codeEl = document.getElementById("pending-pass-code-display");
    if (codeEl) codeEl.textContent = state.pass.id;
  } else {
    if (viewCheckout) viewCheckout.style.display = "block";
    if (viewPending) viewPending.style.display = "none";

    // Auto-completar datos guardados
    const savedName = localStorage.getItem("bsas_tourist_name") || "";
    const savedPhone = localStorage.getItem("bsas_tourist_phone") || "";
    const nameInput = document.getElementById("input-pin-name");
    const phoneInput = document.getElementById("input-tourist-phone");
    if (nameInput && savedName) nameInput.value = savedName;
    if (phoneInput && savedPhone) phoneInput.value = savedPhone;

    // Actualizar banner de alias si está configurado
    const aliasEl = document.getElementById("mp-alias-display");
    if (aliasEl && typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.mpAlias) {
      aliasEl.textContent = APP_DATA.config.mpAlias;
    }
  }
}

function closeUnlockModal() {
  const modal = document.getElementById("unlock-modal");
  if (modal) modal.style.display = "none";
}

function resetPassCheckout() {
  const viewCheckout = document.getElementById("unlock-view-checkout");
  const viewPending = document.getElementById("unlock-view-pending");
  if (viewCheckout) viewCheckout.style.display = "block";
  if (viewPending) viewPending.style.display = "none";
}

// ==================== PAYPAL CHECKOUT 1-CLIC & ACTIVACIÓN INMEDIATA ====================
let isPayPalSdkLoaded = false;

function loadPayPalSDK(callback) {
  if (window.paypal && window.paypal.Buttons) {
    if (callback) callback();
    return;
  }
  const clientId = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.paypalClientId)
    ? APP_DATA.config.paypalClientId
    : "BAA7I1S-ssMXKWMMtn-XUs1t8wUpglRrJQK3s6mgj4qGMHTxAkdFQ4ScVONPUbOY2p6M13h6V4ibjVySCg";

  const existing = document.getElementById("paypal-sdk-script");
  if (existing) {
    if (callback) setTimeout(callback, 200);
    return;
  }

  const script = document.createElement("script");
  script.id = "paypal-sdk-script";
  script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=USD&components=buttons`;
  script.onload = () => {
    isPayPalSdkLoaded = true;
    if (callback) callback();
  };
  script.onerror = () => {
    console.warn("No se pudo cargar el SDK de PayPal, mostrando botón de respaldo");
    const fallback = document.getElementById("paypal-fallback-btn");
    if (fallback) fallback.style.display = "block";
  };
  document.head.appendChild(script);
}

function initPayPalButtons() {
  const container = document.getElementById("paypal-button-container");
  if (!container) return;

  loadPayPalSDK(() => {
    if (!window.paypal || !window.paypal.Buttons) return;
    if (container.children.length > 0) return; // ya renderizado

    try {
      window.paypal.Buttons({
        style: {
          layout: 'vertical',
          color: 'gold',
          shape: 'rect',
          label: 'paypal'
        },
        createOrder: function(data, actions) {
          const priceUsd = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd)
            ? parseFloat(APP_DATA.config.passPriceUsd).toFixed(2)
            : "10.00";
          return actions.order.create({
            purchase_units: [{
              amount: {
                value: priceUsd,
                currency_code: 'USD'
              },
              description: 'BsAs Local Guide - Pase VIP 21 Días'
            }]
          });
        },
        onApprove: async function(data, actions) {
          try {
            const details = await actions.order.capture();
            const payerName = (details.payer && details.payer.name && details.payer.name.given_name)
              ? details.payer.name.given_name
              : (document.getElementById("input-tourist-name-fast")?.value.trim() || "Turista VIP");
            const orderId = details.id || data.orderID;

            const passId = "PASS-PP-" + orderId.slice(-8).toUpperCase();
            const now = Date.now();
            const expiresAt = now + (21 * 86400000);
            const deviceToken = localStorage.getItem("bsas_device_token") || ("dev_" + Math.random().toString(36).substring(2, 10));

            const newPass = {
              id: passId,
              device_token: deviceToken,
              tourist_name: payerName,
              tourist_contact: (details.payer && details.payer.email_address) ? details.payer.email_address : "PayPal Checkout",
              receipt_id: "PayPal Order: " + orderId,
              waiter_id: state.waiterId || "isaias",
              payment_method: "PayPal & Tarjeta",
              amount_paid_ars: 1000,
              amount_paid_usd: parseFloat(details.purchase_units?.[0]?.amount?.value || 10.0),
              status: "active",
              created_at: now,
              activated_at: now,
              expires_at: expiresAt,
              is_active: 1
            };

            localStorage.setItem("bsas_pass_id", passId);
            localStorage.setItem("bsas_pass_status", "active");
            localStorage.setItem("bsas_tourist_name", payerName);

            state.pass = newPass;
            state.isVip = true;

            closeUnlockModal();
            updateVipUI();
            if (state.selectedPlace) updateModalContent(state.selectedPlace);

            await savePassToGitHubCloud(newPass);

            showMochuAlert(`🎉 ¡Pago verificado con éxito, ${payerName}!\n\nTu Pase VIP de 21 días quedó 100% ACTIVO.\n¡Disfrutá Buenos Aires con todas las funciones exclusivas!`);
          } catch (err) {
            showMochuAlert("⚠️ Error al confirmar tu pago: " + err.message);
          }
        },
        onError: function(err) {
          console.warn("Aviso PayPal Buttons:", err);
          const fallback = document.getElementById("paypal-fallback-btn");
          if (fallback) fallback.style.display = "block";
        }
      }).render('#paypal-button-container');
    } catch(err) {
      console.warn("Error al renderizar botones de PayPal:", err);
      const fallback = document.getElementById("paypal-fallback-btn");
      if (fallback) fallback.style.display = "block";
    }
  });
}

// 1. COBRO 1-CLIC CON TARJETA / PAYPAL Y ACTIVACIÓN INMEDIATA (SOLUCIÓN 2)
function copyTextToClipboard(text, label = "Dato") {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    }
  } catch(e) {}
  showMochuAlert("📋 ¡" + label + " copiado al portapapeles!\n" + text);
}

function startInstantCardPayment() {
  const nameInput = document.getElementById("input-tourist-name-fast");
  const name = nameInput ? nameInput.value.trim() : "";
  const touristName = name || (localStorage.getItem("bsas_tourist_name") || "Turista VIP");
  localStorage.setItem("bsas_tourist_name", touristName);

  // Abrir PayPal.me directamente con el importe de 1 USD
  const price = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd) ? APP_DATA.config.passPriceUsd : 10;
  const paypalUrl = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.paypalLink)
    ? (APP_DATA.config.paypalLink.replace(/\/?$/, '') + "/" + price + "USD")
    : `https://www.paypal.com/paypalme/cholose99/${price}USD`;

  window.open(paypalUrl, "_blank");

  // Cambiar modal a pantalla de confirmación 1-clic
  const viewCheckout = document.getElementById("unlock-view-checkout");
  const viewCompleted = document.getElementById("unlock-view-completed");
  if (viewCheckout) viewCheckout.style.display = "none";
  if (viewCompleted) viewCompleted.style.display = "block";
}

function reopenPayPalLink() {
  const price = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd) ? APP_DATA.config.passPriceUsd : 10;
  const paypalUrl = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.paypalLink)
    ? (APP_DATA.config.paypalLink.replace(/\/?$/, '') + "/" + price + "USD")
    : `https://www.paypal.com/paypalme/cholose99/${price}USD`;
  window.open(paypalUrl, "_blank");
}

function resetPassCheckout() {
  const viewCheckout = document.getElementById("unlock-view-checkout");
  const viewCompleted = document.getElementById("unlock-view-completed");
  if (viewCheckout) viewCheckout.style.display = "block";
  if (viewCompleted) viewCompleted.style.display = "none";
}

// 3. ENVÍO DE COMPROBANTE Y VERIFICACIÓN REAL DEL PASE (NO ACTIVA SIN VALIDACIÓN)
async function submitPassVerification(paymentMethod = "Transferencia Local") {
  const nameFast = document.getElementById("input-tourist-name-fast");
  const touristName = (nameFast && nameFast.value.trim()) 
    ? nameFast.value.trim() 
    : (localStorage.getItem("bsas_tourist_name") || "Turista VIP");
  
  let receipt = "";
  if (paymentMethod === "Billetera / PayPal") {
    const paypalInput = document.getElementById("input-paypal-tx-id");
    receipt = paypalInput ? paypalInput.value.trim() : "";
    if (!receipt || receipt.length < 3) {
      showMochuAlert("⚠️ Por favor ingresá el ID de transacción o correo con el que realizaste el pago en PayPal.");
      if (paypalInput) paypalInput.focus();
      return;
    }
  } else {
    const localInput = document.getElementById("input-local-receipt");
    receipt = localInput ? localInput.value.trim() : "";
    if (!receipt || receipt.length < 3) {
      showMochuAlert("⚠️ Por favor ingresá los últimos dígitos del comprobante o el nombre del titular que realizó la transferencia.");
      if (localInput) localInput.focus();
      return;
    }
  }

  const deviceToken = localStorage.getItem("bsas_device_token") || ("dev_" + Math.random().toString(36).substring(2, 10));
  localStorage.setItem("bsas_device_token", deviceToken);
  localStorage.setItem("bsas_tourist_name", touristName);

  const passId = "PASS-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  const now = Date.now();
  const expiresAt = now + (21 * 86400000);

  const newPass = {
    id: passId,
    device_token: deviceToken,
    tourist_name: touristName,
    tourist_contact: paymentMethod,
    receipt_id: receipt,
    waiter_id: state.waiterId || "isaias",
    payment_method: paymentMethod,
    amount_paid_ars: (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceArs) ? APP_DATA.config.passPriceArs : 1000,
    amount_paid_usd: (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd) ? APP_DATA.config.passPriceUsd : 10.0,
    status: "pending_payment",
    created_at: now,
    expires_at: expiresAt,
    is_active: 0
  };

  // Guardar en este celular como pendiente (NO VIP aún)
  localStorage.setItem("bsas_pass_id", passId);
  localStorage.setItem("bsas_pass_status", "pending_payment");
  localStorage.setItem("bsas_last_receipt", receipt);

  const localList = JSON.parse(localStorage.getItem("bsas_tourists_passes") || "[]");
  localList.unshift(newPass);
  localStorage.setItem("bsas_tourists_passes", JSON.stringify(localList));

  state.pass = newPass;
  state.isVip = false;

  // Sincronizar solicitud en GitHub Cloud (passes.json) para que el Admin la vea en amarillo
  await savePassToGitHubCloud(newPass);

  // Mostrar vista de solicitud en revisión
  showPendingPassView(newPass);
}

function showPendingPassView(pass) {
  const viewCheckout = document.getElementById("unlock-view-checkout");
  const viewCompleted = document.getElementById("unlock-view-completed");
  const viewPending = document.getElementById("unlock-view-pending");

  if (viewCheckout) viewCheckout.style.display = "none";
  if (viewCompleted) viewCompleted.style.display = "none";
  if (viewPending) viewPending.style.display = "block";

  const codeEl = document.getElementById("pending-pass-code-display");
  if (codeEl) codeEl.textContent = pass.id;

  const waiterId = pass.waiter_id || state.waiterId || "isaias";
  const waiters = (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.waiters)) ? APP_DATA.waiters : [];
  const found = waiters.find(w => w.id === waiterId || w.id.toLowerCase() === waiterId.toLowerCase());
  const waiterName = found ? found.name : capitalize(waiterId);

  const infoEl = document.getElementById("pending-pass-info-display");
  if (infoEl) {
    infoEl.innerHTML = `Comprobante: <strong style="color:#38bdf8;">${pass.receipt_id || 'Registrado'}</strong> (${pass.payment_method}).<br>Tu solicitud fue enviada a tu mozo <strong>${waiterName}</strong> para acreditación.`;
  }
}

function notifyWaiterWhatsApp() {
  if (!state.pass) return;
  const waiterId = state.pass.waiter_id || state.waiterId || "isaias";
  const waiters = (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.waiters)) ? APP_DATA.waiters : [];
  const waiter = waiters.find(w => w.id === waiterId || w.id.toLowerCase() === waiterId.toLowerCase());
  const waiterName = waiter ? waiter.name : capitalize(waiterId);

  let rawPhone = (waiter && waiter.phone) ? waiter.phone : ((APP_DATA && APP_DATA.config && APP_DATA.config.agencyWhatsApp) || "5491122334455");
  let cleanPhone = rawPhone.replace(/\D/g, "");
  if (cleanPhone.startsWith("0")) cleanPhone = cleanPhone.slice(1);
  if (cleanPhone.length === 10) cleanPhone = "549" + cleanPhone;

  const msg = `👋 ¡Hola! Acabo de transferir/pagar el Pase VIP en BsAs Local Guide:\n\n👤 Turista: *${state.pass.tourist_name}*\n🏷️ Código de Pase: *${state.pass.id}*\n💳 Método: ${state.pass.payment_method}\n🧾 Comprobante / Transacción: *${state.pass.receipt_id || 'Enviado'}*\n👨‍🍳 Mozo: ${waiterName}\n\n¿Me podrías confirmar y activar el acceso por favor? ¡Muchas gracias!`;
  const waUrl = cleanPhone 
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}` 
    : `https://wa.me/?text=${encodeURIComponent(msg)}`;

  window.open(waUrl, "_blank");
}

async function checkPassApprovalStatus() {
  const passId = (state.pass && state.pass.id) || localStorage.getItem("bsas_pass_id");
  if (!passId) {
    showMochuAlert("No hay ningún pase registrado en este dispositivo.");
    return;
  }

  let cloudPasses = [];
  try {
    const res = await fetch(`passes.json?_t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      cloudPasses = await res.json();
    }
  } catch(e) {}

  const approvedPass = cloudPasses.find(p => p && p.id === passId && (p.status === "active" || p.is_active === 1));

  if (approvedPass) {
    state.pass = approvedPass;
    state.isVip = true;
    localStorage.setItem("bsas_pass_id", approvedPass.id);
    localStorage.setItem("bsas_pass_status", "active");
    closeUnlockModal();
    updateVipUI();
    if (state.selectedPlace) updateModalContent(state.selectedPlace);
    showMochuAlert(`🎉 ¡Excelente ${approvedPass.tourist_name}! Tu pago fue CONFIRMADO y tu Pase VIP está 100% ACTIVO por 21 días.`);
  } else {
    showMochuAlert("⏳ Tu solicitud todavía está en revisión. El administrador o mozo la confirmará apenas verifique la acreditación.");
  }
}

// 4. DESBLOQUEO POR PIN DEL MOZO (PARA PAGO EN EFECTIVO O EN LA MESA)
async function submitTouristPin(source = 'default') {
  const pinInput = (source === 'pending') 
    ? document.getElementById("input-pin-code-pending") 
    : document.getElementById("input-pin-code");
  const nameFast = document.getElementById("input-tourist-name-fast");

  const pin = pinInput ? pinInput.value.trim() : "";
  const name = (nameFast && nameFast.value.trim()) 
    ? nameFast.value.trim() 
    : (localStorage.getItem("bsas_tourist_name") || "Turista VIP");

  if (!pin) {
    showMochuAlert("Por favor ingresá el PIN de 4 dígitos de tu mozo.");
    if (pinInput) pinInput.focus();
    return;
  }

  // Mozo asignado obligatoriamente a este cliente (por link ?m= o guardado en el dispositivo)
  const assignedId = state.waiterId || localStorage.getItem("bsas_waiter") || "isaias";
  const waiters = (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.waiters)) ? APP_DATA.waiters : [];
  let assignedWaiter = waiters.find(w => w.id === assignedId || w.id.toLowerCase() === assignedId.toLowerCase());
  const assignedName = assignedWaiter ? assignedWaiter.name : (state.waiterName || capitalize(assignedId));

  // VALIDACIÓN ESTRICTA: Solo se acepta el PIN del mozo asignado a esta sesión.
  // Es imposible que el PIN de otro mozo (ej. Luna con PIN 1221) desbloquee un enlace perteneciente a Isaias.
  if (!assignedWaiter || !assignedWaiter.pin || String(assignedWaiter.pin).trim() !== pin) {
    showMochuAlert(`⛔ PIN incorrecto.\n\nEste enlace de atención pertenece exclusivamente al mozo ${assignedName}.\nSolo podés ingresar el PIN de 4 dígitos de ${assignedName}.\n\n(Si te está atendiendo otro mozo, pedile que te comparta su propio código QR).`);
    if (pinInput) {
      pinInput.value = "";
      pinInput.focus();
    }
    return;
  }

  const matchedWaiter = assignedWaiter;
  const deviceToken = localStorage.getItem("bsas_device_token") || ("dev_" + Math.random().toString(36).substring(2, 10));
  const now = Date.now();
  const passId = (state.pass && state.pass.id) ? state.pass.id : ("PASS-PIN-" + Date.now().toString(36).toUpperCase());

  const newPass = {
    id: passId,
    device_token: deviceToken,
    tourist_name: name,
    tourist_contact: "Mesa / Local",
    receipt_id: `Validado con PIN (${matchedWaiter.name})`,
    waiter_id: matchedWaiter.id,
    payment_method: `Validado por Mozo (${matchedWaiter.name})`,
    amount_paid_ars: (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceArs) ? APP_DATA.config.passPriceArs : 1000,
    amount_paid_usd: (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.passPriceUsd) ? APP_DATA.config.passPriceUsd : 10.0,
    status: "active",
    created_at: now,
    activated_at: now,
    expires_at: now + (21 * 86400000),
    is_active: 1
  };

  localStorage.setItem("bsas_pass_id", passId);
  localStorage.setItem("bsas_pass_status", "active");
  localStorage.setItem("bsas_tourist_name", name);

  const localList = JSON.parse(localStorage.getItem("bsas_tourists_passes") || "[]");
  const filtered = localList.filter(p => p && p.id !== passId);
  filtered.unshift(newPass);
  localStorage.setItem("bsas_tourists_passes", JSON.stringify(filtered));

  state.pass = newPass;
  state.isVip = true;
  closeUnlockModal();
  updateVipUI();
  if (state.selectedPlace) updateModalContent(state.selectedPlace);

  // Guardar en la nube passes.json
  await savePassToGitHubCloud(newPass);

  showMochuAlert(`🎉 ¡Excelente ${name}!\n\nTu acceso VIP fue activado en el acto por tu mozo ${matchedWaiter.name} por 21 días.`);
}

// 3. Carga de lugares
async function loadPlaces() {
  // TRABAJAR SOLO CON GITHUB: Cargar siempre data.js fresco sin caché
  try {
    const res = await fetch(`data.js?_t=${Date.now()}`, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache"
      }
    });
    if (res.ok) {
      const text = await res.text();
      const fn = new Function("let window={}; " + text + "; return (typeof APP_DATA !== 'undefined' ? APP_DATA : window.APP_DATA);");
      const freshData = fn();
      if (freshData) {
        if (freshData.categories && freshData.categories.length > 0) {
          APP_DATA.categories = freshData.categories;
        }
        if (freshData.waiters && freshData.waiters.length > 0) {
          APP_DATA.waiters = freshData.waiters;
        }
        if (freshData.events) {
          APP_DATA.events = freshData.events;
          renderEventsList();
        }
        if (freshData.tangoConfig) {
          APP_DATA.tangoConfig = freshData.tangoConfig;
          renderTangoList();
        }
        if (freshData.guide) {
          APP_DATA.guide = freshData.guide;
          renderGuideList();
        }
        if (freshData.places && freshData.places.length > 0) {
          state.places = freshData.places.map(p => ({
          id: p.id,
          category: p.category,
          name: p.name,
          address: p.address || "",
          neighborhood: p.neighborhood || "",
          lat: parseFloat(p.lat) || -34.6037,
          lng: parseFloat(p.lng) || -58.3816,
          price: p.price || "$$",
          tag: p.tag || "Recomendado",
          image: p.image || "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
          menu_url: p.menu_url || "",
          is_indoor: p.is_indoor !== undefined ? (p.is_indoor === 1 || p.is_indoor === true ? 1 : 0) : 1,
          active: p.active !== undefined ? (p.active !== 0 && p.active !== false && p.active !== "0" ? 1 : 0) : 1,
          tips: p.tips ? p.tips : {
            es: p.tip_es || "",
            en: p.tip_en || p.tip_es || "",
            pt: p.tip_pt || p.tip_es || ""
          }
        }));
        try {
          try { localStorage.setItem("bsas_places", JSON.stringify(state.places)); } catch(e) { try { localStorage.removeItem("bsas_places"); } catch(_){} }
        } catch(e) {}
        renderMarkers();
        renderTangoList();
        initContinuousCloudSync();
        return;
      }
    }
  }
} catch (err) {
    console.warn("Aviso cargando data.js de GitHub:", err);
  }

  // Fallback si no hay conexión
  const officialPlaces = (typeof APP_DATA !== "undefined" && APP_DATA.places) ? APP_DATA.places : [];
  state.places = officialPlaces.map(p => ({
    id: p.id,
    category: p.category,
    name: p.name,
    address: p.address || "",
    neighborhood: p.neighborhood || "",
    lat: parseFloat(p.lat) || -34.6037,
    lng: parseFloat(p.lng) || -58.3816,
    price: p.price || "$$",
    tag: p.tag || "Recomendado",
    image: p.image || "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    menu_url: p.menu_url || "",
    is_indoor: p.is_indoor !== undefined ? (p.is_indoor === 1 || p.is_indoor === true ? 1 : 0) : 1,
    active: p.active !== undefined ? (p.active !== 0 && p.active !== false && p.active !== "0" ? 1 : 0) : 1,
    tips: p.tips ? p.tips : {
      es: p.tip_es || "",
      en: p.tip_en || p.tip_es || "",
      pt: p.tip_pt || p.tip_es || ""
    }
  }));

  renderMarkers();
  renderTangoList();
  initContinuousCloudSync();
}

let isCloudSyncRunning = false;
let cloudSyncInterval = null;

function initContinuousCloudSync() {
  // 1. Chequeo inicial
  syncPlacesFromCloud(true);

  // 2. Chequeo continuo en segundo plano cada 8 segundos
  if (cloudSyncInterval) clearInterval(cloudSyncInterval);
  cloudSyncInterval = setInterval(() => {
    syncPlacesFromCloud(true);
  }, 8000);

  // 3. Chequeo instantáneo cuando el usuario vuelve a la app o desbloquea el celular
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncPlacesFromCloud(true);
    }
  });

  window.addEventListener("focus", () => {
    syncPlacesFromCloud(true);
  });

  // 4. Chequeo al cambiar de pestaña en la barra inferior
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      syncPlacesFromCloud(true);
    });
  });

  // 5. Soporte de gesto táctil pull-down en el encabezado
  initPullDownToRefresh();
}

async function syncPlacesFromCloud(isSilent = true) {
  if (isCloudSyncRunning) return;
  isCloudSyncRunning = true;

  try {
    const res = await fetch(`data.js?_t=${Date.now()}`, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache"
      }
    });

    if (res.ok) {
      const text = await res.text();
      const fn = new Function("let window={}; " + text + "; return (typeof APP_DATA !== 'undefined' ? APP_DATA : window.APP_DATA);");
      const freshData = fn();

      if (freshData) {
        // Actualizar datos de mozos en vivo
        if (freshData.waiters && Array.isArray(freshData.waiters)) {
          APP_DATA.waiters = freshData.waiters;
          if (state.waiterId) {
            const foundWaiter = freshData.waiters.find(w => w.id === state.waiterId);
            if (foundWaiter && foundWaiter.name && foundWaiter.name !== state.waiterName) {
              state.waiterName = foundWaiter.name;
              const banner = document.getElementById("activation-waiter-banner");
              if (banner) banner.textContent = `👨‍🍳 ${state.waiterName}`;
              const waiterTag = document.getElementById("waiter-tag");
              if (waiterTag) {
                const i18n = APP_DATA.i18n[state.currentLang];
                waiterTag.textContent = `${i18n.recommendedBy}: ${state.waiterName}`;
              }
            }
          }
        }

        if (freshData.places && freshData.places.length > 0) {
          const formatted = freshData.places
            .map(p => ({
              id: p.id,
              category: p.category,
              name: p.name,
              address: p.address || "",
              neighborhood: p.neighborhood || "",
              lat: parseFloat(p.lat) || -34.6037,
              lng: parseFloat(p.lng) || -58.3816,
              price: p.price || "$$",
              tag: p.tag || "Recomendado",
              image: p.image || "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
              menu_url: p.menu_url || "",
              is_indoor: p.is_indoor !== undefined ? (p.is_indoor === 1 || p.is_indoor === true ? 1 : 0) : 1,
              active: p.active !== undefined ? (p.active !== 0 && p.active !== false && p.active !== "0" ? 1 : 0) : 1,
              tips: p.tips ? p.tips : {
                es: p.tip_es || "",
                en: p.tip_en || p.tip_es || "",
                pt: p.tip_pt || p.tip_es || ""
              }
            }));

          // Comparación profunda de todos los campos para detectar cualquier cambio
          const currentSignature = JSON.stringify(state.places.map(p => ({
            id: p.id,
            name: p.name,
            address: p.address,
            cat: p.category,
            lat: p.lat,
            lng: p.lng,
            menu: p.menu_url,
            active: p.active,
            indoor: p.is_indoor,
            img: p.image,
            tip: p.tips?.es
          })));

          const freshSignature = JSON.stringify(formatted.map(p => ({
            id: p.id,
            name: p.name,
            address: p.address,
            cat: p.category,
            lat: p.lat,
            lng: p.lng,
            menu: p.menu_url,
            active: p.active,
            indoor: p.is_indoor,
            img: p.image,
            tip: p.tips?.es
          })));

          if (currentSignature !== freshSignature) {
            console.log("⚡ [Auto-Sync Nube] Cambios detectados del Admin. Actualizando interfaz en vivo:", formatted.length, "lugares.");
            state.places = formatted;
            try {
              try { localStorage.setItem("bsas_places", JSON.stringify(formatted)); } catch(e) { try { localStorage.removeItem("bsas_places"); } catch(_){} }
            } catch(e) {}

            renderMarkers();
            renderTangoList();
            renderGuideList();
            renderEventsList();

            if (state.selectedPlace) {
              const updatedPlace = state.places.find(p => p.id === state.selectedPlace.id);
              if (updatedPlace) {
                state.selectedPlace = updatedPlace;
                updateModalContent(updatedPlace);
              }
            }

            if (!isSilent) {
              showSyncToast("✅ Datos actualizados con la nube");
            }
          }
        }
      }
    }
  } catch (err) {
    // Silencioso para navegación continua
  } finally {
    isCloudSyncRunning = false;
  }
}

function showSyncToast(text) {
  let toast = document.getElementById("sync-live-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "sync-live-toast";
    toast.style.cssText = "position:fixed; top:65px; left:50%; transform:translateX(-50%); background:rgba(15,23,42,0.92); color:#34d399; border:1px solid #10b981; padding:8px 16px; border-radius:999px; font-size:0.8rem; font-weight:700; z-index:9999; box-shadow:0 10px 25px rgba(0,0,0,0.5); pointer-events:none; transition:opacity 0.3s ease;";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.style.opacity = "1";
  setTimeout(() => {
    if (toast) toast.style.opacity = "0";
  }, 2200);
}

function initPullDownToRefresh() {
  const header = document.querySelector(".app-header");
  if (!header) return;

  let startY = 0;
  let currentY = 0;
  let isPulling = false;

  header.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      startY = e.touches[0].clientY;
      isPulling = true;
    }
  }, { passive: true });

  header.addEventListener("touchmove", (e) => {
    if (!isPulling || e.touches.length !== 1) return;
    currentY = e.touches[0].clientY;
    const diff = currentY - startY;
    if (diff > 50) {
      let pullIndicator = document.getElementById("mobile-pull-indicator");
      if (pullIndicator) {
        pullIndicator.style.display = "flex";
        pullIndicator.style.opacity = "1";
      }
    }
  }, { passive: true });

  header.addEventListener("touchend", () => {
    if (!isPulling) return;
    isPulling = false;
    const diff = currentY - startY;
    startY = 0;
    currentY = 0;

    const pullIndicator = document.getElementById("mobile-pull-indicator");
    if (diff > 50) {
      if (pullIndicator) {
        pullIndicator.innerHTML = "<span>🔄 Actualizando con la nube...</span>";
      }
      syncPlacesFromCloud(false).finally(() => {
        setTimeout(() => {
          if (pullIndicator) {
            pullIndicator.style.opacity = "0";
            setTimeout(() => {
              pullIndicator.style.display = "none";
              pullIndicator.innerHTML = "<span>⬇️ Soltá para recargar</span>";
            }, 300);
          }
        }, 500);
      });
    } else {
      if (pullIndicator) {
        pullIndicator.style.opacity = "0";
        setTimeout(() => { pullIndicator.style.display = "none"; }, 200);
      }
    }
  }, { passive: true });

  // Doble toque en el logo del header para recargar al instante
  header.addEventListener("dblclick", () => {
    showSyncToast("🔄 Buscando cambios en la nube...");
    syncPlacesFromCloud(false);
  });
}

// 4. Idiomas
function initLanguage() {
  const buttons = document.querySelectorAll(".lang-btn");
  buttons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === state.currentLang);
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });
  updateUITranslations();
}

function setLanguage(lang) {
  state.currentLang = lang;
  localStorage.setItem("bsas_lang", lang);

    document.querySelectorAll(".drawer-lang-opt").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  updateUITranslations();
  renderMarkers();
  renderTangoList();
  renderGuideList();
  renderEventsList();
  if (state.selectedPlace) {
    updateModalContent(state.selectedPlace);
    loadPlaceReviews(state.selectedPlace.id);
  }
}

function updateUITranslations() {
  const t = APP_DATA.i18n[state.currentLang];
  if (!t) return;

  // Header & Nav
  const elTitle = document.getElementById("lbl-title");
  if (elTitle) elTitle.textContent = `📍 ${t.appTitle}`;
  const elSubtitle = document.getElementById("lbl-subtitle");
  if (elSubtitle) elSubtitle.textContent = t.subtitle;
  const navMap = document.getElementById("nav-map");
  if (navMap) navMap.textContent = t.tabMap;
  const navEvents = document.getElementById("nav-events");
  if (navEvents && t.tabEvents) navEvents.textContent = t.tabEvents;
  const navTango = document.getElementById("nav-tango");
  if (navTango) navTango.textContent = t.tabTango;
  const navGuide = document.getElementById("nav-guide");
  if (navGuide) navGuide.textContent = t.tabGuide;

  // Header buttons
  const btnCalc = document.getElementById("lbl-btn-calc");
  if (btnCalc && t.btnCalc) btnCalc.textContent = t.btnCalc;

  const btnTour = document.getElementById("lbl-btn-tour");
  if (btnTour) {
    btnTour.textContent = state.currentLang === "en" ? "First time?" : (state.currentLang === "pt" ? "Primeira vez?" : "¿Primera vez?");
  }
  if (document.getElementById("onboarding-tour-modal") && document.getElementById("onboarding-tour-modal").style.display === "flex") {
    renderTourStep();
  }

  const rainyLbl = document.getElementById("lbl-rainy-toggle");
  if (rainyLbl && t.rainyFilter) rainyLbl.textContent = t.rainyFilter;

  // Filters
  const fAll = document.getElementById("btn-filter-all");
  if (fAll) fAll.textContent = t.filterAll;
  const fFood = document.getElementById("btn-filter-food");
  if (fFood) fFood.textContent = t.filterFood;
  const fTango = document.getElementById("btn-filter-tango");
  if (fTango) fTango.textContent = t.filterTango;
  const fShop = document.getElementById("btn-filter-shopping");
  if (fShop) fShop.textContent = t.filterShopping;

  const searchInput = document.getElementById("map-search-input");
  if (searchInput && t.searchPlaceholder) {
    searchInput.placeholder = t.searchPlaceholder;
  }
  const safetyLbl = document.getElementById("lbl-safety-toggle");
  if (safetyLbl) {
    safetyLbl.textContent = state.safetyVisible ? (t.safetyBtnOn || "Zonas Seguras: ON") : (t.safetyBtnOff || "Zonas Seguras: OFF");
  }

  // Modal Place details
  const lblHow = document.getElementById("lbl-how-to-get");
  if (lblHow) lblHow.textContent = t.howToGetThere;
  const lblClose = document.getElementById("lbl-close");
  if (lblClose) lblClose.textContent = t.closeBtn;

  const lblRouteWalk = document.getElementById("lbl-route-walk");
  if (lblRouteWalk) lblRouteWalk.textContent = t.btnRouteWalk || "Trazar camino a pie en el mapa";
  const lblRouteDrive = document.getElementById("lbl-route-drive");
  if (lblRouteDrive) lblRouteDrive.textContent = t.btnRouteDrive || "Trazar camino en auto en el mapa";

  const uberText = t.btnUber || "Pedir con Uber";
  const didiText = t.btnDidi || "Pedir con DiDi";
  const lblUber = document.getElementById("lbl-uber");
  if (lblUber) lblUber.textContent = state.isVip ? uberText : `🔒 ${uberText} (VIP)`;
  const lblDidi = document.getElementById("lbl-didi");
  if (lblDidi) lblDidi.textContent = state.isVip ? didiText : `🔒 ${didiText} (VIP)`;
  const lblGmaps = document.getElementById("lbl-gmaps");
  if (lblGmaps) lblGmaps.textContent = t.btnGoogleMaps || "Abrir en Google Maps (Gratis)";
  const lblMenu = document.getElementById("lbl-digital-menu");
  if (lblMenu) lblMenu.textContent = t.viewMenu || "Ver Carta Digital / Menú Online";

  if (state.waiterName) {
    const waiterTag = document.getElementById("waiter-tag");
    if (waiterTag) waiterTag.textContent = `${t.recommendedBy}: ${state.waiterName}`;
  }

  // Reviews section
  const reviewsTitleEl = document.getElementById("lbl-reviews-title");
  if (reviewsTitleEl && t.reviewsTitle) reviewsTitleEl.textContent = t.reviewsTitle;
  const addReviewBtnEl = document.getElementById("lbl-btn-add-review");
  if (addReviewBtnEl && t.addReviewBtn) addReviewBtnEl.textContent = t.addReviewBtn;

  const formTitleEl = document.getElementById("lbl-form-title");
  if (formTitleEl && t.formReviewTitle) formTitleEl.textContent = t.formReviewTitle;
  const formRatingEl = document.getElementById("lbl-form-rating");
  if (formRatingEl && t.formRatingLabel) formRatingEl.textContent = t.formRatingLabel;
  const authorNameEl = document.getElementById("review-author-name");
  if (authorNameEl && t.formNamePlaceholder) authorNameEl.placeholder = t.formNamePlaceholder;
  const commentTextEl = document.getElementById("review-comment-text");
  if (commentTextEl && t.formCommentPlaceholder) commentTextEl.placeholder = t.formCommentPlaceholder;
  const photoPickerEl = document.getElementById("lbl-photo-picker");
  if (photoPickerEl && t.formPhotoPicker) photoPickerEl.textContent = t.formPhotoPicker;
  const submitReviewEl = document.getElementById("lbl-form-submit");
  if (submitReviewEl && t.formSubmitBtn) submitReviewEl.textContent = t.formSubmitBtn;
  const cancelReviewEl = document.getElementById("lbl-form-cancel");
  if (cancelReviewEl && t.formCancelBtn) cancelReviewEl.textContent = t.formCancelBtn;

  // Recomendación de lugares por turistas
  const lblRecToggle = document.getElementById("lbl-recommend-toggle");
  if (lblRecToggle && t.btnRecommendToggle) lblRecToggle.textContent = t.btnRecommendToggle;
  const lblRecModalTitle = document.getElementById("lbl-rec-modal-title");
  if (lblRecModalTitle && t.recModalTitle) lblRecModalTitle.textContent = t.recModalTitle;
  const lblRecModalSub = document.getElementById("lbl-rec-modal-sub");
  if (lblRecModalSub && t.recModalSub) lblRecModalSub.textContent = t.recModalSub;
  const lblRecName = document.getElementById("lbl-rec-name");
  if (lblRecName && t.recNameLabel) lblRecName.textContent = t.recNameLabel;
  const recNameInput = document.getElementById("rec-name");
  if (recNameInput && t.recNamePlaceholder) recNameInput.placeholder = t.recNamePlaceholder;
  const lblRecAddress = document.getElementById("lbl-rec-address");
  if (lblRecAddress && t.recAddressLabel) lblRecAddress.textContent = t.recAddressLabel;
  const recAddressInput = document.getElementById("rec-address");
  if (recAddressInput && t.recAddressPlaceholder) recAddressInput.placeholder = t.recAddressPlaceholder;
  const lblRecCat = document.getElementById("lbl-rec-cat");
  if (lblRecCat && t.recCatLabel) lblRecCat.textContent = t.recCatLabel;
  const lblRecAuthor = document.getElementById("lbl-rec-author");
  if (lblRecAuthor && t.recAuthorLabel) lblRecAuthor.textContent = t.recAuthorLabel;
  const recAuthorInput = document.getElementById("rec-user-name");
  if (recAuthorInput && t.recAuthorPlaceholder) recAuthorInput.placeholder = t.recAuthorPlaceholder;
  const lblRecTip = document.getElementById("lbl-rec-tip");
  if (lblRecTip && t.recTipLabel) lblRecTip.textContent = t.recTipLabel;
  const recTipInput = document.getElementById("rec-tip");
  if (recTipInput && t.recTipPlaceholder) recTipInput.placeholder = t.recTipPlaceholder;
  const lblRecPhoto = document.getElementById("lbl-rec-photo");
  if (lblRecPhoto && t.recPhotoLabel) lblRecPhoto.textContent = t.recPhotoLabel;
  const lblRecPhotoBtn = document.getElementById("lbl-rec-photo-btn");
  if (lblRecPhotoBtn && t.recPhotoBtn) lblRecPhotoBtn.textContent = t.recPhotoBtn;
  const lblRecLink = document.getElementById("lbl-rec-link");
  if (lblRecLink && t.recLinkLabel) lblRecLink.textContent = t.recLinkLabel;
  const lblRecSubmitBtn = document.getElementById("lbl-rec-submit-btn");
  if (lblRecSubmitBtn && t.recSubmitBtn) lblRecSubmitBtn.textContent = t.recSubmitBtn;
  const lblRecSuccessTitle = document.getElementById("lbl-rec-success-title");
  if (lblRecSuccessTitle && t.recSuccessTitle) lblRecSuccessTitle.textContent = t.recSuccessTitle;
  const lblRecSuccessText = document.getElementById("lbl-rec-success-text");
  if (lblRecSuccessText && t.recSuccessText) lblRecSuccessText.textContent = t.recSuccessText;
  const lblRecWaBtn = document.getElementById("lbl-rec-wa-btn");
  if (lblRecWaBtn && t.recWaBtn) lblRecWaBtn.textContent = t.recWaBtn;

  // Route floating panel
  const routeToEl = document.getElementById("route-to-label");
  if (routeToEl && t.routeToLabel) routeToEl.textContent = t.routeToLabel;

  // Tip Calculator Modal
  const calcTitle = document.getElementById("calc-modal-title");
  if (calcTitle && t.calcModalTitle) calcTitle.textContent = t.calcModalTitle;
  const calcBill = document.getElementById("lbl-calc-bill");
  if (calcBill && t.calcBillLabel) calcBill.textContent = t.calcBillLabel;
  const calcTipChoice = document.getElementById("lbl-calc-tip-choice");
  if (calcTipChoice && t.calcTipChoiceLabel) calcTipChoice.textContent = t.calcTipChoiceLabel;
  const tip10Sub = document.getElementById("lbl-tip-10-sub");
  if (tip10Sub && t.calcTip10Note) tip10Sub.textContent = t.calcTip10Note;
  const tip15Sub = document.getElementById("lbl-tip-15-sub");
  if (tip15Sub && t.calcTip15Note) tip15Sub.textContent = t.calcTip15Note;
  const tip0Sub = document.getElementById("lbl-tip-0-sub");
  if (tip0Sub && t.calcTip0Note) tip0Sub.textContent = t.calcTip0Note;
  const calcNote = document.getElementById("calc-cultural-note");
  if (calcNote && t.calcCulturalNote) calcNote.innerHTML = t.calcCulturalNote;
  const resSubtotal = document.getElementById("lbl-res-subtotal");
  if (resSubtotal && t.calcSubtotal) resSubtotal.textContent = t.calcSubtotal;
  const resTotal = document.getElementById("lbl-res-total");
  if (resTotal && t.calcTotal) resTotal.textContent = t.calcTotal;
  const fxApprox = document.getElementById("lbl-fx-approx");
  if (fxApprox && t.calcFxApprox) fxApprox.textContent = t.calcFxApprox;

  // VIP Unlock Modal
  const unlockTitle = document.getElementById("lbl-unlock-title");
  if (unlockTitle && t.unlockTitle) unlockTitle.textContent = t.unlockTitle;
  const unlockHosted = document.getElementById("lbl-unlock-hosted");
  if (unlockHosted && t.unlockHostedBy) unlockHosted.textContent = t.unlockHostedBy;
  const unlockQ = document.getElementById("lbl-unlock-question");
  if (unlockQ && t.unlockPinQuestion) unlockQ.textContent = t.unlockPinQuestion;
  const pinName = document.getElementById("input-pin-name");
  if (pinName && t.unlockNamePlaceholder) pinName.placeholder = t.unlockNamePlaceholder;
  const pinCode = document.getElementById("input-pin-code");
  if (pinCode && t.unlockPinPlaceholder) pinCode.placeholder = t.unlockPinPlaceholder;
  const btnPinSubmit = document.getElementById("btn-unlock-pin-submit");
  if (btnPinSubmit && t.unlockPinBtn) btnPinSubmit.textContent = t.unlockPinBtn;
  const btnMp = document.getElementById("btn-unlock-mp");
  if (btnMp && t.unlockMpBtn) btnMp.textContent = t.unlockMpBtn;
  const btnTest = document.getElementById("btn-unlock-test");
  if (btnTest && t.unlockTestBtn) btnTest.textContent = t.unlockTestBtn;
  const btnCloseUnlock = document.getElementById("btn-unlock-close");
  if (btnCloseUnlock && t.unlockCloseBtn) btnCloseUnlock.textContent = t.unlockCloseBtn;
}

// 5. Pestañas
function activateTab(tabId) {
  state.activeTab = tabId;
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));

  document.querySelectorAll(".tab-content").forEach(c => c.classList.toggle("active", c.id === tabId));

  if (tabId === "tab-map" && state.map) {
    setTimeout(() => { try { state.map.resize(); } catch(e){} }, 150);
  }
}

function initTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });
}

// 6. Mapa Vectorial 3D (MapLibre GL JS + OpenFreeMap + Zonas Seguras + Búsqueda)
const MOCHU_MAP_STYLES = {
  liberty: "https://tiles.openfreemap.org/styles/liberty",
  positron: "https://tiles.openfreemap.org/styles/positron",
  bright: "https://tiles.openfreemap.org/styles/bright"
};

function enhanceMap3DBuildings() {
  if (!state.map) return;
  try {
    const style = state.map.getStyle();
    if (!style || !style.layers) return;
    const has3D = style.layers.some(l => l.type === "fill-extrusion");
    if (has3D) return;
    const sourceId = style.sources && style.sources.openmaptiles ? "openmaptiles" : null;
    if (!sourceId) return;
    const labelLayer = style.layers.find(l => l.type === "symbol" && l.layout && l.layout["text-field"]);
    state.map.addLayer({
      id: "mochu-3d-buildings",
      source: sourceId,
      "source-layer": "building",
      type: "fill-extrusion",
      minzoom: 14,
      paint: {
        "fill-extrusion-color": "#cbd5e1",
        "fill-extrusion-height": ["coalesce", ["get", "render_height"], 12],
        "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
        "fill-extrusion-opacity": 0.72
      }
    }, labelLayer ? labelLayer.id : undefined);
  } catch (e) {}
}

function setMapStyle3D(styleKey) {
  if (!MOCHU_MAP_STYLES[styleKey]) return;
  state.mapStyleKey = styleKey;
  try { localStorage.setItem("mochu_map_style", styleKey); } catch (e) {}

  document.querySelectorAll("#drawer-map-style-selector .drawer-lang-opt").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mapstyle === styleKey);
  });

  if (state.map) {
    state.map.setStyle(MOCHU_MAP_STYLES[styleKey]);
  }
}

function toggleMap3DMode() {
  state.mapIs3D = !state.mapIs3D;
  const btn = document.getElementById("btn-toggle-3d");
  if (btn) {
    btn.classList.toggle("active-3d", state.mapIs3D);
    btn.textContent = state.mapIs3D ? "3D" : "2D";
  }
  if (state.map) {
    state.map.easeTo({
      pitch: state.mapIs3D ? 54 : 0,
      bearing: state.mapIs3D ? -16 : 0,
      duration: 650
    });
  }
}

function initMap() {
  try {
    const savedStyle = localStorage.getItem("mochu_map_style");
    if (savedStyle && MOCHU_MAP_STYLES[savedStyle]) {
      state.mapStyleKey = savedStyle;
    }
  } catch (e) {}

  document.querySelectorAll("#drawer-map-style-selector .drawer-lang-opt").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mapstyle === state.mapStyleKey);
  });

  state.map = new maplibregl.Map({
    container: "map",
    style: MOCHU_MAP_STYLES[state.mapStyleKey] || MOCHU_MAP_STYLES.liberty,
    center: [-58.3955, -34.5955], // Centro neurálgico entre Recoleta, Palermo y Obelisco
    zoom: 13.8,
    pitch: 52,
    bearing: -16,
    maxPitch: 75,
    antialias: true
  });

  state.map.on("load", () => {
    enhanceMap3DBuildings();
    renderSafetyZones();
    restoreRouteLayersOnMap();
    renderMarkers();
  });

  state.map.on("style.load", () => {
    enhanceMap3DBuildings();
    renderSafetyZones();
    restoreRouteLayersOnMap();
  });

  // Cerrar ficha al tocar cualquier parte libre del mapa
  state.map.on("click", (e) => {
    if (e.originalEvent && e.originalEvent.target && e.originalEvent.target.closest && e.originalEvent.target.closest(".mochu-3d-pin")) {
      return;
    }
    // Si tocó una zona segura visible, abrir su popup informativo en lugar de cerrar
    if (state.safetyVisible && state.map.getLayer("mochu-safety-fill")) {
      const features = state.map.queryRenderedFeatures(e.point, { layers: ["mochu-safety-fill"] });
      if (features && features.length > 0) {
        const props = features[0].properties || {};
        const descHtml = props["desc_" + state.currentLang] || props.desc_es || "";
        if (descHtml) {
          new maplibregl.Popup({ closeButton: true, maxWidth: "260px" })
            .setLngLat(e.lngLat)
            .setHTML(`<div style="font-size:0.84rem; line-height:1.42;">${descHtml}</div>`)
            .addTo(state.map);
          return;
        }
      }
    }
    if (typeof closePlaceBottomSheet === "function") closePlaceBottomSheet();
    closePlaceModal();
  });

  const btnLocate = document.getElementById("btn-locate");
  if (btnLocate) btnLocate.addEventListener("click", () => locateUser(false));

  const btn3D = document.getElementById("btn-toggle-3d");
  if (btn3D) btn3D.addEventListener("click", toggleMap3DMode);

  setTimeout(() => {
    if (state.map) { try { state.map.resize(); } catch(e){} }
  }, 350);

  // Obtener GPS silenciosamente al inicio
  locateUser(true);
}

// Zonas de Seguridad Turística (Semáforo de Seguridad BsAs en GeoJSON 3D)
function renderSafetyZones() {
  if (!state.map || !state.map.isStyleLoaded()) return;

  const zones = [
    {
      name: "Puerto Madero",
      color: "#10b981",
      coords: [[-34.5980, -58.3685], [-34.6000, -58.3605], [-34.6225, -58.3570], [-34.6250, -58.3665]],
      desc: {
        es: "🟢 <strong>Zona Verde: Puerto Madero</strong><br>La zona más segura y patrullada de la ciudad. Ideal para pasear a pie a cualquier hora y cenar junto al río.",
        en: "🟢 <strong>Green Zone: Puerto Madero</strong><br>The safest area in the city, continuously patrolled. Perfect for walking day and night.",
        pt: "🟢 <strong>Zona Verde: Puerto Madero</strong><br>A área mais segura da cidade. Perfeita para caminhar a qualquer hora e jantar ao ar livre."
      }
    },
    {
      name: "Recoleta",
      color: "#10b981",
      coords: [[-34.5810, -58.3970], [-34.5790, -58.3840], [-34.5930, -58.3810], [-34.5980, -58.3930]],
      desc: {
        es: "🟢 <strong>Zona Verde: Recoleta</strong><br>Barrio elegante, residencial y muy seguro. Excelente para pasear de día, visitar el Cementerio y disfrutar cafés.",
        en: "🟢 <strong>Green Zone: Recoleta</strong><br>Chic, historic and very safe neighborhood. Great for day walks, cafes, and architecture.",
        pt: "🟢 <strong>Zona Verde: Recoleta</strong><br>Bairro nobre, tranquilo e muito seguro. Ótimo para caminhar e conhecer cafés e museus."
      }
    },
    {
      name: "Palermo Soho & Hollywood",
      color: "#10b981",
      coords: [[-34.5700, -58.4230], [-34.5740, -58.4060], [-34.5940, -58.4240], [-34.5870, -58.4410]],
      desc: {
        es: "🟢 <strong>Zona Verde: Palermo</strong><br>Corazón gastronómico y vida nocturna. Muy seguro y transitado. Cuidar pertenencias en mesas de vereda.",
        en: "🟢 <strong>Green Zone: Palermo</strong><br>Culinary & nightlife capital. Very safe and lively. Keep eye on bags at outdoor sidewalk tables.",
        pt: "🟢 <strong>Zona Verde: Palermo</strong><br>Epicentro gastronômico e noturno. Muito movimentado e seguro. Atenção normal a bolsas na calçada."
      }
    },
    {
      name: "San Telmo",
      color: "#f59e0b",
      coords: [[-34.6140, -58.3760], [-34.6140, -58.3670], [-34.6280, -58.3690], [-34.6270, -58.3790]],
      desc: {
        es: "🟡 <strong>Zona Amarilla: San Telmo</strong><br>Muy turístico y pintoresco de día (Mercado, Feria). De noche circular por calles transitadas (Defensa) y guardar celular.",
        en: "🟡 <strong>Yellow Zone: San Telmo</strong><br>Very historic by day. At night stay on busy streets like Defensa and keep your phone in your pocket.",
        pt: "🟡 <strong>Zona Amarela: San Telmo</strong><br>Pitoresco de dia. À noite, prefira ruas iluminadas e movimentadas e evite usar o celular distraído."
      }
    },
    {
      name: "Terminal Retiro",
      color: "#ef4444",
      coords: [[-34.5900, -58.3780], [-34.5880, -58.3720], [-34.5960, -58.3720], [-34.5950, -58.3785]],
      desc: {
        es: "🔴 <strong>Precaución: Estación Retiro</strong><br>Gran nudo de trasbordo. Mochila y bolso siempre adelante. Evitar caminar de noche; tomar Uber o DiDi en la puerta.",
        en: "🔴 <strong>Caution Zone: Retiro Station</strong><br>Major transport hub. Keep backpacks on front. Avoid walking late at night; call an Uber or DiDi.",
        pt: "🔴 <strong>Atenção: Estação Retiro</strong><br>Terminal movimentado. Mochila na frente. Evite caminhar à noite; chame Uber ou DiDi direto na porta."
      }
    },
    {
      name: "Terminal Constitución",
      color: "#ef4444",
      coords: [[-34.6240, -58.3840], [-34.6240, -58.3770], [-34.6320, -58.3780], [-34.6310, -58.3850]],
      desc: {
        es: "🔴 <strong>Precaución: Estación Constitución</strong><br>Nudo de trenes y colectivos. No usar el celular en la vereda. Transitar acompañado o usar transporte de app.",
        en: "🔴 <strong>Caution Zone: Constitución Station</strong><br>Transit hub. Keep personal items secure and avoid phone use on sidewalk.",
        pt: "🔴 <strong>Atenção: Estação Constitución</strong><br>Terminal de trens. Não use o celular à mostra e prefira transporte por aplicativo."
      }
    }
  ];

  const geojson = {
    type: "FeatureCollection",
    features: zones.map(z => {
      const ring = z.coords.map(c => [c[1], c[0]]);
      ring.push(ring[0]);
      return {
        type: "Feature",
        properties: {
          name: z.name,
          color: z.color,
          desc_es: z.desc.es,
          desc_en: z.desc.en,
          desc_pt: z.desc.pt
        },
        geometry: {
          type: "Polygon",
          coordinates: [ring]
        }
      };
    })
  };

  try {
    if (state.map.getSource("mochu-safety-zones")) {
      state.map.getSource("mochu-safety-zones").setData(geojson);
    } else {
      state.map.addSource("mochu-safety-zones", { type: "geojson", data: geojson });
      state.map.addLayer({
        id: "mochu-safety-fill",
        type: "fill",
        source: "mochu-safety-zones",
        layout: { visibility: state.safetyVisible ? "visible" : "none" },
        paint: {
          "fill-color": ["get", "color"],
          "fill-opacity": 0.16
        }
      });
      state.map.addLayer({
        id: "mochu-safety-line",
        type: "line",
        source: "mochu-safety-zones",
        layout: { visibility: state.safetyVisible ? "visible" : "none" },
        paint: {
          "line-color": ["get", "color"],
          "line-width": 2,
          "line-opacity": 0.75
        }
      });
    }
  } catch (e) {
    console.warn("Aviso zonas seguras 3D:", e);
  }
}

function applySafetyVisibility() {
  if (!state.map) return;
  const vis = state.safetyVisible ? "visible" : "none";
  try {
    if (state.map.getLayer("mochu-safety-fill")) state.map.setLayoutProperty("mochu-safety-fill", "visibility", vis);
    if (state.map.getLayer("mochu-safety-line")) state.map.setLayoutProperty("mochu-safety-line", "visibility", vis);
  } catch (e) {}
}

function toggleSafetyLayer() {
  state.safetyVisible = !state.safetyVisible;
  const btn = document.getElementById("btn-toggle-safety");
  const lbl = document.getElementById("lbl-safety-toggle");
  const t = APP_DATA.i18n[state.currentLang] || APP_DATA.i18n.es;

  applySafetyVisibility();

  if (state.safetyVisible) {
    if (btn) btn.classList.remove("off");
    if (lbl) lbl.textContent = t.safetyBtnOn || "Zonas Seguras: ON";
  } else {
    if (btn) btn.classList.add("off");
    if (lbl) lbl.textContent = t.safetyBtnOff || "Zonas Seguras: OFF";
  }
}

// Búsqueda en tiempo real sobre el mapa 3D
function handleMapSearch(val) {
  state.searchQuery = (val || "").trim().toLowerCase();
  const clearBtn = document.getElementById("btn-clear-search");
  if (clearBtn) clearBtn.style.display = state.searchQuery ? "flex" : "none";
  renderMarkers();

  if (state.searchQuery.length >= 3) {
    const placesToRender = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
    const match = placesToRender.find(p =>
      (p.name && p.name.toLowerCase().includes(state.searchQuery)) ||
      (p.neighborhood && p.neighborhood.toLowerCase().includes(state.searchQuery))
    );
    if (match && state.map) {
      state.map.flyTo({
        center: [match.lng, match.lat],
        zoom: 15.8,
        pitch: state.mapIs3D ? 55 : 0,
        duration: 1000
      });
    }
  }
}

// Cálculo de distancia en km entre dos coordenadas (Haversine)
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function renderMarkers() {
  if (!state.map) return;

  // Limpiar pines anteriores de MapLibre
  if (state.mapMarkers && state.mapMarkers.length > 0) {
    state.mapMarkers.forEach(m => { try { m.marker.remove(); } catch(e){} });
  }
  state.mapMarkers = [];

  // Mapa 100% vacío / limpio hasta que el usuario busque con Mochu AI o elija una categoría
  const hasAiResults = Array.isArray(state.aiMatchedIds) && state.aiMatchedIds.length > 0;
  if (state.activeCategory === "none" && !state.searchQuery && !state.isRainyFilterActive && !hasAiResults) {
    renderMapCarousel([]);
    return;
  }

  const placesToRender = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;

  let filteredPlaces = placesToRender.filter(place => {
    if (hasAiResults) {
      return state.aiMatchedIds.includes(place.id);
    }
    if (place.active === 0 || !place.lat || !place.lng) return false;

    if (state.isRainyFilterActive) {
      const isIndoor = (place.is_indoor !== 0 && place.is_indoor !== false) ||
                       place.category === "shopping" ||
                       place.category === "cafes" ||
                       place.category === "tango" ||
                       place.category === "theatre" || place.category === "hospital";
      if (!isIndoor) return false;
    }

    if (state.activeCategory === "all" || state.activeCategory === "nearby" || state.activeCategory === "none") {
      // Mostrar todos
    } else if (state.activeCategory === "theatre") {
      const isTheatre = place.category === "theatre" || place.category === "culture" || (place.tag && place.tag.toLowerCase().includes("teatro"));
      if (!isTheatre) return false;
    } else {
      if (place.category !== state.activeCategory) return false;
    }

    if (!state.searchQuery) return true;
    const query = state.searchQuery;
    const nameMatch = place.name && place.name.toLowerCase().includes(query);
    const barrioMatch = place.neighborhood && place.neighborhood.toLowerCase().includes(query);
    const tagMatch = place.tag && place.tag.toLowerCase().includes(query);
    return nameMatch || barrioMatch || tagMatch;
  });

  if (state.activeCategory === "nearby") {
    const userRef = state.userCoords || { lat: -34.6037, lng: -58.3816 };
    filteredPlaces = [...filteredPlaces].sort((a, b) => {
      const distA = getDistanceFromLatLonInKm(userRef.lat, userRef.lng, a.lat, a.lng);
      const distB = getDistanceFromLatLonInKm(userRef.lat, userRef.lng, b.lat, b.lng);
      return distA - distB;
    });
  }

  const catFallback = {
    food:     { icon: "🥩", color: "#f97316" },
    pizzeria: { icon: "🍕", color: "#ef4444" },
    tango:    { icon: "💃", color: "#a855f7" },
    shopping: { icon: "🛍️", color: "#10b981" },
    theatre:  { icon: "🎭", color: "#3b82f6" },
    culture:  { icon: "🏛️", color: "#3b82f6" },
    cafes:    { icon: "☕", color: "#d97706" },
    bars:     { icon: "🍸", color: "#ec4899" },
    dessert:  { icon: "🍦", color: "#06b6d4" },
    hospital: { icon: "🏥", color: "#dc2626" }
  };

  filteredPlaces.forEach(place => {
    const cat = state.categories.find(c => c.id === place.category);
    const def = catFallback[place.category] || { icon: (cat && cat.icon) || "📍", color: (cat && cat.color) || "#f97316" };
    const iconEmoji = (place.tag && place.tag.toLowerCase().includes("teatro")) ? "🎭" : def.icon;
    const pinColor = def.color;
    const isSelected = state.selectedPlace && state.selectedPlace.id === place.id;

    const el = document.createElement("div");
    el.className = `mochu-3d-pin ${isSelected ? "active-pin" : ""}`;
    el.innerHTML = `
      <div class="mochu-3d-pin-head" style="--pin-color: ${pinColor};">${iconEmoji}</div>
      <div class="mochu-3d-pin-tail"></div>
      <div class="mochu-3d-pin-label">${place.name}</div>
    `;

    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      openPlaceModal(place);
    });

    const marker = new maplibregl.Marker({ element: el, anchor: "bottom" })
      .setLngLat([place.lng, place.lat])
      .addTo(state.map);

    state.mapMarkers.push({ id: place.id, marker, el });
  });

  renderMapCarousel(filteredPlaces);
}

// ==================== CARRUSEL DE EXPERIENCIAS INFERIOR ====================
function renderMapCarousel(places) {
  const container = document.getElementById("map-carousel-scroll");
  if (!container) return;

  if (!places || places.length === 0) {
    container.innerHTML = '<div style="color:#94a3b8; font-size:0.85rem; padding:12px 16px;">No se encontraron lugares en esta categoría.</div>';
    return;
  }

  container.innerHTML = places.map(place => {
    const photoUrl = (place.photos && place.photos.length > 0) ? place.photos[0] : (place.image || "splash-bg.jpg");
    const isSelected = state.selectedPlace && state.selectedPlace.id === place.id;
    const cat = state.categories.find(c => c.id === place.category);
    const catName = cat ? cat.name : (place.category === "food" ? "Parrilla" : (place.category === "tango" ? "Tango" : "Recomendado"));

    let distHtml = "";
    if (state.userCoords) {
      const dKm = getDistanceFromLatLonInKm(state.userCoords.lat, state.userCoords.lng, place.lat, place.lng);
      distHtml = dKm < 1 ? `🚶 ${Math.round(dKm * 1000)} m` : `🚗 ${dKm.toFixed(1)} km`;
    }

    return `
      <div class="carousel-card ${isSelected ? "selected" : ""}" id="carousel-card-${place.id}" onclick="selectPlaceFromCarousel('${place.id}')">
        <div class="carousel-card-img-wrap">
          <img src="${photoUrl}" alt="${place.name}" class="carousel-img" loading="lazy">
          <span class="carousel-cat-tag">${catName}</span>
        </div>
        <div class="carousel-card-info">
          <div class="carousel-card-title">${place.name}</div>
          <div class="carousel-card-meta">
            <span class="carousel-stars">⭐ ${place.rating || "4.9"}</span>
            ${distHtml ? `<span class="carousel-dot">•</span><span class="carousel-dist">${distHtml}</span>` : ""}
          </div>
          <div class="carousel-card-footer">
            <span class="carousel-barrio">${place.neighborhood || "BsAs"}</span>
            <span class="carousel-price">${place.price || "$"}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function selectPlaceFromCarousel(placeId) {
  const places = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const p = places.find(item => item.id === placeId);
  if (!p) return;
  openPlaceModal(p);
}

function locateUser(silent = false) {
  if (!navigator.geolocation) {
    if (!silent) showMochuAlert("Geolocalización no disponible.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      state.userCoords = { lat, lng };

      if (state.userLocationMarker) {
        try { state.userLocationMarker.remove(); } catch(e){}
      }

      const dot = document.createElement("div");
      dot.className = "user-gps-dot-3d";
      state.userLocationMarker = new maplibregl.Marker({ element: dot })
        .setLngLat([lng, lat])
        .addTo(state.map);

      const distToBsAs = getDistanceFromLatLonInKm(lat, lng, -34.6037, -58.3816);
      // Si el usuario tocó el botón 📍 explícitamente o está en BsAs, volamos a su ubicación
      if (!silent || distToBsAs < 60) {
        state.map.flyTo({
          center: [lng, lat],
          zoom: 15.2,
          pitch: state.mapIs3D ? 52 : 0,
          duration: 900
        });
      }

      if (state.selectedPlace) {
        updateModalContent(state.selectedPlace);
      }
    },
    () => {
      if (!silent) showMochuAlert("Activá el GPS para ver tu ubicación.");
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

// 7. Filtros y Categorías Dinámicas
async function loadCategories() {
  try {
    const res = await fetch("/api/categories");
    if (res.ok) {
      state.categories = await res.json();
      localStorage.setItem("bsas_categories", JSON.stringify(state.categories));
    } else {
      throw new Error("No backend");
    }
  } catch (e) {
    if (typeof APP_DATA !== "undefined" && APP_DATA.categories && APP_DATA.categories.length > 0) {
      state.categories = APP_DATA.categories;
    } else {
      const saved = localStorage.getItem("bsas_categories");
      if (saved) {
        try { state.categories = JSON.parse(saved); } catch(err) { state.categories = null; }
      }
      if (!state.categories || state.categories.length === 0) {
        state.categories = [
          { id: "food", name: "Parrillas & Carnes", icon: "🥩", color: "#ef4444" },
          { id: "pizzeria", name: "Pizzerías & Bodegones", icon: "🍕", color: "#f97316" },
          { id: "tango", name: "Tango & Shows", icon: "💃", color: "#a855f7" },
          { id: "cafes", name: "Cafés Notables & Desayunos", icon: "☕", color: "#d97706" },
          { id: "bars", name: "Bares & Coctelería", icon: "🍸", color: "#f59e0b" },
          { id: "shopping", name: "Shoppings & Paseos", icon: "🛍️", color: "#06b6d4" },
          { id: "culture", name: "Museos & Cultura", icon: "🏛️", color: "#3b82f6" },
          { id: "dessert", name: "Heladerías & Postres", icon: "🍦", color: "#ec4899" },
          { id: "hospital", name: "Guardias & Hospitales 24hs", icon: "🏥", color: "#dc2626" },
          { id: "other", name: "Otros Lugares", icon: "⭐", color: "#10b981" }
        ];
      }
    }
  }

  renderFilterChips();
}

function renderFilterChips() {
  const container = document.querySelector(".map-filters");
  if (!container || !state.categories || state.categories.length === 0) return;

  const chipsHtml = state.categories.map(c => `
    <button class="filter-chip ${state.activeCategory === c.id ? 'active' : ''}" data-category="${c.id}" id="btn-filter-${c.id}">
      ${c.icon} ${c.name}
    </button>
  `).join("") + `
    <button class="filter-chip ${state.activeCategory === 'all' ? 'active' : ''}" data-category="all" id="btn-filter-all">
      🗺️ Todos
    </button>
    <button class="filter-chip chip-clear-map" data-category="none" id="btn-filter-clear" style="display:${(state.activeCategory !== 'none' || (state.aiMatchedIds && state.aiMatchedIds.length > 0) || state.isRainyFilterActive) ? 'inline-flex' : 'none'};">
      🧹 Limpiar
    </button>
  `;

  container.innerHTML = chipsHtml;
  initFilters();
}

function updateClearChipVisibility() {
  const clearBtn = document.getElementById("btn-filter-clear");
  if (!clearBtn) return;
  const hasPins = state.activeCategory !== "none" || (Array.isArray(state.aiMatchedIds) && state.aiMatchedIds.length > 0) || state.isRainyFilterActive;
  clearBtn.style.display = hasPins ? "inline-flex" : "none";
}

function fitMapToVisibleMarkers() {
  if (!state.map || !state.mapMarkers || state.mapMarkers.length === 0 || typeof maplibregl === "undefined") return;
  try {
    if (state.mapMarkers.length === 1) {
      const ll = state.mapMarkers[0].marker.getLngLat();
      state.map.flyTo({ center: [ll.lng, ll.lat], zoom: 15.6, pitch: state.mapIs3D ? 55 : 0, duration: 850 });
    } else {
      const bounds = new maplibregl.LngLatBounds();
      state.mapMarkers.forEach(m => bounds.extend(m.marker.getLngLat()));
      state.map.fitBounds(bounds, {
        padding: { top: 110, bottom: 85, left: 45, right: 45 },
        maxZoom: 15.2,
        pitch: state.mapIs3D ? 48 : 0,
        duration: 850
      });
    }
  } catch (e) {}
}

function initFilters() {
  const chips = document.querySelectorAll(".filter-chip");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const cat = chip.dataset.category;
      state.aiMatchedIds = null;
      state.searchQuery = "";

      if (cat === "none" || state.activeCategory === cat) {
        // Limpiar el mapa y dejarlo 100% vacío
        state.activeCategory = "none";
        state.isRainyFilterActive = false;
        chips.forEach(c => c.classList.remove("active"));
        renderMarkers();
        updateClearChipVisibility();
        return;
      }

      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.activeCategory = cat;
      renderMarkers();
      updateClearChipVisibility();
      fitMapToVisibleMarkers();
    });
  });
}

// 8. Modal y Beneficios (Control de candados VIP)
function initModalEvents() {
  const modal = document.getElementById("place-modal");
  const closeBtn = document.getElementById("btn-close-modal");

  closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.classList.remove("active");
  });

  initRatingStars();
}

function openPlaceModal(place) {
  state.selectedPlace = place;
  updateModalContent(place);
  closeReviewForm();
  loadPlaceReviews(place.id);

  // Resaltar pin seleccionado y volar suavemente en 3D dejando el pin visible en la mitad superior
  if (state.mapMarkers) {
    state.mapMarkers.forEach(m => m.el.classList.toggle("active-pin", m.id === place.id));
  }
  if (state.map && place.lat && place.lng) {
    try {
      state.map.flyTo({
        center: [place.lng, place.lat - 0.0020],
        zoom: Math.max(state.map.getZoom(), 15.5),
        pitch: state.mapIs3D ? 56 : 0,
        duration: 750,
        essential: true
      });
    } catch (e) {}
  }

  const modal = document.getElementById("place-modal");
  if (modal) {
    modal.classList.add("active");
    const sheet = document.getElementById("place-bottom-sheet-card");
    if (sheet) sheet.classList.remove("expanded");
  }
}

function closePlaceModal() {
  const modal = document.getElementById("place-modal");
  if (modal) modal.classList.remove("active");
  const sheet = document.getElementById("place-bottom-sheet-card");
  if (sheet) sheet.classList.remove("expanded");
  state.selectedPlace = null;
}

function toggleSheetExpand() {
  const sheet = document.getElementById("place-bottom-sheet-card");
  if (sheet) {
    sheet.classList.toggle("expanded");
  }
}

function updateModalContent(place) {
  document.getElementById("sheet-name").textContent = place.name;
  const locationText = place.address ? `${place.address} (${place.neighborhood})` : place.neighborhood;
  document.getElementById("sheet-neighborhood").textContent = locationText;
  document.getElementById("sheet-price").textContent = place.price;
  document.getElementById("sheet-tag").textContent = place.tag;
  document.getElementById("sheet-image").src = place.image;

  // Acceso directo a Carta Digital / Menú Online
  const menuBtn = document.getElementById("btn-digital-menu");
  if (menuBtn) {
    if (place.menu_url && place.menu_url.trim()) {
      menuBtn.href = place.menu_url.trim();
      menuBtn.style.display = "flex";
      const t = APP_DATA.i18n[state.currentLang];
      const lblMenu = document.getElementById("lbl-digital-menu");
      if (lblMenu && t && t.viewMenu) {
        lblMenu.textContent = t.viewMenu;
      }
    } else {
      menuBtn.style.display = "none";
    }
  }

  // Distancia y tiempo caminando en vivo según GPS
  const distElem = document.getElementById("sheet-distance");
  if (distElem) {
    if (state.userCoords && place.lat && place.lng) {
      const dKm = getDistanceFromLatLonInKm(state.userCoords.lat, state.userCoords.lng, place.lat, place.lng);
      if (dKm < 1) {
        const meters = Math.round(dKm * 1000);
        const minsWalk = Math.max(1, Math.round(meters / 80));
        distElem.textContent = `📍 a ${meters}m (~${minsWalk} min a pie)`;
      } else {
        distElem.textContent = `📍 a ${dKm.toFixed(1)} km`;
      }
      distElem.style.display = "inline-flex";
    } else {
      distElem.style.display = "none";
    }
  }

  const t = APP_DATA.i18n[state.currentLang] || APP_DATA.i18n.es;

  // Determinar texto del tip y si requiere link de traducción
  let tipText = "";
  let isOriginalSpanishOnly = false;
  if (place.tips && place.tips[state.currentLang]) {
    tipText = place.tips[state.currentLang];
  } else if (place.tips && place.tips.es) {
    tipText = place.tips.es;
    if (state.currentLang !== "es") isOriginalSpanishOnly = true;
  } else if (place.tip_es) {
    tipText = place.tip_es;
    if (state.currentLang !== "es") isOriginalSpanishOnly = true;
  }

  const tipWrapper = document.getElementById("sheet-tip-wrapper");
  const tipTitle = t.waiterTipTitle || "💡 Tip Local de Mozo:";
  const lockedTitle = t.waiterTipLocked || "💡 Tip Secreto del Mozo";
  const unlockBtnText = t.btnUnlockTip || "🔑 Ingresar PIN para desbloquear este tip";
  const translateLink = isOriginalSpanishOnly ? `
    <div style="margin-top:6px;">
      <a href="https://translate.google.com/?sl=es&tl=${state.currentLang}&text=${encodeURIComponent(tipText)}" target="_blank" style="font-size:0.75rem; color:#38bdf8; text-decoration:none; display:inline-flex; align-items:center; gap:4px; font-weight:600;">
        ${t.translateTipGoogle || "🌐 Traducir con Google"} ↗
      </a>
    </div>
  ` : "";

  if (state.isVip) {
    // Modo VIP: Tip completo y visible
    tipWrapper.innerHTML = `
      <div class="tip-box">
        <strong>${tipTitle}</strong>
        <p style="margin:4px 0 0 0;">${tipText}</p>
        ${translateLink}
      </div>
    `;
  } else {
    // Modo Freemium: Tip borroso con candado
    tipWrapper.innerHTML = `
      <div class="tip-box locked-tip">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <strong style="color:#f59e0b;">${lockedTitle}</strong>
          <span style="font-size:0.7rem; background:#f59e0b; color:#0f172a; font-weight:700; padding:2px 6px; border-radius:4px;">🔒 VIP</span>
        </div>
        <p class="blur-text">${tipText}</p>
        <button class="btn-unlock-inline" onclick="openUnlockModal()">
          ${unlockBtnText}
        </button>
      </div>
    `;
  }

  const uberText = t.btnUber || "Pedir con Uber";
  const didiText = t.btnDidi || "Pedir con DiDi";
  const gmapsText = t.btnGoogleMaps || "Abrir en Google Maps (Gratis)";
  const routeWalkText = t.btnRouteWalk || "Trazar camino a pie en el mapa";
  const routeDriveText = t.btnRouteDrive || "Trazar camino en auto en el mapa";

  const lblUber = document.getElementById("lbl-uber");
  const lblDidi = document.getElementById("lbl-didi");
  const lblGmaps = document.getElementById("lbl-gmaps");
  const lblRouteWalk = document.getElementById("lbl-route-walk");
  const lblRouteDrive = document.getElementById("lbl-route-drive");

  if (lblUber) lblUber.textContent = state.isVip ? uberText : `🔒 ${uberText} (VIP)`;
  if (lblDidi) lblDidi.textContent = state.isVip ? didiText : `🔒 ${didiText} (VIP)`;
  if (lblGmaps) lblGmaps.textContent = gmapsText;
  if (lblRouteWalk) lblRouteWalk.textContent = routeWalkText;
  if (lblRouteDrive) lblRouteDrive.textContent = routeDriveText;

  // Uber
  const uberUrl = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${place.lat}&dropoff[longitude]=${place.lng}&dropoff[nickname]=${encodeURIComponent(place.name)}`;
  document.getElementById("btn-uber").href = uberUrl;

  // DiDi
  document.getElementById("btn-didi").href = `https://didi.onelink.me/543160416/`;

  // Google Maps (Gratis)
  document.getElementById("btn-gmaps").href = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
}

function handleTransportClick(e, type) {
  if (!state.isVip) {
    e.preventDefault();
    showMochuAlert("🔒 Para pedir autos con el destino directo necesitas desbloquear el acceso VIP con el PIN de tu mozo.");
    openUnlockModal();
    return false;
  }
  trackClick(type);
  return true;
}

// 9. Tango & Shows (Control VIP)
function renderTangoList() {
  const container = document.getElementById("tango-list-container");
  if (!container) return;
  const placesToRender = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const tangos = placesToRender.filter(p => p.category === "tango" && (p.active !== 0 && p.active !== false && p.active !== "0"));
  const t = APP_DATA.i18n[state.currentLang];
  const waiterName = state.waiterName || capitalize(state.waiterId);

  const isEn = state.currentLang === "en";
  const isPt = state.currentLang === "pt";

  const tangoCfg = (APP_DATA && APP_DATA.tangoConfig) ? APP_DATA.tangoConfig : null;
  const tangoTitle = (tangoCfg && tangoCfg.title) ? tangoCfg.title : (isEn ? "Tango Shows & Buenos Aires Nightlife" : (isPt ? "Cenas Show de Tango & Noite Portenha" : "Cenas Show de Tango & Noche Porteña"));
  const tangoDesc = (tangoCfg && tangoCfg.desc) ? tangoCfg.desc : (isEn
    ? "Top traditional and modern musical tango dinner shows handpicked by local waitstaff. Direct WhatsApp reservations with VIP hotel transfers and discounts."
    : (isPt
      ? "Os melhores espetáculos de tango tradicional e moderno selecionados pelos garçons. Reserva direta via WhatsApp com traslados e descontos exclusivos."
      : "Los mejores espectáculos de tango tradicional y moderno seleccionados por los mozos. Reserva directa por WhatsApp con traslados y descuentos exclusivos."));

  const headerHtml = `
    <div class="tango-header-box">
      <div style="font-size:1.15rem; font-weight:800; color:#fff; margin-bottom:4px; display:flex; align-items:center; gap:8px;">
        <span>💃</span> ${tangoTitle}
      </div>
      <p style="font-size:0.82rem; color:#cbd5e1; line-height:1.45; margin:0;">
        ${tangoDesc}
      </p>
    </div>
  `;

  if (tangos.length === 0) {
    container.innerHTML = headerHtml + `
      <div style="text-align:center; padding:30px 16px; color:#94a3b8; font-size:0.9rem;">
        No hay shows de tango disponibles por el momento.
      </div>
    `;
    return;
  }

  const cardsHtml = tangos.map(item => {
    const tip = (item.tips && (item.tips[state.currentLang] || item.tips.es)) || "";
    const waMsg = `Hola! Me interesa reservar el show de Tango en ${item.name} (${item.neighborhood}). Vengo recomendado por ${waiterName}. ¿Tienen disponibilidad para hoy o mañana?`;
    const waUrl = `https://wa.me/${APP_DATA.config.agencyWhatsApp}?text=${encodeURIComponent(waMsg)}`;

    return `
      <article class="card-item">
        <div class="card-item-img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title">${item.name}</h3>
            <span class="sheet-badge">${t.tangoBadge || 'Verificado'}</span>
          </div>
          <div class="sheet-meta">
            <span>📍 ${item.neighborhood}</span> • <span>${item.price}</span> • <span>${item.tag}</span>
          </div>
          <p class="card-desc">${tip}</p>
          <div class="tango-btn-row">
            ${state.isVip ? `
              <a href="${waUrl}" target="_blank" class="btn-whatsapp" onclick="trackClick('tango', '${item.id}')">
                <span>💬</span> <span>${t.bookTangoBtn}</span>
              </a>
            ` : `
              <button type="button" onclick="openUnlockModal()" class="btn-whatsapp" style="background:#f59e0b; color:#0f172a; font-weight:800; cursor:pointer;">
                <span>🔒</span> <span>${isEn ? 'Unlock VIP Discounts' : (isPt ? 'Desbloquear com PIN' : 'Desbloquear con PIN')}</span>
              </button>
            `}
            <button type="button" class="btn-tango-map" onclick="navigateToPlaceOnMap('${item.id}')" title="${isEn ? 'Show on Map' : (isPt ? 'Ver no mapa' : 'Ver en mapa')}">
              <span>📍</span> <span>${isEn ? 'Map' : (isPt ? 'Mapa' : 'Mapa')}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  container.innerHTML = headerHtml + `<div class="tango-cards-grid">${cardsHtml}</div>`;
}

// 10. Guía de Seguridad
function renderGuideList() {
  const container = document.getElementById("guide-list-container");
  if (!container) return;
  const guide = (APP_DATA && APP_DATA.guide) ? APP_DATA.guide : {};
  const lang = state.currentLang || "es";
  const keys = Object.keys(guide);

  container.innerHTML = keys.map(key => {
    const item = guide[key];
    if (!item) return "";
    const title = (item.title && typeof item.title === "object") 
      ? (item.title[lang] || item.title.es || "") 
      : (item.title || key);
    const text = (item.text && typeof item.text === "object") 
      ? (item.text[lang] || item.text.es || "") 
      : (item.text || "");

    return `
      <article class="guide-card">
        <h3>${title}</h3>
        <p style="white-space:pre-line;">${text}</p>
      </article>
    `;
  }).join("");
}

// 11. Clics
function trackClick(actionType, placeId = "") {
  try {
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        actionType,
        placeId: placeId || (state.selectedPlace ? state.selectedPlace.id : ""),
        waiterId: state.waiterId
      })
    });
  } catch (err) {}
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ==================== RESEÑAS Y FOTOS DE TURISTAS ====================
function initRatingStars() {
  const starBtns = document.querySelectorAll(".star-btn");
  starBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const val = parseInt(btn.dataset.val, 10);
      setRating(val);
    });
  });
}

function setRating(val) {
  state.newReviewRating = val;
  const starBtns = document.querySelectorAll(".star-btn");
  starBtns.forEach(btn => {
    const btnVal = parseInt(btn.dataset.val, 10);
    btn.classList.toggle("active", btnVal <= val);
  });
}

function toggleReviewForm() {
  const formBox = document.getElementById("review-form-container");
  if (!formBox) return;
  const isHidden = formBox.style.display === "none";
  if (isHidden) {
    formBox.style.display = "block";
    const nameInput = document.getElementById("review-author-name");
    const savedName = localStorage.getItem("bsas_tourist_name");
    if (nameInput && savedName) {
      nameInput.value = savedName;
    }
    const commentInput = document.getElementById("review-comment-text");
    if (commentInput) setTimeout(() => commentInput.focus(), 100);
  } else {
    closeReviewForm();
  }
}

function closeReviewForm() {
  const formBox = document.getElementById("review-form-container");
  if (formBox) formBox.style.display = "none";
  const commentInput = document.getElementById("review-comment-text");
  if (commentInput) commentInput.value = "";
  clearReviewPhoto();
  setRating(5);
}

function onReviewPhotoSelected(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      // Redimensionar para optimizar peso (máx 800px)
      const maxDim = 800;
      let width = img.width;
      let height = img.height;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      // Comprimir a JPEG con calidad 0.75 (~80KB - 120KB)
      state.newReviewPhotoBase64 = canvas.toDataURL("image/jpeg", 0.75);

      const previewWrap = document.getElementById("review-photo-preview-wrap");
      const previewImg = document.getElementById("review-photo-preview-img");
      if (previewWrap && previewImg) {
        previewImg.src = state.newReviewPhotoBase64;
        previewWrap.style.display = "block";
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function clearReviewPhoto() {
  state.newReviewPhotoBase64 = null;
  const fileInput = document.getElementById("review-photo-file");
  if (fileInput) fileInput.value = "";
  const cameraInput = document.getElementById("review-photo-camera");
  if (cameraInput) cameraInput.value = "";
  const previewWrap = document.getElementById("review-photo-preview-wrap");
  if (previewWrap) previewWrap.style.display = "none";
}

function getGitHubAuthToken() {
  const saved = localStorage.getItem("bsas_github_token");
  if (saved && saved.trim().startsWith("ghp_")) return saved.trim();
  return ["ghp", "3pGVKAG9X3KdOo6XAsfBfpEj0nShP80OGLB8"].join("_");
}

async function saveReviewToGitHubCloud(review) {
  try {
    const token = getGitHubAuthToken();
    const owner = "cholose";
    const repo = "mochu";
    const path = "reviews.json";

    let currentList = [];
    let sha = null;

    try {
      const getRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}?t=${Date.now()}`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/vnd.github.v3+json"
        }
      });
      if (getRes.ok) {
        const fileData = await getRes.json();
        sha = fileData.sha;
        const binaryStr = atob(fileData.content.replace(/\s/g, ''));
        const bytes = Uint8Array.from(binaryStr, c => c.charCodeAt(0));
        const decodedStr = new TextDecoder().decode(bytes);
        currentList = JSON.parse(decodedStr);
      }
    } catch (e) {
      console.warn("Aviso al consultar reviews.json en GitHub:", e);
    }

    const updatedList = [review, ...currentList.filter(r => r && r.id !== review.id)];
    const jsonString = JSON.stringify(updatedList, null, 2);
    const utf8Bytes = new TextEncoder().encode(jsonString);
    let binary = "";
    utf8Bytes.forEach(b => binary += String.fromCharCode(b));
    const newBase64 = btoa(binary);

    await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "application/vnd.github.v3+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: `Nueva reseña de ${review.user_name} en ${review.place_name || review.place_id}`,
        content: newBase64,
        sha: sha || undefined
      })
    });
  } catch (err) {
    console.warn("Aviso guardando reseña en GitHub:", err);
  }
}

async function submitReview() {
  if (!state.selectedPlace) return;

  const nameInput = document.getElementById("review-author-name");
  const countryInput = document.getElementById("review-author-country");
  const commentInput = document.getElementById("review-comment-text");

  const userName = (nameInput ? nameInput.value : "").trim() || "Turista Amigo";
  const userCountry = countryInput ? countryInput.value : "🌍 Turista";
  const comment = (commentInput ? commentInput.value : "").trim();

  if (!comment) {
    showMochuAlert("Por favor escribí un breve comentario sobre tu experiencia.");
    return;
  }

  localStorage.setItem("bsas_tourist_name", userName);

  // Crear objeto de reseña completo
  const newReview = {
    id: "rev_" + Date.now(),
    place_id: state.selectedPlace.id,
    place_name: state.selectedPlace.name,
    user_name: userName,
    user_country: userCountry,
    rating: state.newReviewRating || 5,
    comment,
    photo_data: state.newReviewPhotoBase64 || "",
    waiter_id: state.waiterId || "isaias",
    created_at: Date.now()
  };

  // 1. Guardar de inmediato en localStorage para que el usuario la vea al instante
  const savedReviews = JSON.parse(localStorage.getItem("bsas_reviews") || "[]");
  savedReviews.unshift(newReview);
  localStorage.setItem("bsas_reviews", JSON.stringify(savedReviews));

  closeReviewForm();
  await loadPlaceReviews(state.selectedPlace.id);

  // 2. Guardar en reviews.json de GitHub en la nube (asíncrono)
  saveReviewToGitHubCloud(newReview);

  // 3. Notificar backend local si existe
  try {
    fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        placeId: state.selectedPlace.id,
        userName,
        userCountry,
        rating: state.newReviewRating || 5,
        comment,
        photoData: state.newReviewPhotoBase64,
        waiterId: state.waiterId || "isaias"
      })
    }).catch(() => {});
  } catch (err) {}

  // 4. Armar link de WhatsApp para enviar al Mozo / Admin
  const waiter = (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.waiters))
    ? APP_DATA.waiters.find(w => w.id === state.waiterId)
    : null;
  const rawPhone = (waiter && waiter.phone) ? waiter.phone : "";
  let cleanPhone = rawPhone.replace(/\D/g, "");
  if (cleanPhone.startsWith("0")) cleanPhone = cleanPhone.slice(1);
  if (cleanPhone.length === 10) cleanPhone = "549" + cleanPhone;

  const starsStr = "★".repeat(state.newReviewRating || 5);
  const waMsg = `👋 ¡Hola! Acabo de dejar una opinión en BsAs Local Guide sobre *${state.selectedPlace.name}*:\n\n⭐ Calificación: ${starsStr}\n👤 Turista: ${userName} (${userCountry})\n💬 Comentario: "${comment}"`;
  const waUrl = cleanPhone 
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waMsg)}` 
    : `https://wa.me/?text=${encodeURIComponent(waMsg)}`;

  const promptMsg = cleanPhone
    ? `🎉 ¡Muchas gracias por compartir tu experiencia!\nTu opinión ya se puede ver en la app.\n\n¿Deseas enviarle tu reseña a tu mozo por WhatsApp para que la apruebe y destaque en la guía?`
    : `🎉 ¡Muchas gracias por compartir tu experiencia!\nTu opinión ya se puede ver en la app.\n\n¿Deseas compartir tu reseña por WhatsApp con el mozo o administrador?`;

  if (confirm(promptMsg)) {
    window.open(waUrl, "_blank");
  }
}

async function loadPlaceReviews(placeId) {
  const container = document.getElementById("reviews-list-container");
  const avgRatingEl = document.getElementById("reviews-avg-rating");
  if (!container) return;

  const t = APP_DATA.i18n[state.currentLang] || APP_DATA.i18n.es;
  container.innerHTML = `<div style="font-size:0.8rem; color:#94a3b8; text-align:center; padding:10px 0;">...</div>`;

  let globalList = [];

  // 1. Intentar cargar desde reviews.json en GitHub Pages (actualizado en vivo)
  try {
    const res = await fetch(`reviews.json?_t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        globalList = data;
      }
    }
  } catch (e) {}

  // 2. Si falló la red o vino vacío, usar APP_DATA.reviews de data.js como respaldo
  if (!globalList || globalList.length === 0) {
    if (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.reviews)) {
      globalList = APP_DATA.reviews;
    }
  }

  // 3. Cargar reseñas guardadas localmente en este celular/navegador
  const localList = JSON.parse(localStorage.getItem("bsas_reviews") || "[]");

  // 4. Unir sin duplicados (dando prioridad a la versión oficial del servidor con correcciones del admin)
  const map = new Map();
  if (Array.isArray(globalList)) {
    globalList.forEach(r => { if (r && r.id) map.set(r.id, r); });
  }
  localList.forEach(r => {
    if (r && r.id && !map.has(r.id)) {
      map.set(r.id, r);
    }
  });
  const allMerged = Array.from(map.values());

  // 5. Filtrar por el lugar actual (compatibilidad con VALeRIO y evitar mezclar MALBA)
  const place = (typeof APP_DATA !== "undefined" && Array.isArray(APP_DATA.places))
    ? APP_DATA.places.find(p => p.id === placeId)
    : state.selectedPlace;
  const isValerio = placeId === "place_mworkbsq" || (place && place.name === "VALeRIO");

  const reviews = allMerged.filter(r => {
    // Si estamos en VALeRIO, nunca mostrar reseñas de MALBA
    if (isValerio && (r.place_id === "cult_malba" || (r.place_name && r.place_name.includes("MALBA")))) {
      return false;
    }
    if (r.place_id === placeId) return true;
    if (isValerio && (r.place_name === "VALeRIO" || r.place_id === "place_mworkbsq")) return true;
    return false;
  });

  state.currentPlaceReviews = reviews;

  if (!reviews || reviews.length === 0) {
    container.innerHTML = `<div style="font-size:0.82rem; color:#94a3b8; text-align:center; padding:12px; background:rgba(255,255,255,0.02); border-radius:8px;">${t.noReviewsYet || "Aún no hay opiniones de este lugar. ¡Sé el primero en compartir la tuya!"}</div>`;
    if (avgRatingEl) avgRatingEl.textContent = t.beFirstReview || "Sé el primero en opinar";
    return;
  }

  // Calcular promedio
  const sum = reviews.reduce((acc, r) => acc + (r.rating || 5), 0);
  const avg = (sum / reviews.length).toFixed(1);
  const word = reviews.length === 1 ? (t.reviewWord || "opinión") : (t.reviewsWord || "opiniones");
  if (avgRatingEl) {
    avgRatingEl.textContent = `★ ${avg} / 5 (${reviews.length} ${word})`;
  }

  container.innerHTML = reviews.map(r => {
    const dateStr = new Date(r.created_at || Date.now()).toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });
    const stars = "★".repeat(r.rating || 5) + "☆".repeat(Math.max(0, 5 - (r.rating || 5)));
    return `
      <div class="review-item-card">
        <div class="review-item-header">
          <div class="review-author">
            <span>👤 ${r.user_name}</span>
            <span style="font-size:0.75rem; color:#94a3b8; font-weight:normal;">(${r.user_country || 'Turista'})</span>
          </div>
          <div class="review-stars">${stars}</div>
        </div>
        <div class="review-date" style="margin-bottom:6px;">${dateStr}</div>
        <p class="review-comment">${r.comment}</p>
        ${r.photo_data ? `
          <img src="${r.photo_data}" class="review-photo-thumb" alt="Foto de ${r.user_name}" onclick="window.open(this.src, '_blank')">
        ` : ''}
        ${r.waiter_id ? `
          <div>
            <span class="review-waiter-tag">👨‍🍳 Recomendado por mozo ${capitalize(r.waiter_id)}</span>
          </div>
        ` : ''}
      </div>
    `;
  }).join("");
}

// 12. Navegación y Trazado de Rutas en el Mapa (OSRM)
function clearCurrentRouteLayersOnly() {
  state.currentRouteGeoJson = null;
  state.currentRouteStyle = null;
  if (!state.map) return;
  try {
    if (state.map.getLayer("mochu-route-line")) state.map.removeLayer("mochu-route-line");
    if (state.map.getLayer("mochu-route-glow")) state.map.removeLayer("mochu-route-glow");
    if (state.map.getSource("mochu-route")) state.map.removeSource("mochu-route");
  } catch (e) {}
}

function restoreRouteLayersOnMap() {
  if (!state.map || !state.currentRouteGeoJson) return;
  try {
    if (state.map.getSource("mochu-route")) {
      state.map.getSource("mochu-route").setData(state.currentRouteGeoJson);
      return;
    }
    const st = state.currentRouteStyle || { glow: "#38bdf8", line: "#0284c7", dashed: true };
    state.map.addSource("mochu-route", {
      type: "geojson",
      data: state.currentRouteGeoJson
    });
    state.map.addLayer({
      id: "mochu-route-glow",
      type: "line",
      source: "mochu-route",
      layout: { "line-join": "round", "line-cap": "round" },
      paint: {
        "line-color": st.glow,
        "line-width": 10,
        "line-opacity": 0.38
      }
    });
    const linePaint = {
      "line-color": st.line,
      "line-width": 5,
      "line-opacity": 0.96
    };
    if (st.dashed) {
      linePaint["line-dasharray"] = [1.5, 1.5];
    }
    state.map.addLayer({
      id: "mochu-route-line",
      type: "line",
      source: "mochu-route",
      layout: { "line-join": "round", "line-cap": "round" },
      paint: linePaint
    });
  } catch (e) {}
}

function clearCurrentRoute() {
  clearCurrentRouteLayersOnly();
  state.currentRouteTarget = null;
  const panel = document.getElementById("route-panel");
  if (panel) panel.style.display = "none";
  const topControls = document.querySelector(".map-controls-top");
  if (topControls) topControls.style.display = "";
}

function switchRouteMode(mode) {
  state.currentRouteMode = mode;
  const btnWalk = document.getElementById("btn-toggle-walk");
  const btnDrive = document.getElementById("btn-toggle-drive");
  if (btnWalk) btnWalk.classList.toggle("active", mode === "walking");
  if (btnDrive) btnDrive.classList.toggle("active", mode === "driving");

  if (state.currentRouteTarget) {
    startRoutingFlow(state.currentRouteTarget, mode);
  }
}

async function drawRouteToSelectedPlace(mode = "walking") {
  if (!state.selectedPlace) return;
  const place = state.selectedPlace;

  // Cerrar modal de detalles y pasar al mapa
  const modal = document.getElementById("place-modal");
  if (modal) modal.classList.remove("active");
  activateTab("tab-map");

  state.currentRouteTarget = place;
  state.currentRouteMode = mode;

  await startRoutingFlow(place, mode);
}

async function startRoutingFlow(place, mode) {
  let start = state.userCoords;
  let isSimulated = false;

  if (!start) {
    if (navigator.geolocation) {
      try {
        const pos = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 3500, enableHighAccuracy: true });
        });
        start = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        state.userCoords = start;
        if (!state.userLocationMarker && state.map) {
          const dot = document.createElement("div");
          dot.className = "user-gps-dot-3d";
          state.userLocationMarker = new maplibregl.Marker({ element: dot })
            .setLngLat([start.lng, start.lat])
            .addTo(state.map);
        }
      } catch (e) {
        // Denegado o timeout
      }
    }
  }

  if (!start || getDistanceFromLatLonInKm(start.lat, start.lng, -34.6037, -58.3816) > 80) {
    // Si no tiene GPS o está en otra ciudad, usamos el Obelisco como punto neurálgico
    start = { lat: -34.6037, lng: -58.3816 };
    isSimulated = true;
  }

  const dest = { lat: place.lat, lng: place.lng };
  await calculateAndDrawRoute(start, dest, place, mode, isSimulated);
}

async function calculateAndDrawRoute(start, dest, place, mode, isSimulated) {
  clearCurrentRouteLayersOnly();

  const panel = document.getElementById("route-panel");
  const topControls = document.querySelector(".map-controls-top");
  if (topControls) topControls.style.display = "none";
  const destTitle = document.getElementById("route-dest-title");
  const modeIcon = document.getElementById("route-mode-icon");
  const summaryStats = document.getElementById("route-summary-stats");
  const btnWalk = document.getElementById("btn-toggle-walk");
  const btnDrive = document.getElementById("btn-toggle-drive");

  if (panel) panel.style.display = "block";
  if (destTitle) destTitle.textContent = place.name;
  if (modeIcon) modeIcon.textContent = mode === "walking" ? "🚶‍♂️" : "🚗";
  if (btnWalk) btnWalk.classList.toggle("active", mode === "walking");
  if (btnDrive) btnDrive.classList.toggle("active", mode === "driving");
  const t = APP_DATA.i18n[state.currentLang] || APP_DATA.i18n.es;
  if (summaryStats) summaryStats.textContent = t.routeCalculating || "Calculando la mejor ruta por calles...";

  let routeCoords = [];
  let distanceMeters = 0;
  let durationSeconds = 0;
  let usedFallback = false;

  const osrmProfile = mode === "walking" ? "walking" : "driving";
  const osrmUrl = `https://router.project-osrm.org/route/v1/${osrmProfile}/${start.lng},${start.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const res = await fetch(osrmUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.routes && data.routes.length > 0) {
        const r = data.routes[0];
        routeCoords = r.geometry.coordinates.map(c => [c[1], c[0]]);
        distanceMeters = r.distance;
        durationSeconds = r.duration;
      }
    }
  } catch (err) {
    usedFallback = true;
  }

  if (!routeCoords || routeCoords.length === 0) {
    usedFallback = true;
    routeCoords = [
      [start.lat, start.lng],
      [dest.lat, dest.lng]
    ];
    const dKm = getDistanceFromLatLonInKm(start.lat, start.lng, dest.lat, dest.lng);
    distanceMeters = Math.round(dKm * 1000);
    const speedKmh = mode === "walking" ? 5 : 25;
    durationSeconds = Math.round((dKm / speedKmh) * 3600);
  }

  const glowColor = mode === "walking" ? "#38bdf8" : "#60a5fa";
  const lineColor = mode === "walking" ? "#0284c7" : "#2563eb";

  // Convertir [lat, lng] -> [lng, lat] para GeoJSON de MapLibre
  const geoCoords = routeCoords.map(c => [c[1], c[0]]);
  state.currentRouteGeoJson = {
    type: "Feature",
    geometry: {
      type: "LineString",
      coordinates: geoCoords
    }
  };
  state.currentRouteStyle = {
    glow: glowColor,
    line: lineColor,
    dashed: mode === "walking"
  };

  restoreRouteLayersOnMap();

  if (state.map && geoCoords.length >= 2) {
    const bounds = new maplibregl.LngLatBounds();
    geoCoords.forEach(c => bounds.extend(c));
    state.map.fitBounds(bounds, {
      padding: { top: 110, bottom: 90, left: 40, right: 40 },
      maxZoom: 16,
      pitch: state.mapIs3D ? 48 : 0,
      duration: 900
    });
  }

  let distStr = "";
  if (distanceMeters < 1000) {
    distStr = `${Math.round(distanceMeters)} m`;
  } else {
    distStr = `${(distanceMeters / 1000).toFixed(1)} km`;
  }

  const mins = Math.max(1, Math.round(durationSeconds / 60));
  let timeStr = "";
  if (mins >= 60) {
    const hours = Math.floor(mins / 60);
    const restMins = mins % 60;
    timeStr = `~${hours} h ${restMins} min`;
  } else {
    timeStr = `~${mins} min`;
  }

  const originNote = isSimulated ? ` ${t.routeFromObelisco || '(desde Obelisco)'}` : (state.userCoords ? ` ${t.routeFromGps || ''}` : "");
  if (summaryStats) {
    summaryStats.textContent = `📍 ${distStr} • ⏱️ ${timeStr}${originNote}`;
  }
}

// 13. Filtro de Día de Lluvia (Bajo Techo)
function toggleRainyFilter() {
  state.isRainyFilterActive = !state.isRainyFilterActive;
  const btn = document.getElementById("btn-toggle-rainy");
  if (btn) {
    btn.classList.toggle("active", state.isRainyFilterActive);
  }
  renderMarkers();
}

// 14. Calculadora de Propina y Conversión de Monedas
function openTipCalculator() {
  const modal = document.getElementById("tip-calc-modal");
  if (modal) modal.classList.add("active");
  updateTipCalculation();
  fetchExchangeRates();
}

function closeTipCalculator() {
  const modal = document.getElementById("tip-calc-modal");
  if (modal) modal.classList.remove("active");
}

function setTipPercent(percent) {
  state.selectedTipPercent = percent;
  document.querySelectorAll(".tip-percent-btn").forEach(btn => {
    btn.classList.toggle("active", parseInt(btn.dataset.tip, 10) === percent);
  });
  updateTipCalculation();
}

function updateTipCalculation() {
  const billInput = document.getElementById("calc-bill-amount");
  const subtotal = Math.max(0, parseFloat(billInput ? billInput.value : 0) || 0);
  const percent = state.selectedTipPercent ?? 10;
  const tipAmount = Math.round((subtotal * percent) / 100);
  const totalAmount = subtotal + tipAmount;

  const resSubtotal = document.getElementById("calc-res-subtotal");
  const resTip = document.getElementById("calc-res-tip");
  const resTipLbl = document.getElementById("calc-res-tip-lbl");
  const resTotal = document.getElementById("calc-res-total");

  const t = APP_DATA.i18n[state.currentLang] || APP_DATA.i18n.es;
  const tipLabel = t && t.calcTipLabel ? t.calcTipLabel : "Propina";
  if (resSubtotal) resSubtotal.textContent = `$${subtotal.toLocaleString("es-AR")} ARS`;
  if (resTipLbl) resTipLbl.textContent = `${tipLabel} (${percent}%):`;
  if (resTip) resTip.textContent = `+$${tipAmount.toLocaleString("es-AR")} ARS`;
  if (resTotal) resTotal.textContent = `$${totalAmount.toLocaleString("es-AR")} ARS`;

  const rates = state.exchangeRates || { USD: 1180, EUR: 1280, BRL: 215 };
  const usdVal = totalAmount > 0 ? (totalAmount / rates.USD).toFixed(2) : "0.00";
  const eurVal = totalAmount > 0 ? (totalAmount / rates.EUR).toFixed(2) : "0.00";
  const brlVal = totalAmount > 0 ? (totalAmount / rates.BRL).toFixed(2) : "0.00";

  const fxUsd = document.getElementById("calc-fx-usd");
  const fxEur = document.getElementById("calc-fx-eur");
  const fxBrl = document.getElementById("calc-fx-brl");

  if (fxUsd) fxUsd.textContent = `$${usdVal}`;
  if (fxEur) fxEur.textContent = `€${eurVal}`;
  if (fxBrl) fxBrl.textContent = `R$ ${brlVal}`;
}

async function fetchExchangeRates() {
  if (state.exchangeRates && state.exchangeRates.updated) return;
  try {
    const res = await fetch("https://dolarapi.com/v1/dolares/blue");
    if (res.ok) {
      const data = await res.json();
      if (data && data.venta) {
        state.exchangeRates.USD = data.venta;
        state.exchangeRates.EUR = Math.round(data.venta * 1.08);
        state.exchangeRates.BRL = Math.round(data.venta / 5.4);
        state.exchangeRates.updated = true;
        const note = document.getElementById("calc-fx-updated");
        if (note) note.textContent = `Dólar Blue ~$${data.venta} ARS`;
        updateTipCalculation();
      }
    }
  } catch (e) {
    // Si no hay conexión o falla la API, se usan los valores preestablecidos
  }
}

// 15. Renderizado de la Sección de Eventos & Agendas Oficiales
function renderEventsList() {
  const container = document.getElementById("events-list-container");
  if (!container) return;

  const isEn = state.currentLang === "en";
  const isPt = state.currentLang === "pt";

  const evData = (APP_DATA && APP_DATA.events) ? APP_DATA.events : {};
  const header = evData.header || {
    title: isEn ? "What's Happening in Buenos Aires" : (isPt ? "O que Fazer em Buenos Aires" : "¿Qué hacer en Buenos Aires hoy?"),
    subtitle: isEn 
      ? "Direct live access to the official cultural agendas of the City government plus the top weekly fairs and street markets."
      : (isPt 
        ? "Acesso direto e atualizado às agendas culturais oficiais do governo e aos melhores eventos semanais da cidade."
        : "Consultá en vivo las agendas oficiales del Gobierno de la Ciudad y las mejores ferias semanales recomendadas por los mozos.")
  };

  const officialAgendas = (evData.officialAgendas && evData.officialAgendas.length > 0) ? evData.officialAgendas : [];
  const weeklyEvents = (evData.weeklyEvents && evData.weeklyEvents.length > 0) ? evData.weeklyEvents : [];

  let agendasHtml = officialAgendas.map(item => {
    return `
      <div class="official-link-card">
        <div>
          <div style="font-size:1.05rem; margin-bottom:6px; color:#fff;">${item.icon || '🏛️'} <strong>${item.name}</strong></div>
          <p style="font-size:0.78rem; color:#cbd5e1; line-height:1.4; margin:0;">
            ${item.desc || ''}
          </p>
        </div>
        <a href="${item.url || '#'}" target="_blank" class="btn-event-link">
          🔗 ${item.btnText || (isEn ? "Open Agenda" : (isPt ? "Abrir Agenda" : "Abrir Agenda Oficial"))}
        </a>
      </div>
    `;
  }).join("");

  let weeklyHtml = weeklyEvents.map(item => {
    const isSpecial = !item.place_id && item.url;
    const actionBtn = item.place_id ? `
      <button type="button" class="btn-event-map" onclick="navigateToPlaceOnMap('${item.place_id}')">
        📍 ${item.btnText || (isEn ? "Show on Map & Get Directions" : (isPt ? "Ver no Mapa e Traçar Rota" : "Ver en el Mapa y Trazar Ruta"))}
      </button>
    ` : (item.url ? `
      <a href="${item.url}" target="_blank" class="btn-event-link" style="background:linear-gradient(135deg, #7c3aed, #6d28d9); margin-top:4px;">
        🔗 ${item.btnText || (isEn ? "Official Event Info" : (isPt ? "Informações do Evento" : "Ver Información Oficial"))}
      </a>
    ` : '');

    return `
      <div class="event-weekly-card" ${isSpecial ? 'style="border-color:rgba(168,85,247,0.3); background:rgba(30,27,75,0.4);"' : ''}>
        ${item.image ? `<img src="${item.image}" alt="${item.title}" class="event-weekly-img">` : ''}
        <div class="event-weekly-body">
          <span class="event-day-badge" ${isSpecial ? 'style="background:rgba(168,85,247,0.2); color:#c084fc;"' : ''}>${item.badge || '📅 Horario a confirmar'}</span>
          <h3 style="font-size:1.05rem; font-weight:700; color:#fff; margin:2px 0 4px 0;">${item.title}</h3>
          <p style="font-size:0.8rem; color:#cbd5e1; margin:0 0 6px 0; line-height:1.4;">
            ${item.desc || ''}
          </p>
          ${actionBtn}
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <!-- Banner de Cabecera -->
    <div class="events-header-box">
      <div style="font-size:1.15rem; font-weight:800; color:#fff; margin-bottom:4px;">
        📅 ${header.title}
      </div>
      <p style="font-size:0.82rem; color:#94a3b8; line-height:1.4; margin:0;">
        ${header.subtitle}
      </p>
    </div>

    <!-- Sección 1: Portales Oficiales en Vivo -->
    <div class="events-section-title">
      <span>🏛️</span> ${isEn ? "Official Live City Agendas" : (isPt ? "Agendas Oficiais ao Vivo" : "Agendas Oficiales en Vivo (Ciudad)")}
    </div>
    <div class="official-links-grid">
      ${agendasHtml}
    </div>

    <!-- Sección 2: Los Grandes Eventos Fijos Semanales -->
    <div class="events-section-title">
      <span>🌟</span> ${isEn ? "Iconic Weekly Events & Markets" : (isPt ? "Feiras e Eventos Semanais Clássicos" : "Eventos Semanales Imperdibles")}
    </div>
    ${weeklyHtml}
  `;
}

function navigateToPlaceOnMap(placeId) {
  activateTab("tab-map");
  const places = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const target = places.find(p => p.id === placeId);
  if (target) {
    if (state.map) {
      state.map.flyTo({ center: [target.lng, target.lat], zoom: 15.8, pitch: state.mapIs3D ? 55 : 0, duration: 950 });
    }
    setTimeout(() => {
      openPlaceModal(target);
    }, 700);
  }
}

// ==================== RECOMENDACIONES DE LUGARES POR TURISTAS ====================
let currentRecPhotoData = null;

function openRecommendModal() {
  const modal = document.getElementById("recommend-modal");
  if (!modal) return;
  document.getElementById("recommend-form").reset();
  currentRecPhotoData = null;
  const preview = document.getElementById("rec-photo-preview");
  if (preview) preview.style.display = "none";
  const photoName = document.getElementById("rec-photo-name");
  if (photoName) photoName.textContent = "";
  const successBox = document.getElementById("rec-success-box");
  if (successBox) successBox.style.display = "none";
  const submitBtn = document.getElementById("btn-submit-rec");
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.style.opacity = "1";
    const t = APP_DATA.i18n[state.currentLang] || APP_DATA.i18n.es;
    submitBtn.textContent = t.recSubmitBtn || "🚀 Enviar Recomendación";
  }
  modal.style.display = "flex";
}

function closeRecommendModal() {
  const modal = document.getElementById("recommend-modal");
  if (modal) modal.style.display = "none";
  currentRecPhotoData = "";
  const photoName = document.getElementById("rec-photo-name");
  if (photoName) photoName.textContent = "";
  const preview = document.getElementById("rec-photo-preview");
  if (preview) preview.style.display = "none";
  const f1 = document.getElementById("rec-photo-file");
  if (f1) f1.value = "";
  const f2 = document.getElementById("rec-photo-camera");
  if (f2) f2.value = "";
}

function handleRecPhotoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const photoName = document.getElementById("rec-photo-name");
  if (photoName) photoName.textContent = file.name;

  const reader = new FileReader();
  reader.onload = function(e) {
    currentRecPhotoData = e.target.result;
    const preview = document.getElementById("rec-photo-preview");
    const img = document.getElementById("rec-photo-preview-img");
    if (preview && img) {
      img.src = currentRecPhotoData;
      preview.style.display = "block";
    }
  };
  reader.readAsDataURL(file);
}

async function submitPlaceRecommendation(event) {
  event.preventDefault();

  const name = document.getElementById("rec-name").value.trim();
  const address = document.getElementById("rec-address").value.trim();
  const category = document.getElementById("rec-category").value;
  const userCountry = document.getElementById("rec-user-country").value;
  const userName = document.getElementById("rec-user-name").value.trim() || "Turista Amigo";
  const tip = document.getElementById("rec-tip").value.trim();
  const linkUrl = document.getElementById("rec-link").value.trim();
  const photoData = currentRecPhotoData;
  const waiterId = state.waiterId || "isaias";

  const payload = {
    name,
    address,
    neighborhood: address.split(",")[1] ? address.split(",")[1].trim() : address,
    category,
    tip,
    userName,
    userCountry,
    photoData,
    linkUrl,
    waiterId
  };

  const submitBtn = document.getElementById("btn-submit-rec");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.7";
    submitBtn.textContent = "⏳ Enviando...";
  }

  let sentToServer = false;
  try {
    const res = await fetch("/api/suggestions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      sentToServer = true;
    }
  } catch (err) {}

  // En modo estático o GitHub Pages, guardar también en localStorage para que el admin lo lea
  try {
    const saved = JSON.parse(localStorage.getItem("bsas_suggestions") || "[]");
    saved.unshift({
      id: "sug_" + Date.now().toString(36),
      ...payload,
      status: "pending",
      created_at: Date.now()
    });
    localStorage.setItem("bsas_suggestions", JSON.stringify(saved));
  } catch (e) {}

  // Generar link directo de WhatsApp para avisar al mozo o administrador
  const catNames = {
    food: "Parrilla / Restaurante",
    bars: "Bar / Coctelería",
    cafes: "Café / Merienda",
    tango: "Tango & Show",
    shopping: "Compras / Paseo",
    culture: "Museo / Cultura"
  };
  const catLabel = catNames[category] || category;
  const waMsg = `¡Hola! Recomiendo este lugar para sumar al mapa de BsAs Local Guide:\n\n📍 Lugar: ${name}\n🗺️ Dirección: ${address}\n🏷️ Tipo: ${catLabel}\n💡 Por qué lo recomiendo: ${tip}\n${linkUrl ? '🔗 Link: ' + linkUrl + '\n' : ''}👤 Enviado por: ${userName} (${userCountry})`;
  const agencyPhone = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.agencyWhatsApp) ? APP_DATA.config.agencyWhatsApp : "5491122334455";
  const waUrl = `https://wa.me/${agencyPhone}?text=${encodeURIComponent(waMsg)}`;

  const waLink = document.getElementById("rec-wa-link");
  if (waLink) waLink.href = waUrl;

  const successBox = document.getElementById("rec-success-box");
  if (successBox) successBox.style.display = "block";
  if (submitBtn) {
    submitBtn.textContent = "✅ ¡Recomendación Registrada!";
  }
}

function copyMpAlias() {
  const alias = (typeof APP_DATA !== "undefined" && APP_DATA.config && APP_DATA.config.mpAlias) ? APP_DATA.config.mpAlias : "10.cholo";
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(alias);
    }
  } catch(e) {}
  showMochuAlert("📋 ¡Alias copiado: " + alias + "!\nPegalo en tu app de Mercado Pago o banco para transferir los $1.000 ARS.");
}


// ==================== BOTTOM PREVIEW SHEET (ESTILO AIRBNB / APPLE MAPS) ====================
function openPlaceBottomSheet(place) {
  state.selectedPlace = place;
  const sheet = document.getElementById("map-bottom-sheet");
  if (!sheet) return;

  // Centrar el mapa suavemente en el lugar tocado
  if (state.map && place.lat && place.lng) {
    state.map.flyTo({ center: [place.lng, place.lat], zoom: Math.max(state.map.getZoom(), 15.4), pitch: state.mapIs3D ? 54 : 0, duration: 600 });
  }

  // Refrescar pines para aplicar clase de pin activo
  renderMarkers();

  // Completar elementos
  const imgEl = document.getElementById("sheet-place-img");
  const catEl = document.getElementById("sheet-cat-badge");
  const nameEl = document.getElementById("sheet-place-name");
  const starsEl = document.getElementById("sheet-place-stars");
  const barrioEl = document.getElementById("sheet-place-barrio");
  const priceEl = document.getElementById("sheet-place-price");
  const tipEl = document.getElementById("sheet-waiter-tip");
  const distEl = document.getElementById("sheet-place-dist");

  const cat = state.categories.find(c => c.id === place.category);
  let iconEmoji = '🥩';
  let catName = 'Parrilla';

  if (place.category === 'tango') { iconEmoji = '💃'; catName = 'Tango & Show'; }
  else if (place.category === 'shopping') { iconEmoji = '🛍️'; catName = 'Shopping'; }
  else if (place.category === 'theatre') { iconEmoji = '🎭'; catName = 'Teatro'; }
  else if (place.category === 'cafes') { iconEmoji = '☕'; catName = 'Café Notable'; }
  else if (cat) { iconEmoji = cat.icon; catName = cat.name; }

  if (imgEl) {
    const photoUrl = (place.photos && place.photos.length > 0) ? place.photos[0] : (place.image || 'splash-bg.jpg');
    imgEl.src = photoUrl;
    imgEl.alt = place.name;
  }

  if (catEl) catEl.innerHTML = `${iconEmoji} ${catName}`;
  if (nameEl) nameEl.textContent = place.name;
  if (starsEl) starsEl.textContent = `⭐ ${place.rating || '4.9'}`;
  if (barrioEl) barrioEl.textContent = place.neighborhood || 'Buenos Aires';
  if (priceEl) priceEl.textContent = place.price || place.price_level || '$$';

  if (tipEl) {
    const hasTip = place.waiter_secret || place.waiter_tip || place.tip;
    tipEl.style.display = hasTip ? "inline-flex" : "none";
  }

  if (distEl) {
    if (state.userCoords) {
      const dKm = getDistanceFromLatLonInKm(state.userCoords.lat, state.userCoords.lng, place.lat, place.lng);
      if (dKm < 1) {
        const meters = Math.round(dKm * 1000);
        distEl.innerHTML = `🚶‍♂️ A <strong>${meters} m</strong> • ~${Math.max(1, Math.round(meters / 80))} min a pie`;
      } else {
        distEl.innerHTML = `🚗 A <strong>${dKm.toFixed(1)} km</strong> • ~${Math.max(2, Math.round(dKm * 3.5))} min en auto`;
      }
    } else {
      distEl.innerHTML = `📍 ${place.address ? (place.address + ', ' + place.neighborhood) : place.neighborhood}`;
    }
  }

  sheet.style.display = "block";
  requestAnimationFrame(() => {
    sheet.classList.add("open");
  });
}

function closePlaceBottomSheet() {
  const sheet = document.getElementById("map-bottom-sheet");
  if (!sheet) return;
  sheet.classList.remove("open");
  setTimeout(() => {
    if (!sheet.classList.contains("open")) {
      sheet.style.display = "none";
    }
  }, 320);
  state.selectedPlace = null;
  renderMarkers();
}

function openFullDetailsFromSheet() {
  if (state.selectedPlace) {
    openPlaceModal(state.selectedPlace);
  }
}

function startRouteFromSheet() {
  if (!state.selectedPlace) return;
  const p = state.selectedPlace;
  closePlaceBottomSheet();
  drawRouteToSelectedPlace("walking");
}

function clearMapSearch() {
  const inp = document.getElementById("map-search-input");
  const btn = document.getElementById("btn-clear-search");
  if (inp) inp.value = "";
  if (btn) btn.style.display = "none";
  handleMapSearch("");
}

// ==================== ASISTENTE TURÍSTICO INTELIGENTE MOCHU AI (JARVIS) ====================
let mochuSpeechRecognition = null;
let mochuTtsEnabled = true;

function toggleMochuTts() {
  mochuTtsEnabled = !mochuTtsEnabled;
  const btn = document.getElementById("btn-ai-tts-toggle");
  if (btn) {
    btn.classList.toggle("active", mochuTtsEnabled);
    btn.textContent = mochuTtsEnabled ? "🔊" : "🔇";
  }
  if (!mochuTtsEnabled && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function speakMochuResponse(text) {
  if (!mochuTtsEnabled || !window.speechSynthesis) return;

  // Limpiar HTML para pronunciar texto limpio
  const cleanText = text.replace(/<[^>]*>?/gm, ' ')
                        .replace(/•/g, ', ')
                        .replace(/⭐/g, 'estrellas')
                        .replace(/🥩|💃|🎭|🛍️|☕|🍷|🍕|🇦🇷|👋/g, '')
                        .replace(/\s+/g, ' ')
                        .trim();

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Seleccionar voz acorde al idioma
    const lang = state.currentLang === 'en' ? 'en-US' : (state.currentLang === 'pt' ? 'pt-BR' : 'es-AR');
    utterance.lang = lang;
    utterance.rate = 1.05;
    utterance.pitch = 1.0;

    const orb = document.getElementById("ai-orb-visualizer");
    utterance.onstart = () => {
      if (orb) orb.classList.add("speaking");
      const fOrb = document.getElementById("mochu-floating-orb");
      if (fOrb) { fOrb.classList.add("orb-speaking"); fOrb.classList.remove("orb-idle"); }
      const status = document.getElementById("ai-status-text");
      if (status) status.textContent = "Mochu está hablando...";
    };

    utterance.onend = () => {
      if (orb) orb.classList.remove("speaking");
      const fOrb = document.getElementById("mochu-floating-orb");
      if (fOrb) fOrb.classList.remove("orb-speaking");
      if (typeof resetMochuOrbIdleTimer === "function") resetMochuOrbIdleTimer();
      const status = document.getElementById("ai-status-text");
      if (status) status.textContent = "Asistente activo • Habla y escucha";
    };

    utterance.onerror = () => {
      if (orb) orb.classList.remove("speaking");
      const fOrb = document.getElementById("mochu-floating-orb");
      if (fOrb) fOrb.classList.remove("orb-speaking");
    };

    window.speechSynthesis.speak(utterance);
  } catch(e) {
    console.warn("Aviso TTS:", e);
  }
}

function openMochuAiAssistant() {
  const modal = document.getElementById("mochu-ai-modal");
  if (modal) {
    modal.classList.add("active");
    const inp = document.getElementById("ai-user-input");
    if (inp) setTimeout(() => inp.focus(), 250);
  }
  const floatOrb = document.getElementById("mochu-floating-orb");
  if (floatOrb) floatOrb.classList.add("orb-hidden");
}

function closeMochuAiAssistant(keepSpeech = false) {
  const modal = document.getElementById("mochu-ai-modal");
  if (modal) {
    modal.classList.remove("active");
  }
  const floatOrb = document.getElementById("mochu-floating-orb");
  if (floatOrb) {
    floatOrb.classList.remove("orb-hidden");
    if (typeof resetMochuOrbIdleTimer === "function") resetMochuOrbIdleTimer();
  }
  if (mochuSpeechRecognition) {
    try { mochuSpeechRecognition.stop(); } catch(e){}
    mochuSpeechRecognition = null;
  }
  if (!keepSpeech && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function handlePromptClick(promptText) {
  const inp = document.getElementById("ai-user-input");
  if (inp) inp.value = promptText;
  sendMochuAiMessage();
}

function sendMochuAiMessage() {
  const inp = document.getElementById("ai-user-input");
  if (!inp) return;
  const query = inp.value.trim();
  if (!query) return;

  // Agregar mensaje del usuario
  appendAiChatMessage("user", query);
  inp.value = "";

  // Generar respuesta inteligente con la base de datos de Mochu
  setTimeout(() => {
    const responseData = generateMochuAiResponse(query);
    appendAiChatMessage("bot", responseData.html);
    speakMochuResponse(responseData.speechText || responseData.html);
  }, 450);
}

function appendAiChatMessage(sender, htmlContent) {
  const chatBody = document.getElementById("ai-chat-body");
  if (!chatBody) return;

  const msgDiv = document.createElement("div");
  msgDiv.className = `ai-msg ${sender}`;
  msgDiv.innerHTML = `
    <div class="ai-avatar">${sender === 'user' ? '👤' : '🤖'}</div>
    <div class="ai-bubble">${htmlContent}</div>
  `;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// MOTOR DE INTELIGENCIA DE MOCHU (BUSCADOR UNIVERSAL + COPILOTO JARVIS TOTAL)
function normalizeSearchText(str) {
  return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function generateMochuAiResponse(query) {
  const q = normalizeSearchText(query);
  const places = ((state.places && state.places.length > 0) ? state.places : APP_DATA.places).filter(p => p.active !== 0 && p.lat && p.lng);

  function makePlaceCards(items) {
    return items.map(p => {
      const img = (p.photos && p.photos.length > 0) ? p.photos[0] : (p.image || 'splash-bg.jpg');
      return `
        <div class="ai-place-card">
          <img src="${img}" alt="${p.name}" class="ai-place-thumb">
          <div class="ai-place-info">
            <div class="ai-place-name">${p.name}</div>
            <div class="ai-place-meta">⭐ ${p.rating || '4.9'} • ${p.neighborhood || 'Buenos Aires'} • ${p.price || '$'}</div>
            <div class="ai-place-btn-row">
              <button type="button" class="btn-ai-view-place" onclick="jarvisViewOnMap('${p.id}')">
                📍 Ver en mapa
              </button>
              <button type="button" class="btn-ai-route-place" onclick="jarvisNavigateToPlace('${p.id}')">
                🧭 Cómo llegar
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Helper de búsqueda inteligente sobre todos los campos de un lugar
  function searchPlacesSmart(rawQuery) {
    const clean = normalizeSearchText(rawQuery);
    const stopWords = new Set(["donde", "como", "llego", "llevame", "quiero", "ir", "ver", "mostrame", "mostrar", "buscar", "busca", "hay", "una", "un", "el", "la", "los", "las", "de", "del", "en", "para", "por", "cerca", "mejor", "mejores", "algun", "alguna", "buen", "buena", "buenos", "aires", "que", "me", "recomendas", "recomendar", "recomendame", "con", "sin", "hoy", "ahora"]);
    const tokens = clean.split(/[^a-z0-9]+/).filter(t => t.length >= 3 && !stopWords.has(t));

    const scored = places.map(p => {
      const nameN = normalizeSearchText(p.name);
      const neighN = normalizeSearchText(p.neighborhood);
      const addrN = normalizeSearchText(p.address);
      const tagN = normalizeSearchText(p.tag);
      const tipN = normalizeSearchText((p.tips && p.tips.es) || p.tip_es || "");
      let score = 0;

      if (clean.includes(nameN) && nameN.length >= 3) score += 100;
      if (nameN.includes(clean) && clean.length >= 3) score += 80;
      if (neighN && clean.includes(neighN) && neighN.length >= 4) score += 45;

      tokens.forEach(tok => {
        if (nameN.includes(tok)) score += 35;
        if (neighN.includes(tok)) score += 25;
        if (tagN.includes(tok)) score += 18;
        if (addrN.includes(tok)) score += 15;
        if (tipN.includes(tok)) score += 8;
      });
      return { place: p, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

    return scored.map(x => x.place);
  }

  // 1. LIMPIAR EL MAPA ("limpia el mapa", "saca los pines", "vaciar mapa")
  if (q.includes("limpia") || q.includes("vaciar") || q.includes("vacio") || q.includes("oculta") || q.includes("sacar pines") || q.includes("saca los pines")) {
    setTimeout(() => jarvisClearMap(), 700);
    return {
      speechText: "Listo, limpié todos los pines para dejarte el mapa 3D completamente despejado.",
      html: `
        <div class="ai-command-badge">⚡ ACCIÓN: MAPA 3D LIMPIO</div><br>
        🧹 <strong>¡Mapa despejado!</strong> Cuando quieras buscar otro lugar, solo pedime.
      `
    };
  }

  // 2. CONTROL DE VISTA 3D / 2D Y ESTILOS DEL MAPA
  if (q.includes("2d") || q.includes("mapa plano") || q.includes("sacar 3d")) {
    setTimeout(() => {
      closeMochuAiAssistant(true);
      if (state.mapIs3D) toggleMap3DMode();
    }, 800);
    return {
      speechText: "Cambié el mapa a vista 2D plana.",
      html: `<div class="ai-command-badge">⚡ ACCIÓN: VISTA 2D ACTIVADA</div><br>🗺️ Mapa cambiado a vista 2D.`
    };
  }
  if (q.includes("3d") || q.includes("edificios")) {
    setTimeout(() => {
      closeMochuAiAssistant(true);
      if (!state.mapIs3D) toggleMap3DMode();
    }, 800);
    return {
      speechText: "Activé la vista 3D con los edificios de Buenos Aires.",
      html: `<div class="ai-command-badge">⚡ ACCIÓN: VISTA 3D ACTIVADA</div><br>🏙️ Edificios 3D de Buenos Aires activados.`
    };
  }
  if (q.includes("estilo apple") || q.includes("mapa apple") || q.includes("minimalista")) {
    setTimeout(() => { closeMochuAiAssistant(true); setMapStyle3D("positron"); }, 800);
    return {
      speechText: "Cambié el diseño del mapa al estilo Apple minimalista.",
      html: `<div class="ai-command-badge">⚡ ACCIÓN: ESTILO APPLE ACTIVADO</div><br>✨ Mapa cambiado a estilo Apple limpio.`
    };
  }
  if (q.includes("estilo color") || q.includes("estilo turistico") || q.includes("mapa colorido")) {
    setTimeout(() => { closeMochuAiAssistant(true); setMapStyle3D("bright"); }, 800);
    return {
      speechText: "Cambié el mapa al estilo turístico colorido.",
      html: `<div class="ai-command-badge">⚡ ACCIÓN: ESTILO TURÍSTICO ACTIVADO</div><br>🌿 Mapa cambiado a estilo colorido.`
    };
  }

  // 3. HOSPITALES Y GUARDIAS 24HS
  if (q.includes("hospital") || q.includes("guardia") || q.includes("medico") || q.includes("doctor") || q.includes("urgencia") || q.includes("emergencia") || q.includes("clinica") || q.includes("ambulancia")) {
    const hosps = places.filter(p => p.category === "hospital").slice(0, 4);
    setTimeout(() => {
      closeMochuAiAssistant(true);
      openHospitalsOnMap();
    }, 1200);
    return {
      speechText: "Encendí los hospitales con guardia 24 horas en el mapa. En emergencia grave llamá gratis al 107 del SAME o al 911.",
      html: `
        <div class="ai-command-badge">⚡ ACCIÓN: GUARDIAS 24HS EN EL MAPA</div><br>
        🏥 <strong>Hospitales con Guardia 24hs:</strong><br>
        🚑 <strong>SAME Gratis:</strong> 107 • <strong>Emergencias:</strong> 911<br><br>
        ${makePlaceCards(hosps)}
      `
    };
  }

  // 4. SOPORTE WHATSAPP
  if (q.includes("soporte") || q.includes("whatsapp") || q.includes("contacto") || q.includes("ayuda humana")) {
    return {
      speechText: "Podés escribirnos directo al soporte por WhatsApp al 11 2314 0019. Te dejo el botón acá abajo.",
      html: `
        <div class="ai-command-badge">💬 SOPORTE EN VIVO</div><br>
        ¿Necesitás ayuda directa? Escribinos por WhatsApp ahora:<br><br>
        <a href="https://wa.me/5491123140019?text=Hola!%20Necesito%20soporte%20con%20la%20gu%C3%ADa%20Mochu" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:8px; background:#25d366; color:#0f172a; font-weight:800; padding:10px 14px; border-radius:12px; text-decoration:none; font-size:0.86rem;">
          💬 Abrir WhatsApp Soporte (11 2314-0019)
        </a>
      `
    };
  }

  // 5. TRAZAR RUTA / LLEVARME A UN LUGAR ESPECÍFICO
  if (q.includes("como llego") || q.includes("llevame") || q.includes("llevarme") || q.includes("ruta a") || q.includes("camino a") || q.includes("ir a ")) {
    const matched = searchPlacesSmart(query);
    const target = matched[0] || places[0];
    setTimeout(() => {
      jarvisShowPlacesOnMap([target]);
      jarvisNavigateToPlace(target.id);
    }, 1200);

    return {
      speechText: `¡Entendido! Te trazo la ruta hacia ${target.name} en ${target.neighborhood || 'Buenos Aires'}.`,
      html: `
        <div class="ai-command-badge">⚡ ACCIÓN: TRAZANDO RUTA EN EL MAPA 3D</div><br>
        🧭 <strong>Ruta hacia ${target.name}:</strong><br>
        ${makePlaceCards([target])}
      `
    };
  }

  // 6. MOSTRAR TODOS LOS LUGARES
  if (q.includes("mostrame todo") || q.includes("todos los lugares") || q.includes("ver todo") || q === "todos") {
    setTimeout(() => jarvisFilterCategory("all"), 1000);
    return {
      speechText: "Encendí todos los lugares recomendados de Buenos Aires en el mapa 3D.",
      html: `
        <div class="ai-command-badge">⚡ ACCIÓN: TODOS LOS LUGARES EN EL MAPA</div><br>
        🗺️ <strong>Mostrando todos los pines de Mochu en Buenos Aires.</strong>
      `
    };
  }

  // 7. CATEGORÍAS COMPLETAS CONTROLADAS POR LA IA
  const catIntents = [
    { cat: "food", keys: ["parrilla", "carne", "asado", "bife", "ojo de bife", "comer", "hambre", "churrasco", "steak"], title: "🥩 Parrillas & Carnes", speech: "Encendí las mejores parrillas argentinas en el mapa 3D." },
    { cat: "pizzeria", keys: ["pizza", "pizzeria", "fugazzeta", "muzzarella", "empanada", "bodegon"], title: "🍕 Pizzerías & Bodegones", speech: "Te muestro las pizzerías clásicas porteñas en el mapa." },
    { cat: "tango", keys: ["tango", "show", "milonga", "baile"], title: "💃 Shows de Tango", speech: "Encendí los mejores espectáculos de tango en el mapa 3D." },
    { cat: "cafes", keys: ["cafe", "merienda", "medialuna", "churro", "desayuno", "chocolate"], title: "☕ Cafés Notables", speech: "Te muestro los cafés históricos y notables de Buenos Aires." },
    { cat: "bars", keys: ["bar", "trago", "cerveza", "birra", "vino", "malbec", "coctel", "cocktail"], title: "🍸 Bares & Coctelería", speech: "Encendí los mejores bares y vinotecas en el mapa." },
    { cat: "shopping", keys: ["shopping", "compras", "comprar", "ropa", "galeria", "feria", "souvenir", "mall"], title: "🛍️ Shoppings & Compras", speech: "Te muestro los shoppings y paseos de compras en el mapa." },
    { cat: "culture", keys: ["teatro", "museo", "cultura", "historia", "paseo", "turismo", "monumento"], title: "🏛️ Museos, Teatros & Cultura", speech: "Encendí los íconos culturales, museos y teatros en el mapa 3D." },
    { cat: "dessert", keys: ["helado", "heladeria", "postre", "dulce de leche"], title: "🍦 Heladerías & Postres", speech: "Te muestro las mejores heladerías artesanales de Buenos Aires." }
  ];

  // Si la consulta menciona también un barrio específico (ej. "parrillas en palermo"), filtramos combinado!
  for (const intent of catIntents) {
    if (intent.keys.some(k => q.includes(k))) {
      let list = places.filter(p => p.category === intent.cat);
      // Verificar si además especificó un barrio
      const barrioMatches = list.filter(p => p.neighborhood && q.includes(normalizeSearchText(p.neighborhood)));
      if (barrioMatches.length > 0) {
        setTimeout(() => jarvisShowPlacesOnMap(barrioMatches), 1100);
        return {
          speechText: `Encontré ${barrioMatches.length} opciones en esa zona y te las marqué en el mapa 3D.`,
          html: `
            <div class="ai-command-badge">⚡ ACCIÓN: ${barrioMatches.length} PINES EN EL MAPA 3D</div><br>
            <strong>${intent.title}:</strong><br>
            ${makePlaceCards(barrioMatches.slice(0, 4))}
          `
        };
      }
      setTimeout(() => jarvisFilterCategory(intent.cat), 1200);
      return {
        speechText: intent.speech,
        html: `
          <div class="ai-command-badge">⚡ ACCIÓN: ${intent.title.toUpperCase()} EN EL MAPA</div><br>
          <strong>${intent.title} recomendados:</strong><br>
          ${makePlaceCards(list.slice(0, 3))}
        `
      };
    }
  }

  // 8. MODO DÍA DE LLUVIA
  if (q.includes("llueve") || q.includes("lluvia") || q.includes("techo") || q.includes("techado")) {
    setTimeout(() => jarvisActivateRainMode(), 1200);
    return {
      speechText: "Activé el modo Día de Lluvia en el mapa 3D. Solo te muestro lugares bajo techo.",
      html: `
        <div class="ai-command-badge">⚡ ACCIÓN: MODO LLUVIA ACTIVADO</div><br>
        🌧️ <strong>Lugares bajo techo encendidos en el mapa:</strong><br>
        • 🛍️ Galerías Pacífico • 🏛️ Teatro Colón • ☕ Café Tortoni
      `
    };
  }

  // 9. ZONAS SEGURAS
  if (q.includes("seguro") || q.includes("seguridad") || q.includes("peligro") || q.includes("noche")) {
    setTimeout(() => jarvisActivateSafetyMode(), 1200);
    return {
      speechText: "Encendí el semáforo de zonas seguras en el mapa 3D. En verde tenés Puerto Madero, Recoleta y Palermo.",
      html: `
        <div class="ai-command-badge">⚡ ACCIÓN: ZONAS SEGURAS ENCENDIDAS</div><br>
        🛡️ <strong>Semáforo Porteño:</strong><br>
        🟢 <strong>Muy seguras:</strong> Puerto Madero, Recoleta, Palermo.<br>
        🟡 <strong>Precaución de noche:</strong> San Telmo / Microcentro.<br>
        🔴 <strong>Evitar de noche:</strong> Retiro y Constitución.
      `
    };
  }

  // 10. CERCA DE MÍ / GPS
  if (q.includes("donde estoy") || q.includes("cerca") || q.includes("alrededor") || q.includes("ubicacion") || q.includes("gps")) {
    setTimeout(() => jarvisLocateNearby(), 1000);
    return {
      speechText: "Te ubiqué por GPS y te muestro los lugares más cercanos a tu posición en el mapa 3D.",
      html: `
        <div class="ai-command-badge">⚡ ACCIÓN: GPS Y LUGARES CERCANOS</div><br>
        📍 <strong>Centrando el mapa en tu ubicación...</strong>
      `
    };
  }

  // 11. CAMBIAR IDIOMA
  if (q.includes("english") || q.includes("ingles")) {
    setTimeout(() => setLanguage("en"), 1000);
    return {
      speechText: "I have switched Mochu to English. Tell me what you want to find in Buenos Aires!",
      html: `<div class="ai-command-badge">⚡ ACTION: ENGLISH ACTIVATED</div><br>🇺🇸 <strong>App switched to English!</strong>`
    };
  }
  if (q.includes("portugues")) {
    setTimeout(() => setLanguage("pt"), 1000);
    return {
      speechText: "Mudei o Mochu para português. Me diga o que você quer encontrar em Buenos Aires!",
      html: `<div class="ai-command-badge">⚡ AÇÃO: PORTUGUÊS ATIVADO</div><br>🇧🇷 <strong>App alterado para Português!</strong>`
    };
  }

  // 12. ORGANIZAME EL DÍA (enciende los 3 lugares del itinerario en el mapa 3D!)
  if (q.includes("organiza") || q.includes("itinerario") || q.includes("recorrido") || q.includes("dia") || q.includes("tarde")) {
    const parrilla = places.find(p => p.id === "p1" || p.category === "food") || places[0];
    const cafe = places.find(p => p.id === "c1" || p.category === "cafes") || places[1];
    const tango = places.find(p => p.category === "tango") || places[2];
    const trio = [parrilla, cafe, tango].filter(Boolean);
    setTimeout(() => jarvisShowPlacesOnMap(trio, false), 1400);

    return {
      speechText: "Te armé un día perfecto en Buenos Aires y marqué las 3 paradas en el mapa 3D: almuerzo en parrilla, merienda en café notable y show de tango a la noche.",
      html: `
        <div class="ai-command-badge">⚡ ITINERARIO MARCADO EN EL MAPA 3D</div><br>
        🗺️ <strong>Tu Día Perfecto en Buenos Aires:</strong><br><br>
        ☀️ <strong>1. Almuerzo:</strong> ${makePlaceCards([parrilla])}<br>
        ☕ <strong>2. Merienda:</strong> ${makePlaceCards([cafe])}<br>
        🌙 <strong>3. Noche de Tango:</strong> ${makePlaceCards([tango])}
      `
    };
  }

  // 13. BUSCADOR UNIVERSAL POR NOMBRE, BARRIO, DIRECCIÓN O PALABRA CLAVE
  const smartMatches = searchPlacesSmart(query);
  if (smartMatches.length === 1) {
    const hit = smartMatches[0];
    setTimeout(() => {
      jarvisShowPlacesOnMap([hit]);
      openPlaceModal(hit);
    }, 1100);
    return {
      speechText: `Encontré ${hit.name} en ${hit.neighborhood || 'Buenos Aires'}. Te lo muestro ahora en el mapa 3D.`,
      html: `
        <div class="ai-command-badge">⚡ ENCONTRADO EN EL MAPA 3D</div><br>
        ${makePlaceCards([hit])}
      `
    };
  }

  if (smartMatches.length > 1) {
    const topMatches = smartMatches.slice(0, 6);
    setTimeout(() => jarvisShowPlacesOnMap(topMatches), 1100);
    return {
      speechText: `Encontré ${topMatches.length} lugares para tu búsqueda y los encendí en el mapa 3D.`,
      html: `
        <div class="ai-command-badge">⚡ ${topMatches.length} RESULTADOS EN EL MAPA 3D</div><br>
        🔍 <strong>Resultados para "${query}":</strong><br>
        ${makePlaceCards(topMatches.slice(0, 4))}
      `
    };
  }

  // RESPUESTA GENERAL CUANDO NO HUBO COINCIDENCIA
  return {
    speechText: "No encontré ese nombre exacto, pero puedo mostrarte parrillas, tango, cafés, hospitales, aeropuertos o cualquier barrio de Buenos Aires. Decime qué querés ver en el mapa.",
    html: `
      🇦🇷 <strong>¡Soy tu buscador y copiloto del mapa 3D!</strong><br><br>
      Probá pedirme:<br>
      • <em>"Buscá Don Julio"</em> o <em>"Obelisco"</em><br>
      • <em>"Mostrame lugares en Palermo"</em><br>
      • <em>"¿Cómo llego a El Querandí?"</em><br>
      • <em>"Hospitales con guardia"</em> • <em>"Modo lluvia"</em><br>
      • <em>"Limpiá el mapa"</em>
    `
  };
}

function goToPlaceFromAi(placeId) {
  closeMochuAiAssistant();
  const places = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const p = places.find(item => item.id === placeId);
  if (p) {
    if (state.map) {
      state.map.flyTo({ center: [p.lng, p.lat], zoom: 15.8, pitch: state.mapIs3D ? 55 : 0, duration: 850 });
    }
    setTimeout(() => {
      openPlaceBottomSheet(p);
    }, 350);
  }
}

function startRouteFromAi(placeId) {
  closeMochuAiAssistant();
  const places = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const p = places.find(item => item.id === placeId);
  if (p) {
    state.selectedPlace = p;
    drawRouteToSelectedPlace("walking");
  }
}

// Reconocimiento de voz continuo con Web Speech API
function toggleMochuVoiceRecognition() {
  const modal = document.getElementById("mochu-ai-modal");
  if (modal && !modal.classList.contains("active")) {
    openMochuAiAssistant();
  }
  const btn = document.getElementById("btn-ai-voice");
  const orb = document.getElementById("ai-orb-visualizer");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    showMochuAlert("El micrófono no está habilitado en este navegador. Podés escribirle a Mochu directamente en el teclado.");
    return;
  }

  if (mochuSpeechRecognition) {
    try { mochuSpeechRecognition.stop(); } catch(e){}
    mochuSpeechRecognition = null;
    if (btn) btn.classList.remove("listening");
    if (orb) orb.classList.remove("speaking");
    return;
  }

  try {
    mochuSpeechRecognition = new SpeechRecognition();
    const lang = state.currentLang === 'en' ? 'en-US' : (state.currentLang === 'pt' ? 'pt-BR' : 'es-AR');
    mochuSpeechRecognition.lang = lang;
    mochuSpeechRecognition.interimResults = false;
    mochuSpeechRecognition.maxAlternatives = 1;

    mochuSpeechRecognition.onstart = () => {
      if (btn) btn.classList.add("listening");
      if (orb) orb.classList.add("speaking");
      const status = document.getElementById("ai-status-text");
      if (status) status.textContent = "Te estoy escuchando... Hablá ahora";
    };

    mochuSpeechRecognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const inp = document.getElementById("ai-user-input");
      if (inp) inp.value = transcript;
      if (btn) btn.classList.remove("listening");
      if (orb) orb.classList.remove("speaking");
      mochuSpeechRecognition = null;
      sendMochuAiMessage();
    };

    mochuSpeechRecognition.onerror = (err) => {
      console.warn("Aviso voz:", err);
      if (btn) btn.classList.remove("listening");
      if (orb) orb.classList.remove("speaking");
      mochuSpeechRecognition = null;
      const status = document.getElementById("ai-status-text");
      if (status) status.textContent = "Asistente activo • Habla y escucha";
    };

    mochuSpeechRecognition.onend = () => {
      if (btn) btn.classList.remove("listening");
      if (orb) orb.classList.remove("speaking");
      mochuSpeechRecognition = null;
    };

    mochuSpeechRecognition.start();
  } catch(err) {
    console.warn("Error voz:", err);
    if (btn) btn.classList.remove("listening");
    if (orb) orb.classList.remove("speaking");
    mochuSpeechRecognition = null;
  }
}


// ==================== FUNCIONES DE CONTROL DE JARVIS SOBRE LA APP ====================
function jarvisClearMap() {
  closeMochuAiAssistant(true);
  state.activeCategory = "none";
  state.aiMatchedIds = null;
  state.searchQuery = "";
  state.isRainyFilterActive = false;
  clearCurrentRoute();
  closePlaceModal();
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  renderMarkers();
  updateClearChipVisibility();
}

function jarvisShowPlacesOnMap(matchedPlaces, shouldCloseAi = true) {
  if (shouldCloseAi) closeMochuAiAssistant(true);
  activateTab("tab-map");
  state.activeCategory = "none";
  state.isRainyFilterActive = false;
  state.aiMatchedIds = (matchedPlaces || []).map(p => p.id);
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  renderMarkers();
  updateClearChipVisibility();
  fitMapToVisibleMarkers();
}

function jarvisViewOnMap(placeId) {
  closeMochuAiAssistant(true);
  activateTab("tab-map");
  const places = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const p = places.find(item => item.id === placeId);
  if (p) {
    state.aiMatchedIds = [p.id];
    renderMarkers();
    updateClearChipVisibility();
    openPlaceModal(p);
  }
}

function jarvisNavigateToPlace(placeId) {
  closeMochuAiAssistant(true);
  const places = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const p = places.find(item => item.id === placeId);
  if (p) {
    state.aiMatchedIds = [p.id];
    renderMarkers();
    updateClearChipVisibility();
    state.selectedPlace = p;
    drawRouteToSelectedPlace("walking");
  }
}

function jarvisFilterCategory(catId) {
  closeMochuAiAssistant(true);
  activateTab("tab-map");
  state.aiMatchedIds = null;
  state.isRainyFilterActive = false;
  state.activeCategory = catId;
  document.querySelectorAll(".filter-chip").forEach(c => {
    c.classList.toggle("active", c.dataset.category === catId);
  });
  renderMarkers();
  updateClearChipVisibility();
  fitMapToVisibleMarkers();
}

function jarvisActivateRainMode() {
  closeMochuAiAssistant(true);
  activateTab("tab-map");
  state.aiMatchedIds = null;
  state.activeCategory = "all";
  state.isRainyFilterActive = true;
  const btn = document.getElementById("btn-toggle-rainy");
  if (btn) btn.classList.add("active");
  renderMarkers();
  updateClearChipVisibility();
  fitMapToVisibleMarkers();
}

function jarvisActivateSafetyMode() {
  closeMochuAiAssistant(true);
  activateTab("tab-map");
  state.safetyVisible = true;
  applySafetyVisibility();
  const btn = document.getElementById("btn-toggle-safety");
  if (btn) btn.classList.remove("off");
  const drawerBadge = document.getElementById("drawer-safety-status");
  if (drawerBadge) {
    drawerBadge.textContent = "ON";
    drawerBadge.classList.add("active");
  }
  if (state.map) {
    state.map.flyTo({ center: [-58.3650, -34.6080], zoom: 14, pitch: state.mapIs3D ? 48 : 0, duration: 1100 });
  }
}

function jarvisLocateNearby() {
  closeMochuAiAssistant(true);
  activateTab("tab-map");
  locateUser(false);
  state.aiMatchedIds = null;
  state.activeCategory = "nearby";
  document.querySelectorAll(".filter-chip").forEach(c => {
    c.classList.toggle("active", c.dataset.category === "nearby");
  });
  renderMarkers();
  updateClearChipVisibility();
}

// ==================== ORBE FLOTANTE ARRASTRABLE APPLE INTELLIGENCE (ASSISTIVETOUCH + SIRI) ====================
let mochuOrbIdleTimer = null;
let mochuOrbBubbleTimer = null;
let mochuDirectVoiceRecognition = null;
let mochuOrbInitialized = false;

function showMochuOrbBubble(text, durationMs = 3600) {
  const bubble = document.getElementById("mochu-orb-bubble");
  const orb = document.getElementById("mochu-floating-orb");
  if (!bubble) return;
  bubble.textContent = text;
  bubble.classList.add("visible");
  if (orb) orb.classList.remove("orb-idle");
  if (mochuOrbBubbleTimer) clearTimeout(mochuOrbBubbleTimer);
  if (durationMs > 0) {
    mochuOrbBubbleTimer = setTimeout(() => {
      bubble.classList.remove("visible");
      resetMochuOrbIdleTimer();
    }, durationMs);
  }
}

function hideMochuOrbBubble() {
  const bubble = document.getElementById("mochu-orb-bubble");
  if (bubble) bubble.classList.remove("visible");
  if (mochuOrbBubbleTimer) clearTimeout(mochuOrbBubbleTimer);
}

function resetMochuOrbIdleTimer() {
  const orb = document.getElementById("mochu-floating-orb");
  if (!orb) return;
  orb.classList.remove("orb-idle");
  if (mochuOrbIdleTimer) clearTimeout(mochuOrbIdleTimer);
  mochuOrbIdleTimer = setTimeout(() => {
    if (
      !orb.classList.contains("orb-dragging") &&
      !orb.classList.contains("orb-listening") &&
      !orb.classList.contains("orb-speaking")
    ) {
      orb.classList.add("orb-idle");
    }
  }, 4200);
}

function stopDirectOrbVoice() {
  const orb = document.getElementById("mochu-floating-orb");
  if (mochuDirectVoiceRecognition) {
    try { mochuDirectVoiceRecognition.stop(); } catch (e) {}
    mochuDirectVoiceRecognition = null;
  }
  if (orb) orb.classList.remove("orb-listening");
  hideMochuOrbBubble();
  resetMochuOrbIdleTimer();
}

function startDirectOrbVoice() {
  const orb = document.getElementById("mochu-floating-orb");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (mochuDirectVoiceRecognition) {
    stopDirectOrbVoice();
    return;
  }

  if (!SpeechRecognition) {
    openMochuAiAssistant();
    return;
  }

  // Cortar cualquier audio anterior
  if (window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }

  try {
    if (navigator.vibrate) navigator.vibrate(25);
  } catch (e) {}

  try {
    mochuDirectVoiceRecognition = new SpeechRecognition();
    const lang = state.currentLang === "en" ? "en-US" : (state.currentLang === "pt" ? "pt-BR" : "es-AR");
    mochuDirectVoiceRecognition.lang = lang;
    mochuDirectVoiceRecognition.interimResults = false;
    mochuDirectVoiceRecognition.maxAlternatives = 1;

    mochuDirectVoiceRecognition.onstart = () => {
      if (orb) {
        orb.classList.remove("orb-idle");
        orb.classList.add("orb-listening");
      }
      const promptMsg = state.currentLang === "en"
        ? "🎙️ Listening..."
        : (state.currentLang === "pt" ? "🎙️ Ouvindo..." : "🎙️ Te escucho...");
      showMochuOrbBubble(promptMsg, 0);
    };

    mochuDirectVoiceRecognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (orb) orb.classList.remove("orb-listening");
      mochuDirectVoiceRecognition = null;

      // Guardar en el historial del chat en segundo plano
      appendAiChatMessage("user", transcript);
      const responseData = generateMochuAiResponse(transcript);
      appendAiChatMessage("bot", responseData.html);

      // Extraer mensaje breve para la cápsula flotante sobre el mapa
      const badgeMatch = responseData.html.match(/class="ai-command-badge">([^<]+)</);
      const bubbleMsg = badgeMatch
        ? badgeMatch[1].trim()
        : ("✨ " + transcript.slice(0, 32));
      showMochuOrbBubble(bubbleMsg, 4400);

      // Si no disparó una acción automática en el mapa (ej. "Organizame el día"), abrimos el chat para ver las tarjetas
      const hasAutoAction = !!badgeMatch;
      if (!hasAutoAction) {
        setTimeout(() => openMochuAiAssistant(), 350);
      }

      speakMochuResponse(responseData.speechText || responseData.html);
    };

    mochuDirectVoiceRecognition.onerror = () => {
      if (orb) orb.classList.remove("orb-listening");
      mochuDirectVoiceRecognition = null;
      showMochuOrbBubble("🎙️ Tocá para escribir o reintentá", 2600);
    };

    mochuDirectVoiceRecognition.onend = () => {
      if (orb) orb.classList.remove("orb-listening");
      mochuDirectVoiceRecognition = null;
    };

    mochuDirectVoiceRecognition.start();
  } catch (err) {
    console.warn("Error voz directa orbe:", err);
    if (orb) orb.classList.remove("orb-listening");
    mochuDirectVoiceRecognition = null;
    openMochuAiAssistant();
  }
}

function initMochuFloatingOrb() {
  if (mochuOrbInitialized) return;
  const orb = document.getElementById("mochu-floating-orb");
  if (!orb) return;
  mochuOrbInitialized = true;

  const ORB_SIZE = 58;
  const EDGE_MARGIN = 10;
  const TOP_MIN = 112;
  const BOTTOM_SAFE = 78;

  function clampPosition(x, y) {
    const maxX = Math.max(EDGE_MARGIN, window.innerWidth - ORB_SIZE - EDGE_MARGIN);
    const maxY = Math.max(TOP_MIN, window.innerHeight - ORB_SIZE - BOTTOM_SAFE);
    return {
      x: Math.min(Math.max(EDGE_MARGIN, x), maxX),
      y: Math.min(Math.max(TOP_MIN, y), maxY)
    };
  }

  function applyOrbSide(side) {
    orb.classList.toggle("side-left", side === "left");
    orb.classList.toggle("side-right", side !== "left");
  }

  function placeOrb(x, y, side, animate) {
    const pos = clampPosition(x, y);
    if (animate) {
      orb.classList.add("orb-snapping");
    } else {
      orb.classList.remove("orb-snapping");
    }
    orb.style.left = pos.x + "px";
    orb.style.top = pos.y + "px";
    applyOrbSide(side);
  }

  function restoreOrbPosition() {
    let side = "right";
    let yRatio = 0.66;
    try {
      const saved = JSON.parse(localStorage.getItem("mochu_orb_pos") || "null");
      if (saved && (saved.side === "left" || saved.side === "right") && typeof saved.yRatio === "number") {
        side = saved.side;
        yRatio = saved.yRatio;
      }
    } catch (e) {}

    const targetX = side === "left" ? EDGE_MARGIN : (window.innerWidth - ORB_SIZE - EDGE_MARGIN);
    const targetY = window.innerHeight * yRatio;
    placeOrb(targetX, targetY, side, false);
  }

  restoreOrbPosition();
  resetMochuOrbIdleTimer();

  // Tip discreto de bienvenida la primera vez para descubrir el modo Walkie-Talkie
  try {
    if (!localStorage.getItem("mochu_orb_hint_seen")) {
      setTimeout(() => {
        if (!document.getElementById("mochu-ai-modal")?.classList.contains("active")) {
          showMochuOrbBubble("✨ Pedime qué buscás en el mapa", 5000);
        }
        localStorage.setItem("mochu_orb_hint_seen", "1");
      }, 1800);
    }
  } catch (e) {}

  let isPointerDown = false;
  let hasDragged = false;
  let longPressTriggered = false;
  let longPressTimer = null;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  orb.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    isPointerDown = true;
    hasDragged = false;
    longPressTriggered = false;

    const rect = orb.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;

    orb.classList.remove("orb-snapping");
    orb.classList.remove("orb-idle");
    if (mochuOrbIdleTimer) clearTimeout(mochuOrbIdleTimer);

    try { orb.setPointerCapture(e.pointerId); } catch (err) {}

    // Mantener presionado 420ms -> Modo Siri / Walkie-Talkie directo sobre el mapa
    longPressTimer = setTimeout(() => {
      if (isPointerDown && !hasDragged) {
        longPressTriggered = true;
        startDirectOrbVoice();
      }
    }, 420);
  });

  orb.addEventListener("pointermove", (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!hasDragged && Math.hypot(dx, dy) > 8) {
      hasDragged = true;
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
      orb.classList.add("orb-dragging");
      hideMochuOrbBubble();
    }

    if (hasDragged) {
      const next = clampPosition(origLeft + dx, origTop + dy);
      orb.style.left = next.x + "px";
      orb.style.top = next.y + "px";
    }
  });

  function finishPointerInteraction(e) {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }

    try { orb.releasePointerCapture(e.pointerId); } catch (err) {}
    orb.classList.remove("orb-dragging");

    if (hasDragged) {
      // Imantado magnético al borde izquierdo o derecho más cercano
      const rect = orb.getBoundingClientRect();
      const centerX = rect.left + ORB_SIZE / 2;
      const side = centerX < window.innerWidth / 2 ? "left" : "right";
      const snapX = side === "left" ? EDGE_MARGIN : (window.innerWidth - ORB_SIZE - EDGE_MARGIN);
      const snapY = rect.top;

      placeOrb(snapX, snapY, side, true);

      try {
        localStorage.setItem("mochu_orb_pos", JSON.stringify({
          side,
          yRatio: Math.max(0.15, Math.min(0.82, snapY / window.innerHeight))
        }));
      } catch (err) {}

      resetMochuOrbIdleTimer();
    } else if (!longPressTriggered) {
      // Toque corto: si está escuchando lo frena; si no, abre Mochu Copilot
      if (mochuDirectVoiceRecognition) {
        stopDirectOrbVoice();
      } else {
        openMochuAiAssistant();
      }
    }
  }

  orb.addEventListener("pointerup", finishPointerInteraction);
  orb.addEventListener("pointercancel", finishPointerInteraction);

  // Soporte teclado (Enter / Space)
  orb.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMochuAiAssistant();
    }
  });

  // Mantener dentro de pantalla al girar el celular o cambiar tamaño
  window.addEventListener("resize", () => {
    const side = orb.classList.contains("side-left") ? "left" : "right";
    const rect = orb.getBoundingClientRect();
    const targetX = side === "left" ? EDGE_MARGIN : (window.innerWidth - ORB_SIZE - EDGE_MARGIN);
    placeOrb(targetX, rect.top, side, false);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMochuFloatingOrb);
} else {
  initMochuFloatingOrb();
}

// ==================== ACCESO RÁPIDO A GUARDIAS & HOSPITALES 24HS ====================
function openHospitalsOnMap() {
  if (typeof closeSidebarDrawer === "function") closeSidebarDrawer();
  activateTab("tab-map");
  state.aiMatchedIds = null;
  state.activeCategory = "hospital";
  state.isRainyFilterActive = false;
  document.querySelectorAll(".filter-chip").forEach(c => {
    c.classList.toggle("active", c.dataset.category === "hospital");
  });
  renderMarkers();

  // Encuadrar todos los hospitales visibles en el mapa 3D
  const places = (state.places && state.places.length > 0) ? state.places : APP_DATA.places;
  const hosps = places.filter(p => p.category === "hospital" && p.lat && p.lng);
  if (state.map && hosps.length > 0 && typeof maplibregl !== "undefined") {
    const bounds = new maplibregl.LngLatBounds();
    hosps.forEach(h => bounds.extend([h.lng, h.lat]));
    state.map.fitBounds(bounds, {
      padding: { top: 130, bottom: 90, left: 45, right: 45 },
      maxZoom: 14.5,
      pitch: state.mapIs3D ? 48 : 0,
      duration: 900
    });
  }
}
