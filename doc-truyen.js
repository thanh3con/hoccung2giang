/* Kể truyện: đọc liền cả truyện, có biểu cảm.
   - Lời dẫn được gộp thành đoạn dài và xếp hàng sẵn cho máy đọc, nên không bị ngắt sau từng câu.
   - Lời nhân vật (trong ngoặc kép) đổi độ cao và nhịp theo vai: ông Bụt chậm và ấm, trẻ em trong và nhanh, hổ trầm...
   - Đoạn buồn đọc chậm lại, đoạn hồi hộp hoặc vui đọc nhanh hơn. Câu đang đọc được tô sáng.
   Cách dùng: DocTruyen.tao(khoa, {ngu, ten, doan, ket, vai}) trả về thanh nghe; DocTruyen.chu(khoa, i) trả về đoạn i đã chia câu. */
(() => {
  "use strict";
  const { esc } = window.HinhVe, bt = window.BieuTuong.ve, may = window.speechSynthesis;
  const kho = new Map(), TOC = [["cham", "Chậm", .8], ["vua", "Vừa", 1], ["nhanh", "Nhanh", 1.2]];
  let toc = "vua"; try { toc = localStorage.getItem("sao-hoc-gioi-lop3-toc-ke") || "vua"; } catch (_e) { /* dùng mức vừa */ }
  if (!TOC.some(t => t[0] === toc)) toc = "vua";

  /* ---------- Vai và giọng: [nhịp, độ cao] ---------- */
  const tu = (...ds) => new RegExp(`(?:^|[^\\p{L}])(?:${ds.join("|")})(?![\\p{L}])`, "iu");
  const VAI_VI = [
    [tu("hổ", "cọp", "sư tử", "voi", "gấu", "chằn tinh", "đại bàng", "trăn tinh", "quỷ", "sói", "cá sấu", "thuồng luồng"), [.86, .76]],
    [tu("bụt", "tiên ông", "thần", "ngọc hoàng", "cụ", "ông lão", "bà lão", "lão", "già", "ông", "bà", "sư"), [.84, .87]],
    [tu("vua", "chúa", "quan", "sứ giả", "sứ thần", "phú ông", "địa chủ", "tướng", "trời", "thầy"), [.88, .83]],
    [tu("dì ghẻ", "mụ", "mẹ con", "hoàng hậu", "chủ quán"), [1, .95]],
    [tu("mẹ", "cô giáo", "vợ", "chị"), [.93, 1.08]],
    [tu("bé", "em", "cám", "tấm", "cậu", "nàng", "cô", "công chúa", "thỏ", "chim", "quạ", "cóc", "ếch", "chuột", "cua", "kiến", "ve", "gà", "vịt", "mèo", "dê", "cừu", "sóc", "nai", "rùa", "cáo", "lan", "bi", "tí", "tèo", "nam", "học trò", "đứa trẻ", "trẻ"), [.97, 1.26]],
    [tu("quỳnh", "anh", "chàng", "cuội", "người em", "người anh", "nông dân", "bác", "chú"), [.94, .96]]
  ], VAI_VI_KHAC = [.94, 1.13];
  const VAI_EN = [
    [tu("lion", "tiger"), [.78, .74]], [tu("mouse", "bird", "dove", "ant", "miu", "sao", "monkey"), [.95, 1.34]], [tu("turtle"), [.72, .92]], [tu("rabbit"), [1, 1.22]],
    [tu("grandma"), [.78, .9]], [tu("dad", "mr long", "mr", "man", "big brother", "ben", "bill", "nam", "minh"), [.86, .84]], [tu("mum", "ms hoa", "ms"), [.84, 1.02]],
    [tu("little brother", "cherry", "mary", "lucy"), [.9, 1.24]], [tu("berry", "linh", "mai", "girl"), [.88, 1.1]]
  ], VAI_EN_KHAC = [.88, 1.16];
  const KE = { vi: { thuong: [.92, 1.02], buon: [.83, .93], gay: [.99, 1.07], vui: [.97, 1.11] }, en: { thuong: [.9, 1.02], vui: [.9, 1.08] } };
  // Tâm trạng của lời dẫn, xét theo từng đoạn văn. Truyện tiếng Anh câu rất ngắn nên lời dẫn giữ một giọng cho liền mạch.
  const TAM_TRANG = [["buon", tu("khóc", "nức nở", "qua đời", "buồn", "đau xót", "đau đớn", "thương nhớ", "hối hận", "hóa đá", "tủi", "xót xa", "kiệt sức")], ["gay", tu("bỗng", "đột nhiên", "bất ngờ", "thình lình", "hoảng", "gầm", "sấm", "giật mình", "đuổi theo", "nổi giận", "đánh nhau", "giao chiến")], ["vui", tu("vui mừng", "sung sướng", "hạnh phúc", "reo", "cười", "mừng rỡ", "tưng bừng", "hớn hở")]];
  function vaiCua(ngu, truoc, sau, cu) {
    const en = ngu === "en", V = en ? VAI_EN : VAI_VI, tim = s => { for (const [r, g] of V) if (r.test(s)) return g; return null; };
    // Người nói thường đứng đầu mệnh đề sát lời thoại: "Bụt hiện ra, hiền từ hỏi: ...". Xét ngược từng mệnh đề, lấy chữ xuất hiện sớm nhất.
    const somNhat = s => { let kq = null, vt = 1e9; for (const [r, g] of V) { const m = r.exec(s); if (m && m.index < vt) { vt = m.index; kq = g; } } return kq; };
    if (en) { const m = /^[\s,]*(?:says?|asks?|said)\s+([^.!?"]*)/i.exec(sau) || /^[\s,]*([^.!?"]*?)\s(?:says?|asks?)\b/i.exec(sau); if (m) { if (/^(he|she|they|i)$/i.test(m[1].trim())) return cu || VAI_EN_KHAC; return tim(m[1]) || VAI_EN_KHAC; } }
    const cauCuoi = truoc.replace(/[\s:,]+$/, "").split(/[.!?…]\s/).pop(), md = cauCuoi.split(/[,;]/).reverse();
    for (const x of md) { const g = somNhat(x); if (g) return g; }
    return en ? (cu || VAI_EN_KHAC) : VAI_VI_KHAC;
  }

  /* ---------- Chia truyện thành câu và lượt đọc ---------- */
  const CAU = /[^.!?…]*[.!?…]+['"”’]*[.,]?\s*|[^.!?…]+$/g;
  const chiaCau = s => s.match(CAU) || [s];
  function phanTich(d) {
    const ngu = d.ngu, manh = [], cau = []; let vaiCu = null;
    const lam = s => window.DocTo.lamSach(s, ngu);
    [...d.doan, ...(d.ket ? [d.ket] : [])].forEach((doan, b) => {
      const tt = ngu === "en" ? "thuong" : (TAM_TRANG.find(([, r]) => r.test(doan)) || ["thuong"])[0], ke = KE[ngu][tt];
      let mo = "", vt = 0, vai = null, thoai = false, trich = "";
      if (d.ket && b === d.doan.length) manh.push({ c: -1, chu: ngu === "vi" ? "Bài học của câu chuyện." : "", g: KE[ngu].thuong, b });
      chiaCau(doan).forEach(c => {
        const i = cau.push({ b, chu: c }) - 1; let dem = "";
        const day = () => { const chu = lam(dem).replace(/^[\s.,;:]+(?=\S)|^[\s.,;:]+$/g, "").trim(); if (/[\p{L}\d]/u.test(chu)) manh.push({ c: i, b, chu, thoai: thoai || !!(d.vai), g: d.vai ? vaiTen(d.vai[b]) : thoai ? camXuc(vai, trich) : ke }); dem = ""; };
        for (let k = 0; k < c.length; k++, vt++) {
          const x = c[k], ngoac = /["“”]/.test(x) || (ngu === "vi" && /['‘’]/.test(x));
          if (!ngoac) { dem += x; continue; }
          if (!mo) { const het = doan.slice(vt + 1).search(ngu === "vi" ? (/['‘’]/.test(x) ? /['’]/ : /["”]/) : /["”]/), trong = het < 0 ? "" : doan.slice(vt + 1, vt + 1 + het), truoc = doan.slice(0, vt); mo = x; if (ngu === "en" || /:\s*$/.test(truoc) || (/[.!?…]$/.test(trong) && trong.length > 6)) { day(); thoai = true; trich = trong; vai = vaiCu = vaiCua(ngu, truoc, doan.slice(vt + 2 + het), vaiCu); } }
          else { if (thoai) day(); mo = ""; thoai = false; }
        }
        day();
      });
    });
    // Tiếng Anh: "says the mouse" đọc luôn cùng giọng với lời thoại, khỏi đổi giọng nhiều lần gây ngắt quãng.
    if (ngu === "en") manh.forEach((m, i) => { const t = manh[i - 1]; if (t && !m.thoai && t.thoai && t.b === m.b && /^(says|asks|he says|she says|she asks)\b/i.test(m.chu)) { const k = m.chu.search(/, and |\. /); if (k < 0 || k > 60) m.g = t.g; else { const sau = m.chu.slice(k).replace(/^[,.]\s*/, ""); m.chu = m.chu.slice(0, k + 1); m.g = t.g; if (sau) manh.splice(i + 1, 0, { c: m.c, b: m.b, chu: sau, g: KE.en.thuong }); } } });
    return { cau, manh };
  }
  const vaiTen = t => { for (const [r, g] of VAI_EN) if (r.test(t)) return g; return VAI_EN_KHAC; };
  const camXuc = ([n, c], s) => /!/.test(s) ? [n + .05, c * 1.07] : /\?/.test(s) ? [n, c * 1.05] : /\.\.\.|…/.test(s) ? [n - .06, c] : [n, c];
  // Gộp các mảnh cùng giọng thành một lượt đọc dài; chỉ tách ở chỗ đổi giọng hoặc hết đoạn văn.
  function luotDoc(d, tuCau, v) {
    const dai = /google/i.test(v.name) && v.localService === false ? 200 : d.ngu === "en" ? 900 : 420, l = [];
    if (tuCau <= 0 && d.ten) l.push({ chu: d.ten + ".", g: KE[d.ngu].vui, ph: [{ c: -1, at: 0 }] });
    d.pt.manh.forEach((m, i) => {
      const c = m.c < 0 ? (d.pt.manh[i + 1] || m).c : m.c; if (c < tuCau) return;
      const t = l[l.length - 1], cung = t && t.g[0] === m.g[0] && t.g[1] === m.g[1] && t.ph[0].c >= 0, moiDoan = t && t.b !== m.b;
      if (cung && t.chu.length + m.chu.length < (dai === 200 ? 200 : moiDoan ? dai : 900)) { t.ph.push({ c: m.c, at: t.chu.length + 1 }); t.chu += (moiDoan && d.ngu === "vi" ? "\n" : " ") + m.chu; t.b = m.b; }
      else l.push({ chu: m.chu, g: m.g, b: m.b, ph: [{ c: m.c, at: 0 }] });
    });
    return l;
  }

  /* ---------- Phát ---------- */
  let S = null, ma = 0, nhip = 0, cuon = 0, khoaMan = null, giu = [];
  const sach = () => !!(may && S);
  async function giuMan(bat) { try { if (bat && navigator.wakeLock && !khoaMan) khoaMan = await navigator.wakeLock.request("screen"); else if (!bat && khoaMan) { await khoaMan.release(); khoaMan = null; } } catch (_e) { khoaMan = null; } }
  function phat(khoa, tuCau = 0) {
    const d = kho.get(khoa), v = d && window.DocTo.giongCho(d.ngu); if (!d || !v || !may) return;
    if (!d.pt) d.pt = phanTich(d);
    if (window.SaoApp) window.SaoApp.tatTieng();
    const dangNoi = may.speaking || may.pending; ma += 1; const m = ma; may.cancel();
    const ds = luotDoc(d, tuCau, v), nam = window.DocTo.laNam(v), he = TOC.find(t => t[0] === toc)[2];
    S = { khoa, d, cau: Math.max(0, tuCau), chay: true, ket: S && S.ket, cps: 14 * he, im: 0 };
    giu = ds.map((l, i) => {
      const u = new SpeechSynthesisUtterance(l.chu); if (!v.macDinh) u.voice = v; u.lang = v.lang;
      u.rate = Math.max(.5, Math.min(1.6, l.g[0] * he)); u.pitch = Math.max(.5, Math.min(2, l.g[1] * (nam ? 1.5 : 1)));
      const dat = n => { let c = l.ph[0].c; for (const p of l.ph) if (p.at <= n) c = p.c; if (c >= 0 && S && c !== S.cau) { S.cau = c; ve(); } };
      u.onstart = () => { if (m !== ma) return; S.l = l; S.dat = dat; S.tu = Date.now(); S.moc = false; dat(0); ve(); };
      u.onboundary = e => { if (m !== ma) return; S.moc = true; dat(e.charIndex); };
      u.onend = () => { if (m !== ma) return; const s = (Date.now() - S.tu) / 1000; if (l.chu.length > 60 && s > 1) S.cps = l.chu.length / s; if (i === ds.length - 1) xong(); };
      u.onerror = e => { if (m !== ma) return; if (v.localService === false && /network|unavailable|synthesis-failed/.test(e.error || "")) { window.DocTo.boGiong(v); phat(khoa, S.cau); } else if (/not-allowed/.test(e.error || "")) tam(); else if (i === ds.length - 1) xong(); };
      return u;
    });
    const noi = () => { if (m === ma) { giu.forEach(u => may.speak(u)); window.DocTo.batGiong(); } };
    if (dangNoi) setTimeout(noi, 90); else noi();
    clearInterval(nhip); nhip = setInterval(canh, 250); giuMan(true); ve();
  }
  // Máy không báo vị trí thì ước theo thời gian; máy tự im giữa chừng thì đọc tiếp.
  function canh() {
    if (!S || !S.chay) return;
    if (!document.querySelector(`[data-dt="${S.khoa}"]`)) { dung(); return; }
    if (S.l && !S.moc && Date.now() - S.tu > 1200) S.dat(Math.min(S.l.chu.length - 1, (Date.now() - S.tu) / 1000 * S.cps));
    if (may.speaking || may.pending) { S.im = 0; return; }
    S.im += 1; if (S.im > 8) { const lap = S.ket === S.cau, c = S.cau + (lap ? 1 : 0), k = S.khoa; S.ket = S.cau; if (c >= S.d.pt.cau.length) xong(); else phat(k, c); }
  }
  function nghi() { ma += 1; giu = []; clearInterval(nhip); if (may) may.cancel(); giuMan(false); }
  function tam() { if (!S || !S.chay) return; nghi(); S.chay = false; ve(); }
  function dung() { if (!S) return; nghi(); const k = S.khoa; S = null; ve(k); }
  function xong() { const k = S.khoa; nghi(); S = null; ve(k); const o = document.querySelector(`[data-dt="${k}"]`); if (o) o.classList.add("het"); }
  function bam(khoa) { if (S && S.khoa === khoa) { if (S.chay) tam(); else phat(khoa, S.cau); } else phat(khoa, 0); }

  /* ---------- Vẽ ---------- */
  const NUT = { choi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13L19 12z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>', nghi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/></svg>' };
  function ve(cu) {
    const k = S ? S.khoa : cu; if (!k) return;
    document.querySelectorAll("[data-dt]").forEach(o => {
      const la = S && o.dataset.dt === S.khoa, chay = la && S.chay, nho = o.classList.contains("nho"), nut = o.querySelector("[data-dt-choi]"); if (!nut) return;
      const chu = chay ? "Tạm dừng" : la ? "Nghe tiếp" : nho ? "Nghe kể" : o.dataset.nhan;
      if (o.dataset.tt !== chu) { o.dataset.tt = chu; nut.innerHTML = `${chay ? NUT.nghi : NUT.choi}${nho ? `<span>${chu}</span>` : ""}`; nut.setAttribute("aria-label", chu); const t = o.querySelector(".dt-ten"); if (t) t.textContent = chu; }
      o.classList.toggle("chay", !!chay); if (la) o.classList.remove("het");
      const i = o.querySelector(".vach i"); if (i && la) i.style.width = `${Math.round((S.cau + 1) / S.d.pt.cau.length * 100)}%`; else if (i && !la) i.style.width = "0";
    });
    const c = S && S.d.pt.cau[S.cau], moi = S ? [...document.querySelectorAll(`[data-dt-c="${S.khoa}:${S.cau}"],[data-dt-d="${S.khoa}:${c.b}"]`)] : [];
    document.querySelectorAll(".dang-doc").forEach(x => { if (!moi.includes(x)) x.classList.remove("dang-doc"); });
    moi.forEach(x => { if (x.classList.contains("dang-doc")) return; x.classList.add("dang-doc"); const r = x.getBoundingClientRect(); if (S.chay && Date.now() - cuon > 4000 && (r.top < innerHeight * .2 || r.bottom > innerHeight * .8)) x.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  }
  function tao(khoa, d, nho) {
    const cu = kho.get(khoa); if (!cu) kho.set(khoa, d);
    if (nho) return `<div class="dt nho" data-dt="${khoa}"><button type="button" data-dt-choi="${khoa}" aria-label="Nghe kể">${NUT.choi}<span>Nghe kể</span></button></div>`;
    const phut = Math.max(1, Math.round([...d.doan, d.ket || ""].join(" ").length / 13 / 60)), nhan = d.nhan || "Nghe kể cả truyện";
    return `<div class="dt" data-dt="${khoa}" data-nhan="${nhan}"><button type="button" class="dt-choi" data-dt-choi="${khoa}" aria-label="${nhan}">${NUT.choi}</button><div class="dt-giua"><p><b class="dt-ten">${nhan}</b><small>khoảng ${phut} phút</small></p><div class="vach"><i style="width:0"></i></div></div><div class="dt-toc" role="group" aria-label="Tốc độ kể">${TOC.map(([k, t]) => `<button type="button" data-dt-toc="${k}" aria-pressed="${toc === k}">${t}</button>`).join("")}</div><button type="button" class="dt-lai" data-dt-lai="${khoa}">Từ đầu</button>${window.DocTo.giongCho(d.ngu) ? "" : `<p class="dt-thieu">Máy này chưa có giọng đọc ${d.ngu === "en" ? "tiếng Anh" : "tiếng Việt"}. Trên máy tính Windows, bố mẹ mở app bằng trình duyệt Edge là nghe được.</p>`}</div>`;
  }
  // Đoạn thứ i của truyện, mỗi câu một thẻ để tô sáng và chạm vào là kể tiếp từ câu đó.
  function chu(khoa, i, ve1 = esc) { const d = kho.get(khoa); if (!d.pt) d.pt = phanTich(d); return d.pt.cau.map((c, n) => c.b === i ? `<span class="dt-cau" data-dt-c="${khoa}:${n}">${ve1(c.chu)}</span>` : "").join(""); }

  document.addEventListener("click", e => {
    if (e.target.closest("[data-w]")) return; const n = e.target.closest("[data-dt-choi],[data-dt-toc],[data-dt-lai],[data-dt-tu],[data-dt-c]"); if (!n) return; const x = n.dataset;
    if (x.dtChoi) bam(x.dtChoi);
    else if (x.dtLai) phat(x.dtLai, 0);
    else if (x.dtToc) { toc = x.dtToc; try { localStorage.setItem("sao-hoc-gioi-lop3-toc-ke", toc); } catch (_e) { /* bỏ qua */ } document.querySelectorAll("[data-dt-toc]").forEach(b => b.setAttribute("aria-pressed", b.dataset.dtToc === toc)); if (S && S.chay) phat(S.khoa, S.cau); }
    else if (x.dtTu) { const [k, b] = x.dtTu.split(":"), d = kho.get(k); if (!d.pt) d.pt = phanTich(d); phat(k, d.pt.cau.findIndex(c => c.b === Number(b))); }
    else if (x.dtC && String(getSelection()).trim() === "") { const [k, c] = x.dtC.split(":"); phat(k, Number(c)); }
  });
  ["wheel", "touchmove"].forEach(l => window.addEventListener(l, () => { cuon = Date.now(); }, { passive: true }));
  window.addEventListener("pagehide", () => dung());
  window.DocTruyen = { tao, chu, tam, dung, sau: () => { if (S && !document.querySelector(`[data-dt="${S.khoa}"]`)) dung(); else if (S) ve(); }, thu: (d, v) => { d.pt = phanTich(d); return luotDoc(d, 0, v || { name: "x", localService: true }); }, dangKe: sach };
})();
