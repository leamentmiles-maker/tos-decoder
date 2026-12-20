/* =========================================================
   AI ToS & Privacy Decoder — app.js
   Served by server/server.py (or opened directly, but the
   local proxy only works when served over http).
   ========================================================= */

/* ---------- THEMES (15) ---------- */
const THEMES = [
  { id: "cyberpunk", name: "Cyberpunk", bg: "#05010a", surface: "#0d0618", surface2: "#140a24", text: "#e8f0ff", muted: "#9a8fb0", accent: "#ff2bd6", accent2: "#00f0ff", border: "#2a1a3a" },
  { id: "vaporwave", name: "Vaporwave", bg: "#14002b", surface: "#1f0a3d", surface2: "#2a1050", text: "#f5e9ff", muted: "#b9a6d6", accent: "#ff71ce", accent2: "#01cdfe", border: "#3a1f5c" },
  { id: "matrix", name: "Matrix", bg: "#000a04", surface: "#04140a", surface2: "#08200f", text: "#b8ffd0", muted: "#6fbf8a", accent: "#00ff66", accent2: "#00cc44", border: "#0a3a1a" },
  { id: "bloodmoon", name: "Blood Moon", bg: "#120000", surface: "#1e0505", surface2: "#2a0a0a", text: "#ffd6d6", muted: "#b08080", accent: "#ff2e2e", accent2: "#ff7b00", border: "#3a1010" },
  { id: "arctic", name: "Arctic", bg: "#06121f", surface: "#0b1e33", surface2: "#102a45", text: "#e6f7ff", muted: "#8fb8d0", accent: "#00d4ff", accent2: "#7df9ff", border: "#163a5a" },
  { id: "sunset", name: "Sunset", bg: "#1a0a00", surface: "#2b1200", surface2: "#3a1800", text: "#fff0e0", muted: "#d0a080", accent: "#ff6b00", accent2: "#ffcc00", border: "#4a2200" },
  { id: "dracula", name: "Dracula", bg: "#1e1f29", surface: "#282a36", surface2: "#333545", text: "#f8f8f2", muted: "#b0b0c0", accent: "#bd93f9", accent2: "#ff79c6", border: "#44475a" },
  { id: "nord", name: "Nord", bg: "#0f1720", surface: "#1a2330", surface2: "#243040", text: "#e5e9f0", muted: "#a0b0c0", accent: "#88c0d0", accent2: "#81a1c1", border: "#2e3b4e" },
  { id: "toxic", name: "Toxic", bg: "#0a0f00", surface: "#141f00", surface2: "#1e2e00", text: "#e6ffcc", muted: "#9ab080", accent: "#aaff00", accent2: "#00ffaa", border: "#2a3a00" },
  { id: "royal", name: "Royal", bg: "#0a001a", surface: "#14002e", surface2: "#1e0042", text: "#f0e6ff", muted: "#b0a0c0", accent: "#9d4edd", accent2: "#ffd700", border: "#2a1a4a" },
  { id: "terminal", name: "Terminal", bg: "#000000", surface: "#0a0a0a", surface2: "#111111", text: "#00ff00", muted: "#00aa00", accent: "#00ff00", accent2: "#00aa00", border: "#003300" },
  { id: "synthwave", name: "Synthwave", bg: "#12002b", surface: "#1e0040", surface2: "#2a0055", text: "#ffe6ff", muted: "#c0a0d0", accent: "#ff00aa", accent2: "#00e5ff", border: "#3a0060" },
  { id: "emerald", name: "Emerald", bg: "#00140d", surface: "#00261a", surface2: "#003324", text: "#d6ffee", muted: "#80b0a0", accent: "#00e68a", accent2: "#00b36b", border: "#0a4a33" },
  { id: "midnight", name: "Midnight", bg: "#05070f", surface: "#0c1120", surface2: "#141b30", text: "#e0e8ff", muted: "#8f9bb8", accent: "#4d7cff", accent2: "#8b5cf6", border: "#1a2440" },
  { id: "retro", name: "Retro", bg: "#1a1300", surface: "#2a1f00", surface2: "#3a2b00", text: "#fff4cc", muted: "#c0b080", accent: "#ffb000", accent2: "#ff6a00", border: "#4a3a00" }
];

