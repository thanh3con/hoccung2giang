// Ba kiểu bài tương tác (gõ số, sắp xếp, ghép đôi) và nút đọc to bằng giọng tiếng Việt có sẵn trên máy.
// app.js gọi DangBai.html(q, run), xong(q, run), dung(q, run), bam(nut, q, run).
(() => {
  "use strict";
  const esc = window.HinhVe.esc;
  const tron = n => { const a = Array.from({ length: n }, (_, i) => i); do { for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } } while (n > 1 && a.every((v, i) => v === i)); return a; };
  function chuanBi(q, run) {
    if (run.gia && run.choCau === q.id) return;
    run.choCau = q.id;
    if (q.kieu === "nhap") run.gia = { so: "" };
    if (q.kieu === "xep") run.gia = { kho: tron(q.manh.length), chon: [] };
    if (q.kieu === "noi") run.gia = { phai: tron(q.cap.length), noi: {}, trai: null };
  }
  const soDep = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  const MAU = ["#d42a5b", "#7a5bd0", "#2f8f55", "#c9691a", "#2b86bb"];

  function html(q, run) {
    chuanBi(q, run);
    const g = run.gia, khoa = run.checked;
    if (q.kieu === "nhap") {
      const ok = khoa && g.so === q.dapAn;
      return `<div class="db-nhap">
        <div class="db-o ${khoa ? ok ? "dung" : "sai" : ""}" role="status" aria-label="Số em đã gõ"><b>${g.so ? soDep(g.so) : "?"}</b>${q.donVi ? `<span>${esc(q.donVi)}</span>` : ""}</div>
        ${khoa ? "" : `<div class="db-phim" role="group" aria-label="Bàn phím số">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-db="so" data-v="${n}">${n}</button>`).join("")}<button type="button" class="phu" data-db="xoa-het">Xóa hết</button><button type="button" data-db="so" data-v="0">0</button><button type="button" class="phu" data-db="xoa" aria-label="Xóa một chữ số">⌫</button></div>`}
      </div>`;
    }
    if (q.kieu === "xep") {
      const the = (i, k, trong) => `<button type="button" class="db-the" data-db="${trong ? "bo" : "lay"}" data-v="${i}" ${khoa ? "disabled" : ""}>${trong ? `<i>${k + 1}</i>` : ""}<span>${esc(q.manh[i])}</span></button>`;
      const con = g.kho.filter(i => !g.chon.includes(i)), ok = khoa && dung(q, run);
      return `<div class="db-xep ${q.chu ? "chu-cai" : ""} ${q.dai || q.manh.some(m => m.length > 26) ? "doc" : ""}">
        <div class="db-khay ${khoa ? ok ? "dung" : "sai" : ""}" aria-label="Thứ tự em chọn">${g.chon.length ? g.chon.map((i, k) => the(i, k, true)).join("") : "<em>Chạm lần lượt các thẻ bên dưới. Chạm lại để bỏ ra.</em>"}</div>
        ${con.length && !khoa ? `<div class="db-kho">${con.map((i, k) => the(i, k, false)).join("")}</div>` : ""}</div>`;
    }
    const tim = p => Object.keys(g.noi).find(t => g.noi[t] === p);
    const o = (ben, i, chu, t) => { const daNoi = t !== undefined, dung1 = khoa && daNoi && (ben === "trai" ? g.noi[t] === Number(t) : Number(t) === i); return `<button type="button" data-db="${ben}" data-v="${i}" class="db-noi-o ${daNoi ? "da" : ""} ${ben === "trai" && g.trai === i ? "chon" : ""} ${khoa ? dung1 ? "dung" : "sai" : ""}" ${daNoi ? `style="--c:${MAU[Number(t) % 5]}"` : ""} ${khoa ? "disabled" : ""}>${daNoi ? `<i>${Number(t) + 1}</i>` : ""}<span>${esc(chu)}</span></button>`; };
    return `<div class="db-noi"><div>${q.cap.map((c, i) => o("trai", i, c[0], g.noi[i] !== undefined ? i : undefined)).join("")}</div><div>${g.phai.map(p => o("phai", p, q.cap[p][1], tim(p))).join("")}</div></div>${khoa ? "" : `<p class="db-nhac">${g.trai === null ? "Chạm một ô bên trái, rồi chạm ô phù hợp bên phải." : "Giờ em chạm ô phù hợp bên phải nhé."}</p>`}`;
  }
  function xong(q, run) { chuanBi(q, run); const g = run.gia; return q.kieu === "nhap" ? g.so !== "" : q.kieu === "xep" ? g.chon.length === q.manh.length : Object.keys(g.noi).length === q.cap.length; }
  function dung(q, run) { chuanBi(q, run); const g = run.gia; return q.kieu === "nhap" ? String(Number(g.so)) === String(Number(q.dapAn)) && g.so !== "" : q.kieu === "xep" ? g.chon.length === q.manh.length && g.chon.every((v, i) => q.manh[v] === q.manh[i]) : q.cap.every((c, i) => g.noi[i] !== undefined && q.cap[g.noi[i]][1] === c[1]); }
  function traLoi(q, run) { const g = run.gia; if (!g || run.choCau !== q.id) return ""; return q.kieu === "nhap" ? soDep(g.so) + (q.donVi ? " " + q.donVi : "") : q.kieu === "xep" ? g.chon.map(i => q.manh[i]).join(q.noi || ", ") : Object.entries(g.noi).map(([a, b]) => `${q.cap[a][0]} ↔ ${q.cap[b][1]}`).join("; "); }
  function phim(v, q, run) { chuanBi(q, run); const g = run.gia; if (v === "xoa") g.so = g.so.slice(0, -1); else if (v === "xoa-het") g.so = ""; else if (g.so.length < 6) g.so = g.so === "0" ? v : g.so + v; }
  function bam(nut, q, run) {
    const loai = nut.dataset.db, v = Number(nut.dataset.v); chuanBi(q, run); const g = run.gia;
    if (loai === "so") phim(nut.dataset.v, q, run);
    else if (loai === "xoa" || loai === "xoa-het") phim(loai, q, run);
    else if (loai === "lay") g.chon.push(v);
    else if (loai === "bo") g.chon = g.chon.filter(i => i !== v);
    else if (loai === "trai") { if (g.noi[v] !== undefined) delete g.noi[v]; g.trai = g.trai === v ? null : v; }
    else if (loai === "phai") {
      const cu = Object.keys(g.noi).find(t => g.noi[t] === v);
      if (g.trai === null) { if (cu !== undefined) delete g.noi[cu]; }
      else { if (cu !== undefined) delete g.noi[cu]; g.noi[g.trai] = v; g.trai = null; }
    }
  }
  window.DangBai = { html, xong, dung, bam, phim, traLoi };

  /* ---------- Đọc to ---------- */
  const may = window.speechSynthesis; let giong = null, giongAnh = null, luot = 0;
  const timGiong = () => { try { const ds = may.getVoices(); giong = ds.find(v => /^vi/i.test(v.lang)) || null; giongAnh = ds.find(v => /en[-_]GB/i.test(v.lang)) || ds.find(v => /en[-_]US/i.test(v.lang)) || ds.find(v => /^en/i.test(v.lang)) || null; document.body.classList.toggle("co-giong", !!giong); document.body.classList.toggle("co-giong-anh", !!giongAnh); } catch (_e) { giong = null; } };
  if (may) { timGiong(); try { may.addEventListener("voiceschanged", timGiong); } catch (_e) { may.onvoiceschanged = timGiong; } }
  const sachChu = s => String(s).replace(/□/g, " mấy ").replace(/(\d)[\s\u00a0](?=\d{3}(\D|$))/g, "$1").replace(/×/g, " nhân ").replace(/(\d)\s*:\s*(\d)/g, "$1 chia $2").replace(/−/g, " trừ ").replace(/\+/g, " cộng ").replace(/=/g, " bằng ").replace(/</g, " bé hơn ").replace(/>/g, " lớn hơn ").replace(/cm²/g, " xăng ti mét vuông").replace(/\bcm\b/g, "xăng ti mét").replace(/\bmm\b/g, "mi li mét").replace(/\bdm\b/g, "đề xi mét").replace(/\bkm\b/g, "ki lô mét").replace(/\bkg\b/g, "ki lô gam").replace(/\bml\b/g, "mi li lít").replace(/(\d) m\b/g, "$1 mét").replace(/(\d) g\b/g, "$1 gam").replace(/°C/g, " độ xê").replace(/1\/(\d)/g, "một phần $1").replace(/[“”"↔→_]+/g, " ");
  function doc(s) { if (!may || !giong) return; may.cancel(); const u = new SpeechSynthesisUtterance(sachChu(s)); u.voice = giong; u.lang = giong.lang; u.rate = .9; may.speak(u); return u; }
  const chuAnh = s => String(s).replace(/\p{Extended_Pictographic}|\uFE0F|\u200d/gu, "").replace(/\([^)]*\)/g, "").replace(/___/g, " ").replace(/[“”"]/g, "").trim();
  function docAnh(s, cham, xong) { if (!may || !giongAnh) { if (xong) xong(); return; } if (!xong) { luot += 1; } may.cancel(); const u = new SpeechSynthesisUtterance(chuAnh(s)); u.voice = giongAnh; u.lang = giongAnh.lang; u.rate = cham ? .55 : .85; if (xong) { u.onend = xong; u.onerror = xong; } may.speak(u); }
  // Đọc lần lượt nhiều câu, tô sáng câu đang đọc.
  function docNhieu(cau, o = []) { luot += 1; const ma = luot; let i = 0; const buoc = () => { o.forEach(x => x.classList.remove("dang-doc")); if (ma !== luot || i >= cau.length) return; const x = o[i]; if (x && x.isConnected) { x.classList.add("dang-doc"); x.scrollIntoView({ block: "nearest", behavior: "smooth" }); } docAnh(cau[i++], false, () => setTimeout(buoc, 350)); }; if (giongAnh) buoc(); }
  window.DocTo = { doc, docAnh, docNhieu, coAnh: () => !!giongAnh, dung: () => { luot += 1; if (may) may.cancel(); }, nut: (s, nhan = "Nghe đọc") => `<button type="button" class="nut-doc" data-doc="${esc(s)}">${window.BieuTuong.ve("loa")}<span>${esc(nhan)}</span></button>` };
  document.addEventListener("click", e => { const b = e.target.closest("[data-doc]"); if (b) doc(b.dataset.doc); });
})();
