const translations = {
  ar: {
    dashboard: "لوحة التحكم",
    coaches: "إدارة المدربين",
    players: "إدارة اللاعبين",
    save: "حفظ",
    delete: "حذف",
    edit: "تعديل",
    name: "الاسم",
    category: "الفئة",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    add_coach: "إضافة مدرب جديد",
    list_coaches: "قائمة المدربين"
  },
  fr: {
    dashboard: "Tableau de bord",
    coaches: "Gestion des entraîneurs",
    players: "Gestion des joueurs",
    save: "Enregistrer",
    delete: "Supprimer",
    edit: "Modifier",
    name: "Nom",
    category: "Catégorie",
    phone: "Téléphone",
    email: "Email",
    add_coach: "Ajouter un entraîneur",
    list_coaches: "Liste des entraîneurs"
  }
};

function setLanguage(lang){
  localStorage.setItem("lang",lang);
  applyLanguage();
}

function applyLanguage(){
  const lang = localStorage.getItem("lang") || "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if(translations[lang][key]){
      el.innerText = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key = el.getAttribute("data-i18n-placeholder");
    if(translations[lang][key]){
      el.placeholder = translations[lang][key];
    }
  });
}

document.addEventListener("DOMContentLoaded",applyLanguage);