/* ---------- PROVIDERS ---------- */
const PROVIDERS = {
  ollama: {
    label: "Ollama — local models",
    group: "Local",
    shape: "ollama",
    baseUrl: "http://localhost:11434",
    needsKeyField: false,
    keyRequired: false,
    defaultModel: "llama3.2",
    models: ["llama3.2", "qwen2.5", "mistral", "phi4", "gemma2", "deepseek-r1", "llama3.1:8b"],
    hint: "Local and private. Start with `ollama serve`. Works with Direct or Local proxy mode. No key needed."
  },
  openai: {
    label: "OpenAI",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://api.openai.com/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "gpt-4o-mini",
    models: ["gpt-4o-mini", "gpt-4o", "gpt-4.1-mini", "gpt-4.1", "o4-mini"],
    hint: "Use Local proxy mode to avoid browser CORS blocks."
  },
  groq: {
    label: "Groq",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://api.groq.com/openai/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "llama-3.3-70b-versatile",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768"],
    hint: "Fast inference. Use Local proxy mode."
  },
  openrouter: {
    label: "OpenRouter",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://openrouter.ai/api/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "openai/gpt-4o-mini",
    models: ["openai/gpt-4o-mini", "anthropic/claude-3.5-sonnet", "meta-llama/llama-3.3-70b-instruct", "google/gemini-2.0-flash-001"],
    hint: "One key, many models. Use Local proxy mode."
  },
  deepseek: {
    label: "DeepSeek",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://api.deepseek.com/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "deepseek-chat",
    models: ["deepseek-chat", "deepseek-reasoner"],
    hint: "Use Local proxy mode."
  },
  mistral: {
    label: "Mistral AI",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://api.mistral.ai/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "mistral-small-latest",
    models: ["mistral-small-latest", "mistral-large-latest", "open-mistral-nemo"],
    hint: "Use Local proxy mode."
  },
  together: {
    label: "Together AI",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://api.together.xyz/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "meta-llama/Llama-3.3-70B-Instruct-Turbo",
    models: ["meta-llama/Llama-3.3-70B-Instruct-Turbo", "Qwen/Qwen2.5-72B-Instruct-Turbo"],
    hint: "Use Local proxy mode."
  },
  perplexity: {
    label: "Perplexity",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://api.perplexity.ai",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "sonar",
    models: ["sonar", "sonar-pro"],
    hint: "Use Local proxy mode."
  },
  xai: {
    label: "xAI (Grok)",
    group: "OpenAI-compatible",
    shape: "openai",
    baseUrl: "https://api.x.ai/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "grok-2-latest",
    models: ["grok-2-latest", "grok-beta"],
    hint: "Use Local proxy mode."
  },
  anthropic: {
    label: "Anthropic — Claude",
    group: "Native APIs",
    shape: "anthropic",
    baseUrl: "https://api.anthropic.com/v1",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "claude-3-5-sonnet-latest",
    models: ["claude-3-5-sonnet-latest", "claude-3-5-haiku-latest", "claude-3-7-sonnet-latest"],
    hint: "Use Local proxy mode to avoid CORS."
  },
  gemini: {
    label: "Google Gemini",
    group: "Native APIs",
    shape: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    needsKeyField: true,
    keyRequired: true,
    defaultModel: "gemini-2.0-flash",
    models: ["gemini-2.0-flash", "gemini-2.5-flash", "gemini-1.5-pro"],
    hint: "Key is sent as a query parameter. Use Local proxy mode."
  },
  custom: {
    label: "Custom — OpenAI-compatible",
    group: "Custom",
    shape: "openai",
    baseUrl: "",
    needsKeyField: true,
    keyRequired: false,
    defaultModel: "",
    models: [],
    hint: "Point at any OpenAI-compatible endpoint (local or cloud). Key is optional for local servers."
  }
};

/* ---------- DOM ---------- */
const providerSelect = document.getElementById("providerSelect");
const modelInput = document.getElementById("modelInput");
const modelList = document.getElementById("modelList");
const baseUrlInput = document.getElementById("baseUrlInput");
const apiKeyInput = document.getElementById("apiKeyInput");
const apiKeyWrap = document.getElementById("apiKeyWrap");
const proxyModeSelect = document.getElementById("proxyMode");
const proxyCustomInput = document.getElementById("proxyCustom");
const proxyCustomWrap = document.getElementById("proxyCustomWrap");
const providerHint = document.getElementById("providerHint");
const docText = document.getElementById("docText");
const charCount = document.getElementById("charCount");
const analyzeBtn = document.getElementById("analyzeBtn");
const refreshModelsBtn = document.getElementById("refreshModelsBtn");
const statusEl = document.getElementById("status");
const emptyState = document.getElementById("emptyState");
const results = document.getElementById("results");
const scoreRing = document.getElementById("scoreRing");
const scoreNum = document.getElementById("scoreNum");
const riskLevelText = document.getElementById("riskLevelText");
const summaryText = document.getElementById("summaryText");
const riskBadge = document.getElementById("riskBadge");
const findingsList = document.getElementById("findingsList");
const rawJson = document.getElementById("rawJson");
const rawToggleBtn = document.getElementById("rawToggleBtn");
const howBtn = document.getElementById("howBtn");
const themeBtn = document.getElementById("themeBtn");
const howModal = document.getElementById("howModal");
const themeModal = document.getElementById("themeModal");
const themeGrid = document.getElementById("themeGrid");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");
const fileInput = document.getElementById("fileInput");

