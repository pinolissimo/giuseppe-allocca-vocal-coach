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
  for (let i = 0; i < 44; i++) {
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
}, { threshold: 0.01, rootMargin: "0px 0px 18% 0px" });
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
    glow.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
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

/* Form WhatsApp/email con validazione accessibile */
const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");
function setError(input, errId, bad) {
  input.setAttribute("aria-invalid", bad ? "true" : "false");
  const err = document.getElementById(errId);
  if (err) err.hidden = !bad;
  return !bad;
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const channel = e.submitter?.dataset.channel || "email";
  const d = new FormData(form);
  const nome = String(d.get("nome") || "").trim();
  const email = String(d.get("email") || "").trim();
  const okNome = setError(form.elements.nome, "err-nome", !nome);
  const emailBad = channel === "email" ? !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) : (email !== "" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
  const okEmail = setError(form.elements.email, "err-email", emailBad);
  const okCons = setError(form.elements.consenso, "err-consenso", !form.elements.consenso.checked);
  if (!okNome || !okEmail || !okCons) {
    note.textContent = "Controlla i campi evidenziati: servono per poterti rispondere.";
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  const body = `Ciao Giuseppe, sono ${nome}.\nVorrei la call conoscitiva gratuita.\nObiettivo: ${d.get("obiettivo")}\nOrario preferito: ${d.get("orario")}\nEmail: ${email || "-"}\nTelefono/WhatsApp: ${d.get("telefono") || "-"}\n\n${d.get("messaggio") || ""}`;
  if (channel === "whatsapp") {
    note.textContent = "Perfetto, " + nome.split(" ")[0] + ": apro WhatsApp già compilato. Premi invio e ti rispondo personalmente entro 48 ore.";
    window.open(`https://wa.me/34646457747?text=${encodeURIComponent(body)}`, "_blank", "noopener");
  } else {
    note.textContent = "Perfetto, " + nome.split(" ")[0] + ": apro la tua email già compilata. Premi invio e ti rispondo personalmente entro 48 ore.";
    location.href = `mailto:info@visualdesignstudio.es?subject=${encodeURIComponent("Call conoscitiva vocal coaching — " + nome)}&body=${encodeURIComponent(body)}`;
  }
});
["nome","email","consenso"].forEach((n)=>form.elements[n].addEventListener("input",()=>{
  form.elements[n].removeAttribute("aria-invalid");
  const err=document.getElementById("err-"+n); if(err) err.hidden=true;
}));
/* CTA servizi: preseleziona obiettivo */
document.querySelectorAll("[data-goal]").forEach((a)=>a.addEventListener("click",()=>{
  const sel=form.elements.obiettivo;
  [...sel.options].forEach((o)=>{ if(o.text===a.dataset.goal) sel.value=o.value||o.text; });
}));
/* Menu mobile */
const menuBtn=document.getElementById("menu-btn"), mobileMenu=document.getElementById("mobile-menu");
function setMenu(open){
  menuBtn.setAttribute("aria-expanded",String(open));
  menuBtn.setAttribute("aria-label",open?"Chiudi il menu":"Apri il menu");
  mobileMenu.hidden=!open;
}
menuBtn.addEventListener("click",()=>setMenu(mobileMenu.hidden));
mobileMenu.querySelectorAll("a").forEach((a)=>a.addEventListener("click",()=>setMenu(false)));
addEventListener("keydown",(e)=>{if(e.key==="Escape"&&!mobileMenu.hidden){setMenu(false);menuBtn.focus();}});
/* Nav attiva + sticky CTA nascosta vicino a prenota/footer */
const navLinks=[...document.querySelectorAll(".nav-links a")];
const secIO=new IntersectionObserver((es)=>{
  for(const e of es) if(e.isIntersecting){
    navLinks.forEach((a)=>a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id));
    navLinks.forEach((a)=>{if(a.getAttribute("href")==="#"+e.target.id)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");});
  }
},{rootMargin:"-40% 0px -55% 0px"});
["per-chi","metodo","percorso-6","servizi","chi-sono","faq"].forEach((id)=>{const s=document.getElementById(id);if(s)secIO.observe(s);});
const hideIO=new IntersectionObserver((es)=>{
  for(const e of es) sticky?.classList.toggle("near-end",e.isIntersecting);
},{threshold:0.12});
["prenota"].forEach((id)=>{const s=document.getElementById(id);if(s)hideIO.observe(s);});
const foot=document.querySelector("footer"); if(foot) hideIO.observe(foot);

/* PWA install */
let deferred;
const installBtn = document.getElementById("install-btn");
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; installBtn.hidden = false; });
installBtn.addEventListener("click", async () => {
  if (!deferred) return;
  deferred.prompt(); await deferred.userChoice; deferred = null; installBtn.hidden = true;
});
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

/* Pausa animazioni decorative fuori schermo (TBT/batteria) */
const animIO=new IntersectionObserver((es)=>{
  for(const e of es) document.body.classList.toggle("anim-paused",!e.isIntersecting && e.target.classList.contains("hero"));
},{threshold:0.02});
const heroEl=document.querySelector(".hero"); if(heroEl) animIO.observe(heroEl);

/* Link diretto a una sezione: contenuti subito visibili */
function revealHash(){
  if(!location.hash) return;
  const target=document.querySelector(location.hash);
  target?.querySelectorAll(".reveal").forEach((el)=>el.classList.add("in"));
}
addEventListener("hashchange",revealHash); revealHash();

/* Torna su: appare dopo lo scroll, ritorno morbido */
const toTop=document.getElementById("to-top");
if(toTop){
  const toggleToTop=()=>{const show=scrollY>Math.min(700,innerHeight*.85);toTop.hidden=false;toTop.classList.toggle("show",show);toTop.tabIndex=show?0:-1;toTop.setAttribute("aria-hidden",String(!show));};
  addEventListener("scroll",toggleToTop,{passive:true});toggleToTop();
  toTop.addEventListener("click",()=>scrollTo({top:0,behavior:reduced?"auto":"smooth"}));
}
