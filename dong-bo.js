// Khi app chạy trên claude.ai, hồ sơ Cherry và Berry được lưu chung trong kho dữ liệu của trang để dùng trên nhiều máy.
// Khi chạy như app cài trên máy (PWA), tệp này không làm gì, tiến độ vẫn lưu trên máy như trước.
(async () => {
  "use strict";
  if (!window.claude || typeof window.claude.use !== "function") return;
  let db = null; try { db = await window.claude.use("db"); } catch (_e) { return; }
  if (!db) return;
  const app = window.SaoApp, may = {};
  const ghi = id => { const m = may[id]; clearTimeout(m.hen); m.hen = setTimeout(async () => {
    if (m.dangGhi) { m.lai = true; return; }
    const p = app.hoSoCua(id); if (!m.sanSang || !p.capNhat || p.capNhat === m.daLuu) return;
    m.dangGhi = true; const moc = p.capNhat;
    try { await m.ref.set(JSON.parse(JSON.stringify(p))); m.daLuu = moc; } catch (e) { if (e && e.code === "invalid_argument") m.sanSang = false; }
    m.dangGhi = false; if (m.lai) { m.lai = false; ghi(id); }
  }, 1500); };
  ["cherry", "berry"].forEach(id => {
    const m = may[id] = { ref: db.doc("hoso/" + id), sanSang: false, daLuu: 0 };
    m.ref.onSnapshot(s => {
      if (s.metadata.hasPendingWrites) return;
      const x = s.exists ? s.data() : null, p = app.hoSoCua(id);
      if (x && Number(x.capNhat) > (p.capNhat || 0)) { m.daLuu = x.capNhat; app.napHoSo(id, JSON.parse(JSON.stringify(x))); }
      if (s.metadata.fromCache) return;
      m.sanSang = true;
      if (p.capNhat && (!x || p.capNhat > Number(x.capNhat || 0))) ghi(id);
    }, () => { m.sanSang = false; });
  });
  window.DongBo = { luu: ghi };
})();