/* ---------- CATEGORY META ---------- */
const CATEGORY_META = {
  data_resale: { label: "Data resale & sharing", icon: "💾" },
  arbitration: { label: "Forced arbitration", icon: "⚖️" },
  auto_renewal: { label: "Auto-renewal trap", icon: "🔄" },
  surveillance: { label: "Surveillance & tracking", icon: "👁️" },
  content_license: { label: "Content license grab", icon: "📸" },
  unilateral_change: { label: "Unilateral changes", icon: "✏️" },
  retention: { label: "Data retention", icon: "🗄️" },
  hidden_fees: { label: "Hidden fees", icon: "💸" },
  other: { label: "Other", icon: "🔎" }
};

const SEV_RANK = { high: 3, medium: 2, low: 1 };

/* ---------- SAMPLE ---------- */
const SAMPLE_TEXT = `ACME CLOUD SERVICES — TERMS OF SERVICE

Last updated: January 2025

1. Acceptance. By creating an account or using ACME Cloud Services, you agree to these Terms. If you do not agree, do not use the service.

2. Data Sharing. We may sell, rent, or share your personal information with third-party advertisers, marketing partners, and data brokers. This includes your name, email address, device identifiers, approximate location, and usage patterns.

3. Arbitration. Any dispute arising from these Terms or your use of the service shall be resolved by binding arbitration on an individual basis. You waive your right to participate in a class action lawsuit or class-wide arbitration.

4. Auto-Renewal. Paid subscriptions automatically renew at the then-current rate unless you cancel at least thirty (30) days before the renewal date. Cancellation requests submitted after that deadline will be processed at the end of the following billing cycle.

5. Content License. You grant ACME a perpetual, irrevocable, worldwide, royalty-free license to use, reproduce, modify, distribute, and display any content you upload or post, including for advertising and product development.

6. Changes. We may modify these Terms at any time in our sole discretion. Your continued use of the service after changes are posted constitutes acceptance of the revised Terms.

7. Retention. We retain your personal data indefinitely unless you request deletion. We may deny deletion requests where we believe retention is necessary for legitimate business interests.

8. Tracking. We track your location, device identifiers, and browsing behavior using cookies, pixels, and similar technologies, including across third-party websites and apps.

9. Fees. Fees may change without prior notice. You are responsible for all charges incurred under your account.`;

/* ---------- THEME ---------- */
function applyTheme(id) {
  const t = THEMES.find((x) => x.id === id) || THEMES[0];
  const root = document.documentElement;
  root.dataset.theme = t.id;
  const map = {
    "--bg": t.bg,
    "--surface": t.surface,
    "--surface2": t.surface2,
    "--text": t.text,
    "--muted": t.muted,
    "--accent": t.accent,
    "--accent2": t.accent2,
    "--border": t.border
  };
  Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, v));
  try { localStorage.setItem("tos-theme", t.id); } catch (_) {}
}

function renderThemeSwatches() {
  themeGrid.innerHTML = THEMES.map((t) => `
    <button class="theme-swatch" type="button" data-theme-id="${t.id}">
      <div class="swatch-colors" style="background: linear-gradient(135deg, ${t.accent}, ${t.accent2});"></div>
      <strong>${t.name}</strong>
      <div class="swatch-dots">
        <span style="background:${t.bg}"></span>
        <span style="background:${t.surface}"></span>
        <span style="background:${t.accent}"></span>
        <span style="background:${t.accent2}"></span>
      </div>
    </button>
  `).join("");

  themeGrid.querySelectorAll(".theme-swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themeId);
      closeModal(themeModal);
    });
  });
}

/* ---------- MODALS ---------- */
function openModal(el) { el.classList.remove("hidden"); }
function closeModal(el) { el.classList.add("hidden"); }

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.close;
    const el = document.getElementById(id);
    if (el) closeModal(el);
  });
});

[howModal, themeModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal(howModal);
    closeModal(themeModal);
  }
});

/* ---------- SERVER / PROXY INFO ---------- */
const serverInfo = { served: false, proxy: false };

