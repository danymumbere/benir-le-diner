// Application principale Bénir le Dîner
import { PRAYERS, WHATSAPP_TEMPLATES } from "./data.js";
import { generatePrayer, encodePrayerToBase64, decodePrayerFromBase64, buildShareUrl, applyTemplate } from "./prayer.js";
import { formatTime, getRemaining, isRunning, startTimer, stopTimer, resetTimer } from "./timer.js";
import { getFavorites, addFavorite, removeFavorite } from "./storage.js";

let currentPrayer = null;
let currentContext = "all";
let currentTemplate = "mari";

function init() {
  bindNav();
  bindGenerator();
  bindTimer();
  bindShare();
  bindFavorites();
  loadFromUrlIfPresent();
}

function bindNav() {
  document.getElementById("nav-generator").addEventListener("click", () => switchSection("generator"));
  document.getElementById("nav-timer").addEventListener("click", () => switchSection("timer"));
  document.getElementById("nav-share").addEventListener("click", () => switchSection("share"));
  document.getElementById("nav-favorites").addEventListener("click", () => {
    switchSection("favorites");
    renderFavorites();
  });
}

function switchSection(name) {
  document.querySelectorAll(".app-section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.remove("active");
    b.removeAttribute("aria-current");
  });
  document.getElementById(`section-${name}`).classList.add("active");
  const btn = document.getElementById(`nav-${name}`);
  btn.classList.add("active");
  btn.setAttribute("aria-current", "page");
}

function bindGenerator() {
  document.getElementById("btn-generate").addEventListener("click", () => {
    currentContext = document.getElementById("context-select").value;
    currentPrayer = generatePrayer(currentContext);
    document.getElementById("prayer-display").textContent = currentPrayer.text;
    document.getElementById("btn-favorite").textContent = "Ajouter aux favoris";
  });
  document.getElementById("btn-favorite").addEventListener("click", () => {
    if (currentPrayer) {
      addFavorite(currentPrayer);
      document.getElementById("btn-favorite").textContent = "Ajouté aux favoris ✓";
    }
  });
}

function bindTimer() {
  const display = document.getElementById("timer-display");
  const startBtn = document.getElementById("btn-start-timer");
  const resetBtn = document.getElementById("btn-reset-timer");
  display.textContent = formatTime(getRemaining());
  startBtn.addEventListener("click", () => {
    if (isRunning()) return;
    startBtn.textContent = "En cours...";
    startTimer(
      t => display.textContent = t,
      () => { startBtn.textContent = "Terminé ✨"; display.textContent = "00:00"; }
    );
  });
  resetBtn.addEventListener("click", () => {
    display.textContent = resetTimer();
    startBtn.textContent = "Lancer les 3 minutes";
  });
}

function bindShare() {
  const templateSelect = document.getElementById("whatsapp-template-select");
  const preview = document.getElementById("whatsapp-preview");
  const copyBtn = document.getElementById("btn-copy-whatsapp");
  const urlBtn = document.getElementById("btn-generate-url");
  const urlOutput = document.getElementById("share-url-output");

  templateSelect.addEventListener("change", () => {
    currentTemplate = templateSelect.value;
    updatePreview();
  });

  copyBtn.addEventListener("click", () => {
    preview.select();
    document.execCommand("copy");
    copyBtn.textContent = "Copié ! ✓";
    setTimeout(() => copyBtn.textContent = "Copier pour WhatsApp", 2000);
  });

  urlBtn.addEventListener("click", () => {
    if (!currentPrayer) {
      alert("Générez d'abord une prière avant de créer un lien.");
      return;
    }
    urlOutput.value = buildShareUrl(currentPrayer.id, currentContext, currentTemplate);
    urlOutput.select();
  });
  updatePreview();
}

function updatePreview() {
  const preview = document.getElementById("whatsapp-preview");
  const text = currentPrayer ? currentPrayer.text : "Générez une bénédiction pour personnaliser ce message.";
  preview.value = applyTemplate(WHATSAPP_TEMPLATES[currentTemplate], text);
}

function bindFavorites() {
  document.getElementById("favorites-list").addEventListener("click", e => {
    if (e.target.classList.contains("remove-fav")) {
      const id = parseInt(e.target.dataset.id, 10);
      removeFavorite(id);
      renderFavorites();
    }
  });
}

function renderFavorites() {
  const list = document.getElementById("favorites-list");
  const favs = getFavorites();
  if (favs.length === 0) {
    list.innerHTML = `<li class="empty-fav">Aucun favori enregistré pour le moment.</li>`;
    return;
  }
  list.innerHTML = favs.map(f => `
    <li>
      <span>${f.text}</span>
      <button class="remove-fav secondary-btn" data-id="${f.id}" style="width:auto;margin:0;padding:0.5rem 1rem;">Supprimer</button>
    </li>
  `).join("");
}

function loadFromUrlIfPresent() {
  const params = new URLSearchParams(window.location.search);
  const b64 = params.get("b");
  if (!b64) return;
  const data = decodePrayerFromBase64(b64);
  if (data && data.p) {
    const prayer = PRAYERS.find(p => p.id === data.p);
    if (prayer) {
      currentPrayer = prayer;
      currentContext = data.c || "all";
      currentTemplate = data.t || "mari";
      document.getElementById("context-select").value = currentContext;
      document.getElementById("whatsapp-template-select").value = currentTemplate;
      document.getElementById("prayer-display").textContent = prayer.text;
      document.getElementById("btn-favorite").textContent = "Ajouter aux favoris";
      updatePreview();
    }
  }
}

document.addEventListener("DOMContentLoaded", init);