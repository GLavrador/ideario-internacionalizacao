/* =========================================================================
   Projeto de Internacionalização — Ideário Comunicação
   Interações: índice com seção ativa, progresso de leitura, menu móvel,
   animações de entrada, botão de voltar ao topo e ciclo PDCA interativo.
   ========================================================================= */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.remove("no-js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobileQuery = window.matchMedia("(max-width: 960px)");

  var sidebar = document.getElementById("indice-lateral");
  var menuBtn = document.querySelector(".topbar__btn");
  var currentLabel = document.querySelector(".topbar__current");
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  var progressBar = document.querySelector(".progress__bar");
  var readingFill = document.querySelector(".sidebar__reading-fill");
  var readingValue = document.querySelector(".sidebar__reading-value");
  var toTop = document.querySelector(".to-top");

  /* ---------- Seção ativa no índice ---------- */
  var sections = tocLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    tocLinks.forEach(function (link) {
      var on = link.getAttribute("href") === "#" + id;
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    var section = document.getElementById(id);
    if (currentLabel && section) currentLabel.textContent = section.getAttribute("data-title") || "";
  }

  function updateActive() {
    // A seção ativa é a última cujo topo passou da linha de leitura (40% da altura da tela).
    var line = window.innerHeight * 0.4;
    var active = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) active = sections[i];
    }
    // No fim da página, destaca a última seção.
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) active = sections[sections.length - 1];
    if (active) setActive(active.id);
  }

  /* ---------- Progresso de leitura e botão de topo ---------- */
  function updateProgress() {
    var max = document.body.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progressBar) progressBar.style.transform = "scaleX(" + ratio + ")";
    if (readingFill) readingFill.style.transform = "scaleX(" + ratio + ")";
    if (readingValue) readingValue.textContent = Math.round(ratio * 100) + "%";
    if (toTop) toTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateProgress();
      updateActive();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      var first = document.getElementById("apresentacao");
      if (first) { first.setAttribute("tabindex", "-1"); first.focus({ preventScroll: true }); }
    });
  }

  /* ---------- Menu em telas menores ---------- */
  function setMenu(open) {
    if (!sidebar || !menuBtn) return;
    sidebar.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      var current = sidebar.querySelector(".toc a[aria-current='true']") || tocLinks[0];
      if (current) current.focus();
    }
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sidebar && sidebar.classList.contains("is-open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  mobileQuery.addEventListener("change", function (e) { if (!e.matches) setMenu(false); });

  /* ---------- Âncoras: rolagem suave e foco acessível ---------- */
  document.querySelectorAll("a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href").slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      if (mobileQuery.matches) setMenu(false);
      var offset = mobileQuery.matches ? 60 : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: reduceMotion.matches ? "auto" : "smooth" });
      try { history.replaceState(null, "", "#" + id); } catch (err) { /* moldura sem histórico */ }
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      if (target.matches("section[data-title]")) setActive(id);
    });
  });

  /* ---------- Animações de entrada ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Ciclo PDCA interativo ---------- */
  var segs = document.querySelectorAll(".pdca__seg");
  var stages = document.querySelectorAll(".stages li");

  function selectStage(name) {
    segs.forEach(function (seg) {
      var on = seg.getAttribute("data-stage") === name;
      seg.classList.toggle("is-active", on);
      seg.setAttribute("aria-pressed", on ? "true" : "false");
    });
    stages.forEach(function (li) {
      li.classList.toggle("is-active", li.getAttribute("data-stage") === name);
    });
  }

  segs.forEach(function (seg) {
    var name = seg.getAttribute("data-stage");
    seg.addEventListener("click", function () { selectStage(name); });
    seg.addEventListener("mouseenter", function () { selectStage(name); });
    seg.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectStage(name); }
    });
  });
  stages.forEach(function (li) {
    li.addEventListener("mouseenter", function () { selectStage(li.getAttribute("data-stage")); });
  });

  /* ---------- Vídeos do YouTube: a capa vira o player só ao clicar ---------- */
  document.querySelectorAll("a.video__frame[data-yt]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      // Ctrl/Cmd + clique continua abrindo o YouTube em outra aba.
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      var id = link.getAttribute("data-yt");
      var frame = document.createElement("div");
      frame.className = "video__frame is-playing";
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      iframe.title = link.getAttribute("data-title") || "Vídeo da Ideário no YouTube";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
      link.parentNode.replaceChild(frame, link);
      iframe.focus();
    });
  });
})();
