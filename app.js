(() => {
  const I18N = {
    en: {
      "nav.work": "Work", "nav.clients": "Clients",
      "cl.title": "Real systems in production", "cl.sub": "Client work. The code is private; here is my part and how I approached it.",
      "st.off": "Away from the keyboard", "st.offv": "Dota 2 and its mechanics · football stats (yes, penalties) · reading Sōseki · two cats, Tom and Misty · by the sea in Huanchaco.", "nav.exp": "Experience", "nav.about": "About", "nav.contact": "Contact",
      "hero.status": "Available · remote only · Huanchaco, Peru",
      "hero.lead": "10+ years building backends that move money: investment funds, tax payments, e-invoicing and core banking.",
      "hero.c1": "10+ years in production", "hero.c4": "Fintech · GovTech",
      "hero.cta1": "See projects ↓", "hero.cta2": "Get in touch",
      "m.years": "years of experience", "m.companies": "companies · fintech, government, banking",
      "m.repos": "open-source projects with tests & CI", "m.k8s": "microservices in production on GCP",
      "work.title": "Selected projects",
      "work.sub": "Open source inspired by real problems I solved in fintech and the public sector. Every repo ships with tests, CI and documented design decisions.",
      "f.all": "All", "f.platform": "Platform · DevOps",
      "exp.title": "Where I've built",
      "about.title": "An engineer who thinks about the business",
      "about.p1": "I'm a Computer Systems Engineer (UPN). I started by leading the core-system migration of a credit union and its regulatory reporting; today I design microservices for digital financial products running on Kubernetes in Google Cloud.",
      "about.p2": "Along the way I built APIs for Peru's tax authority (SPOT payments, CQRS electronic registers, Kafka), government audit systems and data pipelines for contact centers. I like clean, measurable code that is easy to operate at 3 a.m.",
      "pr.1t": "Correctness first.", "pr.1": "Money is never a <code>double</code>. Idempotency, locking and ledgers that always balance.",
      "pr.2t": "Operable by design.", "pr.2": "Structured logs, metrics and probes from day one.",
      "pr.3t": "Visible quality.", "pr.3": "Tests, SonarQube and CI in every repo.",
      "st.data": "Data", "st.quality": "Quality & Observability", "st.domain": "Domain",
      "st.domainv": "Investment funds · Lending · Payments · Peruvian e-invoicing (UBL 2.1) · Banking regulation",
      "contact.title": "Shall we build something solid?",
      "contact.sub": "Open to fully remote Backend / Senior Java roles. Based in Huanchaco, Trujillo, Peru (UTC-5). I reply fast."
    }
  };
  const L = {
    es: { problem: "Problema", decisions: "Decisiones clave", result: "Resultado", code: "Código en GitHub", readme: "Leer caso completo" },
    en: { problem: "Problem", decisions: "Key decisions", result: "Result", code: "Code on GitHub", readme: "Read the full case" }
  };

  const originals = new Map();
  document.querySelectorAll("[data-i18n]").forEach(el => originals.set(el, el.innerHTML));

  let lang = "es";
  try { lang = localStorage.getItem("lang") || (navigator.language || "es").slice(0, 2); } catch (_) {}
  if (!["es", "en"].includes(lang)) lang = "es";

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = v => (v && typeof v === "object" ? v[lang] : v) || "";
  const tags = list => `<ul class="tags">${list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function render() {
    const P = window.PROJECTS, l = L[lang];
    let n = 0;
    document.getElementById("featured").innerHTML = P.filter(p => p.featured).map(p => {
      n++;
      return `<article class="case reveal" data-cat="${p.cat.join(" ")}">
        <div class="case-main">
          <span class="case-meta">${String(n).padStart(2, "0")} / ${esc(t(p.meta))}</span>
          <h3>${esc(p.repo)}</h3>
          <p class="pitch">${esc(t(p.pitch))}</p>
          <h4>${l.problem}</h4><p>${esc(t(p.problem))}</p>
          <h4>${l.result}</h4><p>${esc(t(p.result))}</p>
          ${tags(p.tags)}
          <div class="links"><a href="${GH}${p.repo}" target="_blank" rel="noopener">${l.code} ↗</a><a href="${GH}${p.repo}#readme" target="_blank" rel="noopener">${l.readme} ↗</a></div>
        </div>
        <div class="case-side"><h4 style="margin-top:0">${l.decisions}</h4>
          <ol class="decisions">${t(p.decisions).map(d => `<li><span>${esc(d)}</span></li>`).join("")}</ol>
        </div>
      </article>`;
    }).join("");

    document.getElementById("projects").innerHTML = P.filter(p => !p.featured).map(p => {
      n++;
      return `<article class="card reveal" data-cat="${p.cat.join(" ")}">
        <span class="num">${String(n).padStart(2, "0")}</span>
        <h3>${esc(p.repo)}</h3>
        <p>${esc(t(p.pitch))}</p>
        <p class="result">${esc(t(p.result))}</p>
        ${tags(p.tags)}
        <div class="links"><a href="${GH}${p.repo}" target="_blank" rel="noopener">${l.code} ↗</a></div>
      </article>`;
    }).join("");

    document.getElementById("clientcases").innerHTML = window.CLIENTS.map(c => `
      <article class="client reveal">
        <div class="client-top"><span class="who">${esc(t(c.who))}</span><h3>${esc(t(c.name))}</h3><p class="role">${esc(t(c.role))}</p></div>
        <ol class="flow">${c.flow.map(f => `<li>${esc(f)}</li>`).join("")}</ol>
        <ul class="pts">${t(c.pts).map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        ${tags(c.tags)}
      </article>`).join("");

    document.getElementById("timeline").innerHTML = window.EXPERIENCE.map(e => `
      <li class="reveal">
        <div class="tl-head"><h3>${esc(t(e.role))}</h3><span class="co">@ ${esc(e.company)}</span><span class="tl-date">${esc(t(e.date))}</span></div>
        <ul>${t(e.bullets).map(b => `<li>${esc(b)}</li>`).join("")}</ul>
      </li>`).join("");

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === "en" && I18N.en[k] ? I18N.en[k] : originals.get(el);
    });
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    applyFilter(currentFilter);
    observe();
  }

  let currentFilter = "all";
  function applyFilter(f) {
    currentFilter = f;
    document.querySelectorAll(".filters button").forEach(b => b.classList.toggle("on", b.dataset.filter === f));
    document.querySelectorAll(".case, .card").forEach(el => {
      el.classList.toggle("hide", f !== "all" && !el.dataset.cat.split(" ").includes(f));
    });
  }

  let io;
  function observe() {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    els.forEach(e => io.observe(e));
  }

  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("lang", lang); } catch (_) {}
    render();
  }));
  document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
  document.getElementById("year").textContent = new Date().getFullYear();
  render();
})();
