// Mỗi lần sửa tệp của app thì tăng số ở CACHE để máy của bé nhận bản mới.
const CACHE = "sao-hoc-gioi-lop3-v16";
const FILES = ["./", "./index.html", "./khoi-dong.js", "./kiem-tra.js", "./styles.css", "./giao-dien.css", "./lich-hoc.css", "./ke-hoach-tuan.js", "./lich-hoc.js", "./nang-cao-bai.js", "./nang-cao.js", "./nang-cao.css", "./phieu-luu-truyen.js", "./phieu-luu-trum.js", "./phieu-luu.js", "./phieu-luu.css", "./vuon.js", "./vuon.css", "./bao-cao.js", "./bao-cao.css", "./viec-chung.js", "./viec-chung.css", "./content.js", "./question-bank.js", "./extra-lop3.js", "./fun-corner.js", "./reading-library.js",
  "./hinh-ve.js", "./bieu-tuong.js", "./sua-cau-hoi.js", "./cau-hoi-toan.js", "./cau-hoi-tv.js", "./toan-loi-van.js", "./viet-doan.js", "./bai-hoc.js", "./so-do-tu-duy-data.js",
  "./tieng-anh-data.js", "./tieng-anh-truyen.js", "./tieng-anh-tu-dien.js", "./tieng-anh-chu-de.js", "./tieng-anh-kho.js", "./tieng-anh.js",
  "./dang-bai.js", "./doc-truyen.js", "./hoc-lieu.js", "./tro-choi.js", "./nhac-nen.js", "./trang-chu.js", "./am-thanh.js", "./cap-nhat.js", "./app.js", "./dong-bo.js", "./manifest.webmanifest",
  "./assets/cherry-dung.webp", "./assets/berry-dung.webp", "./assets/cherry-mat.webp", "./assets/berry-mat.webp", "./assets/cherry.webp", "./assets/berry.webp", "./assets/nen-hoa.png",
  "./assets/correct.mp3", "./assets/wrong.mp3", "./assets/nhac-suy-nghi.mp3", "./assets/app-icon-192.png", "./assets/app-icon-512.png",
  ...["baloo-2", "nunito"].flatMap(f => ["latin", "latin-ext", "vietnamese"].map(b => `./assets/fonts/${f}-${b}-wght-normal.woff2`))];
// Kho từ điển lớn (khoảng 13 MB) để riêng: tải ngầm sau khi app đã chạy, bản mới của app không phải tải lại.
const DICT = "sao-hoc-gioi-tu-dien-1";
const DICT_FILES = ["tu-1", "tu-2", "tu-3", ..."abcdefghijklmnopqrstuvwxyz".split("").map(c => `vi-du-${c}`)].map(n => `./tu-dien/${n}.js`);
const nghi = ms => new Promise(xong => setTimeout(xong, ms));
// Tải dần từng tệp từ điển còn thiếu, nghỉ giữa các tệp để máy không bị nặng.
let dangTai = false, nhuong = false;
async function luuTuDien() {
  if (dangTai) return; dangTai = true;
  try {
    const c = await caches.open(DICT), co = new Set((await c.keys()).map(r => new URL(r.url).pathname.split("/").pop()));
    for (const f of DICT_FILES) if (!nhuong && !co.has(f.split("/").pop())) { await c.add(new Request(f, { cache: "reload" })); await nghi(1500); }
  } finally { dangTai = false; }
}
// Lưu app theo từng nhóm nhỏ. Thiếu một tệp là bỏ cả bản mới, máy vẫn chạy bản cũ đầy đủ.
async function luuApp() {
  const c = await caches.open(CACHE), co = new Set((await c.keys()).map(r => r.url));
  // Lần trước tải dở (app bị đóng giữa chừng) thì tải tiếp phần còn thiếu.
  const thieu = FILES.filter(f => !co.has(new URL(f, self.location.href).href));
  for (let i = 0; i < thieu.length; i += 3) await c.addAll(thieu.slice(i, i + 3).map(f => new Request(f, { cache: "reload" })));
}
self.addEventListener("install", e => e.waitUntil((async () => {
  await luuApp();
  // Bản mới đứng chờ, cap-nhat.js chọn lúc thay. Riêng máy còn bản cũ chưa có khoi-dong.js (đến v15), iPad hay bị tắt đột ngột, thì thay luôn một lần.
  if ((await caches.keys()).some(k => { const m = /^sao-hoc-gioi-lop3-v(\d+)$/.exec(k); return m && Number(m[1]) <= 15; })) await self.skipWaiting();
})()));
self.addEventListener("message", e => {
  if (e.data === "cap-nhat") self.skipWaiting();
  if (e.data === "nhuong") nhuong = true; // có bản mới chờ thay thì ngừng tải từ điển, bản mới tải tiếp
  if (e.data === "tai-tu-dien") e.waitUntil(luuTuDien().catch(() => {}));
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("sao-hoc-gioi-") && k !== CACHE && k !== DICT).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url); if (u.origin !== self.location.origin || u.pathname.endsWith("/service-worker.js")) return;
  const trang = e.request.mode === "navigate" && /\/(index\.html)?$/.test(u.pathname), kho = u.pathname.includes("/tu-dien/") ? DICT : CACHE;
  e.respondWith((async () => {
    const c = await caches.open(kho), co = await c.match(trang ? "./index.html" : e.request); if (co) return co;
    const r = await fetch(e.request);
    if (r.status === 200) { const b = r.clone(); e.waitUntil(c.put(e.request, b).catch(() => {})); }
    return r;
  })());
});
