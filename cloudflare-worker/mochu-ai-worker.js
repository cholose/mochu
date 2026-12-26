/**
 * MOCHU AI AGENT — CLOUDFLARE WORKER (GRATIS: 100.000 consultas/día)
 *
 * CÓMO INSTALARLO EN 2 MINUTOS (GRATIS, SIN TARJETA):
 * 1. Entrá a https://aistudio.google.com/apikey y creá tu API Key gratis de Gemini.
 * 2. Entrá a https://dash.cloudflare.com -> Workers & Pages -> Create -> Create Worker -> nombre: "mochu-ai" -> Deploy.
 * 3. Tocá "Edit code", borrá todo, pegá este archivo completo y tocá "Deploy".
 * 4. En el menú del Worker: Settings -> Variables and Secrets -> Add -> Secret:
 *      Nombre: GEMINI_API_KEY
 *      Valor:  (pegá tu API Key de Google AI Studio)
 *    Tocá Deploy/Save.
 * 5. Copiá la URL de tu Worker (ej: https://mochu-ai.tunombre.workers.dev)
 *    y pegala en tu Panel Admin de Mochu -> Configuración -> URL Agente IA.
 */

const ALLOWED_ORIGINS = [
  "https://cholose.github.io",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
];

function getCorsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : "https://cholose.github.io";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = getCorsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({ ok: true, service: "Mochu AI Agent (Gemini)", status: "online" }),
        { status: 200, headers: corsHeaders }
      );
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({ error: "Falta configurar el secreto GEMINI_API_KEY en Cloudflare Worker." }),
        { status: 500, headers: corsHeaders }
      );
    }

    try {
      const body = await request.json();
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

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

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