async function initServerInfo() {
  serverInfo.served = location.protocol === "http:" || location.protocol === "https:";
  if (!serverInfo.served) return;
  try {
    const r = await fetch("/health");
    serverInfo.proxy = r.ok;
  } catch (_) {
    serverInfo.proxy = false;
  }
}

function refreshHint() {
  const cfg = PROVIDERS[providerSelect.value] || PROVIDERS.ollama;
  let h = cfg.hint || "";
  if (serverInfo.served) {
    h += serverInfo.proxy
      ? " · Local proxy ready (recommended for cloud providers)."
      : " · Local server detected but /health did not respond.";
  } else {
    h += " · Opened from file:// — local proxy unavailable. Serve via server.py.";
  }
  providerHint.textContent = h;
}

/* ---------- PROVIDER UI ---------- */
function buildProviderOptions() {
  const groups = {};
  Object.entries(PROVIDERS).forEach(([id, cfg]) => {
    (groups[cfg.group] = groups[cfg.group] || []).push([id, cfg]);
  });

  providerSelect.innerHTML = Object.entries(groups).map(([group, items]) => `
    <optgroup label="${group}">
      ${items.map(([id, cfg]) => `<option value="${id}">${cfg.label}</option>`).join("")}
    </optgroup>
  `).join("");
}

function applyProvider(id) {
  const cfg = PROVIDERS[id] || PROVIDERS.ollama;
  baseUrlInput.value = cfg.baseUrl || "";
  modelInput.value = cfg.defaultModel || "";
  apiKeyInput.value = "";
  apiKeyInput.placeholder = cfg.keyRequired ? "sk-…" : "optional";
  apiKeyWrap.classList.toggle("hidden", !cfg.needsKeyField);
  modelList.innerHTML = (cfg.models || []).map((m) => `<option value="${m}"></option>`).join("");
  refreshHint();
  try { localStorage.setItem("tos-provider", id); } catch (_) {}
}

providerSelect.addEventListener("change", () => {
  applyProvider(providerSelect.value);
  statusEl.textContent = "";
  statusEl.className = "status";
});

/* ---------- PROXY MODE ---------- */
function updateProxyUI() {
  proxyCustomWrap.classList.toggle("hidden", proxyModeSelect.value !== "custom");
}

proxyModeSelect.addEventListener("change", () => {
  updateProxyUI();
  try { localStorage.setItem("tos-proxy-mode", proxyModeSelect.value); } catch (_) {}
});

function buildRequestUrl(rawUrl) {
  const mode = proxyModeSelect.value;

  if (mode === "direct") return rawUrl;

  if (mode === "local") {
    if (location.protocol === "file:") {
      throw new Error(
        "Local proxy requires the app to be served by server.py. Open http://localhost:8000 instead of the file directly."
      );
    }
    return `${location.origin}/proxy?target=${encodeURIComponent(rawUrl)}`;
  }

  if (mode === "custom") {
    const prefix = proxyCustomInput.value.trim();
    if (!prefix) throw new Error("Custom proxy prefix is empty.");
    if (prefix.includes("{url}")) {
      return prefix.replace("{url}", encodeURIComponent(rawUrl));
    }
    return prefix.replace(/\/+$/, "") + "/" + rawUrl;
  }

  return rawUrl;
}

/* ---------- HELPERS ---------- */
function setStatus(msg, type) {
  statusEl.textContent = msg;
  statusEl.className = "status" + (type ? " " + type : "");
}

function setLoading(on) {
  analyzeBtn.disabled = on;
  analyzeBtn.innerHTML = on
    ? '<span class="spinner"></span> Decoding…'
    : "🔍 Decode this document";
}

