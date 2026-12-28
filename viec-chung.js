/* Việc chung của Cherry và Berry: sao hai bé kiếm được cộng lại để dựng công viên dưới chân Đỉnh Mây.
   Sao chỉ đếm chung, không trừ của ai. Chưa xong trong tuần thì tuần sau góp tiếp, không mất gì.
   Mỗi tuần dựng xong nhiều nhất một công trình; xong rồi thì thứ Hai mới có công trình mới.
   Mọi thứ tính lại từ sổ sao theo tuần của từng bé (bao-cao.js), nên không cần lưu thêm.
   Công trình mới thì viết ở CUỐI danh sách, giữ nguyên thứ tự và số sao của công trình cũ. */
window.ViecChung = (() => {
  "use strict";
  const L = window.LichHoc, { esc } = window.PhieuLuu;
  const G = "#b5713c", GD = "#8a5a3a", DO = "#d8433a", V = "#ffc93c", H = "#ff8fb1", T = "#7a5bd0", X = "#45a35f", XD = "#2f8f55", N = "#8fd0ee", K = "#fff3e2", S = "#4a1f3d", XA = "#8b93a8", DA = "#c3c9d6";
  const o = (x, y, w, h, m, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${m}"${r ? ` rx="${r}"` : ""}/>`;
  const c = (x, y, r, m) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}"/>`;
  const p = (d, m) => `<path d="${d}" fill="${m}"/>`;
  const n = (d, m, w = 5) => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hoa = (x, y, m, r = 5) => [0, 72, 144, 216, 288].map(a => c((x + r * 1.1 * Math.sin(a * Math.PI / 180)).toFixed(1), (y - r * 1.1 * Math.cos(a * Math.PI / 180)).toFixed(1), r * .8, m)).join("") + c(x, y, r * .7, V);
  const bui = (x, y, s = 1, m = X) => c(x - 14 * s, y - 10 * s, 13 * s, m) + c(x + 14 * s, y - 10 * s, 13 * s, m) + c(x, y - 20 * s, 16 * s, m) + o(x - 26 * s, y - 10 * s, 52 * s, 10 * s, m, 4);
  const day = (x1, y1, x2, y2, mau) => n(`M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 18} ${x2} ${y2}`, S, 2) + mau.map((m, i) => { const t = (i + 1) / (mau.length + 1), x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * (x1 + x2) / 2 + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * (Math.max(y1, y2) + 18) + t * t * y2; return p(`M${(x - 6).toFixed(1)} ${y.toFixed(1)}h12l-6 13z`, m); }).join("");

  /* ten, can: số sao, ke: câu kể khi xong, nen: vẽ sẵn dưới công trình, phan: các phần hiện dần. Khung 320 × 200, mặt đất ở y = 160. */
  const CT = [
    { id: "cau", ten: "Cầu gỗ", can: 25, ke: "Hai bờ suối nối liền rồi, cáo nhỏ qua lại không ướt chân nữa.", nen: p("M112 160h96l22 40H90z", N), phan: [o(100, 138, 12, 44, GD) + o(208, 138, 12, 44, GD), p("M76 158q84-40 168 0v13q-84-40-168 0z", G), n("M92 148v-28M126 136v-28M160 132v-28M194 136v-28M228 148v-28", GD, 6) + n("M86 122q74-38 148 0", G, 7), n("M126 108V94M194 108V94", S, 3) + c(126, 86, 10, DO) + c(194, 86, 10, V)] },
    { id: "xichdu", ten: "Xích đu đôi", can: 30, ke: "Có hai chỗ ngồi, một cho Cherry, một cho Berry.", phan: [n("M70 160 98 62l28 98M194 160l28-98 28 98", G, 8), n("M92 62h136", GD, 9), n("M134 64v66M158 64v66", S, 3) + o(128, 128, 36, 9, DO, 4), n("M174 64v66M198 64v66", S, 3) + o(168, 128, 36, 9, T, 4), day(96, 58, 224, 58, [H, V, T, X, DO])] },
    { id: "choisao", ten: "Chòi ngắm sao", can: 30, ke: "Tối trời quang, cả hai lên đây đếm sao băng.", phan: [o(84, 146, 152, 14, GD, 4) + o(98, 134, 124, 12, G, 4), o(104, 78, 9, 58, G) + o(207, 78, 9, 58, G) + o(155, 78, 9, 58, G), p("M84 80 160 28l76 52z", T) + p("M84 80h152v8H84z", "#5d41ab"), n("M160 28V14", S, 3) + p("M160 6l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z", V), n("M186 134l8-22 8 22M194 112v-4", S, 4) + `<g transform="rotate(-28 194 104)">${o(174, 98, 40, 12, XA, 4) + o(210, 95, 10, 18, S, 3)}</g>`] },
    { id: "hoca", ten: "Hồ cá", can: 35, ke: "Cá vàng thích nhất lúc hai bé cùng ra chào.", phan: [`<ellipse cx="160" cy="154" rx="112" ry="30" fill="${N}"/>`, [[52, 158, 13], [72, 174, 14], [100, 184, 13], [134, 189, 14], [170, 190, 13], [206, 186, 14], [238, 177, 13], [264, 162, 14], [62, 140, 11], [258, 142, 11]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r + 3}" ry="${r - 3}" fill="${x % 4 ? DA : XA}"/>`).join(""), [[118, 146], [206, 160]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="21" ry="8" fill="${X}"/>` + p(`M${x} ${y - 4}q-14-6-12-18 9 3 12 11 3-8 12-11 2 12-12 18z`, H) + p(`M${x} ${y - 4}q-6-10 0-20 6 10 0 20z`, "#ffc4d6")).join(""), p("M146 164q14-13 30 0-16 12-30 0zM147 164l-12-8v16z", "#f28c28") + c(169, 162, 2, S) + p("M176 140q-11-10-24 0 13 10 24 0zM175 140l10-6v13z", DO) + c(158, 139, 2, S), n("M54 146v-44M44 148v-32M64 146v-30", XD, 4) + `<ellipse cx="54" cy="98" rx="5" ry="12" fill="${GD}"/><ellipse cx="44" cy="112" rx="4" ry="10" fill="${GD}"/>` + bui(276, 148, .8)] },
    { id: "coixay", ten: "Cối xay gió", can: 35, ke: "Gió Đỉnh Mây thổi suốt ngày, cánh quạt không lúc nào chán.", phan: [p("M124 160l12-86h48l12 86z", K), p("M130 76q30-46 60 0z", DO), p("M148 160v-22q12-14 24 0v22z", GD) + c(160, 104, 9, N) + n("M151 104h18M160 95v18", G, 3), [45, 135, 225, 315].map(a => `<g transform="rotate(${a} 160 70)">${n("M160 70V14", GD, 4) + o(162, 16, 17, 40, "#fff", 2) + n("M162 26h17M162 36h17M162 46h17", DA, 2)}</g>`).join("") + c(160, 70, 7, S), [[96, 156, H], [108, 164, V], [214, 158, T], [228, 164, H]].map(([x, y, m]) => n(`M${x} ${y + 10}V${y}`, XD, 3) + hoa(x, y - 4, m, 6)).join("")] },
    { id: "nhacay", ten: "Nhà trên cây", can: 35, ke: "Muốn lên phải đọc đúng mật khẩu, mà mật khẩu chỉ hai bé biết.", phan: [p("M146 164q8-44 0-90h30q-8 46 2 90z", GD) + c(112, 60, 32, X) + c(210, 60, 32, X) + c(160, 38, 40, X), o(100, 106, 122, 9, G, 3) + n("M112 114l36 26M210 114l-34 26", GD, 5), o(118, 66, 84, 41, K) + p("M108 68l53-34 53 34z", DO), o(128, 78, 20, 29, G, 3) + o(164, 76, 26, 19, N, 3) + n("M177 76v19M164 85.500h26", G, 3), n("M224 112v50M242 112v50M224 122h18M224 134h18M224 146h18", GD, 4) + day(118, 66, 202, 66, [V, H, T, V])] },
    { id: "daiphun", ten: "Đài phun nước", can: 40, ke: "Trưa hè, chim sẻ rủ nhau về tắm.", phan: [p("M76 134h168l-16 28H92z", DA) + `<ellipse cx="160" cy="134" rx="84" ry="11" fill="${N}"/>`, o(152, 82, 16, 52, XA), p("M118 80h84l-12 16h-60z", DA) + `<ellipse cx="160" cy="80" rx="42" ry="7" fill="${N}"/>`, n("M160 78V38M160 40q-22-12-30 34M160 40q22-12 30 34M122 84q-20 8-24 46M198 84q20 8 24 46", "#57b4e0", 5) + c(160, 34, 6, "#57b4e0"), [[70, 158, H], [58, 166, V], [250, 158, T], [262, 166, H]].map(([x, y, m]) => hoa(x, y, m, 7)).join("")] },
    { id: "thuvien", ten: "Tủ sách nhỏ", can: 40, ke: "Ai đi ngang cũng được mượn một cuốn, đọc xong thì trả.", phan: [o(150, 116, 14, 46, GD), o(108, 58, 98, 60, G, 4) + o(116, 66, 82, 44, "#5c3a24", 2), p("M98 62l59-34 59 34z", T), [[120, DO, 10, 34], [132, V, 9, 30], [143, N, 11, 36], [156, X, 9, 32], [167, H, 11, 35], [180, K, 9, 30]].map(([x, m, w, h]) => o(x, 110 - h, w, h, m, 1)).join(""), o(222, 134, 74, 9, G, 3) + o(222, 112, 74, 8, G, 3) + n("M230 143v18M288 143v18M230 112v26M288 112v26", GD, 5) + bui(52, 160, 1)] },
    { id: "khinhkhi", ten: "Khinh khí cầu", can: 40, ke: "Từ trên cao nhìn xuống, công viên bé như bàn cờ.", phan: [o(140, 134, 40, 26, G, 5) + n("M140 144h40M150 134v26M170 134v26", GD, 2), n("M144 134 128 98M176 134l16-36M160 134V98", S, 3), p("M160 6c42 0 60 28 58 52-3 24-26 36-32 44h-52c-6-8-29-20-32-44-2-24 16-52 58-52z", DO), p("M160 6c18 0 24 28 23 52-2 24-10 36-12 44h-22c-2-8-10-20-12-44-1-24 5-52 23-52z", V), n("M140 156l-34 8M180 156l34 8", S, 3) + c(104, 164, 5, S) + c(216, 164, 5, S) + `<g fill="#fff"><ellipse cx="58" cy="46" rx="26" ry="10"/><ellipse cx="70" cy="38" rx="15" ry="11"/><ellipse cx="264" cy="66" rx="24" ry="9"/><ellipse cx="254" cy="59" rx="13" ry="10"/></g>`] },
    { id: "tauhoa", ten: "Tàu hỏa nhỏ", can: 40, ke: "Tu tu! Chuyến đầu tiên có Cherry lái, Berry soát vé, lượt về thì đổi.", phan: [n("M20 168h280", XA, 5) + n("M40 168v8M80 168v8M120 168v8M160 168v8M200 168v8M240 168v8M280 168v8", GD, 7), o(196, 108, 56, 44, DO, 6) + o(238, 80, 38, 72, DO, 5) + o(232, 74, 50, 9, S, 3) + o(246, 90, 22, 20, N, 3) + o(204, 86, 12, 24, S, 2) + c(212, 156, 11, S) + c(238, 156, 11, S) + c(264, 156, 11, S), o(114, 112, 70, 38, T, 6) + n("M184 146h14", S, 4) + c(130, 156, 10, S) + c(168, 156, 10, S) + o(122, 120, 22, 16, K, 3) + o(152, 120, 22, 16, K, 3), o(32, 112, 70, 38, X, 6) + n("M102 146h14", S, 4) + c(48, 156, 10, S) + c(86, 156, 10, S) + hoa(48, 106, H, 7) + hoa(67, 103, V, 7) + hoa(86, 106, H, 7), `<g fill="#fff">${c(208, 72, 9, "#fff") + c(196, 56, 12, "#fff") + c(178, 38, 15, "#fff")}</g>`] },
    { id: "sankhau", ten: "Sân khấu nhỏ", can: 45, ke: "Tối thứ Bảy có buổi diễn, cả hai cùng lên sân khấu.", phan: [o(56, 142, 208, 20, G, 4) + n("M100 142v20M160 142v20M220 142v20", GD, 3), o(70, 54, 180, 88, "#5d41ab", 4), p("M60 48h200v18q-16 14-33 0-17 14-34 0-16 14-33 0-17 14-34 0-16 14-33 0-17 14-33 0z", DO) + p("M70 62h28q2 44-14 80H70zM250 62h-28q-2 44 14 80h14z", "#b8322b"), n("M160 142v-40", S, 4) + c(160, 98, 7, S) + p("M196 142q-14-22 4-28-2-12 8-12t8 12q18 6 4 28z", "#f28c28") + n("M208 104V84", GD, 4), [84, 122, 160, 198, 236].map((x, i) => c(x, 40, 7, [V, H, V, N, V][i])).join("") + n("M70 34h180", S, 3)] },
    { id: "haidang", ten: "Hải đăng", can: 45, ke: "Tàu thuyền ở xa cũng biết đường về công viên.", phan: [p("M84 164q12-26 44-24 34-16 66 0 32-2 42 24z", XA), p("M134 146l9-88h34l9 88z", K), p("M140 90h40l2 20h-44zM136 126h48l2 20h-52z", DO), o(136, 52, 48, 8, S, 2) + o(146, 32, 28, 21, V) + n("M146 32v21M160 32v21M174 32v21", S, 2) + p("M140 34q20-28 40 0z", DO), `<g fill="${V}" opacity=".55">${p("M144 38 46 18v44z", V) + p("M176 38l98-20v44z", V)}</g>` + n("M20 176q14-8 28 0t28 0M244 176q14-8 28 0t28 0", "#57b4e0", 4)] },
    { id: "duquay", ten: "Đu quay", can: 45, ke: "Quay một vòng là thấy hết những gì hai bé đã dựng.", phan: [n("M160 84 116 162M160 84l44 78", GD, 8) + o(96, 156, 128, 8, S, 3), `<circle cx="160" cy="84" r="62" fill="none" stroke="${T}" stroke-width="6"/>` + n([0, 45, 90, 135].map(a => { const x = 62 * Math.cos(a * Math.PI / 180), y = 62 * Math.sin(a * Math.PI / 180); return `M${(160 - x).toFixed(1)} ${(84 - y).toFixed(1)}L${(160 + x).toFixed(1)} ${(84 + y).toFixed(1)}`; }).join(""), "#b9a3ee", 3), [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2, x = 160 + 62 * Math.cos(a), y = 84 + 62 * Math.sin(a); return p(`M${x - 13} ${y}h26l-4 17h-18z`, [DO, V, X, H][i]) + n(`M${x - 13} ${y}q13-16 26 0`, S, 2); }).join(""), [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2 + Math.PI / 4, x = +(160 + 62 * Math.cos(a)).toFixed(1), y = +(84 + 62 * Math.sin(a)).toFixed(1); return p(`M${x - 13} ${y}h26l-4 17h-18z`, [N, H, DO, V][i]) + n(`M${x - 13} ${y}q13-16 26 0`, S, 2); }).join(""), c(160, 84, 13, V) + c(160, 84, 6, S)] },
    { id: "laudai", ten: "Lâu đài mây", can: 50, ke: "Công trình lớn nhất. Trên cổng có khắc tên cả hai bé.", phan: [o(92, 100, 136, 62, "#d9cdf7") + p("M92 100V90h16v10h12V90h16v10h12V90h16v10h12V90h16v10h12V90h16v10z", "#d9cdf7"), o(66, 72, 38, 90, "#c5b3f3") + o(216, 72, 38, 90, "#c5b3f3") + o(140, 52, 40, 60, "#c5b3f3"), p("M60 74 85 34l25 40zM210 74l25-40 25 40zM134 54l26-44 26 44z", T), p("M144 162v-28q16-20 32 0v28z", GD) + o(78, 90, 14, 20, V, 7) + o(228, 90, 14, 20, V, 7) + o(152, 66, 16, 22, V, 8), n("M85 34V18M235 34V18M160 10V0", S, 3) + p("M85 18h20l-6 6 6 6H85zM235 18h20l-6 6 6 6h-20z", DO) + `<g fill="#fff">${c(56, 166, 14, "#fff") + c(78, 170, 17, "#fff") + c(104, 168, 14, "#fff") + c(216, 168, 14, "#fff") + c(242, 170, 17, "#fff") + c(266, 166, 14, "#fff")}</g>`] }
  ];

  /* ---------- Tính tiến độ ---------- */
  // hai: [{ id, ten, so }]. Đi từng tuần theo thứ tự: góp đủ thì xong công trình, sao thừa trong tuần đó không cộng sang công trình sau.
  function tinh(hai) {
    const nay = L.thu2(L.so()), tuan = [...new Set(hai.flatMap(b => Object.keys(b.so.w || {}).map(Number)))].filter(t => t <= nay).sort((a, b) => a - b);
    const xong = []; let i = 0, gop = {}, vua = false;
    for (const t of tuan) {
      if (i >= CT.length) break;
      hai.forEach(b => { gop[b.id] = (gop[b.id] || 0) + (b.so.w?.[t] || 0); });
      if (hai.reduce((s, b) => s + gop[b.id], 0) < CT[i].can) continue;
      xong.push({ ct: CT[i], tuan: t }); i += 1; vua = t === nay; if (!vua) gop = {};
    }
    const ct = vua ? CT[i - 1] : CT[i] || null, tong = ct ? Math.min(ct.can, hai.reduce((s, b) => s + (gop[b.id] || 0), 0)) : 0;
    return { ct, tong, gop, xong, vua, het: !ct || vua && i >= CT.length, con: CT.length - xong.length };
  }

  /* ---------- Vẽ ---------- */
  // co: số phần đã hiện; phần chưa có vẽ mờ như bản thiết kế.
  function hinh(ct, co, lop = "") {
    return `<svg class="vc-hinh ${lop}" viewBox="0 0 320 200" aria-hidden="true"><rect width="320" height="200" fill="#d8f0fb"/><path d="M0 132q70-40 150-14t170-16v98H0z" fill="#bfe6c4"/><path d="M0 158q160-10 320 0v42H0z" fill="#93d3a0"/>${ct.nen || ""}${ct.phan.map((x, i) => `<g ${i < co ? "" : 'opacity=".2"'}>${x}</g>`).join("")}</svg>`;
  }
  const phanCo = (ct, tong) => (tong >= ct.can ? ct.phan.length : Math.floor(tong / ct.can * ct.phan.length));
  function thanh(t, hai) {
    const ct = t.ct, tho = hai.reduce((s, b) => s + (t.gop[b.id] || 0), 0) || 1;
    return `<div class="vc-thanh" role="img" aria-label="Đã góp ${t.tong} trên ${ct.can} sao">${hai.map(b => { const g = t.gop[b.id] || 0; return g ? `<i class="${b.id}" style="width:${(g / Math.max(tho, ct.can) * 100).toFixed(2)}%"></i>` : ""; }).join("")}</div>`;
  }
  const ai = (t, hai) => { const co = hai.filter(b => t.gop[b.id]), chua = hai.filter(b => !t.gop[b.id]); return !co.length ? "Bé nào làm bài, có sao là góp được ngay." : chua.length ? `${co[0].ten} đã góp. Rủ ${chua[0].ten} cùng góp nhé!` : "Cả hai bé đều đã góp."; };
  const chuGiai = hai => `<p class="vc-ghi">${hai.map(b => `<span><i class="${b.id}" aria-hidden="true"></i>${esc(b.ten)}</span>`).join("")}</p>`;
  const noi = (t, hai) => t.vua ? `${t.het ? "Công viên đã đủ mọi công trình." : "Thứ Hai có công trình mới."}` : ai(t, hai);

  // Thẻ ở trang chủ
  function theNha(hai) {
    const t = tinh(hai);
    if (!t.ct) return `<section class="vc-nha"><div class="vc-chu"><h2>Công viên của hai bé</h2><p>${CT.length} công trình đã xong hết. Cherry và Berry giỏi quá!</p><button type="button" class="btn-secondary" data-nav="chung">Vào công viên</button></div></section>`;
    return `<section class="vc-nha" aria-label="Việc chung của hai bé">${hinh(t.ct, phanCo(t.ct, t.tong))}<div class="vc-chu"><h2>${t.vua ? `${esc(t.ct.ten)} xong rồi!` : `Cùng dựng ${esc(t.ct.ten.toLowerCase())}`}</h2><p class="vc-so"><b>${t.tong}/${t.ct.can}</b> sao hai bé góp chung</p>${thanh(t, hai)}${chuGiai(hai)}<p>${noi(t, hai)}</p><button type="button" class="btn-secondary" data-nav="chung">Vào công viên</button></div></section>`;
  }
  // Dòng dưới kết quả mỗi lượt làm bài
  function sauBai(hai, sao, toi, kia, luot) {
    const t = tinh(hai); if (!t.ct) return "";
    return `<div class="vc-sau">${hinh(t.ct, phanCo(t.ct, t.tong))}<div class="vc-chu"><h3>${t.vua ? `${esc(t.ct.ten)} xong rồi!` : `Cùng dựng ${esc(t.ct.ten.toLowerCase())}`}</h3>${thanh(t, hai)}<p>${t.vua ? esc(t.ct.ke) : `${sao ? `${esc(toi)} vừa góp ${sao} sao. ` : ""}Hai bé đã có ${t.tong}/${t.ct.can} sao.`}</p><button type="button" class="btn-secondary" data-rematch-type="${luot[0]}" data-rematch-id="${esc(luot[1])}">Đến lượt ${esc(kia)}</button></div></div>`;
  }
  // Trang công viên chung
  function trang(hai) {
    const t = tinh(hai), xong = t.xong.filter(x => !(t.vua && x.ct === t.ct)).reverse();
    return `<div class="vc">
      <section class="vc-dau">${t.ct ? hinh(t.ct, phanCo(t.ct, t.tong), "to") : hinh(CT[CT.length - 1], 9, "to")}<div class="vc-chu"><h1>Công viên của Cherry và Berry</h1>${t.ct ? `<h2>${t.vua ? `${esc(t.ct.ten)} xong rồi!` : `Đang dựng: ${esc(t.ct.ten)}`}</h2><p class="vc-so"><b>${t.tong}/${t.ct.can}</b> sao</p>${thanh(t, hai)}${chuGiai(hai)}<p>${t.vua ? esc(t.ct.ke) + " " : ""}${noi(t, hai)}</p>` : `<p>${CT.length} công trình đã xong hết!</p>`}</div></section>
      <p class="vc-luat">Mỗi lần được sao, bé góp luôn vào đây mà sao của bé vẫn giữ nguyên. Tuần này chưa xong thì tuần sau góp tiếp.</p>
      ${xong.length ? `<h2 class="vc-nhom">Hai bé đã dựng</h2><div class="vc-luoi">${xong.map(x => `<article>${hinh(x.ct, 9)}<h3>${esc(x.ct.ten)}</h3><p>${esc(x.ct.ke)}</p><small>Xong tuần ${L.ngan(x.tuan)}</small></article>`).join("")}</div>` : ""}
      ${t.con - (t.ct && !t.vua ? 1 : 0) > 0 ? `<p class="vc-con">Còn ${t.con - (t.ct && !t.vua ? 1 : 0)} công trình nữa đang chờ hai bé.</p>` : ""}
      <button type="button" class="vc-diem" data-nav="compare">Xem bảng điểm từng bài của hai bé</button></div>`;
  }
  return { tinh, theNha, sauBai, trang, ds: CT, hinh };
})();
