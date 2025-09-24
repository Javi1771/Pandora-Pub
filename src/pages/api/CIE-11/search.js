// /pages/api/CIE-11/search.js
export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const rawQ = (req.query.q || "").toString();
  const q = normalizeQuery(rawQ); // 👈 minúsculas internas
  const lang = (req.query.lang || process.env.NEXT_PUBLIC_ICD11_LANG || "es").trim();
  const release = (req.query.release || process.env.NEXT_PUBLIC_ICD11_RELEASE || "2025-01").trim();
  const linearization = (req.query.linearization || process.env.NEXT_PUBLIC_ICD11_LINEARIZATION || "mms").trim();

  if (!q) return res.status(400).json({ error: "Falta el parámetro q" });

  try {
    const token = await getIcdToken();
    const base = (process.env.ICD11_BASE_URL || "https://id.who.int").trim();

    const url = new URL(`${base}/icd/release/11/${release}/${linearization}/search`);
    url.searchParams.set("q", q);
    url.searchParams.set("flatResults", "true");

    const r = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
        "API-Version": "v2",
        "Accept-Language": lang,
        Accept: "application/json",
      },
    });

    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: "ICD API error", detail: text });
    }

    const data = await r.json();
    const resultsRaw = (data?.destinationEntities || data?.results || data || []);
    const results = resultsRaw.map((it) => {
      const rawTitle =
        (typeof it.title === "string" && it.title) ||
        it.title?.[lang]?.title ||
        it.title?.["en"]?.title ||
        it.title?.title ||
        it.title ||
        "";

      return {
        id: it.id || it["@id"] || it.uri || it.code || it.theCode,
        code: it.theCode || it.code || null,
        title: sanitizeToText(rawTitle),
        uri: it.uri || it["@id"] || null,
        score: it.score ?? null,
        matchingPhrases: Array.isArray(it.matchingPhrases)
          ? it.matchingPhrases.map(sanitizeToText)
          : [],
      };
    });

    return res.status(200).json({ q, lang, release, linearization, count: results.length, results });
  } catch (err) {
    console.error("[ICD11 search] error", err);
    return res.status(500).json({ error: "Internal error", detail: String(err) });
  }
}

// --- utils ---
function normalizeQuery(s) {
  return String(s).toLocaleLowerCase("es").trim().replace(/\s+/g, " ");
}

function sanitizeToText(input) {
  if (input == null) return "";
  const s = String(input);
  const noTags = s.replace(/<[^>]*>/g, "");
  return noTags
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

// --- cache de token ---
let _tokenCache = { access_token: null, exp: 0 };
async function getIcdToken() {
  const now = Date.now();
  if (_tokenCache.access_token && now < _tokenCache.exp - 60_000) return _tokenCache.access_token;

  const clientId = (process.env.ICD11_CLIENT_ID || "").trim();
  const clientSecret = (process.env.ICD11_CLIENT_SECRET || "").trim();
  const tokenUrl = (process.env.ICD11_TOKEN_URL || "").trim();
  if (!clientId || !clientSecret || !tokenUrl) throw new Error("Faltan variables de entorno ICD11_*");

  const body = new URLSearchParams();
  body.set("grant_type", "client_credentials");
  body.set("scope", "icdapi_access");
  body.set("client_id", clientId);
  body.set("client_secret", clientSecret);

  const resp = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!resp.ok) throw new Error(`Token error ${resp.status}: ${await resp.text()}`);

  const json = await resp.json();
  _tokenCache.access_token = json.access_token;
  _tokenCache.exp = Date.now() + (Number(json.expires_in ?? 3600) * 1000);
  return _tokenCache.access_token;
}