function updateCharCount() {
  const n = docText.value.length;
  charCount.textContent = n.toLocaleString() + " chars";
  charCount.title = n > 24000 ? "Only the first 24,000 characters will be sent to the model." : "";
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function levelFromScore(s) {
  return s <= 30 ? "low" : s <= 60 ? "medium" : s <= 85 ? "high" : "critical";
}

function getBase(cfg) {
  let raw = baseUrlInput.value.trim().replace(/\/+$/, "");
  if (!raw) raw = (cfg.baseUrl || "").replace(/\/+$/, "");
  return raw;
}

async function fetchWithTimeout(url, options, ms = 120000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err && err.name === "AbortError") {
      throw new Error("Request timed out after 120 seconds. The model may be overloaded or the document is too long.");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- PROMPT ---------- */
const SYSTEM_PROMPT = `You are a consumer-protection analyst who reads Terms of Service and Privacy Policies. You do not give legal advice. You find clauses that affect the user's money, privacy, and legal rights.

Return ONLY valid JSON. No markdown fences. No commentary. Schema:
{
  "risk_score": 0-100,
  "risk_level": "low" | "medium" | "high" | "critical",
  "summary": "2-3 plain-English sentences.",
  "findings": [
    {
      "category": "data_resale" | "arbitration" | "auto_renewal" | "surveillance" | "content_license" | "unilateral_change" | "retention" | "hidden_fees" | "other",
      "severity": "low" | "medium" | "high",
      "quote": "exact short quote from the document (max 30 words) or null",
      "plain_english": "what this means for the user",
      "verdict": "Should I care? One sentence."
    }
  ]
}

Scoring: 0-30 low, 31-60 medium, 61-85 high, 86-100 critical.
Prioritize: data resale/sharing, forced arbitration/class-action waivers, auto-renewal traps, surveillance/tracking, broad content licenses, unilateral changes, indefinite retention, hidden fees.
Only quote text that actually appears. If a clause is absent, do not invent a quote. It is fine to return fewer findings.`;

function buildUserPrompt(text) {
  const trimmed = text.length > 24000
    ? text.slice(0, 24000) + "\n\n[TRUNCATED: document exceeded 24,000 characters]"
    : text;
  return `Analyze the following document and return the JSON described in the system message.\n\n<<<DOCUMENT\n${trimmed}\nDOCUMENT>>>`;
}

/* ---------- PROVIDER CALLS ---------- */
async function callOllama(base, model, messages, resolve) {
  const url = resolve(`${base}/api/chat`);
  const res = await fetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      messages,
      stream: false,
      format: "json",
      options: { temperature: 0.2 }
    })
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Ollama HTTP ${res.status}: ${t.slice(0, 300)}`);
  }
  const data = await res.json();
  return data?.message?.content ?? data?.response ?? "";
}

async function callOpenAI(base, apiKey, model, messages, resolve) {
  const url = resolve(`${base}/chat/completions`);
  const headers = { "Content-Type": "application/json" };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const res = await fetchWithTimeout(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ model, messages, temperature: 0.2 })
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Provider HTTP ${res.status}: ${t.slice(0, 400)}`);
  }
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? "";
}

