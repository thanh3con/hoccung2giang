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
  /* Chọn giọng đọc: luôn ưu tiên giọng nữ. Mỗi máy có bộ giọng riêng và trình duyệt không cho biết nam hay nữ, nên nhận theo tên.
     Máy chỉ có giọng nam (Windows có sẵn "Microsoft An") thì nâng cao độ cho nhẹ và trong hơn. */
  const NU = /hoai\s?my|\blinh\b|google (us english|tiếng việt)|female|\bnữ\b|vi-vn-x-(gft|vic|vie)|zira|hazel|susan|heera|catherine|\b(jenny|aria|ana|michelle|sonia|libby|maisie|natasha|clara|emily|emma|ava|nancy|sara|amber|ashley|cora|elizabeth|monica|jane|phoebe|hollie|bella|abbi|olivia|annette|carly|freya|joanne|kim|tina|molly|leah|luna|rosa|yan|neerja|samantha|karen|moira|tessa|serena|kate|fiona|victoria|allison|martha|nicky|veena|stephanie|zoe|joelle|noelle|susan|flo|sandy|shelley|isha)\b/i;
  const NAM = /microsoft an\b|nam\s?minh|\bmale\b|\bnam\b|vi-vn-x-(vid|vif)|\b(david|mark|george|james|guy|ryan|thomas|daniel|alex|fred|oliver|arthur|aaron|gordon|rishi|ravi|sean|liam|william|christopher|eric|roger|steffan|brian|andrew|davis|jason|tony|brandon|jacob|connor|luke|mitchell|prabhat|wayne|sam|evan|nathan|tom|lee|malcolm|eddy|reed|rocko|grandpa|ralph|albert|junior|jamie)\b/i;
  const LA = /\b(bad news|good news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|kathy|grandma)\b/i;
  const may = window.speechSynthesis, hong = new Set(); let giong = null, giongAnh = null;
  const gioi = v => /female/i.test(v.name) ? "nu" : NAM.test(v.name) ? "nam" : NU.test(v.name) ? "nu" : "";
  const diem = v => (gioi(v) === "nu" ? 100 : gioi(v) === "nam" ? -100 : 0) + (LA.test(v.name) ? -150 : 0) + (/natural|premium|enhanced|neural/i.test(v.name) ? 20 : 0) + (/google/i.test(v.name) ? 8 : 0) + (/^en[-_]GB/i.test(v.lang) ? 6 : /^en[-_]US/i.test(v.lang) ? 5 : 0) + (!navigator.onLine && v.localService === false ? -400 : 0);
  const tot = (ds, r) => ds.filter(v => r.test(v.lang) && !hong.has(v.name)).sort((a, b) => diem(b) - diem(a))[0] || null;
  /* Trên iPad, iPhone: hỏi danh sách giọng làm Safari báo "giọng thay đổi", nghe báo mà hỏi lại thì dễ thành vòng lặp làm máy tắt app.
     Vì vậy máy Apple chỉ hỏi sau lần bấm nghe đầu tiên, lần đó đọc bằng giọng mặc định của máy; mọi máy chỉ hỏi lại vài lần. */
  const TAO = /iP(ad|hone|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const MAC_DINH = { vi: { name: "", lang: "vi-VN", localService: true, macDinh: true }, en: { name: "", lang: "en-US", localService: true, macDinh: true } };
  const giongVi = () => giong || (TAO && may ? MAC_DINH.vi : null), giongEn = () => giongAnh || (TAO && may ? MAC_DINH.en : null);
  const moc = t => window.CapNhat && window.CapNhat.moc && window.CapNhat.moc(t);
  const timGiong = () => { try { moc("hỏi giọng"); const ds = [...may.getVoices()]; giong = tot(ds, /^vi/i); giongAnh = tot(ds, /^en/i); document.body.classList.toggle("co-giong", !!giongVi()); document.body.classList.toggle("co-giong-anh", !!giongEn()); } catch (_e) { giong = null; } };
  // Đọc một câu. Giọng tải từ mạng bị lỗi thì bỏ giọng đó và đọc lại bằng giọng có sẵn trên máy.
  function noi(chu, anh, tocDo, xong) {
    const v = anh ? giongEn() : giongVi(); if (!v) { if (xong) xong(); return; }
    const u = new SpeechSynthesisUtterance(chu); if (!v.macDinh) u.voice = v; u.lang = v.lang; u.rate = tocDo; u.pitch = gioi(v) === "nam" ? 1.6 : 1;
    u.onend = () => { if (xong) xong(); };
    u.onerror = e => { if (v.localService === false && /^(network|synthesis-failed|synthesis-unavailable|voice-unavailable|language-unavailable)$/.test(e && e.error)) { hong.add(v.name); timGiong(); noi(chu, anh, tocDo, xong); } else if (xong) xong(); };
    may.speak(u); batGiong();
  }
  if (!TAO) { window.addEventListener("online", () => { hong.clear(); if (may) timGiong(); }); window.addEventListener("offline", () => { if (may) timGiong(); }); }
  let henGiong = 0, soLan = 0, daBat = false;
  const doiGiong = () => { moc("báo đổi giọng"); if (soLan >= (TAO ? 2 : 5)) return; clearTimeout(henGiong); henGiong = setTimeout(() => { soLan += 1; timGiong(); }, 500); };
  function batGiong() { if (daBat || !may) return; daBat = true; const lam = () => { try { may.addEventListener("voiceschanged", doiGiong); } catch (_e) { may.onvoiceschanged = doiGiong; } timGiong(); }; if (TAO) setTimeout(lam, 1200); else lam(); }
  if (TAO && may) document.body.classList.add("co-giong", "co-giong-anh"); else batGiong();
  const sachChu = s => String(s).replace(/□/g, " mấy ").replace(/(\d)[\s\u00a0](?=\d{3}(\D|$))/g, "$1").replace(/×/g, " nhân ").replace(/(\d)\s*:\s*(\d)/g, "$1 chia $2").replace(/−/g, " trừ ").replace(/\+/g, " cộng ").replace(/=/g, " bằng ").replace(/</g, " bé hơn ").replace(/>/g, " lớn hơn ").replace(/cm²/g, " xăng ti mét vuông").replace(/\bcm\b/g, "xăng ti mét").replace(/\bmm\b/g, "mi li mét").replace(/\bdm\b/g, "đề xi mét").replace(/\bkm\b/g, "ki lô mét").replace(/\bkg\b/g, "ki lô gam").replace(/\bml\b/g, "mi li lít").replace(/(\d) m\b/g, "$1 mét").replace(/(\d) g\b/g, "$1 gam").replace(/°C/g, " độ xê").replace(/1\/(\d)/g, "một phần $1").replace(/[“”"↔→_]+/g, " ");
  const nhuong = () => { if (window.DocTruyen) window.DocTruyen.tam(); }; // đang kể truyện thì tạm dừng để đọc câu vừa bấm
  function doc(s) { if (!may || !giongVi()) return; nhuong(); may.cancel(); noi(sachChu(s), false, .9); }
  const chuAnh = s => String(s).replace(/\p{Extended_Pictographic}|\uFE0F|\u200d/gu, "").replace(/\([^)]*\)/g, "").replace(/___/g, " ").replace(/[“”"]/g, "").trim();
  function docAnh(s, cham) { if (!may || !giongEn()) return; nhuong(); may.cancel(); noi(chuAnh(s), true, cham ? .55 : .85); }
  window.DocTo = { giong: () => [giong, giongAnh].map(v => v && { ten: v.name, gioi: gioi(v) }), doc, docAnh, coAnh: () => !!giongEn(), dung: () => { if (window.DocTruyen) window.DocTruyen.dung(); if (may) may.cancel(); },
    // Phần dùng chung cho doc-truyen.js
    giongCho: ngu => ngu === "en" ? giongEn() : giongVi(), batGiong, laNam: v => gioi(v) === "nam", boGiong: v => { hong.add(v.name); timGiong(); }, lamSach: (s, ngu) => ngu === "en" ? chuAnh(s) : sachChu(s).replace(/\p{Extended_Pictographic}|\uFE0F|\u200d/gu, ""),
    nut: (s, nhan = "Nghe đọc") => `<button type="button" class="nut-doc" data-doc="${esc(s)}">${window.BieuTuong.ve("loa")}<span>${esc(nhan)}</span></button>` };
  document.addEventListener("click", e => { const b = e.target.closest("[data-doc]"); if (b) { window.SaoApp.tatTieng(); doc(b.dataset.doc); } });
})();
