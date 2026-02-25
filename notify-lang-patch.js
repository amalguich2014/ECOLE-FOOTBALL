/* ============================================================
   notify-lang-patch.js
   Patch خارجي: AR/FR (تحليل + رسمي + سجلات + إحصائيات)
   بدون تغيير IDs أو التخزين أو منطق الداتا.
   ============================================================ */

(function () {
  "use strict";

  // ---------- helpers ----------
  const LANG_KEY = "ui-lang";
  const clean = (v) => (v || "").toString().trim();

  const escapeHtml = (str) =>
    (str || "")
      .toString()
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const getLang = () => localStorage.getItem(LANG_KEY) || "ar";

  const setText = (sel, txt) => {
    const el = typeof sel === "string" ? document.querySelector(sel) : sel;
    if (el) el.textContent = txt;
  };

  // ---------- dictionaries ----------
  const L = {
    ar: {
      analysisTitle: "🧠 تحليل إداري متقدم",
      analysisSub: "نواقص + مخاطر + توصيات عملية + نقاط امتثال",
      officialTitle: "📄 النص الرسمي",
      officialSub: "جاهز للطباعة/الأرشفة — A4",
      recordsTitle: "🗂️ السجلات المحفوظة",
      recordsSub: "تخزين دائم عبر IndexedDB",
      statsTitle: "📊 إحصائيات الاستعمال",
      statsSub: "تُحفظ محلياً في المتصفح (localStorage)",
      table: {
        th0: "#",
        th1: "الجهة",
        th2: "الموضوع",
        th3: "التاريخ",
        th4: "التوقيت",
        th5: "المكان",
        th6: "آخر تحديث",
        th7: "إجراءات",
        empty: "لا توجد سجلات بعد.",
        print: "🖨️ طباعة",
        edit: "✏️ تعديل",
        del: "🗑️ حذف",
      },
      stats: {
        gen: "عدد التوليدات",
        copyOff: "نسخ الرسمي",
        copyWa: "نسخ واتساب",
        exp: "طباعة/PDF",
        dist: "توزيع الجهات المستهدفة:",
        last: "آخر نشاط:",
      },
      analysis: {
        focus: "🎯 تركيز هذه الجهة:",
        quick: "✅ تشخيص سريع:",
        complete: "اكتمال المعطيات",
        risk: "مؤشر المخاطر",
        quality: "جودة الإخبار",
        missing: "⚠️ نواقص أساسية:",
        extra: "➕ عناصر يُنصح بها:",
        misunderstand: "🧯 مخاطر سوء الفهم المتوقعة:",
        score: "🏆 تفصيل التقييم:",
        actions: "🛠️ توصيات تنفيذية:",
        noneMissing: "- لا توجد نواقص أساسية.",
        noneExtra: "- لا توجد عناصر إضافية ملحة.",
      },
      labels: {
        riskLow: "منخفض",
        riskMid: "متوسط",
        riskHigh: "مرتفع",
        qGood: "ممتازة",
        qOk: "متوسطة",
        qBad: "ضعيفة",
      },
      audience: {
        parents: "أولياء الأمور",
        footballParents: "أولياء تلاميذ كرة القدم",
        club: "النادي / الشريك",
        authority: "السلطة / الجهات الرسمية",
        director: "الإدارة/المدير",
        other: "جهة أخرى",
      },
      type: {
        info: "إخبار",
        request: "طلب",
        invite: "دعوة",
        warning: "تنبيه/إجراء تنظيمي",
      },
      official: {
        headerAdmin: {
          admin: "وثيقة إخبار/مراسلة تنظيمية",
          ministry: "مراسلة رسمية وفق الصياغة الإدارية",
          international: "Official Notice / Administrative Communication",
        },
        footerHint: {
          admin: "هذه الوثيقة داخلية/تنظيمية وتُعتمد كمرجع عند الاقتضاء.",
          ministry:
            "يُعتدّ بهذه المراسلة ضمن الضوابط التنظيمية، ويُرجى التقيد بما ورد أعلاه.",
          international:
            "Please consider this notice as an official reference for coordination and compliance.",
        },
        ref: "المرجع",
        category: "الفئة/المستوى",
        contact: "للتواصل",
        kind: "نوع الإخبار",
        subject: "الموضوع",
        date: "التاريخ",
        time: "التوقيت",
        place: "المكان",
        reason: "الخلفية/السبب",
        action: "المطلوب من المعنيين",
        issuedOn: "حرّر بتاريخ",
        signed: "الجهة",
        signMin: "الإمضاء",
        note: "⚠️ ملاحظة إدارية:",
        noteMissing: "ينقصك",
        noteEnd: "لاستكمال ملف رسمي دون لبس.",
        qualitySeal: "مؤشر الجودة",
        riskSeal: "مؤشر المخاطر",
      },
    },

    fr: {
      analysisTitle: "🧠 Analyse administrative avancée",
      analysisSub: "Manques + risques + recommandations + conformité",
      officialTitle: "📄 Texte officiel",
      officialSub: "Prêt à imprimer/archiver — A4",
      recordsTitle: "🗂️ Enregistrements",
      recordsSub: "Stockage permanent via IndexedDB",
      statsTitle: "📊 Statistiques d’utilisation",
      statsSub: "Sauvegardées localement (localStorage)",
      table: {
        th0: "#",
        th1: "Public",
        th2: "Objet",
        th3: "Date",
        th4: "Heure",
        th5: "Lieu",
        th6: "Dernière maj",
        th7: "Actions",
        empty: "Aucun enregistrement pour le moment.",
        print: "🖨️ Imprimer",
        edit: "✏️ Modifier",
        del: "🗑️ Supprimer",
      },
      stats: {
        gen: "Nombre de générations",
        copyOff: "Copie (officiel)",
        copyWa: "Copie (WhatsApp)",
        exp: "Impression/PDF",
        dist: "Répartition des publics :",
        last: "Dernière activité :",
      },
      analysis: {
        focus: "🎯 Priorités pour ce public :",
        quick: "✅ Diagnostic rapide :",
        complete: "Complétude des données",
        risk: "Indice de risque",
        quality: "Qualité de la notification",
        missing: "⚠️ Éléments manquants :",
        extra: "➕ Éléments recommandés :",
        misunderstand: "🧯 Risques de mauvaise compréhension :",
        score: "🏆 Détail de la note :",
        actions: "🛠️ Recommandations :",
        noneMissing: "- Aucun élément essentiel manquant.",
        noneExtra: "- Aucun élément supplémentaire urgent.",
      },
      labels: {
        riskLow: "Faible",
        riskMid: "Moyen",
        riskHigh: "Élevé",
        qGood: "Excellente",
        qOk: "Moyenne",
        qBad: "Faible",
      },
      audience: {
        parents: "Parents",
        footballParents: "Parents (Football)",
        club: "Club / Partenaire",
        authority: "Autorité / Institution",
        director: "Direction / Administration",
        other: "Autre",
      },
      type: {
        info: "Information",
        request: "Demande",
        invite: "Invitation",
        warning: "Alerte / mesure",
      },
      official: {
        headerAdmin: {
          admin: "Document de notification / communication organisationnelle",
          ministry: "Lettre officielle (style administratif)",
          international: "Official Notice / Administrative Communication",
        },
        footerHint: {
          admin:
            "Ce document est interne/organisationnel et peut servir de référence si nécessaire.",
          ministry:
            "Cette lettre est conforme au cadre organisationnel ; merci de respecter les consignes ci-dessus.",
          international:
            "Please consider this notice as an official reference for coordination and compliance.",
        },
        ref: "Référence",
        category: "Catégorie/Niveau",
        contact: "Contact",
        kind: "Type",
        subject: "Objet",
        date: "Date",
        time: "Heure",
        place: "Lieu",
        reason: "Motif/Contexte",
        action: "Action demandée",
        issuedOn: "Rédigé le",
        signed: "Émetteur",
        signMin: "Signature",
        note: "⚠️ Note administrative :",
        noteMissing: "Il manque",
        noteEnd: "pour éviter toute ambiguïté dans un document officiel.",
        qualitySeal: "Indice qualité",
        riskSeal: "Indice risque",
      },
    },
  };

  // ---------- patch UI titles (cards headers/pills) ----------
  function translateSectionHeaders(lang) {
    const dict = L[lang] || L.ar;

    // Analysis card
    const analysisPill = document.querySelector("#analysisCard .pill");
    const analysisSmall = document.querySelector("#analysisCard .small");
    if (analysisPill) analysisPill.textContent = dict.analysisTitle;
    if (analysisSmall) analysisSmall.textContent = dict.analysisSub;

    // Official card
    const officialPill = document.querySelector("#officialCard .pill");
    const officialSmall = document.querySelector("#officialCard .small");
    if (officialPill) officialPill.textContent = dict.officialTitle;
    if (officialSmall) officialSmall.textContent = dict.officialSub;

    // Records
    const dbPill = document.querySelector("#dbCard .pill");
    const dbSmall = document.querySelector("#dbCard .small");
    if (dbPill) dbPill.textContent = dict.recordsTitle;
    if (dbSmall) dbSmall.textContent = dict.recordsSub;

    // Stats
    const stPill = document.querySelector("#statsCard .pill");
    const stSmall = document.querySelector("#statsCard .small");
    if (stPill) stPill.textContent = dict.statsTitle;
    if (stSmall) stSmall.textContent = dict.statsSub;

    // Table headers (always visible)
    const ths = document.querySelectorAll("#dbCard table thead th");
    if (ths && ths.length >= 8) {
      ths[0].textContent = dict.table.th0;
      ths[1].textContent = dict.table.th1;
      ths[2].textContent = dict.table.th2;
      ths[3].textContent = dict.table.th3;
      ths[4].textContent = dict.table.th4;
      ths[5].textContent = dict.table.th5;
      ths[6].textContent = dict.table.th6;
      ths[7].textContent = dict.table.th7;
    }

    // Stats labels (small under numbers)
    const statSmalls = document.querySelectorAll("#statsCard .summary-item small");
    if (statSmalls && statSmalls.length >= 4) {
      statSmalls[0].textContent = dict.stats.gen;
      statSmalls[1].textContent = dict.stats.copyOff;
      statSmalls[2].textContent = dict.stats.copyWa;
      statSmalls[3].textContent = dict.stats.exp;
    }
  }

  // ---------- translate analysis output text ----------
  function translateAnalysisText(arText, lang) {
    if (!arText || lang !== "fr") return arText || "";

    const dictAR = L.ar;
    const dictFR = L.fr;

    // Simple phrase-based transformation (keeps numbers/percentages)
    let t = arText;

    // Headings / labels
    t = t.replaceAll(dictAR.analysis.focus, dictFR.analysis.focus);
    t = t.replaceAll(dictAR.analysis.quick, dictFR.analysis.quick);
    t = t.replaceAll(dictAR.analysis.missing, dictFR.analysis.missing);
    t = t.replaceAll(dictAR.analysis.extra, dictFR.analysis.extra);
    t = t.replaceAll(dictAR.analysis.misunderstand, dictFR.analysis.misunderstand);
    t = t.replaceAll(dictAR.analysis.score, dictFR.analysis.score);
    t = t.replaceAll(dictAR.analysis.actions, dictFR.analysis.actions);

    t = t.replaceAll(dictAR.analysis.complete, dictFR.analysis.complete);
    t = t.replaceAll(dictAR.analysis.risk, dictFR.analysis.risk);
    t = t.replaceAll(dictAR.analysis.quality, dictFR.analysis.quality);

    t = t.replaceAll(dictAR.analysis.noneMissing, dictFR.analysis.noneMissing);
    t = t.replaceAll(dictAR.analysis.noneExtra, dictFR.analysis.noneExtra);

    // Risk levels
    t = t.replaceAll(`(${dictAR.labels.riskLow}`, `(${dictFR.labels.riskLow}`);
    t = t.replaceAll(`(${dictAR.labels.riskMid}`, `(${dictFR.labels.riskMid}`);
    t = t.replaceAll(`(${dictAR.labels.riskHigh}`, `(${dictFR.labels.riskHigh}`);

    // Quality labels
    t = t.replaceAll(`(${dictAR.labels.qGood}`, `(${dictFR.labels.qGood}`);
    t = t.replaceAll(`(${dictAR.labels.qOk}`, `(${dictFR.labels.qOk}`);
    t = t.replaceAll(`(${dictAR.labels.qBad}`, `(${dictFR.labels.qBad}`);

    // Audience names inside distribution lines etc.
    Object.keys(dictAR.audience).forEach((k) => {
      t = t.replaceAll(dictAR.audience[k], dictFR.audience[k]);
    });

    return t;
  }

  // ---------- build OFFICIAL text in FR using the same DATA (no IDs changed) ----------
  function buildOfficialFR(data, profile, completeness, risk, quality) {
    const dict = L.fr;
    const dictAR = L.ar;

    const typeLabelFR = dict.type[data.type] || dict.type.info;
    const audienceTitleFR = dict.audience[data.audience] || dict.audience.other;

    const headerLine =
      (dict.official.headerAdmin[data.levelStyle] || dict.official.headerAdmin.admin) +
      "\n" +
      (data.audience === "authority"
        ? "Lettre officielle à l’attention de l’autorité compétente"
        : data.audience === "director"
        ? "Note interne à la direction"
        : data.audience === "club"
        ? "Notification de coordination au club/partenaire"
        : "Notification") +
      " — " +
      audienceTitleFR +
      "\n";

    const refLine = clean(data.ref) ? `${dict.official.ref}: ${data.ref}\n` : "";
    const levelLine = clean(data.level) ? `• ${dict.official.category}: ${data.level}\n` : "";
    const contactLine = clean(data.contact) ? `${dict.official.contact}: ${data.contact}\n` : "";

    const intro =
      `Information :\n` +
      `${refLine}` +
      `• ${dict.official.kind}: ${typeLabelFR}\n` +
      `• ${dict.official.subject}: ${data.topic}\n` +
      `• ${dict.official.date}: ${data.date}\n` +
      `• ${dict.official.time}: ${data.time}\n` +
      `• ${dict.official.place}: ${data.place}\n` +
      `${levelLine}\n` +
      `**${dict.official.reason}:**\n${data.reason}\n\n` +
      `**${dict.official.action}:**\n${data.action}\n\n` +
      `${contactLine}` +
      `Merci de votre compréhension et de votre coopération.\n`;

    const footerHint =
      dict.official.footerHint[data.levelStyle] || dict.official.footerHint.admin;

    const footer =
      `\n${footerHint}\n` +
      `${dict.official.issuedOn}: ${data.date}\n` +
      `${dict.official.signed}: ${data.issuer}\n`;

    const warn =
      completeness.missing && completeness.missing.length
        ? `\n${dict.official.note} ${dict.official.noteMissing} (${completeness.missing
            .map((x) => x)
            .join(", ")}) ${dict.official.noteEnd}\n`
        : "";

    const qualitySeal =
      `\n—\n` +
      `${dict.official.qualitySeal}: ${quality.q10}/10 (${quality.label === dictAR.labels.qGood ? dict.labels.qGood : quality.label})` +
      ` | ${dict.official.riskSeal}: ${risk.label} (${risk.pct}%)`;

    return (headerLine + "\n" + intro + footer + warn + qualitySeal).trim();
  }

  // ---------- patch analyzeAndGenerate to also store AR originals + render FR when needed ----------
  function patchGenerators() {
    if (typeof window.analyzeAndGenerate !== "function") return;

    const originalAnalyzeAndGenerate = window.analyzeAndGenerate;

    window.__notify_originals = window.__notify_originals || {
      ar: { analysis: "", official: "", wa: "" },
    };

    window.analyzeAndGenerate = function patchedAnalyzeAndGenerate() {
      // Run original (generates AR outputs normally)
      originalAnalyzeAndGenerate();

      // Save AR originals after generation
      const a = document.getElementById("analysis")?.textContent || "";
      const o = document.getElementById("official")?.textContent || "";
      const w = document.getElementById("wa")?.textContent || "";
      window.__notify_originals.ar = { analysis: a, official: o, wa: w };

      // If current language is FR, immediately render FR outputs
      if (getLang() === "fr") {
        applyFrenchOutputsFromCurrentForm();
      }
    };
  }

  // ---------- apply FR outputs using current form data ----------
  function applyFrenchOutputsFromCurrentForm() {
    try {
      const lang = getLang();
      translateSectionHeaders(lang);

      // translate analysis output
      const outAnalysis = document.getElementById("analysis");
      if (outAnalysis) {
        const arText = window.__notify_originals?.ar?.analysis || outAnalysis.textContent || "";
        outAnalysis.textContent = translateAnalysisText(arText, lang);
      }

      // official: rebuild properly in FR from same data, to avoid half-translated text
      if (lang === "fr" && typeof window.buildProfile === "function") {
        // get current form data like your original
        const data = {
          audience: clean(document.getElementById("audience")?.value),
          type: clean(document.getElementById("type")?.value),
          tone: clean(document.getElementById("tone")?.value),
          levelStyle: clean(document.getElementById("levelStyle")?.value),
          topic: clean(document.getElementById("topic")?.value),
          date: clean(document.getElementById("date")?.value),
          time: clean(document.getElementById("time")?.value),
          place: clean(document.getElementById("place")?.value),
          level: clean(document.getElementById("level")?.value),
          reason: clean(document.getElementById("reason")?.value),
          action: clean(document.getElementById("action")?.value),
          issuer: clean(document.getElementById("issuer")?.value),
          contact: clean(document.getElementById("contact")?.value),
          ref: clean(document.getElementById("ref")?.value),
        };

        // use your same scoring logic if exists
        const profile = window.buildProfile(data.audience, data.tone, data.levelStyle);

        const completeness =
          typeof window.computeCompleteness === "function"
            ? window.computeCompleteness(data)
            : { missing: [], extraWanted: [], completenessPct: 100 };

        const risk =
          typeof window.computeRisk === "function"
            ? window.computeRisk(data, completeness)
            : { pct: 0, label: L.fr.labels.riskLow, level: "low" };

        const quality =
          typeof window.computeQuality === "function"
            ? window.computeQuality(data, completeness, risk)
            : { q10: 10, label: L.fr.labels.qGood };

        const outOfficial = document.getElementById("official");
        if (outOfficial) outOfficial.textContent = buildOfficialFR(data, profile, completeness, risk, quality);
      }

      // records table + stats are rendered by your own functions,
      // so we patch them too (below)
      if (typeof window.refreshRecords === "function") window.refreshRecords();
      if (typeof window.renderStats === "function") window.renderStats();
    } catch (e) {
      // silent
    }
  }

  // ---------- patch refreshRecords for FR labels/buttons ----------
  function patchRefreshRecords() {
    if (typeof window.refreshRecords !== "function") return;

    const orig = window.refreshRecords;
    window.refreshRecords = async function patchedRefreshRecords() {
      await orig();

      const lang = getLang();
      translateSectionHeaders(lang);

      const dict = L[lang] || L.ar;

      // Empty state row
      const tbody = document.getElementById("recordsTbody");
      if (tbody) {
        const onlyRow = tbody.querySelector("tr");
        if (onlyRow && onlyRow.querySelectorAll("td").length === 1) {
          const td = onlyRow.querySelector("td");
          if (td) td.textContent = dict.table.empty;
        }
      }

      // Translate action buttons text inside table
      document.querySelectorAll("#recordsTbody button").forEach((btn) => {
        const t = btn.textContent || "";
        if (t.includes("طباعة") || t.includes("Imprimer")) btn.textContent = dict.table.print;
        else if (t.includes("تعديل") || t.includes("Modifier")) btn.textContent = dict.table.edit;
        else if (t.includes("حذف") || t.includes("Supprimer")) btn.textContent = dict.table.del;
      });
    };
  }

  // ---------- patch renderStats to translate distribution line ----------
  function patchRenderStats() {
    if (typeof window.renderStats !== "function") return;

    const orig = window.renderStats;
    window.renderStats = function patchedRenderStats() {
      orig();

      const lang = getLang();
      translateSectionHeaders(lang);

      const dict = L[lang] || L.ar;

      const distEl = document.getElementById("stAudienceDist");
      if (distEl) {
        // original contains Arabic sentence; we rebuild it safely
        try {
          const STATS_KEY = "notify_stats_v1";
          const s = JSON.parse(localStorage.getItem(STATS_KEY) || "{}");
          const audience = (s && s.audience) || {};
          const last = s && s.last ? s.last.replace("T", " ").slice(0, 19) : "—";

          const keys = Object.keys(dict.audience);
          const lines = keys
            .map((k) => `- ${dict.audience[k]}: ${(audience[k] || 0)}`)
            .join("\n");

          distEl.textContent = `${dict.stats.dist}\n${lines}\n${dict.stats.last} ${last}`;
        } catch (e) {
          // fallback: do nothing
        }
      }
    };
  }

  // ---------- hook into your language switcher applyLang ----------
  function hookApplyLang() {
    // Your file defines applyLang inside an IIFE (not global),
    // so we can't call it directly. Instead we observe LANG_KEY change
    // by wrapping localStorage.setItem and also re-apply on clicks.

    const _setItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (k, v) {
      _setItem(k, v);
      if (k === LANG_KEY) {
        // after user clicks FR/AR
        setTimeout(() => {
          const lang = getLang();
          translateSectionHeaders(lang);

          // restore AR originals if switching back
          if (lang === "ar") {
            const a = document.getElementById("analysis");
            const o = document.getElementById("official");
            const w = document.getElementById("wa");
            if (a && window.__notify_originals?.ar?.analysis) a.textContent = window.__notify_originals.ar.analysis;
            if (o && window.__notify_originals?.ar?.official) o.textContent = window.__notify_originals.ar.official;
            if (w && window.__notify_originals?.ar?.wa) w.textContent = window.__notify_originals.ar.wa;
          } else {
            applyFrenchOutputsFromCurrentForm();
          }
        }, 0);
      }
    };

    // Also on initial load (if FR already saved)
    setTimeout(() => {
      const lang = getLang();
      translateSectionHeaders(lang);
      if (lang === "fr") applyFrenchOutputsFromCurrentForm();
    }, 0);
  }

  // ---------- init ----------
  function init() {
    patchGenerators();
    patchRefreshRecords();
    patchRenderStats();
    hookApplyLang();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();