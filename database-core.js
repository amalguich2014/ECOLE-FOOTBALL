/**
 * -----------------------------------------------------------
 * ProSportsDB - المحرك المركزي الشامل للأكاديمية
 * -----------------------------------------------------------
 * هذا الملف هو المسؤول عن إدارة كافة قواعد البيانات في المشروع.
 * يربط بين: الهوية، اللاعبين، المالية، ورواتب المدربين.
 */

const DB_NAME = "ProSportsDB";
const DB_VERSION = 2; // تم رفع النسخة لدعم كافة الجداول

// 1. الوظيفة الأساسية لفتح وتهيئة قاعدة البيانات
async function initMainDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;

            // جدول الهوية (لإعدادات الأكاديمية: الاسم، الشعار، إلخ)
            if (!db.objectStoreNames.contains("identity")) {
                db.createObjectStore("identity", { keyPath: "key" });
            }

            // جدول اللاعبين
            if (!db.objectStoreNames.contains("players")) {
                const playerStore = db.createObjectStore("players", { keyPath: "id", autoIncrement: true });
                playerStore.createIndex("name", "name", { unique: false });
            }

            // جدول المالية (مربوط باللاعبين)
            if (!db.objectStoreNames.contains("finance")) {
                const financeStore = db.createObjectStore("finance", { keyPath: "id", autoIncrement: true });
                financeStore.createIndex("playerID", "playerID", { unique: false });
            }

            // جدول المدربين
            if (!db.objectStoreNames.contains("coaches")) {
                const coachStore = db.createObjectStore("coaches", { keyPath: "id", autoIncrement: true });
                coachStore.createIndex("name", "name", { unique: false });
            }

            // جدول رواتب المدربين (مرتبط بجدول المدربين)
            if (!db.objectStoreNames.contains("salaries")) {
                const salaryStore = db.createObjectStore("salaries", { keyPath: "id", autoIncrement: true });
                salaryStore.createIndex("coachId", "coachId", { unique: false });
            }

            console.log("%c✅ تم تحديث هيكل قاعدة البيانات الشامل", "color: #10b981; font-weight: bold;");
        };

        request.onsuccess = (e) => resolve(e.target.result);
        request.onerror = (e) => reject("خطأ في الاتصال بقاعدة البيانات");
    });
}

// 2. مدير العمليات (DB_MANAGER) لتسهيل التعامل مع البيانات من أي صفحة
const DB_MANAGER = {
    // جلب كل البيانات من أي جدول
    async getAll(storeName) {
        const db = await initMainDB();
        return new Promise((res) => {
            const tx = db.transaction(storeName, "readonly");
            const req = tx.objectStore(storeName).getAll();
            req.onsuccess = () => res(req.result);
        });
    },

    // إضافة أو تحديث سجل
    async put(storeName, data) {
        const db = await initMainDB();
        const tx = db.transaction(storeName, "readwrite");
        return new Promise((res) => {
            const req = tx.objectStore(storeName).put(data);
            req.onsuccess = () => res(req.result);
        });
    },

    // حذف سجل بواسطة ID
    async delete(storeName, id) {
        const db = await initMainDB();
        const tx = db.transaction(storeName, "readwrite");
        return new Promise((res) => {
            const req = tx.objectStore(storeName).delete(id);
            req.onsuccess = () => res(true);
        });
    }
};

// 3. تشغيل المحرك تلقائياً
initMainDB().then(() => {
    console.log("%c🚀 محرك الأكاديمية المركزي جاهز لخدمة كافة الصفحات", "color: #2563eb; font-weight: bold;");
}); 