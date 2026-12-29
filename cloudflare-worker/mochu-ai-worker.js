/**
 * MOCHU AI AGENT + BACKEND SEGURO — CLOUDFLARE WORKER (GRATIS: 100.000 consultas/día)
 *
 * SECRETOS REQUERIDOS EN CLOUDFLARE (Settings -> Variables and Secrets -> Type: Secret):
 *  1. GEMINI_API_KEY  -> Tu clave de Google AI Studio (para Mochu AI)
 *  2. GITHUB_TOKEN    -> Tu nuevo Personal Access Token de GitHub (solo repo cholose/mochu)
 *                        para guardar reseñas (reviews.json) y pases VIP (passes.json)
 *                        SIN exponer nunca tu token en el código público de la app.
 */

const ALLOWED_ORIGINS = [
  "https://cholose.github.io",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
];

const GITHUB_OWNER = "cholose";
const GITHUB_REPO = "mochu";

function getCorsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : "https://cholose.github.io";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8"
  };
}

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function decodeBase64Utf8(base64Str) {
  const binary = atob(base64Str.replace(/\s/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function maskReceipt(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (s.length <= 4) return s;
  return "***" + s.slice(-4);
}

async function appendJsonArrayInGitHub(env, filePath, newItem, commitMessage, attempt = 0) {
  if (!env.GITHUB_TOKEN) {
    return { ok: false, status: 500, error: "Falta configurar el secreto GITHUB_TOKEN en Cloudflare Worker." };
  }

  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${filePath}`;
  let currentList = [];
  let sha = null;

  const getRes = await fetch(`${apiUrl}?t=${Date.now()}`, {
    headers: {
      "Authorization": `Bearer ${env.GITHUB_TOKEN}`,
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "Mochu-Worker"
    }
  });

  if (getRes.ok) {
    const fileData = await getRes.json();
    sha = fileData.sha;
    try {
      const parsed = JSON.parse(decodeBase64Utf8(fileData.content || ""));
      if (Array.isArray(parsed)) currentList = parsed;
    } catch (e) {}
  }

  const idx = currentList.findIndex(item => item && item.id === newItem.id);
  if (idx >= 0) currentList[idx] = newItem;
  else currentList.unshift(newItem);

  const putBody = {
    message: commitMessage,
    content: encodeBase64Utf8(JSON.stringify(currentList, null, 2)),
    branch: "main"
  };
  if (sha) putBody.sha = sha;

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      "Authorization": `Bearer ${env.GITHUB_TOKEN}`,
      "Accept": "application/vnd.github.v3+json",
      "Content-Type": "application/json",
      "User-Agent": "Mochu-Worker"
    },
    body: JSON.stringify(putBody)
  });

  if (putRes.ok) {
    return { ok: true, status: 200 };
  }

  // Reintento automático ante conflicto de SHA (dos usuarios guardando a la vez)
  if (putRes.status === 409 && attempt < 2) {
    return appendJsonArrayInGitHub(env, filePath, newItem, commitMessage, attempt + 1);
  }

  return { ok: false, status: putRes.status, error: "Error guardando en GitHub" };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = getCorsHeaders(origin);
    const url = new URL(request.url);
    const pathname = url.pathname || "/";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({
          ok: true,
          service: "Mochu AI Agent (Gemini) + Secure Cloud Sync",
          status: "online",
          geminiReady: !!env.GEMINI_API_KEY,
          syncReady: !!env.GITHUB_TOKEN
        }),
        { status: 200, headers: corsHeaders }
      );
    }

    try {
      const body = await request.json();

      // ==================== RUTA SEGURA 1: GUARDAR RESEÑA DE TURISTA ====================
      if (pathname === "/save-review") {
        const r = body && body.review ? body.review : body;
        if (!r || !r.id || !r.place_id || !r.comment) {
          return new Response(JSON.stringify({ error: "Reseña incompleta" }), { status: 400, headers: corsHeaders });
        }
        // Validar tamaño de foto base64 (máx ~350KB) y limpiar campos permitidos
        const safePhoto = (typeof r.photo_data === "string" && r.photo_data.length < 480000 && (r.photo_data === "" || r.photo_data.startsWith("data:image/") || r.photo_data.startsWith("img/")))
          ? r.photo_data : "";
        const cleanReview = {
          id: String(r.id).slice(0, 60),
          place_id: String(r.place_id).slice(0, 60),
          place_name: String(r.place_name || "").slice(0, 100),
          user_name: String(r.user_name || "Turista Amigo").slice(0, 50),
          user_country: String(r.user_country || "Turista").slice(0, 40),
          rating: Math.max(1, Math.min(5, parseInt(r.rating, 10) || 5)),
          comment: String(r.comment).slice(0, 800),
          photo_data: safePhoto,
          waiter_id: String(r.waiter_id || "isaias").slice(0, 40),
          created_at: Number(r.created_at) || Date.now()
        };
        const result = await appendJsonArrayInGitHub(
          env,
          "reviews.json",
          cleanReview,
          `Nueva opinión en ${cleanReview.place_name || cleanReview.place_id}`
        );
        return new Response(JSON.stringify(result), { status: result.ok ? 200 : result.status, headers: corsHeaders });
      }

      // ==================== RUTA SEGURA 2: GUARDAR PASE VIP (CON DATOS ENMASCARADOS) ====================
      if (pathname === "/save-pass") {
        const p = body && body.pass ? body.pass : body;
        if (!p || !p.id) {
          return new Response(JSON.stringify({ error: "Pase incompleto" }), { status: 400, headers: corsHeaders });
        }
        const cleanPass = {
          id: String(p.id).slice(0, 60),
          device_token: String(p.device_token || "").slice(0, 60),
          tourist_name: String(p.tourist_name || "Turista VIP").slice(0, 40),
          tourist_contact: "Protegido",
          receipt_id: maskReceipt(p.receipt_id),
          waiter_id: String(p.waiter_id || "isaias").slice(0, 40),
          payment_method: String(p.payment_method || "VIP").slice(0, 50),
          amount_paid_ars: Number(p.amount_paid_ars) || 0,
          amount_paid_usd: Number(p.amount_paid_usd) || 7,
          status: String(p.status || "pending_payment").slice(0, 30),
          created_at: Number(p.created_at) || Date.now(),
          activated_at: p.activated_at ? Number(p.activated_at) : null,
          expires_at: p.expires_at ? Number(p.expires_at) : null,
          is_active: p.is_active ? 1 : 0
        };
        const result = await appendJsonArrayInGitHub(
          env,
          "passes.json",
          cleanPass,
          `Registro de Pase VIP: ${cleanPass.id} (${cleanPass.status})`
        );
        return new Response(JSON.stringify(result), { status: result.ok ? 200 : result.status, headers: corsHeaders });
      }

      // ==================== RUTA PRINCIPAL: AGENTE MOCHU AI (GEMINI 3.5 FLASH LITE) ====================
      if (!env.GEMINI_API_KEY) {
        return new Response(
          JSON.stringify({ error: "Falta configurar el secreto GEMINI_API_KEY en Cloudflare Worker." }),
          { status: 500, headers: corsHeaders }
        );
      }

      const query = String(body.query || "").trim().slice(0, 600);
      const lang = String(body.lang || "es");
      const places = Array.isArray(body.places) ? body.places.slice(0, 75) : [];
      const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
      const userCoords = body.userCoords || null;

      if (!query) {
        return new Response(JSON.stringify({ error: "Consulta vacía" }), { status: 400, headers: corsHeaders });
      }

      const catalogText = places
        .map(p => `- id:${p.id} | ${p.name} | cat:${p.category} | barrio:${p.neighborhood || "BsAs"} | precio:${p.price || "$$"} | ${p.tag || ""}`)
        .join("\n");

      const systemPrompt = `Sos Mochu, el copiloto turístico inteligente oficial de "BsAs Local Guide" en Buenos Aires, Argentina.
Respondé SIEMPRE en el idioma en que te habló el turista (si escribió en inglés -> inglés; portugués -> portugués; francés -> francés; español -> español rioplatense cálido y amigable).
Sé conciso (máximo 3-4 frases claras, ideal para leer en celular y escuchar en audio).
Tenés control real sobre el mapa 3D de la app. Elegí la mejor acción en el JSON:
- "filter_category": cuando pida ver una categoría (target: "food", "pizzeria", "tango", "cafes", "bars", "shopping", "culture", "dessert", "parks", "hospital")
- "view_place": cuando pida info de un lugar concreto del catálogo (target: el id exacto del lugar)
- "route_place": cuando pida cómo llegar / llevarlo a un lugar concreto del catálogo (target: el id exacto del lugar)
- "geocode_address": cuando pregunte por una calle, altura o dirección de Buenos Aires que NO está en el catálogo (target: la dirección limpia, ej. "Av. Santa Fe 3250")
- "rain_mode": cuando diga que llueve o pida planes bajo techo
- "safety_mode": cuando pregunte por zonas seguras o seguridad
- "locate_nearby": cuando pregunte dónde está o qué hay cerca
- "open_album": cuando quiera armar su álbum o video recuerdo de fotos
- "none": conversación general, consejos de viaje, platos porteños, precios, etc.

Devolvé SIEMPRE un JSON válido con esta estructura exacta (sin markdown ni texto fuera del JSON):
{
  "reply": "Texto amigable y útil para el turista",
  "speechText": "Versión corta y natural sin emojis para leer en voz alta",
  "action": "none | filter_category | view_place | route_place | geocode_address | rain_mode | safety_mode | locate_nearby | open_album",
  "target": "",
  "placeIds": ["id1", "id2"]
}

CATÁLOGO OFICIAL DE LUGARES DE MOCHU:
${catalogText}
${userCoords ? `\nUBICACIÓN GPS ACTUAL DEL TURISTA: lat ${userCoords.lat}, lng ${userCoords.lng}` : ""}
IDIOMA ACTUAL DE LA APP: ${lang}`;

      const contents = [];
      for (const h of history) {
        if (h && h.text) {
          contents.push({
            role: h.role === "model" ? "model" : "user",
            parts: [{ text: String(h.text).slice(0, 400) }]
          });
        }
      }
      contents.push({ role: "user", parts: [{ text: query }] });

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

      const geminiRes = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.55,
            maxOutputTokens: 450,
            responseMimeType: "application/json"
          }
        })
      });

      if (!geminiRes.ok) {
        const errTxt = await geminiRes.text();
        return new Response(
          JSON.stringify({ error: "Error consultando Gemini", status: geminiRes.status, detail: errTxt.slice(0, 200) }),
          { status: 502, headers: corsHeaders }
        );
      }

      const geminiData = await geminiRes.json();
      const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      let parsed;
      try {
        parsed = JSON.parse(rawText);
      } catch (e) {
        parsed = {
          reply: rawText || "¡Hola! Preguntame por parrillas, tango, parques, hospitales o cualquier calle de Buenos Aires.",
          speechText: rawText || "Preguntame por cualquier lugar o calle de Buenos Aires.",
          action: "none",
          target: "",
          placeIds: []
        };
      }

      return new Response(JSON.stringify(parsed), { status: 200, headers: corsHeaders });
    } catch (err) {
      return new Response(
        JSON.stringify({ error: "Error interno del Agente Mochu", detail: String(err.message || err) }),
        { status: 500, headers: corsHeaders }
      );
    }
  }
};
