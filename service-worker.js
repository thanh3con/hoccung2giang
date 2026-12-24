// Mỗi lần sửa tệp của app thì tăng số ở CACHE để máy của bé nhận bản mới.
const CACHE = "sao-hoc-gioi-lop3-v11";
const FILES = ["./", "./index.html", "./styles.css", "./giao-dien.css", "./content.js", "./question-bank.js", "./extra-lop3.js", "./fun-corner.js", "./reading-library.js",
  "./hinh-ve.js", "./bieu-tuong.js", "./sua-cau-hoi.js", "./cau-hoi-toan.js", "./cau-hoi-tv.js", "./toan-loi-van.js", "./viet-doan.js", "./bai-hoc.js", "./so-do-tu-duy-data.js",
  "./tieng-anh-data.js", "./tieng-anh-truyen.js", "./tieng-anh-tu-dien.js", "./tieng-anh-chu-de.js", "./tieng-anh-kho.js", "./tieng-anh.js",
  "./dang-bai.js", "./doc-truyen.js", "./hoc-lieu.js", "./tro-choi.js", "./nhac-nen.js", "./trang-chu.js", "./am-thanh.js", "./app.js", "./dong-bo.js", "./manifest.webmanifest",
  "./assets/cherry-dung.webp", "./assets/berry-dung.webp", "./assets/cherry-mat.webp", "./assets/berry-mat.webp", "./assets/cherry.webp", "./assets/berry.webp",
  "./assets/correct.mp3", "./assets/wrong.mp3", "./assets/nhac-suy-nghi.mp3", "./assets/app-icon-192.png", "./assets/app-icon-512.png",
  ...["baloo-2", "nunito"].flatMap(f => ["latin", "latin-ext", "vietnamese"].map(b => `./assets/fonts/${f}-${b}-wght-normal.woff2`))];
// Kho từ điển lớn (khoảng 13 MB) để riêng: tải ngầm sau khi app đã chạy, bản mới của app không phải tải lại.
const DICT = "sao-hoc-gioi-tu-dien-1";
const DICT_FILES = ["tu-1", "tu-2", "tu-3", ..."abcdefghijklmnopqrstuvwxyz".split("").map(c => `vi-du-${c}`)].map(n => `./tu-dien/${n}.js`);
async function luuTuDien() { const c = await caches.open(DICT); for (const f of DICT_FILES) if (!(await c.match(f))) await c.add(new Request(f, { cache: "reload" })); }
self.addEventListener("message", e => { if (e.data === "tai-tu-dien") e.waitUntil(luuTuDien().catch(() => {})); });
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("sao-hoc-gioi-") && k !== CACHE && k !== DICT).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url); if (u.origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request).then(co => co || fetch(e.request).then(r => { if (r.status === 200) { const b = r.clone(); e.waitUntil(caches.open(u.pathname.includes("/tu-dien/") ? DICT : CACHE).then(c => c.put(e.request, b))); } return r; })));
});
