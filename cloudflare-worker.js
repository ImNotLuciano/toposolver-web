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
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      { method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body });
    return new Response(await res.text(), {
      status: res.status,
      headers: { ...cors, "Content-Type": "application/json" } });
  }
};
