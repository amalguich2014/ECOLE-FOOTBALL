// ===================== حماية الصفحات =====================
if(window.location.pathname.indexOf("login.html") === -1 && localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
}

// ===================== تحميل البيانات من database.json =====================
fetch('data/database.json')
.then(res => res.json())
.then(data => {
    if(!localStorage.getItem('players')) localStorage.setItem('players', JSON.stringify(data.players));
    if(!localStorage.getItem('coaches')) localStorage.setItem('coaches', JSON.stringify(data.coaches));
    if(!localStorage.getItem('schedules')) localStorage.setItem('schedules', JSON.stringify(data.schedules));
    if(!localStorage.getItem('trainings')) localStorage.setItem('trainings', JSON.stringify(data.trainings));
    if(!localStorage.getItem('fees')) localStorage.setItem('fees', JSON.stringify(data.fees));
    if(!localStorage.getItem('insurances')) localStorage.setItem('insurances', JSON.stringify(data.insurances));
    if(!localStorage.getItem('equipment')) localStorage.setItem('equipment', JSON.stringify(data.equipment || []));
    if(!localStorage.getItem('uniforms')) localStorage.setItem('uniforms', JSON.stringify(data.uniforms || []));
});

// ===================== دعم اللغات =====================
let lang = localStorage.getItem("lang") || "ar";

const translations = {
  ar: {
    dashboardTitle: "📊 الإحصائيات العامة",
    players: "⚽ اللاعبين",
    coaches: "👨‍🏫 المدربين",
    schedule: "⏰ التوقيت",
    training: "📋 التداريب",
    finance: "💰 الواجب السنوي",
    insurance: "🛡️ التأمين",
    equipment: "🛒 أدوات الرياضة",
    uniforms: "👕 الملابس الرياضية",
    addCoach: "➕ إضافة مدرب جديد",
    editCoach: "✏️ تعديل المدرب",
    confirmDelete: "تأكيد الحذف؟"
  },
  fr: {
    dashboardTitle: "📊 Statistiques générales",
    players: "⚽ Joueurs",
    coaches: "👨‍🏫 Entraîneurs",
    schedule: "⏰ Horaire",
    training: "📋 Entraînements",
    finance: "💰 Frais annuels",
    insurance: "🛡️ Assurance",
    equipment: "🛒 Équipements sportifs",
    uniforms: "👕 Tenues sportives",
    addCoach: "➕ Ajouter un nouvel entraîneur",
    editCoach: "✏️ Modifier l'entraîneur",
    confirmDelete: "Confirmer la suppression?"
  }
};

function setLang(l){
  lang = l;
  localStorage.setItem("lang", l);
  updateLang();
}

function updateLang(){
  const dash = document.getElementById("dashboardTitle");
  if(dash) dash.innerText = translations[lang].dashboardTitle;

  const links = document.querySelectorAll("aside a");
  if(links.length){
    links[1].innerText = "⚽ " + translations[lang].players;
    links[2].innerText = "👨‍🏫 " + translations[lang].coaches;
    links[3].innerText = "⏰ " + translations[lang].schedule;
    links[4].innerText = "📋 " + translations[lang].training;
    links[5].innerText = "💰 " + translations[lang].finance;
    links[6].innerText = "🛡️ " + translations[lang].insurance;
    links[7].innerText = "🛒 " + translations[lang].equipment;
    links[8].innerText = "👕 " + translations[lang].uniforms;
  }
}

// ===================== دوال مساعدة =====================
function confirmDelete(callback){
  if(confirm(translations[lang].confirmDelete)){
    callback();
  }
}

function loadPlayersOptions(selectId){
  const players = JSON.parse(localStorage.getItem("players")) || [];
  const sel = document.getElementById(selectId);
  if(!sel) return;
  sel.innerHTML = "<option value=''>اختر اللاعب</option>";
  players.forEach(p => {
    sel.innerHTML += `<option value="${p.name}">${p.name} (${p.team||p.category||''})</option>`;
  });
}

function loadCoachesOptions(selectId){
  const coaches = JSON.parse(localStorage.getItem("coaches")) || [];
  const sel = document.getElementById(selectId);
  if(!sel) return;
  sel.innerHTML = "<option value=''>اختر المدرب</option>";
  coaches.forEach(c => {
    sel.innerHTML += `<option value="${c.name}">${c.name} (${c.category})</option>`;
  });
}

// ===================== CRUD Players =====================
function getPlayers(){ return JSON.parse(localStorage.getItem("players")) || []; }
function savePlayers(players){ localStorage.setItem("players", JSON.stringify(players)); }

// ===================== CRUD Coaches =====================
function getCoaches(){ return JSON.parse(localStorage.getItem("coaches")) || []; }
function saveCoaches(coaches){ localStorage.setItem("coaches", JSON.stringify(coaches)); }

// ===================== CRUD Schedules =====================
function getSchedules(){ return JSON.parse(localStorage.getItem("schedules")) || []; }
function saveSchedules(schedules){ localStorage.setItem("schedules", JSON.stringify(schedules)); }

// ===================== CRUD Trainings =====================
function getTrainings(){ return JSON.parse(localStorage.getItem("trainings")) || []; }
function saveTrainings(trainings){ localStorage.setItem("trainings", JSON.stringify(trainings)); }

// ===================== CRUD Fees =====================
function getFees(){ return JSON.parse(localStorage.getItem("fees")) || []; }
function saveFees(fees){ localStorage.setItem("fees", JSON.stringify(fees)); }

// ===================== CRUD Insurances =====================
function getInsurances(){ return JSON.parse(localStorage.getItem("insurances")) || []; }
function saveInsurances(insurances){ localStorage.setItem("insurances", JSON.stringify(insurances)); }

// ===================== CRUD Equipment =====================
function getEquipment(){ return JSON.parse(localStorage.getItem("equipment")) || []; }
function saveEquipment(equipment){ localStorage.setItem("equipment", JSON.stringify(equipment)); }

// ===================== CRUD Uniforms =====================
function getUniforms(){ return JSON.parse(localStorage.getItem("uniforms")) || []; }
function saveUniforms(uniforms){ localStorage.setItem("uniforms", JSON.stringify(uniforms)); }

// ===================== تحديث Dashboard =====================
function updateDashboard(){
  const players = getPlayers();
  const coaches = getCoaches();
  const schedules = getSchedules();
  const trainings = getTrainings();
  const fees = getFees();
  const insurances = getInsurances();
  const equipment = getEquipment();
  const uniforms = getUniforms();

  const el = id => document.getElementById(id);
  if(el("totalPlayers")) el("totalPlayers").innerText = players.length;
  if(el("totalCoaches")) el("totalCoaches").innerText = coaches.length;
  if(el("totalSchedules")) el("totalSchedules").innerText = schedules.length;
  if(el("totalTrainings")) el("totalTrainings").innerText = trainings.length;
  if(el("totalFees")) el("totalFees").innerText = fees.length;
  if(el("totalInsurances")) el("totalInsurances").innerText = insurances.length;
  if(el("totalEquipment")) el("totalEquipment").innerText = equipment.length;
  if(el("totalUniforms")) el("totalUniforms").innerText = uniforms.length;
}

// ===================== تهيئة الصفحة =====================
document.addEventListener("DOMContentLoaded", ()=>{
    updateLang();       // تفعيل اللغة حسب الاختيار
    updateDashboard();  // تحديث إحصائيات لوحة التحكم
});