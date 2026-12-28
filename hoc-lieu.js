// Các góc học tập: Bài học, Sơ đồ tư duy, Toán có lời văn, Viết đoạn văn, Bảng nhân chia, Khéo tay.
// app.js gọi HocLieu.trang(ten) để lấy HTML và HocLieu.sau(view) sau khi gắn vào trang. Dữ liệu tiến độ lấy qua window.SaoApp.
(() => {
  "use strict";
  const { ve: hinh, esc } = window.HinhVe, bt = window.BieuTuong.ve, docNut = window.DocTo.nut;
  const app = () => window.SaoApp, hs = () => app().hoSo();
  const mods = mon => window.GRADE3_COURSES[mon].modules, modById = id => [...mods("math"), ...mods("vietnamese"), ...mods("english")].find(m => m.id === id);
  const st = { mon: "math", bai: null, soDo: null, che: false, tungNhanh: 0, lv: null, vd: null, vdNhom: "nguoi", nhan: 7, nhanCot: 6, cheTich: false, ktLoc: "tat-ca" };
  const so = window.HinhVe.so;
  const monTab = hl => `<div class="mon-tab" role="tablist" aria-label="Chọn môn">${[["math", "Toán"], ["vietnamese", "Tiếng Việt"], ["english", "Tiếng Anh"]].map(([k, t]) => `<button type="button" role="tab" aria-selected="${st.mon === k}" data-hl="mon" data-v="${k}">${t}</button>`).join("")}</div>`;
  const lui = (nhan, hl) => `<button type="button" class="lui" data-hl="${hl}">← ${nhan}</button>`;
  const dau = (ten, mo, phai = "") => `<header class="hl-dau"><div><h1>${ten}</h1><p>${mo}</p></div>${phai}</header>`;
  const khung = f => f ? `<figure class="hv-khung">${hinh(f)}</figure>` : "";

  /* ================= Bài học ================= */
  const LH = window.LichHoc, tenKy = ky => LH.tenKy(ky) + (LH.luc().pha === "he" ? "" : ky === LH.luc().ky ? " (đang học)" : ky === 2 ? " (chưa học)" : " (đã học xong)");
  function baiHoc() {
    const B = window.BAI_HOC;
    if (st.mon === "english") return `<section class="hl">${dau("Bài học", "Tiếng Anh có trang riêng: từ mới, mẫu câu, phát âm, hội thoại và đoạn đọc.", monTab())}<div class="the-luoi">${mods("english").map((m, i) => `<button type="button" class="the-bai ton-${Math.floor(i / 5)}" data-hl="mo-bai" data-v="${m.id}"><span class="the-bt">${i + 1}</span><span><b lang="en">${esc(m.title.replace(/^Unit \d+: /, ""))}</b><small>${esc(m.region)}</small></span></button>`).join("")}</div></section>`;
    if (!st.bai) return `<section class="hl">${dau("Bài học", "Mỗi bài có hình, ví dụ làm từng bước và câu tự thử.", monTab())}
      ${[1, 2].map(ky => `<h2 class="nhom-ten">${tenKy(ky)}</h2><div class="the-luoi">${mods(st.mon).filter(m => LH.kyCua(window.KE_HOACH.tuanChang(m.id)) === ky).map((m, i) => `<button type="button" class="the-bai ton-${i % 4}" data-hl="mo-bai" data-v="${m.id}"><span class="the-bt">${bt(m.id)}</span><span><b>${esc(m.title)}</b><small>${esc(B[m.id].sgk)}${m.id === "m-shapes" ? ". Chu vi, diện tích là phần học kì II" : ""}</small></span></button>`).join("")}</div>`).join("")}
      <button type="button" class="dai-ngan" data-nav="knowledge">${bt("sach")}<span><b>Ôn nhanh theo giai đoạn</b><small>Kiến thức giữa kì, cuối kì và cuối năm</small></span></button></section>`;
    const b = B[st.bai], m = modById(st.bai), ds = mods(st.mon), at = ds.indexOf(m);
    return `<section class="hl bai">${lui("Tất cả bài học", "dong-bai")}
      <header class="bai-dau"><span class="the-bt to">${bt(m.id)}</span><div><h1>${esc(m.title)}</h1><p>${esc(b.mo)}</p><small>${esc(b.sgk)}</small></div>${docNut(b.mo)}</header>
      <ol class="bai-y">${b.y.map((y, i) => `<li class="y"><div class="y-chu"><h2><i>${i + 1}</i>${esc(y.ten)}</h2>${y.loi.map(l => `<p>${esc(l)}</p>`).join("")}${docNut(y.ten + ". " + y.loi.join(" "))}</div>${khung(y.fig)}${y.vd ? `<div class="vd"><p class="vd-de"><b>Ví dụ.</b> ${esc(y.vd.de)}</p><ol>${y.vd.buoc.map(s => `<li>${esc(s)}</li>`).join("")}</ol><p class="vd-dap">Kết quả: <b>${esc(y.vd.dap)}</b></p></div>` : ""}</li>`).join("")}</ol>
      <div class="bai-cuoi"><section class="nham"><h2>Chỗ hay nhầm</h2>${b.nham.map(([s, d]) => `<p><del>${esc(s)}</del><span>${esc(d)}</span></p>`).join("")}</section>
      <section class="thu"><h2>Em tự thử</h2>${b.thu.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</section></div>
      <div class="hl-nut"><button type="button" class="btn-primary" data-module="${m.id}">Luyện 20 câu</button>${m.id === "m-shapes" ? '<button type="button" class="btn-secondary" data-module="m-shapes@2">Luyện chu vi, diện tích (học kì II)</button>' : ""}<button type="button" class="btn-secondary" data-hl="mo-sodo" data-v="${m.id}">Xem sơ đồ tư duy</button></div>
      <nav class="truoc-sau">${ds[at - 1] ? `<button type="button" data-hl="mo-bai" data-v="${ds[at - 1].id}">← ${esc(ds[at - 1].title)}</button>` : "<span></span>"}${ds[at + 1] ? `<button type="button" data-hl="mo-bai" data-v="${ds[at + 1].id}">${esc(ds[at + 1].title)} →</button>` : ""}</nav></section>`;
  }

  /* ================= Sơ đồ tư duy ================= */
  const MAU = ["#d42a5b", "#7a5bd0", "#2f8f55", "#c9691a", "#2b86bb", "#b8389a"];
  const nang = n => 2.2 + n.y.reduce((s, y) => s + 1 + (y.vd ? .8 : 0) + y.chu.length / 40, 0) + (n.fig ? 4 : 0);
  function chia(ds) { const tong = ds.reduce((s, n) => s + nang(n), 0); let tot = 1, cach = Infinity, trai = 0; ds.slice(0, -1).forEach((n, i) => { trai += nang(n); const d = Math.abs(tong - 2 * trai); if (d < cach) { cach = d; tot = i + 1; } }); return tot; }
  function soDo() {
    const S = window.SO_DO;
    if (!st.soDo) return `<section class="hl">${dau("Sơ đồ tư duy", "Mỗi sơ đồ gom cả bài vào một hình. Chạm vào để mở.", monTab())}
      ${S.nhom[st.mon].map(([ten, ids]) => `<h2 class="nhom-ten">${ten}</h2><div class="the-luoi">${ids.map((id, i) => { const m = S.maps[id]; return `<button type="button" class="the-sd" data-hl="mo-sodo" data-v="${id}"><svg viewBox="0 0 120 84" aria-hidden="true">${m.nhanh.map((_, k) => { const n = m.nhanh.length, a = -Math.PI / 2 + k / n * 2 * Math.PI, x = 60 + 46 * Math.cos(a), y = 42 + 31 * Math.sin(a); return `<path d="M60 42Q${60 + 10 * Math.cos(a)} ${42 + 26 * Math.sin(a)} ${x} ${y}" stroke="${MAU[k % 6]}" stroke-width="4.500" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="8" fill="${MAU[k % 6]}"/>`; }).join("")}<circle cx="60" cy="42" r="15" fill="#fff" stroke="#4a1f3d" stroke-width="3"/>${m.giua ? `<text x="60" y="43" font-size="18" text-anchor="middle" dominant-baseline="central">${m.giua}</text>` : ""}</svg><span><b>${esc(m.ten)}</b><small>${esc(m.ngan)}</small></span></button>`; }).join("")}</div>`).join("")}</section>`;
    const m = S.maps[st.soDo], cat = chia(m.nhanh), ds = S.nhom[st.mon].flatMap(g => g[1]), at = ds.indexOf(m.id), coBai = !!window.BAI_HOC[m.id] || m.anh;
    const loi = n => `${n.ten}. ${n.y.map(y => y.chu + (y.vd ? ", ví dụ " + y.vd : "")).join(". ")}`;
    const nhanh = (n, i) => `<section class="sd-nhanh ${st.tungNhanh && i >= st.tungNhanh ? "an" : ""}" style="--c:${MAU[i % 6]}"><h2 class="sd-ten"><span>${bt(n.bt)}</span>${esc(n.ten)}${m.anh ? "" : `<button type="button" class="nut-doc nho" data-doc="${esc(loi(n))}" aria-label="Nghe nhánh ${esc(n.ten)}">${bt("loa")}</button>`}</h2><ul>${n.y.map(y => `<li class="sd-la ${y.en ? "co-loa" : ""}"><p>${esc(y.chu)}</p>${y.en ? `<button type="button" class="nghe" data-en="${esc(y.en)}" aria-label="Nghe">${bt("loa")}</button>` : ""}${y.vd ? `<p class="sd-vd">${esc(y.vd)}</p>` : ""}<button type="button" class="sd-che" data-hl="hien">Chạm để xem</button></li>`).join("")}${n.fig ? `<li class="sd-la sd-hinh"><button type="button" data-hl="phong" aria-label="Phóng to hình">${hinh(n.fig)}</button></li>` : ""}</ul></section>`;
    const nv = app().nhanVat();
    return `<section class="hl">${lui("Tất cả sơ đồ", "dong-sodo")}
      ${dau(esc(m.ten), "Đọc từng nhánh theo màu. Sau đó che đi xem mình nhớ được bao nhiêu.", `<div class="sd-dk"><button type="button" class="btn-secondary" data-hl="tung-nhanh">${st.tungNhanh ? "Hiện cả sơ đồ" : "Mở từng nhánh"}</button><button type="button" class="btn-secondary ${st.che ? "bat" : ""}" data-hl="che" aria-pressed="${st.che}">${st.che ? "Hiện lại chữ" : "Che đi để tự nhớ"}</button></div>`)}
      <div class="sd-ban ${st.che ? "che" : ""}"><svg class="sd-day" aria-hidden="true"></svg><div class="sd-giua"><img src="${nv.mat}" alt=""><strong>${esc(m.ten)}</strong></div><div class="sd-cot trai">${m.nhanh.slice(0, cat).map(nhanh).join("")}</div><div class="sd-cot phai">${m.nhanh.slice(cat).map((n, i) => nhanh(n, i + cat)).join("")}</div></div>
      ${st.tungNhanh && st.tungNhanh < m.nhanh.length ? `<div class="hl-nut giua"><button type="button" class="btn-primary" data-hl="nhanh-tiep">Mở nhánh tiếp theo (${st.tungNhanh}/${m.nhanh.length})</button></div>` : ""}
      <div class="hl-nut">${coBai ? `<button type="button" class="btn-primary" data-module="${m.id}">Luyện 20 câu</button><button type="button" class="btn-secondary" data-hl="mo-bai" data-v="${m.id}">Xem bài học đầy đủ</button>` : m.id === "loi-van" ? '<button type="button" class="btn-primary" data-nav="loivan">Làm toán có lời văn</button>' : m.id === "viet-cam-nghi" ? '<button type="button" class="btn-primary" data-nav="vietvan">Viết đoạn văn</button>' : '<button type="button" class="btn-primary" data-start-game="spelling-doc">Chơi Bác sĩ chính tả</button>'}</div>
      <nav class="truoc-sau">${ds[at - 1] ? `<button type="button" data-hl="mo-sodo" data-v="${ds[at - 1]}">← ${esc(S.maps[ds[at - 1]].ten)}</button>` : "<span></span>"}${ds[at + 1] ? `<button type="button" data-hl="mo-sodo" data-v="${ds[at + 1]}">${esc(S.maps[ds[at + 1]].ten)} →</button>` : ""}</nav></section>`;
  }
  const rong = matchMedia("(min-width: 900px)"), f1 = n => Math.round(n * 10) / 10;
  function veDay(ban) {
    const svg = ban.querySelector(".sd-day"), goc = ban.getBoundingClientRect(); if (!goc.width) return;
    const o = el => { const r = el.getBoundingClientRect(); return { l: r.left - goc.left, r: r.right - goc.left, t: r.top - goc.top, b: r.bottom - goc.top, y: (r.top + r.bottom) / 2 - goc.top }; };
    const g = o(ban.querySelector(".sd-giua")), cong = (x1, y1, x2, y2) => `M${f1(x1)} ${f1(y1)}C${f1((x1 + x2) / 2)} ${f1(y1)} ${f1((x1 + x2) / 2)} ${f1(y2)} ${f1(x2)} ${f1(y2)}`;
    const than = [], canh = [];
    ban.querySelectorAll(".sd-nhanh:not(.an)").forEach(n => {
      const c = n.style.getPropertyValue("--c"), h = o(n.querySelector(".sd-ten")), trai = n.parentNode.classList.contains("trai");
      if (rong.matches) than.push(`<path d="${trai ? cong(g.l + 30, g.y, h.r - 6, h.y) : cong(g.r - 30, g.y, h.l + 6, h.y)}" stroke="${c}" stroke-width="11"/>`);
      else { const x = g.l + 18; than.push(`<path d="M${f1(x)} ${f1(g.b - 20)}V${f1(h.y - 18)}Q${f1(x)} ${f1(h.y)} ${f1(x + 16)} ${f1(h.y)}H${f1(h.l + 6)}" stroke="${c}" stroke-width="8"/>`); }
      n.querySelectorAll(".sd-la").forEach(l => { const r = o(l); if (!r.b || r.r === r.l) return; const x = h.l + 24; canh.push(`<path d="M${f1(x)} ${f1(h.b - 6)}V${f1(r.y - 12)}Q${f1(x)} ${f1(r.y)} ${f1(x + 12)} ${f1(r.y)}H${f1(r.l + 2)}" stroke="${c}" stroke-width="4"/>`); });
    });
    svg.setAttribute("viewBox", `0 0 ${f1(goc.width)} ${f1(goc.height)}`); svg.innerHTML = canh.join("") + than.reverse().join("");
  }

  /* ================= Toán có lời văn ================= */
  function loiVan() {
    const L = window.TOAN_LOI_VAN, xong = hs().loiVan;
    if (!st.lv) { const tong = L.dang.reduce((s, d) => s + d.bai.filter(b => xong[b.id]).length, 0);
      return `<section class="hl">${dau("Toán có lời văn", `${L.dang.length} dạng bài từ dễ đến khó. Em đã giải ${tong}/${L.soBai} bài.`, `<button type="button" class="btn-secondary" data-hl="mo-sodo" data-v="loi-van">Sơ đồ cách giải</button>`)}
      <ol class="bon-buoc">${[["Đọc đề", "Đọc chậm hai lần"], ["Tóm tắt", "Đề cho gì? Hỏi gì?"], ["Giải", "Lời giải, phép tính, đáp số"], ["Thử lại", "Kết quả có hợp lí không?"]].map(([a, b], i) => `<li><i>${i + 1}</i><b>${a}</b><small>${b}</small></li>`).join("")}</ol>
      <div class="the-luoi">${L.dang.map((d, i) => { const n = d.bai.filter(b => xong[b.id]).length; return `<button type="button" class="the-bai ton-${i % 4}" data-hl="mo-dang" data-v="${d.id}"><span class="the-bt">${bt(d.bieuTuong)}</span><span><b>${esc(d.ten)}</b><small>${n}/${d.bai.length} bài đã giải${["rut-ve-don-vi", "chu-vi-dien-tich", "doi-song"].includes(d.id) ? ". Phần học kì II" : ""}</small><span class="vach"><i style="width:${n / d.bai.length * 100}%"></i></span></span></button>`; }).join("")}</div></section>`; }
    const d = L.dang.find(x => x.id === st.lv.dang), b = d.bai[st.lv.bai], S = st.lv, s = b.buoc[S.buoc], het = S.buoc >= b.buoc.length;
    const viet = b.buoc.slice(0, S.buoc), coDu = d.id === "co-du" && b.buoc.length === 1;
    return `<section class="hl">${lui("Tất cả dạng bài", "dong-dang")}
      ${dau(esc(d.ten), esc(d.nhan))}
      <div class="lv-hoc"><section><h2>Cách làm</h2><ol>${d.cach.map(c => `<li>${esc(c)}</li>`).join("")}</ol></section></div>
      <div class="lv-chon" role="group" aria-label="Chọn bài">${d.bai.map((x, i) => `<button type="button" data-hl="chon-bai" data-v="${i}" aria-current="${i === S.bai}" class="${xong[x.id] ? "xong" : ""}">Bài ${i + 1}${xong[x.id] ? " ✓" : ""}</button>`).join("")}</div>
      <div class="lv-ban"><section class="lv-de"><h2>Đề bài</h2><p>${esc(b.de)}</p>${docNut(b.de)}${khung(b.fig)}
        ${het ? "" : `<div class="lv-lam"><p class="lv-buoc">${b.buoc.length > 1 ? `Bước ${S.buoc + 1} trong ${b.buoc.length} bước` : "Bài này có một phép tính"}</p>${S.pha === "phep" ? `<h3>${S.buoc === 0 && b.buoc.length > 1 ? "Phép tính nào làm trước?" : "Chọn phép tính đúng"}</h3><div class="lv-phep">${S.phep.map((p, i) => `<button type="button" data-hl="phep" data-v="${i}" class="${S.loai.includes(i) ? "sai" : ""}" ${S.loai.includes(i) ? "disabled" : ""}>${esc(p)}</button>`).join("")}</div>${S.loai.length ? `<p class="lv-nhac">Chưa đúng. ${esc(d.cach[Math.min(S.loai.length - 1, d.cach.length - 1)])}</p>` : ""}` : `<h3>${esc(s.dep)} = ?${s.du ? " (phép chia có dư, em gõ thương)" : ""}</h3>${window.DangBai.html({ id: b.id + S.buoc, kieu: "nhap", dapAn: String(s.kq), donVi: s.dv }, S.run)}<button type="button" class="btn-primary" data-hl="kiem-so" ${S.run.gia && S.run.gia.so ? "" : "disabled"}>Kiểm tra</button>${S.saiSo ? '<p class="lv-nhac">Chưa đúng, em tính lại từ hàng đơn vị nhé.</p>' : ""}`}</div>`}
      </section>
      <section class="vo" aria-live="polite"><h2>Bài giải</h2>${viet.map(x => `<p class="vo-loi">${esc(x.loi)}</p><p class="vo-pt">${esc(x.dep)} = ${so(x.kq)}${x.du ? ` (dư ${x.du})` : x.dv === "lần" ? " (lần)" : ` (${esc(x.dv)})`}</p>`).join("")}${het ? `<p class="vo-ds">Đáp số: ${esc(b.dapSo)}</p>` : `<p class="vo-loi mo">${S.pha === "phep" && !coDu ? "…" : esc(s.loi)}</p>${S.pha === "so" ? `<p class="vo-pt mo">${esc(s.dep)} = …</p>` : ""}`}
        ${het ? `<div class="hl-nut">${S.bai < d.bai.length - 1 ? `<button type="button" class="btn-primary" data-hl="chon-bai" data-v="${S.bai + 1}">Bài tiếp theo</button>` : `<button type="button" class="btn-primary" data-hl="dong-dang">Chọn dạng khác</button>`}<button type="button" class="btn-secondary" data-hl="chon-bai" data-v="${S.bai}">Làm lại</button></div>` : ""}</section></div></section>`;
  }
  const xao = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  function moBuoc(k) { const S = st.lv, b = window.TOAN_LOI_VAN.dang.find(x => x.id === S.dang).bai[S.bai]; S.buoc = k; S.pha = "phep"; S.loai = []; S.run = { checked: false }; S.saiSo = false; if (b.buoc[k]) S.phep = xao([b.buoc[k].dep, ...b.buoc[k].sai]); }
  function moBaiLv(dang, bai) { st.lv = { dang, bai }; moBuoc(0); }
  function kiemSo() {
    const S = st.lv, b = window.TOAN_LOI_VAN.dang.find(x => x.id === S.dang).bai[S.bai], s = b.buoc[S.buoc];
    if (!S.run.gia || !S.run.gia.so) return;
    if (Number(S.run.gia.so) === s.kq) { app().am("correct"); moBuoc(S.buoc + 1); if (S.buoc >= b.buoc.length) { if (!hs().loiVan[b.id]) { hs().loiVan[b.id] = 1; app().congSao(1, "Giải xong một bài toán có lời văn!"); } window.BaoCao.viec(hs().nhatKy, "loivan"); app().luu(); } }
    else { S.saiSo = true; S.run = { checked: false }; app().am("wrong"); }
  }

  /* ================= Viết đoạn văn ================= */
  const TEN_BUOC = ["Mở đoạn", "Kể và tả", "Cảm xúc, suy nghĩ", "Kết đoạn"];
  const baiViet = id => hs().viet[id] || (hs().viet[id] = { o: ["", "", "", ""], tich: [], xong: 0 });
  const ghepDoan = v => v.o.map(s => s.trim()).filter(Boolean).join(" ");
  function vietVan() {
    const V = window.VIET_DOAN;
    if (!st.vd) { const luu = hs().viet;
      return `<section class="hl">${dau("Viết đoạn văn cảm nghĩ", `${V.de.length} đề. Mỗi đề đi qua 4 bước, có câu gợi ý và đoạn mẫu.`, `<button type="button" class="btn-secondary" data-hl="mo-sodo" data-v="viet-cam-nghi">Sơ đồ 4 bước</button>`)}
      <div class="loc" role="group" aria-label="Chọn nhóm đề">${V.nhom.map(n => `<button type="button" data-hl="vd-nhom" data-v="${n.id}" aria-pressed="${st.vdNhom === n.id}">${n.ten}</button>`).join("")}</div>
      <div class="the-luoi">${V.de.filter(d => d.nhom === st.vdNhom).map((d, i) => { const v = luu[d.id], tt = v && v.xong ? "Đã viết xong ✓" : v && ghepDoan(v) ? "Đang viết dở" : "Chưa viết"; return `<button type="button" class="the-bai ton-${i % 4}" data-hl="mo-vd" data-v="${d.id}"><span class="the-bt">${bt({ nguoi: "nguoi", vat: "gio", thu: "tim", canh: "hoa", viec: "sao", vande: "loa", nhanvat: "sach" }[d.nhom])}</span><span><b>${esc(d.ten)}</b><small>${tt}</small></span></button>`; }).join("")}</div>
      <div class="vd-meo"><section><h2>Từ chỉ cảm xúc</h2>${V.camXuc.map(([t, ds]) => `<p><b>${t}:</b> ${ds.join(", ")}</p>`).join("")}</section><section><h2>Mẫu câu hay dùng</h2><ul>${V.noi.map(n => `<li>${n}</li>`).join("")}</ul></section>${khung(["doan-van"])}</div></section>`; }
    const d = V.de.find(x => x.id === st.vd), v = baiViet(d.id);
    return `<section class="hl">${lui("Tất cả đề", "dong-vd")}${dau(esc(d.ten), esc(d.yeuCau))}
      <div class="vd-ban"><div class="vd-buocs">${d.hoi.map((h, i) => `<section class="vd-buoc b${i}"><h2><i>${i + 1}</i>${TEN_BUOC[i]}</h2><p>${esc(h)}</p><div class="vd-goi">${d.cau[i].map((c, k) => `<button type="button" data-hl="vd-cau" data-b="${i}" data-v="${k}">${esc(c)}</button>`).join("")}</div><label class="an-chu" for="vd${i}">Câu của em cho phần ${TEN_BUOC[i]}</label><textarea id="vd${i}" data-vd="${i}" rows="2" placeholder="Chạm câu gợi ý hoặc tự viết ở đây">${esc(v.o[i])}</textarea></section>`).join("")}</div>
      <aside class="vd-phai"><section class="vo"><h2>Đoạn văn của em</h2><p id="vdDoan" class="${ghepDoan(v) ? "" : "mo"}">${esc(ghepDoan(v) || "Đoạn văn sẽ hiện dần ở đây khi em viết từng bước.")}</p><p class="vd-dem" id="vdDem">${demCau(v)}</p></section>
        <section class="vd-tu"><h2>Từ ngữ nên dùng</h2><div>${d.tu.map(t => `<button type="button" data-hl="vd-tu" data-v="${esc(t)}">${esc(t)}</button>`).join("")}</div></section>
        <section class="vd-cham"><h2>Em tự kiểm tra</h2>${V.tuCham.map((t, i) => `<label><input type="checkbox" id="tc${i}" data-tich="${i}" ${v.tich.includes(i) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</section>
        <details class="vd-mau"><summary>Xem đoạn mẫu</summary><p>${esc(d.mau.join(" "))}</p><small>Đọc để tham khảo, rồi viết theo cách của em nhé.</small></details>
        <div class="hl-nut"><button type="button" class="btn-primary" data-hl="vd-xong">Em viết xong rồi</button><button type="button" class="btn-secondary" data-hl="vd-chep">Chép đoạn văn</button></div></aside></div></section>`;
  }
  const demCau = v => { const n = (ghepDoan(v).match(/[.!?…]+/g) || []).length; return `${n} câu. ${n < 4 ? "Nên có từ 5 đến 7 câu." : n > 9 ? "Hơi dài rồi, em chọn ý hay nhất nhé." : "Độ dài vừa đẹp."}`; };
  function capNhatDoan() { const v = baiViet(st.vd), p = document.getElementById("vdDoan"); if (!p) return; const t = ghepDoan(v); p.textContent = t || "Đoạn văn sẽ hiện dần ở đây khi em viết từng bước."; p.classList.toggle("mo", !t); document.getElementById("vdDem").textContent = demCau(v); app().luu(); }
  function chen(i, chu) { const o = document.getElementById("vd" + i); if (!o) return; o.value = (o.value.trim() ? o.value.trimEnd() + " " : "") + chu; baiViet(st.vd).o[i] = o.value; o.focus({ preventScroll: true }); capNhatDoan(); }
  let oCuoi = 2;

  /* ================= Bảng nhân chia ================= */
  function bangNhan() {
    const a = st.nhan, b = st.nhanCot;
    return `<section class="hl">${dau("Bảng nhân, bảng chia", "Chạm một ô để xem phép nhân, phép chia và hình.", `<button type="button" class="btn-secondary ${st.cheTich ? "bat" : ""}" data-hl="che-tich" aria-pressed="${st.cheTich}">${st.cheTich ? "Hiện kết quả" : "Che kết quả để tự nhớ"}</button>`)}
      <div class="bn-ban"><div class="bn-cuon"><table class="bn ${st.cheTich ? "che" : ""}"><thead><tr><th scope="col">×</th>${Array.from({ length: 10 }, (_, j) => `<th scope="col">${j + 1}</th>`).join("")}</tr></thead><tbody>${[2, 3, 4, 5, 6, 7, 8, 9].map(i => `<tr><th scope="row">${i}</th>${Array.from({ length: 10 }, (_, j) => `<td><button type="button" data-hl="o-nhan" data-a="${i}" data-b="${j + 1}" class="${i === a && j + 1 === b ? "chon" : i === a || j + 1 === b ? "duong" : ""}" aria-label="${i} nhân ${j + 1}"><span>${i * (j + 1)}</span></button></td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <div class="bn-xem"><p class="bn-lon">${a} × ${b} = <b>${a * b}</b></p><p>${b} × ${a} = ${a * b}</p><p>${a * b} : ${a} = ${b}</p>${a !== b ? `<p>${a * b} : ${b} = ${a}</p>` : ""}${khung(["nhom", b, a, "cherry"])}${a === 9 ? khung(["ban-tay-9", b]) : ""}</div></div>
      <div class="bn-meo"><h2>Mẹo nhớ nhanh</h2><ul><li><b>Bảng 5:</b> kết quả tận cùng là 0 hoặc 5.</li><li><b>Bảng 9:</b> hai chữ số của kết quả cộng lại bằng 9 (từ 9 × 2 đến 9 × 10).</li><li><b>Bảng 4:</b> gấp đôi rồi gấp đôi lần nữa. 7 × 4: 14 rồi 28.</li><li><b>6 × 8 = 48, 7 × 8 = 56:</b> nhớ dãy 5, 6, 7, 8: 56 = 7 × 8.</li></ul></div>
      <div class="hl-nut"><button type="button" class="btn-primary" data-start-game="math-race">Chơi Đua bảng nhân chia</button><button type="button" class="btn-secondary" data-module="m-tables">Luyện 20 câu</button></div></section>`;
  }

  /* ================= Khéo tay ================= */
  const KT = [
    ["dong-ho-giay", "math", "Đồng hồ giấy", ["dong-ho", 10, 10], "Đĩa giấy, bìa cứng, đinh ghim hai chân, bút màu", ["Viết các số từ 1 đến 12 quanh đĩa giấy.", "Nhờ người lớn cắt một kim ngắn và một kim dài.", "Ghim hai kim vào giữa đĩa.", "Bố mẹ đọc giờ, em xoay kim cho đúng."], "Xem đồng hồ, giờ kém"],
    ["cho-mini", "math", "Phiên chợ tí hon", ["tien", 20000, 10000, 5000], "Giấy màu, bút, vài món đồ trong nhà", ["Cắt giấy làm tiền chơi: 1 000, 2 000, 5 000, 10 000, 20 000 đồng.", "Dán nhãn giá cho từng món đồ.", "Một bạn bán, một bạn mua, tính tiền trả lại.", "Đổi vai sau năm lượt."], "Tiền Việt Nam, cộng trừ số lớn"],
    ["banh-giay", "math", "Bánh pizza một phần mấy", ["phan", 6, 1, "tron"], "Giấy màu, bát tròn để vẽ hình, kéo thủ công", ["Vẽ và cắt bốn hình tròn bằng nhau.", "Gấp chúng thành 2, 4, 6 và 8 phần bằng nhau.", "Trang trí nhân bánh lên một phần.", "Đố cả nhà: phần này là một phần mấy?"], "Một phần mấy"],
    ["vuon-o-vuong", "math", "Khu vườn ô vuông", ["hcn", 6, 4, "ô", 1], "Vở ô li, bút màu", ["Vẽ một khu vườn hình chữ nhật theo các đường kẻ.", "Tô luống hoa, ao cá, lối đi.", "Đếm ô để biết diện tích từng phần.", "Đếm cạnh ô quanh vườn để biết chu vi."], "Chu vi và diện tích"],
    ["thuoc-ruy-bang", "math", "Thước ruy băng 1 mét", ["thuoc", 60, "day"], "Ruy băng, thước kẻ, bút dạ", ["Đo và cắt ruy băng dài đúng 1 mét.", "Cứ 10 cm lại đánh một vạch.", "Đoán chiều dài bàn, cửa, giường trước khi đo.", "Ghi số đoán và số đo, xem lệch bao nhiêu."], "Đo độ dài, ước lượng"],
    ["dong-nuoc", "math", "Đong đầy 1 lít", ["coc", 800], "Chai 1 lít, cốc nhỏ có vạch ml, chậu", ["Đoán xem mấy cốc thì đầy chai 1 lít.", "Rót từng cốc vào chai và đếm.", "Ghi lại số mi-li-lít sau mỗi cốc.", "Dùng nước vừa đong để tưới cây."], "Mi-li-lít và lít"],
    ["nhat-ki-troi", "math", "Nhật kí nhiệt độ", ["nhiet-ke", 28], "Giấy, bút màu, dự báo thời tiết hoặc nhiệt kế ngoài trời", ["Mỗi sáng ghi nhiệt độ trong 7 ngày.", "Vẽ biểu đồ tranh: mỗi ông mặt trời là một ngày nắng.", "Tìm ngày nóng nhất và mát nhất.", "Kể kết quả cho cả nhà nghe."], "Nhiệt độ, biểu đồ tranh"],
    ["tui-bi-mat", "math", "Chiếc túi bí mật", ["tui", "do", "do", "xanh", "vang"], "Túi vải, nắp chai nhiều màu", ["Cho 5 nắp chai vào túi, nhớ màu của chúng.", "Đoán màu rồi lấy một nắp mà không nhìn.", "Ghi lại 10 lần lấy.", "Nói bằng ba từ: chắc chắn, có thể, không thể."], "Khả năng xảy ra"],
    ["ba-gio-tu", "vietnamese", "Ba giỏ từ", ["ba-gio-tu"], "Ba hộp nhỏ, giấy nhớ, bút", ["Dán nhãn ba hộp: sự vật, hoạt động, đặc điểm.", "Đi quanh nhà, viết mỗi thứ em thấy lên một mảnh giấy.", "Bỏ giấy vào đúng hộp.", "Bốc mỗi hộp một từ rồi ghép thành câu."], "Từ loại, đặt câu"],
    ["hop-cam-xuc", "vietnamese", "Hộp cảm xúc", ["bon-cau"], "Một hộp đẹp, giấy màu cắt hình trái tim", ["Mỗi tối viết một câu: Hôm nay em thấy … vì …", "Thả vào hộp.", "Cuối tuần mở ra đọc cùng bố mẹ.", "Chọn một câu để viết thành đoạn văn."], "Viết cảm nghĩ"],
    ["so-so-sanh", "vietnamese", "Sổ tay so sánh", ["so-sanh", "Mặt trăng", "như", "chiếc đĩa bạc", "tròn, sáng"], "Sổ nhỏ, bút màu", ["Mỗi ngày chọn một vật em thấy.", "Vẽ vật đó và một vật giống nó.", "Viết câu có từ “như”.", "Dùng câu hay nhất khi viết văn."], "Phép so sánh"],
    ["thiep-cam-on", "vietnamese", "Thiệp cảm ơn", ["doan-van"], "Giấy bìa, bút màu, hoa khô hoặc giấy dán", ["Gấp đôi tờ bìa, trang trí mặt trước.", "Viết: lời chào, điều em biết ơn, lời chúc.", "Kiểm tra dấu câu và chữ viết hoa.", "Tặng ông bà, thầy cô hoặc cô chú lao công."], "Viết lời cảm ơn, nêu tình cảm"],
    ["roi-giay", "vietnamese", "Rối giấy kể chuyện", ["bac-thang", "Đầu tiên", "Sau đó", "Cuối cùng"], "Bìa màu, que kem, keo dán, bút", ["Chọn một truyện trong góc Truyện đọc.", "Vẽ và cắt các nhân vật, dán vào que.", "Kể theo thứ tự: đầu tiên, sau đó, cuối cùng.", "Đổi giọng cho mỗi nhân vật."], "Kể chuyện, lời thoại"],
    ["bang-ten-pho", "vietnamese", "Thợ săn tên riêng", ["chu-hoa", "Hà Nội", "sông Hồng"], "Sổ, bút", ["Đi dạo cùng người lớn và ghi 10 tên riêng em thấy.", "Kiểm tra: mỗi tiếng đã viết hoa chưa?", "Xếp thành ba nhóm: tên người, tên đường, tên cửa hàng.", "Đặt câu với hai tên em thích."], "Viết hoa tên riêng"]
  ];
  function kheoTay() {
    const xong = hs().kheoTay, ds = KT.filter(k => st.ktLoc === "tat-ca" || k[1] === st.ktLoc);
    return `<section class="hl">${dau("Khéo tay vui học", `Làm bằng đồ có sẵn trong nhà. Em đã làm ${KT.filter(k => xong[k[0]]).length}/${KT.length} hoạt động.`)}
      <div class="loc" role="group" aria-label="Lọc theo môn">${[["tat-ca", "Tất cả"], ["math", "Toán"], ["vietnamese", "Tiếng Việt"]].map(([k, t]) => `<button type="button" data-hl="kt-loc" data-v="${k}" aria-pressed="${st.ktLoc === k}">${t}</button>`).join("")}</div>
      <div class="kt-luoi">${ds.map(([id, , ten, f, can, lam, hoc]) => `<article class="kt ${xong[id] ? "xong" : ""}">${khung(f)}<h2>${ten}</h2><p class="kt-can"><b>Chuẩn bị:</b> ${can}.</p><ol>${lam.map(l => `<li>${l}</li>`).join("")}</ol><p class="kt-hoc">Em ôn được: ${hoc}</p><button type="button" class="${xong[id] ? "btn-secondary" : "btn-primary"}" data-hl="kt-xong" data-v="${id}" aria-pressed="${!!xong[id]}">${xong[id] ? "Đã làm ✓" : "Em đã làm"}</button></article>`).join("")}</div>
      <p class="kt-chu">Khi dùng kéo hoặc cắt chai nhựa, em nhờ người lớn giúp nhé.</p></section>`;
  }

  const TRANG = { baihoc: baiHoc, sodo: soDo, loivan: loiVan, vietvan: vietVan, bangnhan: bangNhan, kheotay: kheoTay, tienganh: () => window.TiengAnh.trang() };
  let quan = null;
  function sau(view) { quan?.disconnect(); const ban = view.querySelector(".sd-ban"); if (!ban) return; veDay(ban); quan = new ResizeObserver(() => veDay(ban)); quan.observe(ban); ban.querySelectorAll(".sd-la").forEach(l => quan.observe(l)); document.fonts?.ready.then(() => ban.isConnected && veDay(ban)); }

  document.addEventListener("click", e => {
    const n = e.target.closest("[data-hl]");
    if (!n) {
      const p = e.target.closest(".lv-lam [data-db]"); if (p && st.lv) { st.lv.saiSo = false; window.DangBai.bam(p, { id: st.lv.run.choCau, kieu: "nhap" }, st.lv.run); app().ve(true); }
      return;
    }
    const v = n.dataset.v, loai = n.dataset.hl, di = (t, dau2 = true) => app().den(t, !dau2);
    const monCua = id => id.startsWith("e-") ? "english" : id.startsWith("v") || id === "chinh-ta" ? "vietnamese" : "math";
    if (loai === "mon") { st.mon = v; app().ve(true); }
    else if (loai === "mo-bai" && v.startsWith("e-")) { window.TiengAnh.moUnit(v); di("tienganh"); }
    else if (loai === "mo-bai") { st.bai = v; st.mon = monCua(v); di("baihoc"); }
    else if (loai === "dong-bai") { st.bai = null; di("baihoc"); }
    else if (loai === "mo-sodo") { st.soDo = v; st.mon = monCua(v); st.che = false; st.tungNhanh = 0; di("sodo"); }
    else if (loai === "dong-sodo") { st.soDo = null; di("sodo"); }
    else if (loai === "che") { st.che = !st.che; app().ve(true); }
    else if (loai === "tung-nhanh") { st.tungNhanh = st.tungNhanh ? 0 : 1; app().ve(true); }
    else if (loai === "nhanh-tiep") { st.tungNhanh += 1; app().ve(true); const m = window.SO_DO.maps[st.soDo]; if (st.tungNhanh >= m.nhanh.length) st.tungNhanh = m.nhanh.length; document.querySelectorAll(".sd-nhanh:not(.an)")[st.tungNhanh - 1]?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    else if (loai === "hien") n.closest(".sd-la").classList.add("da-hien");
    else if (loai === "phong") { const d = document.createElement("dialog"); d.className = "hop-hinh"; d.innerHTML = `${n.innerHTML}<form method="dialog"><button class="btn-primary">Đóng</button></form>`; d.addEventListener("close", () => { d.remove(); n.focus(); }); d.addEventListener("click", ev => { if (ev.target === d) d.close(); }); document.body.append(d); d.showModal(); }
    else if (loai === "mo-dang") { const d = window.TOAN_LOI_VAN.dang.find(x => x.id === v), k = d.bai.findIndex(b => !hs().loiVan[b.id]); moBaiLv(v, k < 0 ? 0 : k); di("loivan"); }
    else if (loai === "dong-dang") { st.lv = null; di("loivan"); }
    else if (loai === "chon-bai") { moBaiLv(st.lv.dang, Number(v)); app().ve(true); document.querySelector(".lv-ban")?.scrollIntoView({ block: "start", behavior: "smooth" }); }
    else if (loai === "phep") { const S = st.lv, b = window.TOAN_LOI_VAN.dang.find(x => x.id === S.dang).bai[S.bai]; if (S.phep[v] === b.buoc[S.buoc].dep) { S.pha = "so"; app().am("tick"); } else { S.loai.push(Number(v)); app().am("wrong"); } app().ve(true); }
    else if (loai === "kiem-so") { kiemSo(); app().ve(true); }
    else if (loai === "vd-nhom") { st.vdNhom = v; app().ve(true); }
    else if (loai === "mo-vd") { st.vd = v; oCuoi = 2; di("vietvan"); }
    else if (loai === "dong-vd") { st.vd = null; di("vietvan"); }
    else if (loai === "vd-cau") { const d = window.VIET_DOAN.de.find(x => x.id === st.vd); chen(Number(n.dataset.b), d.cau[n.dataset.b][v]); }
    else if (loai === "vd-tu") chen(oCuoi, v);
    else if (loai === "vd-chep") { const t = ghepDoan(baiViet(st.vd)); if (!t) return app().bao("Em viết vài câu trước đã nhé."); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => app().bao("Đã chép đoạn văn.")).catch(() => app().bao("Máy chưa cho chép. Em bôi đen đoạn văn rồi chép nhé.")); }
    else if (loai === "vd-xong") { const b = baiViet(st.vd), trong = b.o.findIndex(s => !s.trim()); if (trong >= 0) { app().bao(`Còn phần “${TEN_BUOC[trong]}” chưa viết.`); document.getElementById("vd" + trong)?.focus(); return; } if (!b.xong) { b.xong = 1; window.BaoCao.viec(hs().nhatKy, "viet"); app().congSao(3, "Em đã viết xong một đoạn văn!"); app().phaoHoa(); } else app().bao("Đã lưu đoạn văn của em."); app().luu(); }
    else if (loai === "o-nhan") { st.nhan = Number(n.dataset.a); st.nhanCot = Number(n.dataset.b); app().ve(true); document.querySelector(".bn .chon")?.focus({ preventScroll: true }); }
    else if (loai === "che-tich") { st.cheTich = !st.cheTich; app().ve(true); }
    else if (loai === "kt-loc") { st.ktLoc = v; app().ve(true); }
    else if (loai === "kt-xong") { const x = hs().kheoTay; if (x[v]) delete x[v]; else { x[v] = 1; if (!x["_" + v]) { x["_" + v] = 1; app().congSao(1, "Khéo tay quá!"); } } app().luu(); app().ve(true); }
  });
  document.addEventListener("input", e => { const i = e.target.dataset?.vd; if (i === undefined || !st.vd) return; baiViet(st.vd).o[i] = e.target.value; capNhatDoan(); });
  document.addEventListener("focusin", e => { if (e.target.dataset?.vd !== undefined) oCuoi = Number(e.target.dataset.vd); });
  document.addEventListener("change", e => { const i = e.target.dataset?.tich; if (i === undefined || !st.vd) return; const v = baiViet(st.vd), k = Number(i); v.tich = e.target.checked ? [...v.tich, k] : v.tich.filter(x => x !== k); app().luu(); });
  document.addEventListener("keydown", e => { if (!st.lv || st.lv.pha !== "so" || !document.querySelector(".lv-lam .db-phim") || /TEXTAREA|INPUT/.test(e.target.tagName)) return; const k = /^\d$/.test(e.key) ? e.key : e.key === "Backspace" ? "xoa" : ""; if (k) { e.preventDefault(); st.lv.saiSo = false; window.DangBai.phim(k, { id: st.lv.run.choCau, kieu: "nhap" }, st.lv.run); app().ve(true); } else if (e.key === "Enter" && e.target.tagName !== "BUTTON") { kiemSo(); app().ve(true); } });

  // Mở thẳng một bài học, dùng cho báo cáo của bố mẹ.
  function moBai(ma) { const v = ma.split("@")[0]; if (v.startsWith("e-")) window.TiengAnh.moUnit(v); else { st.bai = v; st.mon = v.startsWith("v") ? "vietnamese" : "math"; } app().den(v.startsWith("e-") ? "tienganh" : "baihoc"); }
  window.HocLieu = { moBai, trang: t => TRANG[t](), co: t => !!TRANG[t], sau, dem: () => ({ bai: 16, soDo: Object.keys(window.SO_DO.maps).length, loiVan: window.TOAN_LOI_VAN.soBai, viet: window.VIET_DOAN.de.length, khoTay: KT.length }), veDau: t => { if (t === "baihoc") st.bai = null; if (t === "sodo") st.soDo = null; if (t === "loivan") st.lv = null; if (t === "vietvan") st.vd = null; if (t === "tienganh") window.TiengAnh.veDau(); if (t === "sodo" || t === "baihoc") st.mon = app().mon(); if (t === "tudien") window.TiengAnh.moTuDien(); } };
})();
