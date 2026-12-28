/* Kiểm tra máy: thử lần lượt từng thứ app dùng, mỗi thứ vài giây. Thứ nào làm máy tắt trang thì lần mở lại đánh dấu ✗ rồi thử tiếp thứ sau.
   Chỉ nạp khi bố mẹ bấm "Kiểm tra máy" ở trang an toàn, hoặc mở app với #kiem-tra. Không đụng tới tiến độ của bé. */
window.KiemTra = (() => {
  "use strict";
  const A = window.MoApp, m = A.m, nghi = ms => new Promise(x => setTimeout(x, ms));
  const ve = html => { const d = document.createElement("div"); d.className = "kt-ve"; d.style.cssText = "position:relative;width:100%;min-height:320px;overflow:hidden"; d.innerHTML = html; document.getElementById("ktSan").replaceChildren(d); return d; };
  const anh = n => `<img src="./assets/${n}-dung.webp" alt="" style="height:300px">`;
  let coMa = false; const ma = async () => { if (!coMa) { await A.napJs(A.JS.filter(f => !/^(cap-nhat|app|dong-bo)$/.test(f))); coMa = true; } };
  const BUOC = [
    ["Trang trống", async () => { ve("<p>Trang chỉ có chữ.</p>"); }],
    ["Phông chữ", async () => { A.kieu(["baloo-2", "nunito"].flatMap(f => ["latin-ext", "vietnamese", "latin"].map(b => `@font-face{font-family:"kt-${f}-${b}";font-weight:200 1000;src:url("./assets/fonts/${f}-${b}-wght-normal.woff2") format("woff2")}`)).join("")); ve(["baloo-2", "nunito"].map(f => `<p style="font:800 30px 'kt-${f}-latin','kt-${f}-vietnamese','kt-${f}-latin-ext',sans-serif">Cherry và Berry học giỏi, được thưởng nhiều sao</p>`).join("")); await document.fonts.ready; }],
    ["Ảnh Cherry và Berry", async () => { ve(anh("cherry") + anh("berry")); }],
    ["Ảnh có bộ lọc màu", async () => { ve(`<div style="filter:saturate(.86);transform:scale(.8)">${anh("cherry")}</div><div style="filter:drop-shadow(0 0 0 #4a1f3d)">${anh("berry")}</div>`); }],
    ["Làm mờ nền", async () => { ve(`${anh("cherry")}<div style="position:absolute;inset:0;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);background:rgba(255,255,255,.3)"></div>`); }],
    ["Cân dòng chữ", async () => { ve('<h2 style="text-wrap:balance;max-width:420px">Cherry ơi, mình ra vườn học nhé! Hôm nay có chín câu theo đúng tuần học ở lớp.</h2>'); }],
    ["Pháo giấy", async () => { const c = ve('<canvas style="width:100%;height:300px"></canvas>').firstChild, g = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight; for (let i = 0; i < 60; i++) { g.clearRect(0, 0, c.width, c.height); for (let k = 0; k < 70; k++) { g.fillStyle = ["#ff5c8d", "#facc15", "#10b981"][k % 3]; g.fillRect((k * 97) % c.width, (k * 31 + i * 6) % c.height, 10, 8); } await new Promise(requestAnimationFrame); } c.width = c.height = 1; }],
    ["Danh sách giọng đọc", async () => { ve(`<p>Máy có ${window.speechSynthesis ? window.speechSynthesis.getVoices().length : 0} giọng.</p>`); }],
    ["Kho lưu ngoại tuyến", async () => { const k = window.caches ? await caches.keys() : [], u = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : {}; m.thu.kho = `${k.join(", ") || "chưa có kho"}; ${Math.round((u.usage || 0) / 1048576)} MB`; ve(`<p>${m.thu.kho}</p>`); }],
    ["Nạp mã và dữ liệu", async () => { ve("<p>Đang nạp mã của app.</p>"); await ma(); }],
    ["Tranh đồi vẽ bằng nét", async () => { await ma(); ve(window.TrangChu.tranh.doi()).firstChild.style.cssText = "width:100%;height:430px"; }],
    ["Tranh bản đồ vẽ bằng nét", async () => { await ma(); ve(window.TrangChu.tranh.banDo()).firstChild.style.cssText = "width:100%;height:520px"; }],
    ["Tranh dùng như tấm ảnh", async () => { await ma(); ve(window.TrangChu.tranh.anh()).firstChild.style.cssText = "width:100%;height:430px"; }],
    ["Định dạng của app", async () => { ve('<div class="hero"><div class="hero-chu"><h1>Cherry ơi</h1><button class="btn-primary to">Bài hôm nay</button></div></div>'); await A.napCss(A.CSS); }],
    ["Trang chủ đầy đủ", async () => { await ma(); m.muc = 0; window.MUC_NHE = 0; document.documentElement.classList.remove("an-toan"); document.getElementById("anToan").style.top = "70%"; await A.napJs(["cap-nhat", "app"]); window.scrollTo(0, 600); await nghi(3000); window.scrollTo(0, 0); await nghi(2500); }]
  ];
  const dau = k => ({ ok: "✓", sap: "✗", loi: "!" }[k] || "·");
  const bang = () => `<ol style="padding-left:28px">${BUOC.map((b, i) => `<li${m.thu.kq[i] === "sap" ? ' style="color:#a81843;font-weight:700"' : ""}>${dau(m.thu.kq[i])} ${b[0]}${m.thu.kq[i] === "sap" ? ": MÁY TẮT Ở ĐÂY" : m.thu.kq[i] === "loi" ? ": lỗi " + String(m.thu.loi[i] || "").replace(/[<&]/g, "") : ""}</li>`).join("")}</ol>`;
  function ketQua() {
    m.thu.dang = false; m.thu.i = 0; m.muc = m.thu.mucCu || 0; A.luu();
    const sap = BUOC.filter((_, i) => m.thu.kq[i] === "sap").length, k = A.khung(`<h1>Kết quả kiểm tra máy</h1><p><b>${sap ? `Có ${sap} chỗ làm máy tắt.` : "Không chỗ nào làm máy tắt."}</b> Chụp cả trang này gửi người sửa app nhé.</p>${bang()}${A.dsSap()}<small>${(m.thu.kho || "").replace(/[<&]/g, "")}<br>${A.may().replace(/[<&]/g, "")}</small><button type="button" class="chinh">Mở app</button>`);
    k.style.top = "0"; k.querySelector("button").onclick = () => { A.ketThuc(); if (location.hash) history.replaceState(null, "", location.pathname); location.reload(); };
  }
  async function lam() {
    for (; m.thu.i < BUOC.length; m.thu.i += 1) {
      const i = m.thu.i, [ten, viec] = BUOC[i];
      m.thu.dang = true; A.buoc("thử: " + ten); A.luu();
      const tin = document.getElementById("ktTin"); if (tin) tin.textContent = `Bước ${i + 1}/${BUOC.length}: ${ten}`;
      await nghi(250);
      try { await viec(); await nghi(2200); m.thu.kq[i] = "ok"; } catch (e) { m.thu.kq[i] = "loi"; m.thu.loi[i] = String(e && e.message || e).slice(0, 80); }
      A.luu();
    }
    ketQua();
  }
  const san = nut => { const k = A.khung(`<h1>Kiểm tra máy</h1><p id="ktTin" role="status">${nut ? "Máy vừa tắt trang ở bước " + (m.thu.i) + ". Đợi vài giây rồi bấm Kiểm tiếp." : "Để nguyên màn hình, đừng chuyển sang app khác."}</p>${nut ? '<button type="button" class="chinh">Kiểm tiếp</button>' : ""}<div id="ktSan"></div>`); if (nut) k.querySelector("button").onclick = e => { e.target.remove(); lam(); }; };
  function chay() {
    const t = m.thu;
    if (t && t.dang) { t.kq[t.i] = "sap"; t.i += 1; t.dang = false; A.luu(); if (t.i >= BUOC.length) { ketQua(); return; } san(true); }
    else { m.thu = { i: 0, dang: false, kq: {}, loi: {}, mucCu: m.muc }; A.luu(); san(false); lam(); }
  }
  return { chay, BUOC };
})();
