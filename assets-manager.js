// assets-manager.js - الربط بين الإعدادات والصفحة الرئيسية
const ASSETS_CONFIG = { name: "AcademyAssetsDB", store: "settings" };

async function loadAcademyIdentity() {
    try {
        // 1. جلب البيانات من LocalStorage (التي يتم حفظها من صفحة الإعدادات)
        const name = localStorage.getItem('academyName') || "أكاديمية أمل كيش";
        const phone = localStorage.getItem('academyPhone') || "";
        const email = localStorage.getItem('academyEmail') || "";
        const address = localStorage.getItem('academyAddress') || "";
        const logo = localStorage.getItem('academyLogo'); // جلب الشعار المخزن

        // 2. تحديث النصوص في الواجهة الرئيسية
        if(document.getElementById('mainName')) {
            document.getElementById('mainName').innerText = name;
        }
        
        if(document.getElementById('mainPhone')) {
            document.getElementById('mainPhone').innerHTML = phone ? `<i class="fab fa-whatsapp"></i> ${phone}` : '';
        }
        
        if(document.getElementById('mainEmail')) {
            document.getElementById('mainEmail').innerHTML = email ? `<i class="fas fa-envelope"></i> ${email}` : '';
        }
        
        if(document.getElementById('mainAddress')) {
            document.getElementById('mainAddress').innerHTML = address ? `<i class="fas fa-location-dot"></i> ${address}` : '';
        }

        // 3. تحديث الشعار
        const logoImg = document.getElementById('mainLogo');
        const defaultIcon = document.getElementById('defaultIcon');

        if (logo && logoImg) {
            logoImg.src = logo;
            logoImg.style.display = 'block';
            if(defaultIcon) defaultIcon.style.display = 'none';
        } else if (defaultIcon) {
            // في حال عدم وجود شعار، أظهر الأيقونة الافتراضية
            if(logoImg) logoImg.style.display = 'none';
            defaultIcon.style.display = 'flex';
        }

    } catch (error) {
        console.error("خطأ في تحميل بيانات الهوية:", error);
    }
}

// دالة تحديث الإحصائيات (تأكد أنها تعمل مع ملف index.html)
function updateStats() {
    const request = indexedDB.open("ProSportsDB", 1);
    request.onsuccess = (e) => {
        const db = e.target.result;
        
        if (db.objectStoreNames.contains("players")) {
            db.transaction("players").objectStore("players").count().onsuccess = (ev) => {
                const count = ev.target.result;
                if(document.getElementById("playerCount")) document.getElementById("playerCount").innerText = count;
            };
        }

        if (db.objectStoreNames.contains("coaches")) {
            db.transaction("coaches").objectStore("coaches").count().onsuccess = (ev) => {
                const count = ev.target.result;
                if(document.getElementById("coachCount")) document.getElementById("coachCount").innerText = count;
            };
        }

        if (db.objectStoreNames.contains("finance")) {
            let totalDebt = 0;
            db.transaction("finance").objectStore("finance").openCursor().onsuccess = (ev) => {
                const cursor = ev.target.result;
                if (cursor) {
                    totalDebt += (Number(cursor.value.total) - Number(cursor.value.paid));
                    cursor.continue();
                } else {
                    if(document.getElementById("totalDebtDisplay")) 
                        document.getElementById("totalDebtDisplay").innerText = totalDebt.toLocaleString('fr-FR') + " DH";
                }
            };
        }
    };
}