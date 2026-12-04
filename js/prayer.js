// Utilitaires de génération et de manipulation des prières
import { PRAYERS } from "./data.js";

export function getPrayersByContext(context) {
  if (context === "all") return [...PRAYERS];
  return PRAYERS.filter(p => p.context === context);
}

export function generatePrayer(context) {
  const pool = getPrayersByContext(context);
  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

export function encodePrayerToBase64(prayerId, context, template) {
  const payload = JSON.stringify({ p: prayerId, c: context, t: template });
  return btoa(encodeURIComponent(payload).replace(/%([0-9A-F]{2})/g, (m, code) => String.fromCharCode(parseInt(code, 16))));
}

export function decodePrayerFromBase64(b64) {
  try {
    const raw = atob(b64);
    const decoded = decodeURIComponent(raw.split("").map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join(""));
    return JSON.parse(decoded);
  } catch (e) {
    return null;
  }
}

export function buildShareUrl(prayerId, context, template) {
  const encoded = encodePrayerToBase64(prayerId, context, template);
  const base = window.location.origin + window.location.pathname;
  return `${base}?b=${encoded}`;
}

export function applyTemplate(templateText, prayerText) {
  return templateText.replace("{{prayer}}", prayerText);
}