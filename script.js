(function () {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }

  window.addEventListener("pageshow", function () {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  });

  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.querySelector("#primary-navigation");

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
      menuButton.querySelector(".sr-only").textContent = isOpen ? "Open navigation" : "Close navigation";
    });

    nav.addEventListener("click", function (event) {
      if (event.target.matches("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        menuButton.querySelector(".sr-only").textContent = "Open navigation";
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        menuButton.querySelector(".sr-only").textContent = "Open navigation";
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll(".image-frame img").forEach(function (image) {
    var markMissing = function () {
      image.closest(".image-frame").classList.add("image-missing");
    };
    image.addEventListener("error", markMissing);
    if (image.complete && image.naturalWidth === 0) {
      markMissing();
    }
  });

  // Header: Classe "scrolled" para glassmorphism no scroll
  var header = document.querySelector(".site-header");
  if (header) {
    var updateHeader = function () {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  // Barra de progresso de leitura
  var progressBar = document.getElementById("reading-progress");
  if (progressBar) {
    var updateProgress = function () {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = Math.min(progress, 100) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // Botão Voltar ao Topo
  var backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    var updateBackToTop = function () {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    };
    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Sidebar: Active State dinâmico baseado na seção visível
  var sidebarLinks = document.querySelectorAll(".sidebar-panel a[href^='#']");
  if (sidebarLinks.length > 0) {
    var sectionIds = Array.from(sidebarLinks).map(function (link) {
      return link.getAttribute("href").slice(1);
    }).filter(Boolean);

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var activeId = entry.target.getAttribute("id");
          sidebarLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href").slice(1) === activeId);
          });
        }
      });
    }, { root: null, rootMargin: "-30% 0px -60% 0px", threshold: 0 });

    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  // Scroll Reveal com IntersectionObserver
  var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: "0px 0px -60px 0px", threshold: 0.08 });

  document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach(function (el) {
    revealObserver.observe(el);
  });
})();

