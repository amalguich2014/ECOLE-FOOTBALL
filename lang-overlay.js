(function () {
  // ===== create fullscreen overlay once =====
  const overlay = document.createElement("div");
  overlay.id = "langOverlay";
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 999999;
    display: none;
    align-items: center;
    justify-content: center;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: #fff;
    font-family: Cairo, system-ui, sans-serif;
    text-align: center;
    padding: 24px;
  `;

  overlay.innerHTML = `
    <div style="max-width:520px; width:100%;">
      <div style="font-size:42px; margin-bottom:10px;">🌐</div>
      <div id="langOverlayTitle" style="font-weight:900; font-size:22px; margin-bottom:8px;">
        جاري تغيير اللغة...
      </div>
      <div id="langOverlaySub" style="opacity:.85; font-weight:700; margin-bottom:16px;">
        Please wait / Veuillez patienter
      </div>
      <div style="height:10px; background: rgba(255,255,255,.15); border-radius:999px; overflow:hidden;">
        <div id="langOverlayBar" style="height:100%; width:35%; background:#2563eb; border-radius:999px; transition: width .35s ease;"></div>
      </div>
    </div>
  `;

  document.addEventListener("DOMContentLoaded", () => {
    document.body.appendChild(overlay);
  });

  function textByLang(lang) {
    if (lang === "ar") {
      return {
        title: "جاري تغيير اللغة...",
        sub: "يرجى الانتظار لحظات"
      };
    }
    if (lang === "fr") {
      return {
        title: "Changement de langue...",
        sub: "Veuillez patienter"
      };
    }
    return {
      title: "Switching language...",
      sub: "Please wait"
    };
  }

  function showOverlay(lang) {
    const t = textByLang(lang);
    const title = overlay.querySelector("#langOverlayTitle");
    const sub = overlay.querySelector("#langOverlaySub");
    const bar = overlay.querySelector("#langOverlayBar");

    if (title) title.textContent = t.title;
    if (sub) sub.textContent = t.sub;

    // اتجاه العرض حسب اللغة
    overlay.style.direction = (lang === "ar") ? "rtl" : "ltr";

    overlay.style.display = "flex";
    requestAnimationFrame(() => {
      if (bar) bar.style.width = "85%";
    });
  }

  function hideOverlay() {
    const bar = overlay.querySelector("#langOverlayBar");
    if (bar) bar.style.width = "100%";
    setTimeout(() => {
      overlay.style.display = "none";
      if (bar) bar.style.width = "35%";
    }, 250);
  }

  // ===== hook existing setLang/applyI18n without editing the file =====
  const wait = setInterval(() => {
    if (typeof window.setLang === "function" && typeof window.applyI18n === "function") {
      clearInterval(wait);

      const originalSetLang = window.setLang;
      const originalApply = window.applyI18n;

      // Wrap applyI18n to hide overlay after translation completes
      window.applyI18n = function () {
        try {
          return originalApply.apply(this, arguments);
        } finally {
          // hide after DOM updates settle
          setTimeout(hideOverlay, 150);
        }
      };

      // Wrap setLang to show overlay first
      window.setLang = function (lang) {
        showOverlay(lang);
        return originalSetLang.call(this, lang);
      };
    }
  }, 50);
})();