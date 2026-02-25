/* identity.js - توحيد هوية الأكاديمية في كل الصفحات */
(function () {
  function getLS(key, fallback = "") {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }

  // Export globally
  window.applyAcademyIdentity = function applyAcademyIdentity(opts = {}) {
    const {
      nameId = "mainName",
      phoneId = "mainPhone",
      emailId = "mainEmail",
      addressId = "mainAddress",
      logoId = "mainLogo",
      defaultIconId = "defaultIcon",
      fallbackName = "أكاديمية أمل كيش",
      showEmptyBadges = false, // إذا true كيخلي البادجات باينين حتى إلا خاويين
    } = opts;

    // نفس المفاتيح اللي كيتخزنو ف parametre.html :contentReference[oaicite:2]{index=2}
    const name = getLS("academyName", fallbackName);
    const phone = getLS("academyPhone", "");
    const email = getLS("academyEmail", "");
    const address = getLS("academyAddress", "");
    const logo = getLS("academyLogo", ""); // Base64 أو رابط :contentReference[oaicite:3]{index=3}

    const elName = document.getElementById(nameId);
    const elPhone = document.getElementById(phoneId);
    const elEmail = document.getElementById(emailId);
    const elAddress = document.getElementById(addressId);
    const elLogo = document.getElementById(logoId);
    const elDefaultIcon = document.getElementById(defaultIconId);

    if (elName) elName.textContent = name || fallbackName;

    const setBadge = (el, html, show) => {
      if (!el) return;
      if (show) {
        el.style.display = "flex";
        el.innerHTML = html;
      } else {
        el.style.display = showEmptyBadges ? "flex" : "none";
        el.innerHTML = showEmptyBadges ? html : "";
      }
    };

    setBadge(
      elPhone,
      `<i class="fab fa-whatsapp"></i> ${phone || "غير مسجل"}`,
      !!phone || showEmptyBadges
    );

    setBadge(
      elEmail,
      `<i class="fas fa-envelope"></i> ${email || "غير مسجل"}`,
      !!email || showEmptyBadges
    );

    setBadge(
      elAddress,
      `<i class="fas fa-map-marker-alt"></i> ${address || "غير مسجل"}`,
      !!address || showEmptyBadges
    );

    // Logo
    if (elLogo) {
      const hasLogo = !!logo && (logo.startsWith("data:image") || logo.startsWith("http") || logo.startsWith("./") || logo.startsWith("../"));

      if (hasLogo) {
        elLogo.src = logo;
        elLogo.style.display = "block";
        if (elDefaultIcon) elDefaultIcon.style.display = "none";
      } else {
        elLogo.style.display = "none";
        if (elDefaultIcon) elDefaultIcon.style.display = "block";
      }
    }
  };

  // (اختياري) تحديث مباشر إذا تعدلات البيانات فـ tab آخر
  window.addEventListener("storage", (e) => {
    const keys = ["academyName", "academyPhone", "academyEmail", "academyAddress", "academyLogo"];
    if (keys.includes(e.key)) {
      if (typeof window.applyAcademyIdentity === "function") {
        window.applyAcademyIdentity();
      }
    }
  });
})();