async function callAnthropic(base, apiKey, model, system, user, resolve) {
  const url = resolve(`${base}/messages`);
  const res = await fetchWithTimeout(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model,
      max_tokens: 2500,
      system,
      messages: [{ role: "user", content: user }],
      temperature: 0.2
    })
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Anthropic HTTP ${res.status}: ${t.slice(0, 400)}`);
  }
  const data = await res.json();
  return (data?.content || []).map((c) => c.text || "").join("");
}

async function callGemini(base, apiKey, model, system, user, resolve) {
  const logical = `${base}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const url = resolve(logical);
  const res = await fetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    })
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Gemini HTTP ${res.status}: ${t.slice(0, 400)}`);
  }
  const data = await res.json();
  return (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
}

async function callProvider({ cfg, system, user, model, base, apiKey, resolve }) {
  if (cfg.shape === "ollama") {
    return callOllama(base, model, [{ role: "user", content: `${system}\n\n${user}` }], resolve);
  }
  if (cfg.shape === "openai") {
    return callOpenAI(base, apiKey, model, [{ role: "user", content: `${system}\n\n${user}` }], resolve);
  }
  if (cfg.shape === "anthropic") {
    return callAnthropic(base, apiKey, model, system, user, resolve);
  }
  if (cfg.shape === "gemini") {
    return callGemini(base, apiKey, model, system, user, resolve);
  }
  throw new Error("Unsupported provider shape: " + cfg.shape);
}

/* ---------- JSON PARSING ---------- */
function findJsonObject(s) {
  const start = s.indexOf("{");
  if (start < 0) return null;

  let depth = 0;
  let inStr = false;
  let esc = false;

  for (let i = start; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
    } else {
      if (ch === '"') inStr = true;
      else if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) return s.slice(start, i + 1);
      }
    }
  }
  return null;
}

function extractJson(raw) {
  let s = String(raw).trim();
  s = s.replace(/^```(?:json)?\s*/i, "").replace(/```$/i, "").trim();
  const objStr = findJsonObject(s) || s;
  const cleaned = objStr.replace(/,\s*([}\]])/g, "$1");
  return JSON.parse(cleaned);
}

/* ---------- HEURISTIC FALLBACK ---------- */
function heuristicAnalyze(text) {
  const lower = text.toLowerCase();
  let score = 5;
  const findings = [];

  const defs = [
    {
      category: "arbitration", severity: "high", weight: 20, quoteLen: 160,
      re: /arbitration|class[- ]action|waiv(?:e|er).{0,30}jury|binding dispute/gi,
      plain: "You may be forced into private arbitration and cannot join a class-action lawsuit.",
      verdict: "Yes — this can strip your ability to sue or join a group lawsuit."
    },
    {
      category: "data_resale", severity: "high", weight: 18, quoteLen: 160,
      re: /sell.{0,40}(personal|data)|resell|share.{0,40}(personal|third[- ]party)|third[- ]party.{0,40}(advertis|market|broker)|data broker/gi,
      plain: "Your personal data may be sold or shared with advertisers and data brokers.",
      verdict: "Yes — your data can become someone else's product."
    },
    {
      category: "auto_renewal", severity: "high", weight: 16, quoteLen: 160,
      re: /auto[- ]?renew|automatically renew|recurring.{0,30}(charge|billing)|subscription.{0,40}(renew|automatically)/gi,
      plain: "The subscription renews automatically and can be hard to cancel in time.",
      verdict: "Yes — mark your calendar or you may pay again."
    },
    {
      category: "content_license", severity: "high", weight: 16, quoteLen: 160,
      re: /perpetual|irrevocable|royalty[- ]free|license.{0,40}(content|submission)|own.{0,40}(content|submission)/gi,
      plain: "You give the company a very broad, long-lasting license to your content.",
      verdict: "Yes — they can keep using what you post."
    },
    {
      category: "surveillance", severity: "medium", weight: 11, quoteLen: 160,
      re: /track(?:ing)?|monitor|location data|biometric|cookie|pixel|device identifier/gi,
      plain: "The service tracks your behavior, device, or location.",
      verdict: "Probably — assume you are being profiled."
    },
    {
      category: "unilateral_change", severity: "medium", weight: 10, quoteLen: 160,
      re: /modify.{0,30}(terms|agreement)|change.{0,30}(terms|agreement)|sole discretion|continued use.{0,30}(accept|agree)/gi,
      plain: "The company can change the rules without asking you.",
      verdict: "Yes — the terms you agreed to may not be the terms you get."
    },
    {
      category: "retention", severity: "medium", weight: 10, quoteLen: 160,
      re: /retain.{0,50}(indefinitely|as long)|indefinite retention|delete.{0,30}account|data retention/gi,
      plain: "Your data may be kept for a long time or indefinitely.",
      verdict: "Maybe — check whether you can really delete it."
    },
    {
      category: "hidden_fees", severity: "medium", weight: 8, quoteLen: 140,
      re: /hidden fee|price change|may change.{0,30}(fee|price)|billing.{0,30}(fee|charge)/gi,
      plain: "Fees or prices can change, possibly without much notice.",
      verdict: "Maybe — watch your bill."
    }
  ];

  for (const d of defs) {
    const matches = [...lower.matchAll(d.re)];
    if (matches.length) {
      score += d.weight * Math.min(2, matches.length);
      const idx = matches[0].index ?? 0;
      const start = Math.max(0, idx - 80);
      const end = Math.min(text.length, idx + d.quoteLen);
      let quote = text.slice(start, end).replace(/\s+/g, " ").trim();
      if (quote.length > 180) quote = quote.slice(0, 177) + "…";
      findings.push({
        category: d.category,
        severity: d.severity,
        quote,
        plain_english: d.plain,
        verdict: d.verdict
      });
    }
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  const level = levelFromScore(score);
  const summary = findings.length
    ? `Local keyword scan found ${findings.length} potential issue(s). Review each highlighted clause.`
    : "Local keyword scan found no obvious predatory patterns.";

  return { risk_score: score, risk_level: level, summary, findings, raw: null };
}

/* ---------- NORMALIZE ---------- */
function normalizeAnalysis(obj, raw, fallbackText) {
  const scoreRaw = Number(obj.risk_score);
  const score = Number.isFinite(scoreRaw)
    ? Math.max(0, Math.min(100, Math.round(scoreRaw)))
    : heuristicAnalyze(fallbackText).risk_score;

  const levelRaw = String(obj.risk_level || "").toLowerCase();
  const level = ["low", "medium", "high", "critical"].includes(levelRaw)
    ? levelRaw
    : levelFromScore(score);

  let findings = Array.isArray(obj.findings) ? obj.findings : [];
  findings = findings
    .filter((f) => f && typeof f === "object")
    .map((f) => {
      let cat = String(f.category || "other").toLowerCase().replace(/[^a-z_]/g, "_");
      if (!CATEGORY_META[cat]) cat = "other";

      let sev = String(f.severity || "medium").toLowerCase();
      if (!["low", "medium", "high"].includes(sev)) sev = "medium";

      return {
        category: cat,
        severity: sev,
        quote: f.quote ? String(f.quote).replace(/\s+/g, " ").trim() : null,
        plain_english: String(f.plain_english || f.plainEnglish || "").trim(),
        verdict: String(f.verdict || "").trim()
      };
    });

  if (!findings.length) {
    const h = heuristicAnalyze(fallbackText);
    findings = h.findings;
  }

  if (!findings.length) {
    findings.push({
      category: "other",
      severity: "low",
      quote: null,
      plain_english: "No obvious predatory clauses were detected. Still read the document before accepting.",
      verdict: "Probably fine, but stay alert."
    });
  }

  findings.sort((a, b) => (SEV_RANK[b.severity] || 0) - (SEV_RANK[a.severity] || 0));

  return {
    risk_score: score,
    risk_level: level,
    summary: String(obj.summary || "").trim() || "No summary returned.",
    findings,
    raw
  };
}

function parseAnalysis(raw, text) {
  const obj = extractJson(raw);
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error("Model did not return a JSON object.");
  }
  return normalizeAnalysis(obj, raw, text);
}

/* ---------- RENDER ---------- */
function findingCard(f) {
  const meta = CATEGORY_META[f.category] || CATEGORY_META.other;
  const sev = ["high", "medium", "low"].includes(f.severity) ? f.severity : "medium";
  const quote = f.quote
    ? `<blockquote>“${escapeHtml(f.quote)}”</blockquote>`
    : `<div class="no-quote">No exact quote returned — the clause may be missing or the model didn't find one.</div>`;

  return `
    <article class="finding severity-${sev}">
      <div class="finding-top">
        <span class="cat-icon" aria-hidden="true">${meta.icon}</span>
        <span class="cat-label">${meta.label}</span>
        <span class="sev-pill sev-${sev}">${sev.toUpperCase()}</span>
      </div>
      ${quote}
      <p class="plain">${escapeHtml(f.plain_english || "No explanation returned.")}</p>
      ${f.verdict ? `<p class="verdict"><strong>Should I care?</strong> ${escapeHtml(f.verdict)}</p>` : ""}
    </article>
  `;
}

