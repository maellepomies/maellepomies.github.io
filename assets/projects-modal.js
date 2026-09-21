(function () {
  "use strict";
  console.log("project-modal.js chargé");

  var modal, modalContent, body, closeBtn, lastFocus;
  var cache = {};
  var currentRequest = 0;

  function build() {
    if (modal) return;

    modal = document.createElement("div");
    modal.className = "project-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML =
      '<div class="project-modal-content">' +
      '<button type="button" class="project-modal-close" aria-label="Fermer">&times;</button>' +
      '<div class="project-modal-body"></div>' +
      "</div>";
    document.body.appendChild(modal);

    modalContent = modal.querySelector(".project-modal-content");
    body = modal.querySelector(".project-modal-body");
    closeBtn = modal.querySelector(".project-modal-close");

    closeBtn.addEventListener("click", close);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });
  }

  function load(url) {
    if (cache[url]) return Promise.resolve(cache[url]);

    return fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      })
      .then(function (text) {
        var doc = new DOMParser().parseFromString(text, "text/html");
        var main =
          doc.querySelector("main.content") ||
          doc.querySelector("#quarto-document-content");
        if (!main) throw new Error("Contenu introuvable");

        main.querySelectorAll("script").forEach(function (s) { s.remove(); });

        main.querySelectorAll("[src], [href]").forEach(function (el) {
          ["src", "href"].forEach(function (attr) {
            var v = el.getAttribute(attr);
            if (!v || v.charAt(0) === "#" || /^(mailto:|javascript:|data:)/i.test(v)) return;
            try {
              var abs = new URL(v, url);
              el.setAttribute(attr, abs.href);
              if (attr === "href" && abs.origin !== location.origin) {
                el.setAttribute("target", "_blank");
                el.setAttribute("rel", "noopener");
              }
            } catch (err) {}
          });
        });

        cache[url] = main.innerHTML;
        return cache[url];
      });
  }

  function open(url) {
    build();
    var requestId = ++currentRequest;
    lastFocus = document.activeElement;

    body.innerHTML = '<div class="project-loading">Chargement…</div>';
    modalContent.scrollTop = 0;
    modal.classList.add("open");
    document.body.classList.add("modal-open");
    closeBtn.focus();

    load(url)
      .then(function (html) {
        if (requestId !== currentRequest) return;
        body.innerHTML = html;
      })
      .catch(function (err) {
        console.error(err);
        if (requestId !== currentRequest) return;
        body.innerHTML =
          '<div class="project-loading">Impossible de charger ce projet.<br>' +
          '<a href="' + url + '">Ouvrir la page directement</a></div>';
      });
  }

  function close() {
    if (!modal) return;
    currentRequest++;
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener(
    "click",
    function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (e.target.closest(".listing-category")) return;
      var link = e.target.closest("a.quarto-grid-link");
      if (!link) return;
      e.preventDefault();
      open(link.href);
    },
    true
  );

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) close();
  });
})();