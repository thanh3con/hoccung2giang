/* Mở app từng bước, có đường lui khi iPad tắt app đột ngột. Tệp này chạy trước mọi tệp khác và rất nhẹ.
   - Ghi lại từng bước mở app ("nạp content.js", "vẽ home", "đã hiện home"...). Máy tắt ở đâu thì lần sau biết bước đó.
   - Lần trước bị tắt trong phút đầu: KHÔNG lao vào app ngay mà hiện trang an toàn chỉ có chữ, chờ người dùng bấm. Nhờ vậy Safari không
     tắt hai lần liền nhau và không hiện màn đen "sự cố xảy ra liên tục".
   - Mỗi lần bị tắt thì hạ một mức: 1 = bỏ tranh nền và hiệu ứng, 2 = bỏ thêm hình ở trang chủ, phông chữ và bóng, 3 = bỏ cả định dạng, chỉ còn chữ và nút.
     Mức được giữ lại; chân trang có nút để thử nâng lên.
   - Trang an toàn vẫn tự tìm bản mới, nên bản sửa lỗi luôn tới được máy đang hỏng.
   Tiến độ của bé nằm ở khóa khác, tệp này không đọc và không sửa. Thêm tệp .js, .css mới của app thì ghi vào hai danh sách dưới đây. */
