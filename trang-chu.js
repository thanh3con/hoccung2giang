// Trang chủ "Khu vườn Cherry và Berry": cảnh vườn, bản đồ chặng theo môn, các góc học tập và đề thi.
// Chỉ dựng HTML từ dữ liệu app.js đưa sang, không tự đọc hay ghi tiến độ.
(() => {
  "use strict";
  const { esc } = window.HinhVe, bt = window.BieuTuong.ve;
  const BAC = [[0, "Hạt mầm"], [15, "Mầm non"], [40, "Nụ hoa"], [90, "Bông hoa"], [180, "Vườn hoa"], [320, "Khu vườn cổ tích"]];
  function bac(s) { let i = 0; while (i < BAC.length - 1 && s >= BAC[i + 1][0]) i += 1; const n = BAC[i + 1]; return { ten: BAC[i][1], i, con: n ? n[0] - s : 0, sau: n ? n[1] : "", pt: n ? Math.round((s - BAC[i][0]) / (n[0] - BAC[i][0]) * 100) : 100 }; }
  const canh = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  const hoa = (x, y, s = 1, c = "#ff8fb1") => canh(x, y, s, [0, 72, 144, 216, 288].map(a => `<circle cx="${(8 * Math.sin(a * Math.PI / 180)).toFixed(1)}" cy="${(-8 * Math.cos(a * Math.PI / 180)).toFixed(1)}" r="6.500" fill="${c}"/>`).join("") + '<circle r="4.500" fill="#ffc93c"/>');
  const bong = (x, y, s = 1, c) => `<path d="M${x} ${y}v${22 * s}" stroke="#4f9e63" stroke-width="${3 * s}"/><path d="M${x} ${y + 16 * s}q${10 * s}-${8 * s} ${13 * s} ${2 * s}-${8 * s} ${4 * s}-${13 * s}-${2 * s}z" fill="#4f9e63"/>` + hoa(x, y, s, c);
  const daoNo = (x, y, s = 1, c1 = "#ffb3c9", c2 = "#ff8fb1") => canh(x, y, s, `<ellipse cx="3" cy="2" rx="34" ry="7" fill="#3c7d50" opacity=".28"/><path d="M-6 0q4-30-2-58l8 4 9-6q-6 30-1 60z" fill="#8a5a4a"/><path d="M-3-44-22-66M5-46 24-68" stroke="#8a5a4a" stroke-width="5" stroke-linecap="round"/><circle cx="-26" cy="-74" r="22" fill="${c2}"/><circle cx="26" cy="-76" r="23" fill="${c2}"/><circle cx="0" cy="-92" r="28" fill="${c1}"/><circle cx="-14" cy="-66" r="18" fill="${c1}"/><circle cx="16" cy="-64" r="17" fill="${c1}"/>${[[-28, -80], [0, -102], [24, -84], [-8, -74], [12, -68], [-14, -96]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.500" fill="#fff"/>`).join("")}`);
  const nam = (x, y, s = 1, c = "#d42a5b") => canh(x, y, s, `<ellipse cx="2" cy="2" rx="26" ry="6" fill="#4b3a86" opacity=".2"/><path d="M-13 0q-3-20 0-30h26q3 10 0 30z" fill="#fff3e2"/><path d="M-32-28q4-32 32-32t32 32q-32 12-64 0z" fill="${c}"/><circle cx="-12" cy="-44" r="5" fill="#fff"/><circle cx="10" cy="-48" r="6" fill="#fff"/><circle cx="19" cy="-34" r="4" fill="#fff"/><path d="M-5 0v-13q5-7 10 0V0z" fill="#a8683f"/>`);
  const nha = (x, y, s = 1) => canh(x, y, s, '<path d="M-34 0v-42h68V0z" fill="#fff6ea"/><path d="M-44-40 0-78l44 38z" fill="#7a5bd0"/><path d="M-9 0v-24q9-10 18 0V0z" fill="#c9691a"/><rect x="-28" y="-34" width="14" height="14" rx="3" fill="#bfe3f7"/><rect x="15" y="-34" width="14" height="14" rx="3" fill="#bfe3f7"/>');
  const may = (x, y, s = 1) => canh(x, y, s, '<path d="M-52 14a18 18 0 0 1 4-35 30 30 0 0 1 56-8 23 23 0 0 1 38 18 14 14 0 0 1-2 25z" fill="#fff"/>');
  const buom = (x, y, s = 1, c = "#ffc93c") => canh(x, y, s, `<path d="M0 0c-6-16-24-14-20-2 2 8 12 8 20 2zM0 0c6-16 24-14 20-2-2 8-12 8-20 2zM0 2c-6 12-18 12-15 3 2-5 10-5 15-3zM0 2c6 12 18 12 15 3-2-5-10-5-15-3z" fill="${c}"/><path d="M0-4v12" stroke="#4a1f3d" stroke-width="2.500" stroke-linecap="round"/>`);
  const ngoiSao = n => `<span class="ba-sao" aria-label="${n} trên 3 sao">${[1, 2, 3].map(i => `<i class="${i <= n ? "co" : ""}">★</i>`).join("")}</span>`;
  const saoCua = b => { if (!b) return 0; const p = b.score / (b.total || 20); return p >= .95 ? 3 : p >= .8 ? 2 : p >= .6 ? 1 : 0; };

  const CANH_HERO = `<svg class="hero-canh" viewBox="0 0 1200 430" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="troi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc2d6"/><stop offset=".62" stop-color="#ffe4d2"/><stop offset="1" stop-color="#fff3da"/></linearGradient></defs><rect width="1200" height="430" fill="url(#troi)"/><circle cx="640" cy="92" r="46" fill="#ffd769"/><circle cx="640" cy="92" r="62" fill="#ffd769" opacity=".32"/>${may(780, 46, .72)}${may(1080, 66, .95)}${may(470, 36, .5)}<path d="M0 300Q170 214 360 282T760 262t440 34v134H0z" fill="#bfe6c4"/><path d="M0 352q210-74 470-22t420-6q170-38 310 14v92H0z" fill="#93d3a0"/><path d="M0 404q300-46 640-14t560-10v50H0z" fill="#6dbd82"/>${daoNo(62, 372, 1.25)}${daoNo(1150, 366, 1.3)}${daoNo(596, 340, .74)}${nha(700, 336, .72)}${[[130, 392], [190, 402], [330, 398], [420, 396], [520, 398], [640, 396], [1084, 390], [1010, 400]].map(([x, y], i) => bong(x, y - 12, .9, ["#ff6f9c", "#a48be6", "#fff", "#ffd05a"][i % 4])).join("")}${buom(566, 200, .8)}${buom(700, 150, .7, "#a48be6")}</svg>`;

  /* Tranh lớn chỉ để trang trí: đưa vào trang như một tấm ảnh, không để hàng trăm nét vẽ nằm trong trang (Safari trên iPad nhẹ hơn nhiều).
     Bản nhẹ (window.MUC_NHE, xem khoi-dong.js) thì bỏ hẳn tranh. */
  const MAN_HEP = window.matchMedia("(max-width: 759px)"), kieuDat = () => MAN_HEP.matches ? "dai" : "rong", anhNho = {};
  const lamAnh = (khoa, svg, lop, them = "") => window.MUC_NHE ? "" : `<img class="${lop}" alt="" aria-hidden="true" ${them} src="${anhNho[khoa] ||= "data:image/svg+xml," + encodeURIComponent(svg().replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '))}">`;
  const anhDat = (mon, so) => { const k = kieuDat(); return lamAnh([mon, k, so].join(), () => dat(mon, k, so), "dat " + k, `data-dat="${mon},${so}"`); };
  // Xoay máy hoặc đổi cỡ cửa sổ qua mốc màn hẹp thì đổi tranh bản đồ cho khớp.
  MAN_HEP.addEventListener("change", () => document.querySelectorAll("img[data-dat]").forEach(i => { const [mon, so] = i.dataset.dat.split(","); i.outerHTML = anhDat(mon, Number(so)); }));

  /* ---------- Bản đồ ---------- */
  const V5 = { rong: [[100, 250], [290, 130], [480, 270], [670, 130], [860, 260]], dai: [[95, 110], [265, 260], [95, 410], [265, 560], [95, 710]] };
  const V4 = { rong: [[120, 250], [360, 130], [600, 270], [840, 140]], dai: [[95, 130], [265, 320], [95, 510], [265, 700]] };
  const viTri = n => n > 4 ? V5 : V4;
  function duong(p) { let d = `M${p[0]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c; d += ` C${[b[0] + (c[0] - a[0]) / 5, b[1] + (c[1] - a[1]) / 5].map(Math.round)} ${[c[0] - (e[0] - b[0]) / 5, c[1] - (e[1] - b[1]) / 5].map(Math.round)} ${c}`; } return d; }
  function dat(mon, kieu, so) {
    const w = kieu === "rong" ? 960 : 360, h = kieu === "rong" ? 440 : 860, A = mon === "english", p = viTri(so)[kieu], d = duong(p), T = mon === "math";
    const n1 = A ? "#cdeafa" : T ? "#c9ecc6" : "#ded4fa", n2 = A ? "#b3dcf4" : T ? "#aee0b0" : "#cbbdf4", le = A ? "#6fb4dd" : T ? "#e7b277" : "#b99be0", lo = A ? "#fff" : T ? "#ffe9c4" : "#fff6ea";
    const bongBay = (x, y, s, c) => canh(x, y, s, `<path d="M0 40q-6 14 2 26" stroke="#7d5671" stroke-width="2" fill="none"/><path d="M0-34c22 0 30 18 28 34C25 20 10 36 0 40-10 36-25 20-28 0c-2-16 6-34 28-34z" fill="${c}"/><path d="M-14-14q3-9 11-11" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`);
    const vat = A ? kieu === "rong" ? may(180, 60, .8) + may(570, 390, .9) + may(860, 70, .7) + bongBay(400, 80, .9, "#ff6f9c") + bongBay(576, 110, .7, "#a48be6") + bongBay(200, 350, .8, "#ffc93c") + bongBay(780, 380, .8, "#5fbf77") + buom(930, 160, .8, "#d42a5b") : may(280, 60, .5) + may(70, 250, .5) + may(290, 400, .5) + bongBay(300, 160, .5, "#ff6f9c") + bongBay(40, 560, .5, "#a48be6") + bongBay(320, 690, .6, "#ffc93c") + bongBay(200, 800, .6, "#5fbf77") : p.map(([x, y], i) => {
      // Mỗi trạm có một hình trang trí ở phía đối diện, nên không đè lên trạm hay đường đi.
      const [a, b, k] = kieu === "rong" ? [x, y > 190 ? 132 : 408, .8] : [360 - x + (x < 180 ? 32 : -42), y + 34, .6];
      return T ? i % 2 ? nam(a, b, k, i % 4 === 1 ? "#d42a5b" : "#7a5bd0") : daoNo(a, b, k) : i % 3 === 0 ? nha(a, b, k) : i % 3 === 1 ? nam(a, b, k, "#ff8fb1") : daoNo(a, b, k, "#fff", "#ffd3e0");
    }).join("") + (kieu === "rong" ? buom(w / 2 - 95, 60, .7, T ? "#a48be6" : "#d42a5b") : "");
    const rac = Array.from({ length: kieu === "rong" ? 26 : 22 }, (_, i) => { const x = (i * 137 + 40) % w, y = (i * 89 + 30) % h; return hoa(x, y, .42, ["#fff", "#ff9dbb", "#ffd05a", "#b9a3ee"][i % 4]); }).join("");
    return `<svg class="dat ${kieu}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><rect width="${w}" height="${h}" fill="${n1}"/><path d="M0 ${h * .4}q${w * .3}-60 ${w * .6} 0t${w * .4}-10V${h * .75}q-${w * .3} 50-${w * .55} 0T0 ${h * .7}z" fill="${n2}"/>${rac}<path d="${d}" fill="none" stroke="${le}" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${lo}" stroke-width="22" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${le}" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="2 15"/>${vat}</svg>`;
  }
  const CANH = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<circle cx="${(50 + 33 * Math.sin(a)).toFixed(1)}" cy="${(50 - 33 * Math.cos(a)).toFixed(1)}" r="16"/>`; }).join("");

  function ve(c) {
    const { nv, kia, ho, hoKia, mon, chang, ten, ky, kyNay, he } = c, L = window.LichHoc, b = bac(ho.stars), ds = c.mods, dem = window.HocLieu.dem();
    const xong = ds.filter(m => ho.completedModules.includes(m.id)).length, dauNhom = c.nhomAnh % 2 * 5, hien = mon === "english" ? ds.slice(dauNhom, dauNhom + 5) : ds;
    // Nút "Học tiếp" luôn theo học kì đang học; trên bản đồ của kì khác thì nhân vật đứng ở chặng nên học của kì đó.
    const sau = c.tiep, dung = ds.includes(sau) ? sau : ds.find(m => m.id === L.nenHoc(mon, ho.completedModules, ky).id);
    const mo = hien.find(m => m.id === chang) || (hien.includes(dung) ? dung : hien[0]), moDiem = ho.bestScores[mo.id];
    const A = mon === "english", p = k => viTri(hien.length)[k];
    const chuaToi = m => !he && !L.daHoc(m.id), nhan = m => he ? "" : L.dangHoc(mon).id === m.id ? "<em>Lớp đang học</em>" : chuaToi(m) ? `<em>Từ tuần ${L.bai(m.id).tu}</em>` : "";
    const tram = (m, i) => { const [x, y] = p("rong")[i], [tx, ty] = p("dai")[i], d = ho.completedModules.includes(m.id), s = ho.bestScores[m.id]; return `<button type="button" class="tram ${d ? "xong" : ""} ${m === dung ? "sau" : ""} ${m === mo ? "mo" : ""} ${chuaToi(m) ? "chua-toi" : ""}" style="--x:${(x / 9.6).toFixed(2)}%;--y:${(y / 4.4).toFixed(2)}%;--tx:${(tx / 3.6).toFixed(2)}%;--ty:${(ty / 8.6).toFixed(2)}%" data-chang="${m.id}" aria-pressed="${m === mo}">${m === dung ? `<img class="dang-dung" src="${nv.mat}" alt="${nv.name} đang ở đây">` : ""}<span class="bong"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="canh">${CANH}</g><circle class="nhuy" cx="50" cy="50" r="31"/></svg>${A ? `<span class="so-unit">${m.id.slice(2)}</span>` : bt(m.goc)}</span>${s ? ngoiSao(saoCua(s)) : ""}<b>${esc(ten(m))}${nhan(m)}</b></button>`; };
    const goc = [
      ["baihoc", "Bài học", `${dem.bai} bài có hình và ví dụ`, "#ffd3e0"], ["sodo", "Sơ đồ tư duy", `${dem.soDo} sơ đồ nhiều màu, dễ nhớ`, "#ddd3fa"], ["loivan", "Toán có lời văn", `${dem.loiVan} bài, giải từng bước`, "#ffe3a3"], ["vietvan", "Viết đoạn văn", `${dem.viet} đề cảm nghĩ, có gợi ý`, "#c9ecc6"],
      ["tienganh", "Tiếng Anh", "20 Unit có hình, nghe, nói, đọc", "#cfe9f8"], ["tudien", "Từ điển Anh Việt", "Tra 60.000 từ, có phát âm", "#ffd2bd"],
      ["bangnhan", "Bảng nhân chia", "Chạm để xem hình, che để nhớ", "#cfe9f8"], ["causai", "Sổ câu sai", c.soSai ? `${c.soSai} câu chờ em sửa` : "Chưa có câu nào", "#ffd2bd"], ["kheotay", "Khéo tay vui học", `${dem.khoTay} trò làm ở nhà`, "#f5d0ee"], ["stories", "Truyện đọc", c.soTruyen + " truyện cổ tích, Trạng Quỳnh", "#ddd3fa"],
      ["fun", "Trò chơi, đố vui", `${c.soTro} trò chơi, 160 câu đố, 66 truyện`, "#ffe3a3"], ["tips", "Mẹo hay, đổi đơn vị", "Máy đổi đơn vị, đồng hồ, hình học", "#c9ecc6"]
    ];
    const diem = (h, id) => h.examScores[id] ? `${h.examScores[id].score}/${h.examScores[id].total}` : "–";
    const t = L.luc(), kyDe = e => !e.tuan ? kyNay : e.tuan[0] > 18 ? 2 : 1;
    const de = ds => `<div>${ds.map(e => `<article class="de"><span class="the-bt">${bt(e.id)}</span><h3>${esc(e.title)}</h3><p>${e.count} câu${e.id === "convenient" ? " tính nhanh" : e.mon ? " Tiếng Anh" : " Toán và Tiếng Việt"}</p>${!he && e.tuan && kyDe(e) === kyNay && t.tuan < e.tuan[1] - 2 ? '<p class="lh-ghi">Có phần lớp chưa học tới</p>' : ""}<p class="de-diem"><span>${ho.examScores[e.id] ? `${nv.name} được ${diem(ho, e.id)}` : `${nv.name} chưa làm`}</span></p><button type="button" class="btn-primary" data-exam="${e.id}">Ôn có gợi ý</button>${e.id === "convenient" ? "" : `<button type="button" class="btn-secondary" data-thi="${e.id}">Thi thử 35 phút</button>`}</article>`).join("")}</div>`;
    const deNay = c.EXAMS.filter(e => he || kyDe(e) === kyNay), deKhac = c.EXAMS.filter(e => !deNay.includes(e));
    return `
    <section class="hero">${lamAnh("doi", () => CANH_HERO, "hero-canh")}
      <div class="hero-chu"><h1>${nv.name} ơi, mình ra vườn học nhé!</h1>
        <div class="hero-nut">${c.xongNay ? "" : `<button type="button" class="btn-primary to" data-action="start-daily">${c.dangDo ? "Làm tiếp bài hôm nay" : "Bài hôm nay"}</button>`}<button type="button" class="${c.xongNay ? "btn-primary" : "btn-secondary"} to" data-module="${sau.id}">${ho.totalAnswered ? "Học tiếp" : "Bắt đầu"}: ${esc(ten(sau))}</button>${c.xongNay ? `<button type="button" class="btn-secondary to" data-nav="nangcao">Thử bài khó</button>` : ""}</div>
        <div class="bac"><span class="bac-hinh"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 54h44" stroke="#a8683f" stroke-width="5" stroke-linecap="round"/><path d="M30 54V${50 - b.i * 5}" stroke="#4f9e63" stroke-width="4" stroke-linecap="round"/><path d="M30 46c-9 0-12-5-12-9 8 0 12 3 12 9zM30 42c9 0 12-5 12-9-8 0-12 3-12 9z" fill="#4f9e63"/>${b.i > 1 ? hoa(30, 20, .9 + b.i * .12, b.i > 3 ? "#d42a5b" : "#ff8fb1") : ""}</svg></span><div><p><b>${b.ten}</b><span>${ho.stars} sao</span></p><div class="vach"><i style="width:${Math.max(4, b.pt)}%"></i></div><small>${b.sau ? `Thêm ${b.con} sao để thành ${b.sau}` : "Khu vườn đã nở rộ!"}</small></div></div>
      </div>
      <div class="hero-be" role="group" aria-label="Chọn nhân vật">${["cherry", "berry"].map(id => { const n = c.CHARS[id], on = nv.id === id; return `<button type="button" class="be be-${id} ${on ? "on" : ""}" data-character="${id}" aria-pressed="${on}"><img src="${n.dung}" alt="${n.name}"><span>${n.name}<small>${on ? "đang học" : "chạm để đổi"}</small></span></button>`; }).join("")}</div>
      <div class="ren" aria-hidden="true"></div>
    </section>

    ${L.theHtml({ ngayHoc: ho.ngayHoc, dangDo: c.dangDo, nut: `<button type="button" class="btn-primary" data-action="start-daily">${c.dangDo ? "Làm tiếp" : "Bắt đầu"}</button>` })}

    ${window.PhieuLuu.theNha({ kho: ho.phieuLuu, ngayHoc: ho.ngayHoc, nut: k => `data-nav="${k === "truyen" ? "truyenky" : k}"`, rieng: window.Vuon.theNha(ho.vuon, ho.stars, ho.ngayHoc) })}

    ${window.ViecChung.theNha([["cherry", c.hoCherry], ["berry", c.hoBerry]].map(([id, h]) => ({ id, ten: c.CHARS[id].name, so: h.nhatKy })))}

    ${window.NangCao.theNha(ho.nangCao, ten => `<button type="button" class="btn-primary to" data-nav="nangcao">${ten}</button>`)}

    <section class="ban-do"><header><div><h2>Bản đồ ${{ math: "Toán", vietnamese: "Tiếng Việt", english: "Tiếng Anh" }[mon]} lớp 3</h2><p>Đã qua ${xong}/${ds.length} chặng. Đúng từ 70% là hoa nở vàng.</p></div>
      <div class="mon-tab" role="tablist" aria-label="Chọn môn">${[["math", "Toán"], ["vietnamese", "Tiếng Việt"], ["english", "Tiếng Anh"]].map(([k, t]) => `<button type="button" role="tab" aria-selected="${mon === k}" data-mon="${k}">${t}</button>`).join("")}</div>
      <div class="lh-ky" role="group" aria-label="Chọn học kì">${[1, 2].map(k => `<button type="button" data-ky="${k}" aria-pressed="${k === ky}">${L.tenKy(k)}${he ? "" : k === kyNay ? " · đang học" : k > kyNay ? " · chưa học" : " · đã qua"}</button>`).join("")}</div></header>${A ? `<div class="loc nhom-anh" role="group" aria-label="Chọn chủ điểm">${window.TIENG_ANH.chuDe.map(([, vi, tu], i) => Math.floor(i / 2) + 1 !== ky ? "" : `<button type="button" data-nhom-anh="${i}" aria-pressed="${c.nhomAnh === i}">Unit ${tu + 1} đến ${tu + 5}: ${vi}</button>`).join("")}</div>` : ""}
      <div class="vuon">${anhDat(mon, hien.length)}${hien.map(tram).join("")}</div>
      <div class="chang"><span class="the-bt to">${A ? `<span class="so-unit">${mo.id.slice(2)}</span>` : bt(mo.goc)}</span><div><h3>${esc(mo.title)}</h3><p>${esc(mo.goal)}</p><small>${L.nhan(mo.id)}. ${moDiem ? `Điểm cao nhất ${moDiem.score}/${moDiem.total || 20}. ` : ""}Kho ${mo.questions.length} câu, mỗi lượt 20 câu mới.${hoKia.bestScores[mo.id] ? ` ${kia.name}: ${hoKia.bestScores[mo.id].score}/${hoKia.bestScores[mo.id].total || 20}.` : ""}</small></div><div class="chang-nut"><button type="button" class="btn-primary" data-module="${mo.id}">Luyện 20 câu</button><button type="button" class="btn-secondary" data-hl="mo-bai" data-v="${mo.goc}">Xem bài học</button><button type="button" class="btn-secondary" data-hl="mo-sodo" data-v="${mo.goc}">Sơ đồ</button></div></div>
    </section>

    <section class="goc"><h2>Các góc trong vườn</h2><div>${goc.map(([k, t, m, c2]) => `<button type="button" class="goc-the" style="--nen:${c2}" data-nav="${k}">${bt({ stories: "truyen", fun: "vuihoc", tips: "meohay", tudien: "kinhlup" }[k] || k)}<b>${t}</b><small>${m}</small></button>`).join("")}</div></section>

    <section class="de-thi"><h2>Đề ôn và kiểm tra${he ? "" : ` ${L.tenKy(kyNay).toLowerCase().replace(/i+$/, x => x.toUpperCase())}`}</h2><p>Mỗi lần làm là một đề mới. Thi thử thì có đồng hồ 35 phút, chấm điểm khi nộp bài.</p>${de(deNay)}${deKhac.length ? `<details class="lh-gap"><summary>${L.tenKy(3 - kyNay)} (${kyNay === 1 ? "chưa học" : "đã học xong"}) <span>${deKhac.length} đề</span></summary>${de(deKhac)}</details>` : ""}</section>
    <p class="nguon">Kho ${c.tongCau} câu bám theo SGK Toán 3, Tiếng Việt 3 bộ Kết nối tri thức và Tiếng Anh 3 Global Success. Bài tập và hình vẽ tự soạn, bố mẹ và thầy cô nên xem qua trước khi dùng để kiểm tra chính thức.</p>`;
  }
  /* ---------- Cảnh đầu trang ----------
     Mọi trang bên trong mở đầu bằng cùng bầu trời và đồi của trang chủ (giống app lớp 7), mỗi góc một màu đất. */
  const DAT = { baihoc: ["#ffb3c9"], sodo: ["#c5b3f3"], loivan: ["#ffd769"], vietvan: ["#93d3a0"], tienganh: ["#9bd3f2"], bangnhan: ["#9bd3f2"], causai: ["#ffbd9c"], kheotay: ["#efb3e4"], tips: ["#93d3a0", "meohay"], stories: ["#c5b3f3", "truyen"], fun: ["#ffd769", "vuihoc"], compare: ["#ffb3c9", "thidua"], chung: ["#93d3a0", "congvien"] };
  function trangTri(goc, man) {
    const d = DAT[man], h = d && goc.querySelector(".hl-dau, .section-heading"); if (!h || h.classList.contains("canh-dau")) return;
    h.classList.add("canh-dau"); h.style.setProperty("--dat", d[0]);
    h.insertAdjacentHTML("afterbegin", `<svg class="cd-nen" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="1070" cy="98" r="26" fill="#ffd769"/><circle cx="1070" cy="98" r="37" fill="#ffd769" opacity=".3"/>${may(690, 92, .5)}${may(930, 78, .36)}<g fill="${d[0]}"><path opacity=".45" d="M0 158Q190 96 400 146T820 132t380 14v60H0z"/><path opacity=".8" d="M0 178q240-44 560-10t640-12v50H0z"/></g>${bong(1010, 158, .8, "#fff")}${bong(1120, 162, .9, "#ff8fb1")}${bong(880, 166, .7, "#fff")}</svg><span class="cd-hinh" aria-hidden="true">${bt(d[1] || man)}</span>`);
  }
  // Ba kiểu tranh để kiem-tra.js thử trên máy thật.
  const tranh = { doi: () => CANH_HERO, banDo: () => dat("math", "rong", 5), anh: () => lamAnh("doi", () => CANH_HERO, "hero-canh") };
  window.TrangChu = { trangTri, ve, bac, saoCua, tranh };
})();
