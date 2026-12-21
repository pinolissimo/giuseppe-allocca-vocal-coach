"use strict";
document.getElementById("year").textContent = new Date().getFullYear();
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const nome = String(d.get("nome") || "").trim();
  const email = String(d.get("email") || "").trim();
  if (!nome || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    document.getElementById("form-note").textContent = "Controlla nome ed email: servono per poterti rispondere.";
    return;
  }
  const body = `Nome: ${nome}\nEmail: ${email}\nObiettivo: ${d.get("obiettivo")}\n\n${d.get("messaggio") || ""}`;
  location.href = `mailto:info@visualdesignstudio.es?subject=${encodeURIComponent("Call conoscitiva vocal coaching — " + nome)}&body=${encodeURIComponent(body)}`;
});
let deferred;
const installBtn = document.getElementById("install-btn");
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; installBtn.hidden = false; });
installBtn.addEventListener("click", async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; installBtn.hidden = true; });
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
// VDS pattern: UI differita al primo segnale di interazione/idle
const loadDeferred=()=>{document.body.classList.add("vds-ready")};
("requestIdleCallback" in window)?requestIdleCallback(loadDeferred,{timeout:2000}):setTimeout(loadDeferred,800);
