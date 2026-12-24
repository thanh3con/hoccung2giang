// Môn Tiếng Anh lớp 3: sinh bài tập từ tieng-anh-data.js, trang 20 Unit, bảng chữ cái, truyện song ngữ, từ điển và sổ từ.
// Từ điển dùng dữ liệu của app lớp 7: tieng-anh-tu-dien.js, tieng-anh-chu-de.js và kho mở rộng tieng-anh-kho.js, thư mục tu-dien.
(() => {
  "use strict";
  const T = window.TIENG_ANH, { esc } = window.HinhVe, bt = window.BieuTuong.ve;
  const app = () => window.SaoApp, hs = () => app().hoSo();

  /* ================= Từ điển: tra ================= */
  const muc = new Map(), ds = [];
  const khoa = s => String(s).toLowerCase().replace(/[‘’`]/g, "'").replace(/\s+/g, " ").trim();
  const boDau = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
  (window.NEM_TIENG_ANH.tuDien || "").trim().split("\n").forEach(l => { const [tu, loai, ipa, nghia] = l.split("|"); if (!nghia) return; const e = { tu, loai, ipa: `/${ipa}/`, nghia, khoa: khoa(tu) }; ds.push(e); if (!muc.has(e.khoa)) muc.set(e.khoa, []); muc.get(e.khoa).push(e); });
  const trongSach = new Map();
  T.units.forEach(u => u.tu.forEach(w => { w.ipa = T.IPA[w.tu] ? `/${T.IPA[w.tu]}/` : (muc.get(khoa(w.tu)) || [{ ipa: "" }])[0].ipa; w.unit = u; if (!trongSach.has(khoa(w.tu))) trongSach.set(khoa(w.tu), w); }));
  T.chuCai.forEach(([, tu, hinh, nghia]) => { if (!trongSach.has(tu)) trongSach.set(tu, { tu, hinh, nghia, ipa: (muc.get(tu) || [{ ipa: "" }])[0].ipa }); });
  const LOAI = { n: "danh từ", v: "động từ", adj: "tính từ", adv: "trạng từ" };
  const CHAN = /^(sex\w*|rap(e|es|ed|ist)|cocaine|heroin|marijuana|cannabis|prostitut\w*|orgasm\w*|penis|vagina\w*|erotic\w*|incest\w*|suicid\w*|molest\w*|condom\w*|nud(e|ity|ist)|naked|brothel|whore|slut\w*|genital\w*|masturbat\w*|intercourse|horny|dope|opium|morphine|genocide|decapitat\w*|lynch\w*)$/;
  const KHO = window.NemKhoTu;
  const DUOI = [[/ies$/, ["y"]], [/es$/, ["", "e"]], [/s$/, [""]], [/ied$/, ["y"]], [/ed$/, ["", "e", "2"]], [/ing$/, ["", "e", "2"]], [/est$/, ["", "e", "2"]], [/er$/, ["", "e", "2"]], [/ly$/, [""]]];
  function goc(tu) { for (const [r, ks] of DUOI) if (r.test(tu)) { const than = tu.replace(r, ""); for (const k of ks) { const g = k === "2" ? (/(.)\1$/.test(than) ? than.slice(0, -1) : "") : than + k; if (g.length > 1 && (muc.has(g) || trongSach.has(g))) return g; } } return null; }
  const RUT = { "is": "là, thì, đang (đi với he, she, it)", "are": "là, thì, đang (đi với you, we, they)", "am": "là, thì, đang (đi với I)", "has": "có (đi với he, she, it)", "i'm": "I am: tớ là", "it's": "it is: nó là", "she's": "she is: cô ấy là", "he's": "he is: anh ấy là", "they're": "they are: họ là", "we're": "we are: chúng tớ là", "you're": "you are: bạn là", "what's": "what is: là gì", "who's": "who is: là ai", "where's": "where is: ở đâu", "that's": "that is: kia là", "there's": "there is: có", "let's": "let us: mình cùng", "isn't": "is not: không phải", "don't": "do not: không", "doesn't": "does not: không", "can't": "cannot: không thể", "i'd": "I would: tớ muốn", "aren't": "are not: không phải" };
  // Trả về {tu, ipa, nghia:[...], vd, vdVi, hinh, ghiChu}
  function tra(chu) {
    let k = khoa(chu).replace(/^[^a-z]+|[^a-z]+$/g, ""); if (!k) return null;
    if (RUT[k]) return { tu: chu.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ""), ipa: "", nghia: [[k.includes("'") ? "viết gọn" : "động từ", RUT[k]]], hinh: "" };
    if (CHAN.test(k)) return { tu: k, chan: true };
    k = k.replace(/'s$/, "");
    let ghiChu = "", s = trongSach.get(k), m = muc.get(k);
    if (!s && !m) { const g = goc(k); if (g) { ghiChu = `“${k}” là dạng khác của “${g}”.`; k = g; s = trongSach.get(k); m = muc.get(k); } }
    if (s || m) return { tu: s ? s.tu : m[0].tu, ipa: s ? s.ipa : m[0].ipa, hinh: s ? s.hinh : "", nghia: m ? m.slice(0, 3).map(e => [LOAI[e.loai] || e.loai.split(", ").map(x => LOAI[x] || x).join(", "), e.nghia]) : [["", s.nghia]], vd: s && s.vd, vdVi: s && s.vdVi, unit: s && s.unit, ghiChu, sach: s ? s.nghia : "" };
    if (KHO && KHO.ready) { let e = KHO.get(k); if (!e && KHO.form(k)) { const [b] = KHO.form(k); if (!CHAN.test(b)) { e = KHO.get(b); ghiChu = `“${k}” là dạng khác của “${b}”.`; } } if (e) return tuKho(e, ghiChu); }
    return null;
  }
  const tuKho = (e, ghiChu = "") => { const loc = e.filter(x => !/slang|vulgar|offensive|derogatory/.test(x.label || "")).slice(0, 4); return loc.length ? { tu: loc[0].word, ipa: loc[0].ipa, hinh: "", nghia: loc.map(x => [LOAI[x.pos] || x.pos, x.mean]), kho: e, ghiChu } : null; };
  let khoTT = "";
  function moKho(xong) { if (!KHO || KHO.ready) return xong && xong(); khoTT = "tai"; KHO.load().then(() => { khoTT = ""; xong && xong(); }).catch(() => { khoTT = "loi"; xong && xong(); }); }
  function timTu(q) {
    const raw = khoa(q), tran = boDau(raw), coDau = tran !== raw; if (!raw) return null;
    const ra = [], them = t => { if (!ra.includes(t) && !CHAN.test(t) && ra.length < 24) ra.push(t); };
    if (!coDau) { ds.filter(e => e.khoa.startsWith(raw)).sort((a, b) => (trongSach.has(b.khoa) - trongSach.has(a.khoa)) || a.khoa.length - b.khoa.length).slice(0, 14).forEach(e => them(e.khoa)); [...trongSach.keys()].filter(k => k.startsWith(raw)).forEach(them); }
    if (raw.length > 1) { const re = new RegExp(`(^|[^\\p{L}])${(coDau ? raw : tran).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\p{L})`, "u"); [...trongSach.values()].filter(w => re.test(coDau ? w.nghia : boDau(w.nghia))).forEach(w => them(khoa(w.tu))); ds.map(e => [e, coDau ? e.nghia.toLowerCase() : boDau(e.nghia.toLowerCase())]).filter(([, n]) => re.test(n)).sort((a, b) => a[1].length - b[1].length).slice(0, 14).forEach(([e]) => them(e.khoa)); }
    if (KHO && KHO.ready) { if (!coDau) KHO.starts(raw, 14).forEach(them); if (raw.length > 1) KHO.byMeaning(coDau ? raw : tran, coDau, 14).forEach(([k]) => them(k)); }
    return { dung: coDau ? null : tra(raw), ra };
  }

  /* ================= Sinh bài tập ================= */
  const MAU_CHAM = { black: "⚫", blue: "🔵", brown: "🟤", green: "🟢", orange: "🟠", red: "🔴", white: "⚪", yellow: "🟡" };
  const hinhChu = w => w.hinh.startsWith("so:") ? w.hinh.slice(3) : w.hinh.startsWith("mau:") ? MAU_CHAM[w.tu] : w.hinh.startsWith("ve:") ? "" : w.hinh;
  let hat = 7; const rnd = () => { hat = (hat * 1103515245 + 12345) & 0x7fffffff; return hat / 0x7fffffff; };
  const xao = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const TRUU_TUONG = new Set(["how", "you", "what", "my", "your", "this", "that", "yes", "no", "Mr", "Ms", "how old", "years old", "name", "many", "some", "here", "there", "please", "bye", "hello", "hi", "goodbye", "fine", "thank you", "big", "small", "new", "old", "touch", "open", "close", "job"]);
  // Không để hai đáp án cùng hợp với một tranh.
  const GAN = [["painting", "art room", "drawing", "drawing a picture"], ["singing", "singer", "music room"], ["book", "library", "reading", "notebook"], ["pencil", "drawing", "pen", "writing"], ["room", "house", "bedroom", "bed"], ["teacher", "classroom", "mother", "Ms"], ["kitchen", "cooking", "cook"], ["parrot", "bird"], ["fish", "goldfish"], ["bus", "driver", "car"], ["swinging", "monkey", "climbing"], ["school", "classroom"], ["dancing", "singing"], ["desk", "table"], ["friend", "sister"], ["pet", "dog"], ["hair", "face"], ["juice", "water", "milk"]];
  const giongHinh = (a, b) => a.hinh === b.hinh || GAN.some(g => g.includes(a.tu) && g.includes(b.tu));
  const nghiaCua = w => /^[A-Z]/.test(w) ? "tên một người bạn" : (trongSach.get(w) || (muc.get(w) || [])[0] || { nghia: w }).nghia.split(/[;(]/)[0].trim();
  function taoBai(u) {
    const qs = []; let k = 0;
    const vao = q => qs.push({ id: `${u.id}-q${k++}`, level: "Luyện tập", context: "", anh: true, hint: u.remember, ...q });
    const veDuoc = u.tu.filter(w => !TRUU_TUONG.has(w.tu)), khac = (w, n, f = x => x.tu, tap = u.tu) => { const dung = f(w), da = new Set([dung]); return xao(tap.filter(x => x !== w)).filter(x => { const v = f(x); if (da.has(v)) return false; da.add(v); return true; }).slice(0, n).map(f); };
    const truoc = T.units.filter(x => x.n < u.n).slice(-4).flatMap(x => x.tu).filter(w => !TRUU_TUONG.has(w.tu)), rong = [...veDuoc, ...truoc, ...(veDuoc.length + truoc.length < 6 ? T.units[4].tu : [])];
    const giai = w => `${w.tu} ${w.ipa}: ${w.nghia}. ${w.vd} (${w.vdVi})`;
    veDuoc.forEach(w => vao({ prompt: "Hình này là từ nào?", fig: ["tranh", w.hinh], options: [w.tu, ...khac(w, 3, x => x.tu, rong.filter(x => x === w || !giongHinh(x, w)))], answer: 0, explanation: giai(w), level: "Cơ bản", noi: undefined, tuAnh: w.tu }));
    u.tu.forEach(w => vao({ prompt: `“${w.tu}” nghĩa là gì?`, options: [w.nghia, ...khac(w, 3, x => x.nghia)], answer: 0, explanation: giai(w), level: "Cơ bản", tuAnh: w.tu }));
    u.tu.forEach(w => vao({ nghe: w.tu, prompt: "Nghe rồi chọn từ em nghe được.", options: [w.tu, ...khac(w, 3)], answer: 0, explanation: giai(w), hint: "Bấm nút loa để nghe lại, có thể bấm Chậm.", tuAnh: w.tu }));
    u.tu.filter(w => /^[a-z]{3,8}$/i.test(w.tu)).forEach(w => vao({ kieu: "xep", chu: 1, prompt: `Xếp các chữ cái thành từ có nghĩa là “${w.nghia}”.`, manh: w.tu.toLowerCase().split(""), noi: "", options: [w.tu.toLowerCase()], answer: 0, fig: TRUU_TUONG.has(w.tu) ? undefined : ["tranh", w.hinh], explanation: giai(w), hint: `Từ này bắt đầu bằng chữ “${w.tu[0].toLowerCase()}”.`, tuAnh: w.tu }));
    const nhom = xao(u.tu), hinhNhom = xao(veDuoc).filter((w, i, a) => hinhChu(w) && a.findIndex(x => x.hinh === w.hinh) === i);
    for (let i = 0; i + 4 <= nhom.length; i += 4) vao({ kieu: "noi", prompt: "Ghép từ tiếng Anh với nghĩa.", cap: nhom.slice(i, i + 4).map(w => [w.tu, w.nghia]), options: [nhom.slice(i, i + 4).map(w => `${w.tu} = ${w.nghia}`).join("; ")], answer: 0, explanation: "Em đọc to từng từ và nghĩa một lần nữa nhé." });
    if (hinhNhom.length >= 4) vao({ kieu: "noi", prompt: "Ghép từ với hình.", cap: hinhNhom.slice(0, 4).map(w => [w.tu, hinhChu(w)]), options: [hinhNhom.slice(0, 4).map(w => `${w.tu} = ${w.nghia}`).join("; ")], answer: 0, explanation: hinhNhom.slice(0, 4).map(w => `${w.tu}: ${w.nghia}`).join(". ") + "." });
    u.dien.forEach(([cau, dung, s1, s2, vi]) => vao({ prompt: `Chọn từ điền vào chỗ trống: ${cau}`, nghiaCau: vi, options: [dung, s1, s2], answer: 0, explanation: `${cau.replace("___", dung)} Nghĩa: ${vi}`, tuAnh: cau.replace("___", dung) }));
    u.dap.forEach(([hoi, dung, s1, s2]) => vao({ prompt: `Bạn nói: “${hoi}” Em đáp thế nào?`, options: [dung, s1, s2], answer: 0, explanation: `“${hoi}” thì đáp “${dung}”.`, tuAnh: `${hoi} ${dung}` }));
    u.xep.forEach(([cau, vi]) => { const manh = cau.split(" / "); vao({ kieu: "xep", prompt: `Sắp xếp thành câu: “${vi}”`, manh, noi: " ", options: [manh.join(" ")], answer: 0, explanation: `${manh.join(" ")} Nghĩa: ${vi}`, hint: "Từ viết hoa đứng đầu, từ có dấu câu đứng cuối.", tuAnh: manh.join(" ") }); });
    u.xep.slice(0, 2).forEach(([cau, vi], i) => { const c = cau.replaceAll(" / ", " "), kh = [...u.xep, ...u.dap.map(d => [d[1]])].map(x => x[0].replaceAll(" / ", " ")).filter(x => x !== c); vao({ nghe: c, prompt: "Nghe rồi chọn câu em nghe được.", options: [c, ...xao([...new Set(kh)]).slice(0, 2)], answer: 0, explanation: `${c} Nghĩa: ${vi}`, hint: "Nghe kĩ từ đầu câu và từ cuối câu.", tuAnh: c }); });
    const dan = u.doc.map(d => d[0]).join(" ");
    u.hoi.forEach(([hoi, dung, s1, s2]) => vao({ prompt: hoi, context: dan, options: [dung, s1, s2], answer: 0, explanation: `Trong đoạn đọc: ${u.doc.map(d => d[1]).join(" ")}`, hint: "Tìm trong đoạn từ giống với từ trong câu hỏi.", level: "Thử thách", tuAnh: dan }));
    // âm
    const chuCua = n => n.split(" ")[0], [a, b] = u.am;
    if (a && b && chuCua(a[0]) !== chuCua(b[0])) [a, b].forEach((x, i) => x[2].filter(w => w.toLowerCase().includes(chuCua(x[0]))).slice(0, 2).forEach(w => { const c = chuCua(x[0]), d = chuCua([b, a][i][0]), vt = w.toLowerCase().indexOf(c), kh = w.slice(0, vt) + "__" + w.slice(vt + c.length); vao({ prompt: `Điền chữ còn thiếu: ${kh}`, nghiaCau: `Nghĩa: ${nghiaCua(w)}`, options: [c, d], answer: 0, explanation: `Từ đúng là “${w}”. ${x[1]}`, hint: `Nghe thử âm đầu của mỗi lựa chọn: ${c} và ${d}.`, tuAnh: w }); }));
    if (a && b && !/^Cũng đọc/.test(b[1]) && a[2].length > 1 && b[2].length) { const l = b[2][0], hai = a[2].slice(0, 2); if (chuCua(a[0]) === chuCua(b[0]) || !hai.some(w => w.includes(chuCua(b[0])))) vao({ prompt: `Từ nào có âm khác hai từ còn lại? (chú ý chỗ “${chuCua(a[0])}”${chuCua(a[0]) === chuCua(b[0]) ? "" : ` và “${chuCua(b[0])}”`})`, options: [l, ...hai], answer: 0, explanation: `“${hai.join("”, “")}” có âm ${a[0]}, còn “${l}” có âm ${b[0]}.`, hint: "Đọc to cả ba từ.", tuAnh: [l, ...hai].join(", ") }); }
    return qs;
  }
  window.GRADE3_COURSES.english = { id: "english", title: "Tiếng Anh", icon: "🔤", description: "Tiếng Anh 3 Global Success", modules: T.units.map(u => ({ id: u.id, title: `Unit ${u.n}: ${u.title}`, icon: "🔤", region: u.vi, goal: u.goal, remember: u.remember, source: `Tiếng Anh 3 tập ${u.n > 10 ? 2 : 1}, Unit ${u.n}`, questions: taoBai(u) })) };

  // Tranh bìa của Unit, chỗ nào từ đầu tiên chưa tiêu biểu.
  const BIA = { 2: "🏷️", 4: "🙂", 5: "🎨", 7: "✋", 8: "🎒", 9: "🌈", 11: "👨‍👩‍👧‍👦", 12: "👩‍🚒", 15: "🍚", 16: "🐶", 17: "🧸", 19: "🪁" };

  /* ================= Sơ đồ tư duy ================= */
  const S = window.SO_DO; S.nhom.english = T.chuDe.map(([en, vi, tu]) => [vi, T.units.slice(tu, tu + 5).map(u => u.id)]);
  T.units.forEach(u => { const nua = Math.ceil(u.tu.length / 2), la = w => ({ chu: `${hinhChu(w)} ${w.tu}`.trim(), vd: w.nghia, en: w.tu }); S.maps[u.id] = { id: u.id, ten: `Unit ${u.n}: ${u.title}`, ngan: u.vi, anh: true, giua: hinhChu({ hinh: BIA[u.n] || (u.tu.find(w => !TRUU_TUONG.has(w.tu)) || u.tu[0]).hinh }), nhanh: [{ ten: "Từ mới", bt: "sach", y: u.tu.slice(0, nua).map(la) }, { ten: "Mẫu câu", bt: "loa", y: u.mau.map(([q, a, vi]) => ({ chu: q, vd: a || vi, en: `${q} ${a}` })) }, { ten: "Từ mới (tiếp)", bt: "sach", y: u.tu.slice(nua).map(la) }, { ten: "Phát âm", bt: "nghe", y: u.am.map(([n, , w]) => ({ chu: n, vd: w.join(", "), en: w.join(", ") })) }, { ten: "Nhớ nhé", bt: "sao", y: [{ chu: u.remember }] }] }; });

  /* ================= Trang ================= */
  const st = { trang: "chinh", unit: null, tab: "tu", the: null, truyen: null, che: false, q: "", chon: null, chuDe: null };
  const loa = (en, nhan = "") => `<button type="button" class="nghe ${nhan ? "co-chu" : ""}" data-en="${esc(en)}" aria-label="Nghe: ${esc(en)}">${bt("loa")}${nhan ? `<span>${nhan}</span>` : ""}</button>`;
  const tranh = h => window.HinhVe.ve(["tranh", h]);
  const lui = (n, v) => `<button type="button" class="lui" data-ta="${v}">← ${n}</button>`;
  const soLuu = () => hs().soTu || (hs().soTu = []);
  const luuNut = tu => { const co = soLuu().includes(tu); return `<button type="button" class="luu-tu ${co ? "co" : ""}" data-ta="luu" data-v="${esc(tu)}" aria-pressed="${co}">${bt("tim")}<span>${co ? "Đã lưu" : "Lưu vào sổ"}</span></button>`; };
  const khongGiong = () => window.DocTo.coAnh() ? "" : '<p class="ta-bao">Máy này chưa có giọng đọc tiếng Anh nên nút loa chưa kêu. Bố mẹ có thể thêm giọng tiếng Anh trong phần Cài đặt giọng đọc của máy.</p>';

  function chinh() {
    const tong = T.units.reduce((s, u) => s + u.tu.length, 0), ho = hs();
    const o = [["chu-cai", "Chữ cái và số", "A đến Z, 1 đến 20", "so", "#ffe3a3"], ["tu-dien", "Từ điển Anh Việt", "Khoảng 60.000 từ, có phát âm", "kinhlup", "#cfe9f8"], ["truyen", "Truyện song ngữ", `${T.truyen.length} truyện ngắn, chạm vào từ là có nghĩa`, "truyen", "#ddd3fa"], ["so-tu", "Sổ từ của em", soLuu().length ? `${soLuu().length} từ đã lưu` : "Lưu từ em muốn nhớ", "tim", "#ffd3e0"]];
    return `<section class="hl"><header class="hl-dau"><div><h1>Tiếng Anh lớp 3</h1><p>20 Unit theo sách Global Success: ${tong} từ có hình, mẫu câu, phát âm, hội thoại và bài tập.</p></div></header>${khongGiong()}
      <div class="ta-o">${o.map(([k, t, m, i, c]) => `<button type="button" class="goc-the" style="--nen:${c}" data-ta="mo" data-v="${k}">${bt(i)}<b>${t}</b><small>${m}</small></button>`).join("")}</div>
      ${T.chuDe.map(([en, vi, tu], i) => `<h2 class="nhom-ten"><span lang="en">${en}</span> <small>${vi}</small></h2><div class="ta-units">${T.units.slice(tu, tu + 5).map(u => { const s = ho.bestScores[u.id]; return `<button type="button" class="ta-unit ton-${i}" data-ta="unit" data-v="${u.id}"><span class="ta-hinh">${tranh(BIA[u.n] || (u.tu.find(w => !TRUU_TUONG.has(w.tu)) || u.tu[0]).hinh)}</span><small>Unit ${u.n}</small><b lang="en">${esc(u.title)}</b><span>${esc(u.vi)}</span>${s ? `<em>${ho.completedModules.includes(u.id) ? "✓ " : ""}${s.score}/${s.total}</em>` : ""}</button>`; }).join("")}</div>`).join("")}</section>`;
  }
  const TAB = [["tu", "Từ mới"], ["mau", "Mẫu câu"], ["am", "Phát âm"], ["noi", "Hội thoại"], ["doc", "Đọc"]];
  function unit() {
    const u = T.units.find(x => x.id === st.unit); let than = "";
    if (st.tab === "tu") than = st.the ? theHoc(u) : `<div class="hl-nut"><button type="button" class="btn-primary" data-ta="the">Học bằng thẻ</button><button type="button" class="btn-secondary ${st.che ? "bat" : ""}" data-ta="che-nghia" aria-pressed="${st.che}">${st.che ? "Hiện nghĩa" : "Che nghĩa để tự nhớ"}</button></div><div class="ta-tu ${st.che ? "che" : ""}">${u.tu.map(w => `<article class="tu"><div class="tu-hinh">${tranh(w.hinh)}</div><div><h3 lang="en">${esc(w.tu)}</h3><p class="ipa">${esc(w.ipa)}</p><p class="nghia">${esc(w.nghia)}</p></div>${loa(w.tu)}<p class="tu-vd"><span lang="en">${esc(w.vd)}</span><small>${esc(w.vdVi)}</small></p></article>`).join("")}</div>`;
    if (st.tab === "mau") than = `<div class="ta-mau">${u.mau.map(([q, a, vi]) => `<article><h3>${esc(vi)}</h3><p class="bong a" lang="en">${esc(q)}</p>${a ? `<p class="bong b" lang="en">${esc(a)}</p>` : ""}${loa(`${q} ${a}`, "Nghe")}</article>`).join("")}</div><p class="ta-nho"><b>Nhớ nhé:</b> ${esc(u.remember)}</p>`;
    if (st.tab === "am") than = `<div class="ta-am">${u.am.map(([n, cach, w]) => `<article><h3 lang="en">${esc(n)}</h3><p>${esc(cach)}</p><div>${w.map(x => `<button type="button" class="am-tu" data-en="${esc(x)}">${bt("loa")}<span lang="en">${esc(x)}</span></button>`).join("")}</div></article>`).join("")}</div>`;
    if (st.tab === "noi") than = `${window.DocTruyen.tao("tn-" + u.id, { ngu: "en", doan: u.thoai.map(t => t[1]), vai: u.thoai.map(t => t[0]), nhan: "Nghe cả đoạn hội thoại" })}<div class="ta-thoai">${u.thoai.map(([ai, en, vi], i) => `<div class="cau ${i % 2 ? "phai" : ""}" data-dt-d="tn-${u.id}:${i}">${{ Cherry: `<img src="./assets/cherry-mat.webp" alt="">`, Berry: `<img src="./assets/berry-mat.webp" alt="">` }[ai] || `<span class="ten-tat">${esc(ai.replace(/^M[rs] /, "")[0])}</span>`}<button type="button" data-en="${esc(en)}"><small>${esc(ai)}</small><b lang="en">${esc(en)}</b><span>${esc(vi)}</span></button></div>`).join("")}</div><div class="hl-nut"><p class="ta-ghi">Mẹo: em đóng vai Cherry, bố mẹ đóng vai Berry rồi đổi lại.</p></div>`;
    if (st.tab === "doc") than = `${window.DocTruyen.tao("td-" + u.id, { ngu: "en", doan: [u.doc.map(d => d[0]).join(" ")], nhan: "Nghe cả bài đọc" })}<div class="ta-doc lien"><p>${window.DocTruyen.chu("td-" + u.id, 0, cham)}</p><p class="dich">${esc(u.doc.map(d => d[1]).join(" "))}</p></div><p class="ta-ghi">Chạm vào một từ để xem nghĩa.</p>`;
    const at = T.units.indexOf(u);
    return `<section class="hl">${lui("Tất cả Unit", "ve")}<header class="hl-dau"><div><h1><span lang="en">Unit ${u.n}: ${esc(u.title)}</span></h1><p>${esc(u.goal)}</p></div><div class="hl-nut"><button type="button" class="btn-primary" data-module="${u.id}">Luyện 20 câu</button><button type="button" class="btn-secondary" data-hl="mo-sodo" data-v="${u.id}">Sơ đồ</button></div></header>${khongGiong()}
      <div class="mon-tab ta-tab" role="tablist">${TAB.map(([k, t]) => `<button type="button" role="tab" aria-selected="${st.tab === k}" data-ta="tab" data-v="${k}">${t}</button>`).join("")}</div>${than}
      <nav class="truoc-sau">${at ? `<button type="button" data-ta="unit" data-v="${T.units[at - 1].id}">← Unit ${u.n - 1}</button>` : "<span></span>"}${at < 19 ? `<button type="button" data-ta="unit" data-v="${T.units[at + 1].id}">Unit ${u.n + 1} →</button>` : ""}</nav></section>`;
  }
  function theHoc() {
    const t = st.the;
    if (!t.con.length) return `<div class="the-hoc xong"><h2>Em đã thuộc hết ${t.tong} từ!</h2><div class="hl-nut giua"><button type="button" class="btn-primary" data-ta="the">Học lại</button><button type="button" class="btn-secondary" data-ta="dong-the">Xem danh sách từ</button></div></div>`;
    const w = t.con[0];
    return `<div class="the-hoc"><p class="ta-ghi">Còn ${t.con.length} từ. Nhìn hình, nói từ tiếng Anh rồi lật thẻ.</p><button type="button" class="the-lat ${t.lat ? "lat" : ""}" data-ta="lat"><span class="tu-hinh">${tranh(w.hinh)}</span>${t.lat ? `<b lang="en">${esc(w.tu)}</b><span class="ipa">${esc(w.ipa)}</span><span>${esc(w.nghia)}</span>` : `<span>${esc(w.nghia)}</span><em>Chạm để lật</em>`}</button>${t.lat ? `<div class="hl-nut giua">${loa(w.tu, "Nghe")}<button type="button" class="btn-secondary" data-ta="chua">Chưa thuộc</button><button type="button" class="btn-primary" data-ta="thuoc">Thuộc rồi</button></div>` : ""}<button type="button" class="lui" data-ta="dong-the">Xem danh sách từ</button></div>`;
  }
  const cham = cau => `<span lang="en" class="cham">${esc(cau).replace(/&#39;/g, "'").replace(/[A-Za-z][A-Za-z']*/g, w => /^(quot|amp|lt|gt)$/.test(w) ? w : `<button type="button" class="w" data-w="${esc(w)}">${w}</button>`)}</span>`;
  function chuCai() {
    return `<section class="hl">${lui("Tiếng Anh", "ve")}<header class="hl-dau"><div><h1>Chữ cái và số</h1><p>Chạm vào ô để nghe. Đọc theo ba lần nhé.</p></div></header>${khongGiong()}
      <div class="abc">${T.chuCai.map(([c, tu, h, n]) => `<button type="button" data-en="${c}. ${tu}"><b>${c}<i>${c.toLowerCase()}</i></b><span class="abc-h">${h}</span><small lang="en">${tu}</small><small>${n}</small></button>`).join("")}</div>
      <h2 class="nhom-ten">Số từ 1 đến 20</h2><div class="abc so">${T.soDem.map((s, i) => `<button type="button" data-en="${s}"><b>${i + 1}</b><small lang="en">${s}</small></button>`).join("")}</div>
      <p class="ta-nho"><b>Mẹo:</b> từ 13 đến 19 đều có đuôi -teen: thir<b>teen</b>, four<b>teen</b>, fif<b>teen</b>… Số 11 và 12 đứng riêng: eleven, twelve.</p></section>`;
  }
  function truyen() {
    if (!st.truyen) return `<section class="hl">${lui("Tiếng Anh", "ve")}<header class="hl-dau"><div><h1>Truyện song ngữ</h1><p>Nghe kể cả truyện, hoặc chạm vào từ nào em chưa biết để xem nghĩa.</p></div></header><div class="the-luoi">${T.truyen.map((t, i) => `<button type="button" class="the-bai ton-${i % 4}" data-ta="mo-truyen" data-v="${t.id}"><span class="tr-h">${t.hinh}</span><span><b lang="en">${esc(t.ten)}</b><small>${esc(t.vi)}. ${["", "Dễ", "Vừa", "Dài hơn"][t.kho]}</small></span></button>`).join("")}</div></section>`;
    const t = T.truyen.find(x => x.id === st.truyen), at = T.truyen.indexOf(t), sau = T.truyen[(at + 1) % T.truyen.length];
    return `<section class="hl">${lui("Tất cả truyện", "dong-truyen")}<header class="hl-dau"><div><h1 lang="en">${esc(t.ten)}</h1><p>${esc(t.vi)}</p></div><div class="hl-nut"><button type="button" class="btn-secondary ${st.che ? "bat" : ""}" data-ta="che-nghia" aria-pressed="${st.che}">${st.che ? "Hiện tiếng Việt" : "Giấu tiếng Việt"}</button></div></header>${khongGiong()}
      ${window.DocTruyen.tao("ta-" + t.id, { ngu: "en", ten: t.ten, doan: t.cau.map(c => c[0]) })}
      <article class="ta-truyen ${st.che ? "giau" : ""}"><span class="tr-to" aria-hidden="true">${t.hinh}</span><div class="ta-doc lien">${t.cau.map((_, i) => `<p>${window.DocTruyen.chu("ta-" + t.id, i, cham)}</p>`).join("")}</div></article>
      ${st.che ? "" : `<section class="ta-dich"><h2>Bản dịch cả truyện</h2>${t.cau.map(([, vi]) => `<p>${esc(vi)}</p>`).join("")}</section>`}
      <section class="tr-hoi"><h2>Em hiểu truyện chưa?</h2>${t.hoi.map((h, i) => { const ch = st.tl && st.tl[i], ds2 = [...h.slice(1)].sort((a, b) => (a + i).length % 3 - (b + i).length % 3 || a.localeCompare(b)); return `<div><p lang="en"><b>${esc(h[0])}</b></p><div>${ds2.map(o => `<button type="button" lang="en" data-ta="tl" data-i="${i}" data-v="${esc(o)}" class="${ch ? o === h[1] ? "dung" : o === ch ? "sai" : "" : ""}" ${ch ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div></div>`; }).join("")}</section>
      <nav class="truoc-sau"><span></span><button type="button" data-ta="mo-truyen" data-v="${sau.id}">${esc(sau.ten)} →</button></nav></section>`;
  }
  const HOP = ["body", "look", "feeling", "family", "job", "house", "kitchen", "housework", "garden", "classroom", "fruit", "vegetable", "food", "drink", "clothes", "pet", "wild", "sea", "plant", "weather", "space", "transport", "sport", "hobby", "festival", "colour", "opposite"];
  const chuDe = (window.NEM_TIENG_ANH.themes || []).flatMap(g => g[1]).filter(c => HOP.includes(c[0]));
  function theTu(r) {
    if (r.chan) return '<article class="td-the"><p>Từ này dành cho người lớn. Em hỏi bố mẹ hoặc thầy cô nhé.</p></article>';
    const di = (window.NEM_TIENG_ANH.diCung || "").split("\n").find(l => l.startsWith(khoa(r.tu) + "|"));
    return `<article class="td-the">${r.hinh ? `<div class="tu-hinh">${tranh(r.hinh)}</div>` : ""}<div><h2 lang="en">${esc(r.tu)}</h2><p class="ipa">${esc(r.ipa || "")}</p><div class="hl-nut">${loa(r.tu, "Nghe")}<button type="button" class="nghe co-chu" data-en="${esc(r.tu)}" data-cham="1">${bt("loa")}<span>Chậm</span></button>${luuNut(khoa(r.tu))}</div></div>
      ${r.ghiChu ? `<p class="ta-ghi">${esc(r.ghiChu)}</p>` : ""}<ol>${r.nghia.map(([l, n]) => `<li>${l ? `<i>${esc(l)}</i> ` : ""}${esc(n)}</li>`).join("")}</ol>${r.vd ? `<p class="td-vd"><span lang="en">${esc(r.vd)}</span><small>${esc(r.vdVi)}</small></p>` : '<p class="td-vd" id="tdVd" hidden></p>'}
      ${di ? `<div class="td-cum"><b>Hay đi cùng:</b> ${di.split("|")[1].split("; ").slice(0, 4).map(c => { const [en, vi] = c.split(" = "); return `<button type="button" data-en="${esc(en)}"><span lang="en">${esc(en)}</span> ${esc(vi || "")}</button>`; }).join("")}</div>` : ""}</article>`;
  }
  const dongTu = k => { const r = trongSach.get(k), m = muc.get(k), b = !r && !m && KHO && KHO.ready ? tuKho(KHO.get(k) || []) : null; const tu = r ? r.tu : m ? m[0].tu : b ? b.tu : k, nghia = r ? r.nghia : m ? m[0].nghia : b ? b.nghia[0][1] : ""; return `<button type="button" class="td-dong" data-ta="xem-tu" data-v="${esc(k)}">${r && r.hinh ? `<span>${esc(hinhChu(r) || "")}</span>` : ""}<b lang="en">${esc(tu)}</b><small>${esc(nghia)}</small></button>`; };
  function ketQua() {
    if (st.chon) { const r = tra(st.chon); if (r) return `<button type="button" class="lui" data-ta="bo-chon">← Quay lại danh sách</button>${theTu(r)}`; }
    if (!st.q.trim()) { const c = chuDe.find(x => x[0] === st.chuDe); return c ? `<button type="button" class="lui" data-ta="chu-de" data-v="">← Các chủ đề</button><h2 class="nhom-ten">${esc(c[2])} ${esc(c[1])}</h2><div class="td-ds">${c[3].split(", ").filter(k => !CHAN.test(k)).map(khoa).map(dongTu).join("")}</div>` : `<h2 class="nhom-ten">Từ theo chủ đề</h2><div class="td-cd">${chuDe.map(([k, t, h]) => `<button type="button" data-ta="chu-de" data-v="${k}"><span>${h}</span>${esc(t)}</button>`).join("")}</div>`; }
    const r = timTu(st.q), nutKho = KHO && !KHO.ready ? khoTT === "tai" ? '<p class="ta-ghi">Đang mở kho 60.000 từ…</p>' : `<button type="button" class="btn-secondary" data-ta="mo-kho">Tìm trong kho 60.000 từ</button>${khoTT === "loi" ? '<p class="ta-ghi">Chưa mở được kho. Em kiểm tra mạng rồi thử lại nhé.</p>' : ""}` : "";
    const ra = r.ra.filter(k => !r.dung || khoa(r.dung.tu || "") !== k);
    return `${r.dung ? theTu(r.dung) : ""}${ra.length ? `<h2 class="nhom-ten">${r.dung ? "Từ gần giống" : "Có thể em đang tìm"}</h2><div class="td-ds">${ra.map(dongTu).join("")}</div>` : r.dung ? "" : "<p>Chưa thấy từ này. Em kiểm tra lại cách viết nhé.</p>"}<div class="hl-nut">${nutKho}</div>`;
  }
  function tuDien() { return `<section class="hl">${lui("Tiếng Anh", "ve")}<header class="hl-dau"><div><h1>Từ điển Anh Việt</h1><p>Gõ tiếng Anh hoặc tiếng Việt, có dấu hay không dấu đều được.</p></div></header>${khongGiong()}<label class="an-chu" for="tdTim">Từ cần tra</label><div class="td-tim">${bt("kinhlup")}<input id="tdTim" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ví dụ: rabbit, con thỏ" value="${esc(st.q)}"></div><div id="tdKq" class="hl">${ketQua()}</div><p class="ta-ghi">Nguồn từ điển: phần tự soạn và dữ liệu mở (EVE dictionary, Free Vietnamese Dictionary Project, Wiktionary). Nghĩa có thể còn chỗ chưa chuẩn.</p></section>`; }
  function soTu() { const l = soLuu(); return `<section class="hl">${lui("Tiếng Anh", "ve")}<header class="hl-dau"><div><h1>Sổ từ của em</h1><p>${l.length ? `${l.length} từ. Chạm vào từ để nghe và xem lại.` : "Bấm “Lưu vào sổ” ở từ điển hoặc khi đọc truyện, từ sẽ nằm ở đây."}</p></div>${l.length ? "" : '<button type="button" class="btn-primary" data-ta="mo" data-v="tu-dien">Mở từ điển</button>'}</header><div class="td-ds">${l.map(dongTu).join("")}</div></section>`; }
  const TR = { chinh, unit, "chu-cai": chuCai, truyen, "tu-dien": tuDien, "so-tu": soTu };
  const veKq = () => { const k = document.getElementById("tdKq"); if (k) { k.innerHTML = ketQua(); viDu(); } };
  // Câu ví dụ của kho mở rộng nằm ở tệp riêng theo chữ cái, tải khi cần.
  function viDu() { const o = document.getElementById("tdVd"), t = st.chon || st.q; if (!o || !KHO || !KHO.ready) return; const k = khoa(document.querySelector(".td-the h2")?.textContent || t), e = KHO.get(k); if (!e || CHAN.test(k)) return; const p = KHO.addExamples(e); p && p.then(l => { const c = l.find(x => x.eg && !/slang|vulgar|offensive/.test(x.label)); if (c && o.isConnected) { o.innerHTML = `<span lang="en">${esc(c.eg)}</span><small>${esc(c.egVi)}</small>`; o.hidden = false; } }).catch(() => {}); }

  let popTu = null;
  function dongPop() { document.querySelector(".pop-tu")?.remove(); popTu?.classList.remove("on"); popTu = null; }
  function moPop(b) { const cu = popTu; dongPop(); if (cu === b) return; popTu = b; b.classList.add("on"); const r = tra(b.dataset.w), d = document.createElement("div"); d.className = "pop-tu"; d.setAttribute("role", "status"); d.innerHTML = r && !r.chan ? `<div>${r.hinh ? `<span class="pop-h">${esc(hinhChu(r) || "")}</span>` : ""}<b lang="en">${esc(r.tu)}</b> <span class="ipa">${esc(r.ipa || "")}</span></div><p>${esc(r.sach || r.nghia.map(n => n[1]).slice(0, 2).join("; "))}</p><div class="hl-nut">${loa(r.tu, "Nghe")}${r.ipa ? luuNut(khoa(r.tu)) : ""}</div>` : `<p>${KHO && !KHO.ready ? "Đang mở kho từ…" : "Chưa có nghĩa của từ này."}</p>`; document.body.append(d); window.DocTo.docAnh(b.dataset.w); if (!r && KHO && !KHO.ready) moKho(() => { if (popTu === b) { popTu = null; d.remove(); moPop(b); } }); }

  document.addEventListener("click", e => {
    const en = e.target.closest("[data-en]"); if (en) { app().tatTieng(); window.DocTo.docAnh(en.dataset.en, !!en.dataset.cham); }
    const w = e.target.closest("[data-w]"); if (w) { moPop(w); return; }
    const n = e.target.closest("[data-ta]"); if (!n) { if (!e.target.closest(".pop-tu")) dongPop(); return; }
    const v = n.dataset.v, l = n.dataset.ta, a = app(), den = () => { dongPop(); a.den("tienganh"); };
    if (l === "luu") { const s = soLuu(), i = s.indexOf(v); if (i < 0) s.unshift(v); else s.splice(i, 1); a.luu(); const co = i < 0; n.classList.toggle("co", co); n.setAttribute("aria-pressed", co); n.querySelector("span").textContent = co ? "Đã lưu" : "Lưu vào sổ"; return; }
    dongPop();
    if (l === "ve") { st.trang = "chinh"; den(); }
    else if (l === "mo") { st.trang = v; st.truyen = null; st.chon = null; st.q = ""; st.chuDe = null; den(); }
    else if (l === "unit") { moUnit(v); den(); }
    else if (l === "tab") { st.tab = v; st.the = null; st.che = false; a.ve(true); }
    else if (l === "the") { const u = T.units.find(x => x.id === st.unit); st.the = { con: a.xao(u.tu), tong: u.tu.length, lat: false }; a.ve(true); }
    else if (l === "dong-the") { st.the = null; a.ve(true); }
    else if (l === "lat") { st.the.lat = !st.the.lat; if (st.the.lat) window.DocTo.docAnh(st.the.con[0].tu); a.ve(true); }
    else if (l === "thuoc" || l === "chua") { const c = st.the.con.shift(); if (l === "chua") st.the.con.splice(Math.min(3, st.the.con.length), 0, c); st.the.lat = false; if (!st.the.con.length) { a.am("reward"); a.phaoHoa(); } a.ve(true); }
    else if (l === "che-nghia") { st.che = !st.che; a.ve(true); }
    else if (l === "mo-truyen") { st.truyen = v; st.tl = {}; st.che = false; den(); }
    else if (l === "dong-truyen") { st.truyen = null; den(); }
    else if (l === "tl") { const t = T.truyen.find(x => x.id === st.truyen); st.tl[n.dataset.i] = v; a.am(v === t.hoi[n.dataset.i][1] ? "correct" : "wrong"); const d = hs().truyenAnh || (hs().truyenAnh = {}); if (Object.keys(st.tl).length === t.hoi.length && !d[t.id]) { d[t.id] = 1; a.congSao(1, "Em đọc xong một truyện tiếng Anh!"); } a.ve(true); }
    else if (l === "xem-tu") { if (st.trang !== "tu-dien") { st.trang = "tu-dien"; st.q = ""; st.chon = v; a.den("tienganh"); viDu(); } else { st.chon = v; veKq(); window.scrollTo({ top: 0 }); } }
    else if (l === "bo-chon") { st.chon = null; veKq(); }
    else if (l === "chu-de") { st.chuDe = v || null; st.chon = null; veKq(); }
    else if (l === "mo-kho") { moKho(veKq); veKq(); }
  });
  let hen;
  document.addEventListener("input", e => { if (e.target.id !== "tdTim") return; st.q = e.target.value; st.chon = null; clearTimeout(hen); hen = setTimeout(() => { veKq(); if (st.q.trim().length > 2 && KHO && !KHO.ready && !khoTT && !muc.has(khoa(st.q)) && !timTu(st.q).ra.length) { moKho(veKq); veKq(); } }, 180); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") dongPop(); });
  function moUnit(id) { st.trang = "unit"; st.unit = id; st.tab = "tu"; st.the = null; st.che = false; }
  // Bản cài trên máy: tải ngầm kho từ điển để dùng được khi không có mạng.
  if (!window.claude && navigator.serviceWorker) setTimeout(() => { const sw = navigator.serviceWorker.controller; if (sw) sw.postMessage("tai-tu-dien"); }, 8000);
  window.TiengAnh = { trang: () => TR[st.trang](), moUnit, veDau: () => { st.trang = "chinh"; }, moTuDien: () => { st.trang = "tu-dien"; st.q = ""; st.chon = null; st.chuDe = null; }, tra, dongPop, soCau: () => window.GRADE3_COURSES.english.modules.reduce((s, m) => s + m.questions.length, 0) };
})();