window.MoApp = (() => {
  "use strict";
  const CSS = ["styles", "giao-dien", "lich-hoc", "nang-cao", "phieu-luu", "vuon", "bao-cao", "viec-chung"];
  const JS = ["ke-hoach-tuan", "lich-hoc", "nang-cao-bai", "nang-cao", "phieu-luu-truyen", "phieu-luu-trum", "phieu-luu", "vuon", "bao-cao", "viec-chung", "content", "question-bank", "extra-lop3", "fun-corner", "reading-library",
    "hinh-ve", "bieu-tuong", "sua-cau-hoi", "cau-hoi-toan", "cau-hoi-tv", "toan-loi-van", "viet-doan", "bai-hoc", "so-do-tu-duy-data", "tieng-anh-data", "tieng-anh-truyen", "tieng-anh-tu-dien", "tieng-anh-chu-de", "tieng-anh-kho",
    "dang-bai", "doc-truyen", "tieng-anh", "hoc-lieu", "tro-choi", "nhac-nen", "trang-chu", "am-thanh", "cap-nhat", "app", "dong-bo"];
  const KHOA = "sao-hoc-gioi-lop3", SO = KHOA + "-nhat-ky", MO = KHOA + "-mo-app", goc = document.documentElement, bat = Date.now();
  const CUU = /\/sua\.html$/.test(location.pathname); // đang ở trang cứu hộ sua.html
  const vao = (them = "") => { ketThuc(); if (CUU) location.href = "./" + them; else location.reload(); };
  const TAO = /iP(ad|hone|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const doc = (k, mac) => { try { return JSON.parse(localStorage.getItem(k)) || mac; } catch (_e) { return mac; } };
  const m = doc(MO, {}); m.sap = Array.isArray(m.sap) ? m.sap : []; m.muc = Math.min(3, Math.max(0, Number(m.muc) || 0));
  const luu = () => { try { localStorage.setItem(MO, JSON.stringify(m)); } catch (_e) { /* máy chặn bộ nhớ thì thôi */ } };
  const giay = () => Math.round((Date.now() - bat) / 100) / 10;

  /* ---------- Lần trước có bị tắt không ---------- */
  const so = doc(SO, {}); let sap = null;
  // Bản cũ (đến v15) chỉ có nhật ký của cap-nhat.js, dùng nó cho lần đầu chạy bản này.
  const truoc = m.phien || (so.phien && !so.phien.an ? { bat: so.phien.bat, nhip: so.phien.nhip, an: false, muc: so.phien.nhe || 0, buoc: [[0, "bản " + (so.phien.ban || "cũ") + ", màn " + so.phien.man]] } : null);
  // Trên máy tính, một cửa sổ khác đang mở app thì nhịp vẫn còn mới: đó không phải là bị tắt.
  if (truoc && !truoc.an && (TAO || bat - truoc.nhip > 7000)) {
    sap = { luc: truoc.nhip, giay: Math.max(0, Math.round((truoc.nhip - truoc.bat) / 1000)), muc: truoc.muc || 0, ban: truoc.ban || 0, buoc: (truoc.buoc || []).slice(-5) };
    m.sap = [sap, ...m.sap].slice(0, 6);
    if (!truoc.anToan && !truoc.thu) { m.muc = Math.min(3, Math.max(m.muc, sap.muc) + 1); m.lucMuc = bat; }
  }
  // Bố mẹ đã bấm "Chạy đầy đủ lại" ở bảng Phiên bản app.
  if (!sap && m.muc && Number(so.boQua) > (m.lucMuc || 0)) m.muc = 0;
  m.phien = null; luu();

  /* ---------- Ghi từng bước ---------- */
  function batPhien(them) { m.phien = Object.assign({ bat, nhip: Date.now(), muc: m.muc, an: false, buoc: [] }, them); luu(); }
  function buoc(ten) { const p = m.phien; if (!p) return; p.nhip = Date.now(); const c = p.buoc[p.buoc.length - 1]; if (c && c[1] === ten) c[0] = giay(); else p.buoc.push([giay(), ten]); if (p.buoc.length > 14) p.buoc.shift(); luu(); }
  const ketThuc = () => { if (m.phien) { m.phien.an = true; m.phien.nhip = Date.now(); luu(); } };
  addEventListener("pagehide", ketThuc);
  addEventListener("pageshow", () => { if (m.phien && !document.hidden) { m.phien.an = false; m.phien.nhip = Date.now(); luu(); } });
  document.addEventListener("visibilitychange", () => { if (document.hidden) ketThuc(); else if (m.phien) { m.phien.an = false; m.phien.nhip = Date.now(); luu(); } });
  let dem = 0; setInterval(() => { dem += 1; if (m.phien && !document.hidden && (dem < 60 || dem % 5 === 0)) { m.phien.nhip = Date.now(); luu(); } }, 1000);

  /* ---------- Nạp tệp ---------- */
  const them = (the, tt, ten) => new Promise((xong, hong) => { const e = document.createElement(the); Object.assign(e, tt); e.onload = () => { buoc("nạp " + ten); xong(); }; e.onerror = () => hong(new Error(ten)); (the === "link" ? document.head : document.body).append(e); });
  const napCss = ds => Promise.all(ds.map(f => them("link", { rel: "stylesheet", href: `./${f}.css` }, f + ".css")));
  // async = false: tải song song nhưng chạy đúng thứ tự trong danh sách.
  const napJs = ds => Promise.all(ds.map(f => { const tt = { src: `./${f}.js`, async: false }; const p = them("script", tt, f + ".js"); if (f === "cap-nhat") document.body.lastElementChild.dataset.khoa = KHOA; return p; }));
  const kieu = chu => { const s = document.createElement("style"); s.textContent = chu; document.head.append(s); };
  const NHE1 = ".muc-1 *,.muc-1 *::before,.muc-1 *::after{animation:none!important;transition:none!important;filter:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;text-wrap:wrap!important}.muc-1 body{background-image:none!important}";
  const NHE2 = ".muc-2{--font-display:system-ui,sans-serif!important;--font-body:system-ui,sans-serif!important}.muc-2 *,.muc-2 *::before,.muc-2 *::after{box-shadow:none!important;text-shadow:none!important}";
  const CHU = "body{margin:0;padding:14px;font:18px/1.55 system-ui,sans-serif;color:#2b2140;background:#fff}button,select,input{font:inherit;min-height:46px;margin:4px;padding:8px 14px;border:2px solid #d42a5b;border-radius:12px;background:#fff;color:inherit;text-align:left}[aria-pressed=true],[aria-selected=true],.active,.selected{background:#ffe6ee}.hidden,[hidden],.confetti-canvas,.bg-switcher{display:none!important}svg{max-width:min(100%,420px);max-height:40vh}svg.bt{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:3.6}img{max-width:120px;height:auto}.modal-backdrop{position:fixed;inset:0;padding:20px;background:#fff;z-index:9;overflow:auto}.toast{position:fixed;left:14px;right:14px;bottom:14px;padding:10px;background:#2b2140;color:#fff;border-radius:12px}.toast:empty{display:none}";

  async function mo() {
    batPhien(); window.MUC_NHE = m.muc; buoc("mở app");
    if (m.muc) { goc.classList.add("muc-1", "che-do-nhe"); kieu(NHE1 + (m.muc > 1 ? NHE2 : "")); }
    if (m.muc > 1) goc.classList.add("muc-2", "che-do-sieu-nhe");
    try {
      if (m.muc < 3) await napCss(CSS); else kieu(CHU);
      goc.classList.remove("dang-mo");
      await napJs(JS);
    } catch (e) { trangAnToan("Chưa tải đủ app (" + e.message + "). Kiểm tra mạng rồi bấm Mở app."); return; }
    buoc("nạp xong"); nutNang();
  }
  function nutNang() {
    if (!m.muc) return;
    const n = document.createElement("button"); n.type = "button"; n.className = "cn-nut"; n.textContent = `Bản nhẹ mức ${m.muc}. Thử nâng lên`;
    n.addEventListener("click", () => { m.muc -= 1; m.lucMuc = Date.now(); ketThuc(); location.reload(); });
    const f = document.querySelector("footer"); if (f) f.append(n);
  }

  /* ---------- Trang an toàn: chỉ có chữ và nút ---------- */
  const sach = s => String(s).replace(/[<&"]/g, "");
  const gio = t => { const d = new Date(t), h = n => String(n).padStart(2, "0"); return `${h(d.getHours())}:${h(d.getMinutes())} ngày ${d.getDate()}/${d.getMonth() + 1}`; };
  const may = () => `${TAO ? "iPad/iPhone" : "Máy tính"}, màn ${screen.width}×${screen.height}, tỉ lệ ${window.devicePixelRatio}, ${navigator.standalone ? "mở từ màn hình chính" : "mở trong trình duyệt"}. ${navigator.userAgent}`;
  const dsSap = () => m.sap.length ? `<ul>${m.sap.map(s => `<li>${gio(s.luc)}: sau ${s.giay} giây, mức ${s.muc}. ${s.buoc.map(b => `${b[0]}s ${sach(b[1])}`).join(" → ")}</li>`).join("")}</ul>` : "";
  function khung(html) {
    goc.classList.remove("dang-mo"); goc.classList.add("an-toan"); let k = document.getElementById("anToan");
    if (!k) { k = document.createElement("div"); k.id = "anToan"; k.style.cssText = "position:fixed;inset:0;z-index:2147483000;overflow:auto;padding:28px 20px;background:#fff;color:#2b2140;font:18px/1.55 system-ui,sans-serif"; document.body.append(k); }
    k.innerHTML = `<style>#anToan>div{max-width:640px;margin:0 auto}#anToan h1{margin:0 0 8px;font:700 28px/1.25 system-ui,sans-serif;color:#2b2140}#anToan button{display:block;width:100%;min-height:58px;margin:12px 0 0;padding:10px 18px;border:2px solid #d42a5b;border-radius:16px;background:#fff;color:#a81843;font:700 19px/1.3 system-ui,sans-serif}#anToan button.chinh{background:#d42a5b;color:#fff}#anToan ul{padding-left:20px;font-size:15px}#anToan small{font-size:13px;overflow-wrap:anywhere}#anToan summary{margin-top:18px;min-height:44px}</style><div>${html}</div>`;
    return k;
  }
  function trangAnToan(loi) {
    if (m.phien) m.phien.an = true;
    batPhien({ anToan: true }); buoc("trang an toàn");
    const k = khung(`<h1>Sao Học Giỏi 3</h1><p>${loi ? sach(loi) : CUU ? "Trang này sửa app khi app cứ tự tắt. Sao và bài đã làm vẫn còn nguyên. Để trang mở khoảng nửa phút cho máy tải bản mới, rồi bấm Mở app." : "Lần trước máy tự tắt app giữa chừng. Sao và bài đã làm vẫn còn nguyên. Bấm nút dưới đây để mở bản nhẹ hơn."}</p>
      <button type="button" class="chinh" data-at="mo">Mở app${m.muc ? ` (bản nhẹ mức ${m.muc})` : ""}</button>
      <button type="button" data-at="thu">Kiểm tra máy, khoảng 1 phút (dành cho bố mẹ)</button>
      <p id="anToanTin" role="status"></p>
      <details><summary>Chi tiết để gửi người sửa app</summary>${dsSap()}<small>${sach(may())}</small></details>`);
    k.onclick = e => { const n = e.target.closest("[data-at]"); if (!n) return; if (n.dataset.at === "mo") { ketThuc(); if (loi || CUU) { vao(); return; } k.remove(); goc.classList.remove("an-toan"); goc.classList.add("dang-mo"); mo(); } else if (CUU) vao("#kiem-tra"); else thu(); };
    // Tự tìm bản mới. Riêng khi chính trang an toàn vừa bị tắt thì không tự làm gì nữa, chỉ để sẵn nút.
    if (!(truoc && truoc.anToan && sap)) setTimeout(timBanMoi, 1500);
    else { const t = document.getElementById("anToanTin"); t.innerHTML = '<button type="button">Tìm bản sửa lỗi mới</button>'; t.firstChild.onclick = () => { t.textContent = "Đang tìm bản mới, đợi khoảng nửa phút."; timBanMoi(); }; }
  }
  async function timBanMoi() {
    if (window.claude || !("serviceWorker" in navigator) || location.protocol === "file:" || !document.getElementById("anToan")) return;
    try {
      buoc("trang an toàn: tìm bản mới");
      const r = await navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" }), cu = navigator.serviceWorker.controller;
      const bao = () => { const t = document.getElementById("anToanTin"); if (!t || !cu) return; t.innerHTML = '<button type="button">Đã có bản mới, bấm để dùng</button>'; t.firstChild.onclick = () => vao(); };
      navigator.serviceWorker.addEventListener("controllerchange", bao, { once: true });
      const theo = w => { if (!w || !cu) return; const xem = () => { if (w.state === "installed") w.postMessage("cap-nhat"); }; w.addEventListener("statechange", xem); xem(); };
      theo(r.waiting); r.addEventListener("updatefound", () => theo(r.installing)); theo(r.installing); await r.update();
    } catch (_e) { /* không có mạng thì thôi */ }
  }

  /* ---------- Kiểm tra máy ---------- */
  async function thu() { if (m.phien) m.phien.an = true; batPhien({ thu: true }); buoc("kiểm tra máy"); try { if (!window.KiemTra) await napJs(["kiem-tra"]); window.KiemTra.chay(); } catch (_e) { trangAnToan("Chưa tải được phần kiểm tra. Bật mạng rồi thử lại."); } }

  const ketQua = { m, luu, buoc, ketThuc, khung, may, dsSap, napCss, napJs, kieu, CSS, JS, mo, muc: () => m.muc, thu };
  const chay = () => {
    if (CUU) { trangAnToan(); return; }
    if (m.thu && m.thu.dang && !sap) { m.thu.dang = false; m.muc = m.thu.mucCu || 0; luu(); }
    if (m.thu && m.thu.dang) thu();
    else if (location.hash === "#kiem-tra") thu();
    else if (sap && (sap.giay < 60 || (m.sap[1] && sap.luc - m.sap[1].luc < 6e5))) trangAnToan();
    else mo();
  };
  setTimeout(chay, 0);
  return ketQua;
})();