function renderResults(a, raw) {
  const score = a.risk_score;
  const level = a.risk_level;
  const color = {
    low: "#00e68a",
    medium: "#ffb020",
    high: "#ff7b00",
    critical: "#ff3b3b"
  }[level] || "var(--accent)";

  scoreRing.style.setProperty("--score", score);
  scoreRing.style.setProperty("--score-color", color);
  scoreNum.textContent = score;

  riskLevelText.textContent = level.toUpperCase() + " RISK";
  riskLevelText.style.color = color;
  summaryText.textContent = a.summary;

  riskBadge.textContent = level.toUpperCase();
  riskBadge.className = "risk-badge " + level;

  const findings = a.findings || [];
  findingsList.innerHTML = findings.length
    ? findings.map(findingCard).join("")
    : `<div class="no-findings">No findings returned. Treat that as a prompt to read the document yourself.</div>`;

  rawJson.textContent = raw || JSON.stringify(a, null, 2);
  rawJson.classList.add("hidden");
  rawToggleBtn.textContent = "View raw JSON";

  emptyState.classList.add("hidden");
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- ANALYZE ---------- */
async function analyze() {
  const text = docText.value.trim();

  if (text.length < 60) {
    setStatus("Paste at least 60 characters of a policy or terms document.", "error");
    return;
  }

  const providerId = providerSelect.value;
  const cfg = PROVIDERS[providerId];
  const model = modelInput.value.trim();
  const apiKey = apiKeyInput.value.trim();
  const base = getBase(cfg);

  if (!base) {
    setStatus("Base URL is required. Enter your provider's API base URL.", "error");
    return;
  }
  if (!model) {
    setStatus("Enter a model name.", "error");
    return;
  }
  if (cfg.keyRequired && !apiKey) {
    setStatus("This provider requires an API key.", "error");
    return;
  }

  setLoading(true);
  setStatus(`Sending ${text.length.toLocaleString()} chars to ${cfg.label} · ${model}…`, "info");
  emptyState.classList.add("hidden");

  try {
    const system = SYSTEM_PROMPT;
    const user = buildUserPrompt(text);
    const resolve = buildRequestUrl;

    const raw = await callProvider({ cfg, system, user, model, base, apiKey, resolve });

    if (!raw || !raw.trim()) {
      throw new Error("The model returned an empty response.");
    }

    let parsed;
    try {
      parsed = parseAnalysis(raw, text);
    } catch (parseErr) {
      const fallback = heuristicAnalyze(text);
      fallback.summary =
        "The model response could not be parsed as JSON. A local keyword heuristic was used instead. Raw output is shown below.";
      fallback.raw = raw;
      renderResults(fallback, raw);
      setStatus(
        "AI response was not valid JSON — showing heuristic fallback. Raw output is available.",
        "warn"
      );
      return;
    }

    renderResults(parsed, raw);
    setStatus(`Done. Risk score ${parsed.risk_score}/100 (${parsed.risk_level}).`, "success");
  } catch (err) {
    let msg = err && err.message ? err.message : String(err);

    if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
      msg +=
        " — likely CORS or the server is not running. Try Proxy mode = Local proxy, and confirm `python3 server/server.py` is running.";
    }

    setStatus(msg, "error");

    if (results.classList.contains("hidden")) {
      emptyState.classList.remove("hidden");
    }
  } finally {
    setLoading(false);
  }
}

