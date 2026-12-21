"use strict";
/* VDS Vanilla Engine pattern: vanilla modules, deferred UI, zero dependencies.
   Migliorie 2026: IntersectionObserver reveal, parallax leggero, waveform,
   marquee, tilt/magnetic micro-interazioni, sticky CTA, contatori. */
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.getElementById("year").textContent = new Date().getFullYear();

/* Waveform hero: barre generate, altezze pseudo-organiche */
const wave = document.getElementById("wave");
if (wave) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 72; i++) {
    const bar = document.createElement("i");
    const h = 22 + Math.abs(Math.sin(i * 0.55)) * 68 + (i % 7) * 2;
    bar.style.height = Math.min(h, 100) + "%";
    bar.style.animationDelay = (i % 24) * 0.09 + "s";
    frag.appendChild(bar);
  }
  wave.appendChild(frag);
}
/* Marquee: duplica per loop continuo */
const track = document.getElementById("marquee-track");
if (track) track.innerHTML += track.innerHTML;

/* Scroll reveal */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = reduced ? "0s" : Math.min((i % 4) * 0.08, 0.24) + "s";
  io.observe(el);
});

/* Contatori */
const cio = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    cio.unobserve(e.target);
    const end = Number(e.target.dataset.count), t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / 1200, 1);
      e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    reduced ? (e.target.textContent = end) : requestAnimationFrame(tick);
  }
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));

/* Progress bar + parallax hero + sticky CTA (rAF, passivo) */
const bar = document.getElementById("progress-bar");
const heroImg = document.getElementById("hero-img");
const sticky = document.querySelector(".sticky-cta");
let ticking = false;
const onScroll = () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    if (!reduced && heroImg && scrollY < innerHeight)
      heroImg.style.transform = `scale(1.06) translateY(${scrollY * 0.16}px)`;
    sticky?.classList.toggle("show", scrollY > innerHeight * 0.75);
    ticking = false;
  });
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* Glow che segue il cursore + spotlight sulle tile (solo pointer fine) */
if (matchMedia("(pointer:fine)").matches && !reduced) {
  const glow = document.getElementById("glow");
  addEventListener("pointermove", (e) => {
    glow.style.opacity = "1";
    glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  }, { passive: true });
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.addEventListener("pointermove", (e) => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      tile.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    }, { passive: true });
  });
  /* Tilt leggero sulle card servizi */
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    }, { passive: true });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
  /* Bottoni magnetici hero */
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px,${(e.clientY - r.top - r.height / 2) * 0.22}px)`;
    }, { passive: true });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

/* Form mailto */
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

/* PWA install */
let deferred;
const installBtn = document.getElementById("install-btn");
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; installBtn.hidden = false; });
installBtn.addEventListener("click", async () => {
  if (!deferred) return;
  deferred.prompt(); await deferred.userChoice; deferred = null; installBtn.hidden = true;
});
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
