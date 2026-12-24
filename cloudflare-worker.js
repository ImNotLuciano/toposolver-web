// TopoSolver — proxy Gemini (Cloudflare Worker gratuito)
// La chiave NON sta nel sito: sta nelle variabili segrete del Worker.
// Deploy: Cloudflare Dashboard > Workers & Pages > Create Worker > incolla
// questo codice > Settings > Variables > aggiungi GEMINI_API_KEY (secret).
const ALLOWED_ORIGIN = "https://imnotluciano.github.io";
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST")
      return new Response("Method not allowed", { status: 405, headers: cors });
    const origin = request.headers.get("Origin") || "";
    if (origin !== ALLOWED_ORIGIN)
      return new Response("Forbidden", { status: 403, headers: cors });
    const body = await request.text();
    // Se un modello è sovraccarico (503/429), prova subito il successivo
    const models = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-2.5-flash-lite"];
    let res = null;
    for (const model of models) {
      res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        { method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body });
      if (res.ok || ![429, 500, 502, 503].includes(res.status)) break;
    }
    return new Response(await res.text(), {
      status: res.status,
      headers: { ...cors, "Content-Type": "application/json" } });
  }
};