/* ---------- MODEL REFRESH ---------- */
async function refreshModels() {
  const cfg = PROVIDERS[providerSelect.value];
  const base = getBase(cfg);

  if (!base) {
    setStatus("Base URL is required before listing models.", "error");
    return;
  }

  setStatus("Trying to list models…", "info");

  try {
    let names = [];

    if (cfg.shape === "ollama") {
      const url = buildRequestUrl(`${base}/api/tags`);
      const res = await fetchWithTimeout(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      names = (data.models || []).map((m) => m.name).filter(Boolean);
    } else if (cfg.shape === "openai") {
      const url = buildRequestUrl(`${base}/models`);
      const headers = {};
      const key = apiKeyInput.value.trim();
      if (key) headers.Authorization = `Bearer ${key}`;
      const res = await fetchWithTimeout(url, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      names = (data.data || []).map((m) => m.id).filter(Boolean);
    } else {
      names = cfg.models || [];
    }

    if (!names.length) {
      setStatus("No models returned. You can still type a model name manually.", "warn");
      return;
    }

    modelList.innerHTML = names.map((m) => `<option value="${m}"></option>`).join("");
    if (!modelInput.value.trim()) modelInput.value = names[0];

    setStatus(`Found ${names.length} model(s). Click the model field to pick one.`, "success");
  } catch (err) {
    let msg = err && err.message ? err.message : String(err);
    if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
      msg += " — likely CORS. Use Proxy mode = Local proxy or enter the model name manually.";
    }
    setStatus("Could not list models: " + msg, "warn");
  }
}

/* ---------- EVENTS ---------- */
analyzeBtn.addEventListener("click", analyze);
refreshModelsBtn.addEventListener("click", refreshModels);

docText.addEventListener("input", updateCharCount);

sampleBtn.addEventListener("click", () => {
  docText.value = SAMPLE_TEXT;
  updateCharCount();
  setStatus("Sample policy loaded. Hit Decode.", "info");
});

clearBtn.addEventListener("click", () => {
  docText.value = "";
  updateCharCount();
  results.classList.add("hidden");
  emptyState.classList.remove("hidden");
  riskBadge.classList.add("hidden");
  setStatus("");
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    docText.value = String(reader.result || "");
    updateCharCount();
    setStatus(`Loaded ${file.name}.`, "info");
  };
  reader.onerror = () => setStatus("Could not read that file.", "error");
  reader.readAsText(file);
  e.target.value = "";
});

rawToggleBtn.addEventListener("click", () => {
  const hidden = rawJson.classList.toggle("hidden");
  rawToggleBtn.textContent = hidden ? "View raw JSON" : "Hide raw JSON";
});

howBtn.addEventListener("click", () => openModal(howModal));
themeBtn.addEventListener("click", () => openModal(themeModal));

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    analyze();
  }
});

/* ---------- INIT ---------- */
buildProviderOptions();
renderThemeSwatches();

let savedTheme = "cyberpunk";
let savedProvider = "ollama";
let savedProxyMode = "direct";

try {
  savedTheme = localStorage.getItem("tos-theme") || savedTheme;
  savedProvider = localStorage.getItem("tos-provider") || savedProvider;
  savedProxyMode = localStorage.getItem("tos-proxy-mode") || savedProxyMode;
} catch (_) {}

applyTheme(savedTheme);
if (PROVIDERS[savedProvider]) {
  providerSelect.value = savedProvider;
}
applyProvider(providerSelect.value);

// Default to local proxy when served over http(s), since that's the point of server.py
if (location.protocol === "http:" || location.protocol === "https:") {
  proxyModeSelect.value = "local";
} else {
  proxyModeSelect.value = savedProxyMode;
}
updateProxyUI();

updateCharCount();
initServerInfo().then(refreshHint);