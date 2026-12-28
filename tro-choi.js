// Ba trò chơi mang ý tưởng từ app lớp 7, nội dung soạn lại cho lớp 3: Thật hay bịa, Thám tử bắt lỗi, Xếp chữ bí mật.
// app.js gọi TroChoi.co(id), TroChoi.tao(id) để lấy bộ câu, TroChoi.ve(g) để vẽ; hết câu thì gọi SaoApp.xongTro().
(() => {
  "use strict";
  const { esc } = window.HinhVe;
  const xao = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const MON = { m: "Toán", v: "Tiếng Việt", e: "Tiếng Anh" };
  // môn|câu|1 là thật, 0 là bịa|vì sao
  const CAU = `m|Số nào nhân với 0 cũng bằng 0.|1|7 × 0 = 0, 100 × 0 = 0. Lấy 0 lần thì không có gì cả.
m|Hình vuông có bốn cạnh dài bằng nhau.|1|Hình vuông có bốn góc vuông và bốn cạnh bằng nhau.
m|1 km dài bằng 100 m.|0|1 km = 1 000 m, dài gấp mười lần 100 m.
m|Số dư luôn bé hơn số chia.|1|Nếu số dư bằng hoặc lớn hơn số chia thì vẫn còn chia tiếp được.
m|Tháng nào cũng có 30 ngày.|0|Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày. Tháng 2 có 28 hoặc 29 ngày.
m|Đường kính dài gấp đôi bán kính.|1|Đường kính gồm hai bán kính ghép lại qua tâm.
m|1 kg bông nhẹ hơn 1 kg sắt.|0|Cả hai đều nặng 1 kg. Bông chỉ chiếm nhiều chỗ hơn.
m|Số liền sau của 999 là 1 000.|1|999 + 1 = 1 000, số bé nhất có bốn chữ số.
m|Một phần tư cái bánh to hơn một phần hai cái bánh đó.|0|Chia thành nhiều phần hơn thì mỗi phần nhỏ hơn.
m|Kim phút chạy một vòng thì hết 1 giờ.|1|Kim phút đi hết 60 phút là đúng 1 giờ.
m|Nhân hai số thì đổi chỗ, kết quả sẽ khác đi.|0|3 × 8 và 8 × 3 đều bằng 24.
m|Số nào chia cho 1 cũng bằng chính nó.|1|9 : 1 = 9. Chia cho một người thì người đó nhận tất cả.
m|Hai hình có chu vi bằng nhau thì diện tích luôn bằng nhau.|0|Hình 5 × 1 và hình 3 × 3 cùng có chu vi 12 nhưng diện tích là 5 và 9.
m|Lúc 9 giờ, hai kim đồng hồ tạo thành góc vuông.|1|Em dùng ê ke đặt vào đồng hồ để kiểm tra nhé.
v|Cuối câu hỏi phải có dấu chấm hỏi.|1|Ví dụ: Bạn đi đâu thế?
v|“Chăm chỉ” và “siêng năng” có nghĩa giống nhau.|1|Hai từ có nghĩa giống nhau như vậy là từ cùng nghĩa.
v|“Chạy, nhảy, hát” là các từ chỉ sự vật.|0|Đó là các từ chỉ hoạt động. Từ chỉ sự vật là bàn, mèo, cô giáo.
v|Tên riêng của người phải viết hoa.|1|Ví dụ: Võ Thị Sáu, Kim Đồng.
v|“Cao” và “thấp” có nghĩa trái ngược nhau.|1|Hai từ có nghĩa trái ngược nhau như vậy gọi là từ trái nghĩa.
v|Câu “Mặt trăng tròn như quả bóng” có hình ảnh so sánh.|1|Mặt trăng được so sánh với quả bóng, từ so sánh là “như”.
v|Khi viết đoạn văn, dòng đầu tiên không cần lùi vào.|0|Chữ đầu tiên của đoạn văn lùi vào một ô và viết hoa.
v|“Đỏ, xanh, tròn, cao” là các từ chỉ đặc điểm.|1|Các từ này cho biết màu sắc, hình dáng của sự vật.
v|Câu cảm thường kết thúc bằng dấu chấm than.|1|Ví dụ: Ôi, bông hoa đẹp quá!
v|“Xôi nếp” viết là “sôi nếp” mới đúng.|0|“Xôi” là món ăn. “Sôi” là nước sôi.
v|Dấu hai chấm có thể báo hiệu lời nói của nhân vật.|1|Sau dấu hai chấm thường là dấu gạch ngang rồi đến lời nói.
v|“Quyển sách” viết là “quyển xách”.|0|“Sách” để đọc, “xách” là dùng tay cầm mang đi.
v|Câu tục ngữ “Có công mài sắt, có ngày nên kim” khuyên ta kiên trì.|1|Chịu khó làm mãi thì việc khó cũng xong.
v|Trong câu “Em quét nhà”, từ “quét” chỉ đặc điểm.|0|“Quét” là từ chỉ hoạt động.
e|“Goodbye” dùng khi gặp nhau.|0|Gặp nhau nói Hello, chia tay mới nói Goodbye.
e|“Nine” là số chín.|1|Nine: 9. Nineteen: 19.
e|Quả táo tiếng Anh là “a apple”.|0|Phải là “an apple” vì apple bắt đầu bằng nguyên âm.
e|Chữ “I” nghĩa là “tớ” thì luôn viết hoa.|1|Đứng giữa câu cũng viết hoa: Berry and I are friends.
e|“Library” là hiệu sách.|0|Library là thư viện, nơi mượn sách để đọc.
e|“How old are you?” là câu hỏi tuổi.|1|Trả lời: I'm eight years old.
e|“She's my brother” là câu đúng.|0|Brother là anh, em trai nên dùng He's my brother.
e|Bảng chữ cái tiếng Anh có 26 chữ.|1|Từ A đến Z. Trong đó có F, J, W, Z mà bảng chữ cái tiếng Việt không có.
e|“Goldfish” là con cá vàng.|1|Gold là vàng, fish là cá.
e|“Stand up” nghĩa là ngồi xuống.|0|Stand up là đứng lên. Ngồi xuống là sit down.
e|“Chicken” vừa là con gà, vừa là thịt gà.|1|I like chicken nghĩa là tớ thích ăn thịt gà.
e|Muốn mời bạn uống sữa, em nói “Would you like some milk?”|1|Bạn nhận thì nói Yes, please. Không muốn thì nói No, thanks.
e|“They're red” dùng cho một quả táo.|0|Một quả: It's red. Nhiều quả: They're red.
e|“Teacher” và “doctor” đều chỉ nghề nghiệp.|1|Teacher là giáo viên, doctor là bác sĩ.`.split("\n").map(l => { const [mon, chu, that, vi] = l.split("|"); return { mon, chu, that: that === "1", vi }; });
  // Từ sai nằm trong ngoặc nhọn.
  const LOI = `e|He {have} a red car.|has|He, she, it đi với has.
e|She {are} my sister.|is|She đi với is.
e|I {has} two cats.|have|I đi với have.
e|This is {a} orange.|an|Orange bắt đầu bằng nguyên âm nên dùng an.
e|I have three {pencil}.|pencils|Có từ hai vật trở lên thì thêm s.
e|What colour {are} it?|is|It đi với is.
e|They {is} in the kitchen.|are|They đi với are.
e|My name {are} Linh.|is|My name is Linh.
e|I like {swim}.|swimming|Nói sở thích thì động từ thêm -ing.
e|She's {read} a book now.|reading|Việc đang làm thì động từ thêm -ing.
e|How {many} are you? I'm eight.|old|Hỏi tuổi dùng How old.
e|I can {sees} a tiger.|see|Sau can, động từ giữ nguyên.
e|There {is} two windows.|are|Two windows là nhiều nên dùng are.
e|{Whats} your hobby?|What's|What's là viết gọn của What is, phải có dấu phẩy trên.
e|She's my {father}.|mother|She chỉ người nữ nên là mother, hoặc sửa She's thành He's.
e|Let's {goes} to the library.|go|Sau Let's, động từ giữ nguyên.
e|Would you {likes} some juice?|like|Câu mời: Would you like …?
e|Do you {has} a ruler?|have|Câu hỏi có Do thì dùng have.
v|Buổi {xáng}, em đi học cùng chị.|sáng|Buổi sáng viết với s.
v|Mẹ mua cho em chiếc cặp {xách} mới.|sách|Cặp sách để đựng sách nên viết s.
v|Bà kể {truyện} cổ tích rất hay, em thích nói {TRUYEN} với bà.|chuyện|Nói chuyện viết ch, còn truyện cổ tích viết tr.
v|Ngoài {dừng}, chim hót líu lo.|rừng|Rừng cây viết với r.
v|Con {châu} đang gặm cỏ ngoài đồng.|trâu|Con trâu viết với tr.
v|Bạn Lan có mái tóc {giài} đen mượt.|dài|Dài và ngắn: viết với d.
v|Cô giáo khen em viết chữ {xạch} đẹp.|sạch|Sạch sẽ viết với s.
v|Em giúp mẹ {dặt} quần áo.|giặt|Giặt giũ viết với gi.
v|Cây bàng đầu {nàng} tỏa bóng mát.|làng|Làng quê viết với l.
v|Trời {lắng} chang chang.|nắng|Trời nắng viết với n.
v|Mùa hè, hoa phượng {lở} đỏ rực.|nở|Hoa nở viết với n.
v|Bố em làm {nghế} cho cả nhà ngồi.|ghế|Cái ghế viết gh. Ngh đi với nghe, nghỉ.
v|Hôm {lay} là thứ Hai.|nay|Hôm nay viết với n.
v|Chúng em xếp hàng {ngay} ngắn, nghiêm {chang}.|trang|Nghiêm trang viết với tr.`.split("\n").map(l => {
    const [mon, cau, sua, vi] = l.split("|"); let c = cau;
    if (c.includes("{TRUYEN}")) c = c.replace("{truyện}", "truyện").replace("{TRUYEN}", "{truyện}");
    if (c.includes("{chang}")) c = c.replace("{ngay}", "ngay");
    const tu = c.split(" "); return { mon, tu: tu.map(x => x.replace(/[{}]/g, "")), sai: tu.findIndex(x => x.includes("{")), sua, vi };
  });
  const tuVung = () => { const da = new Set(); return window.TIENG_ANH.units.filter(u => window.LichHoc.daHoc(u.id)).flatMap(u => u.tu.map(w => ({ ...w, u }))).filter(w => /^[a-z]{3,8}$/.test(w.tu) && !da.has(w.tu) && da.add(w.tu)); };
  const tron = t => { let r = t; for (let i = 0; i < 20 && r === t; i++) r = xao(t.split("")).join(""); return r.split(""); };
  const TAO = {
    "that-hay-bia": () => { const l = xao(["m", "v", "e"]).map(m => xao(CAU.filter(c => c.mon === m))); return Array.from({ length: 10 }, (_, i) => l[i % 3][Math.floor(i / 3)]); },
    "bat-loi": () => { const e = xao(LOI.filter(x => x.mon === "e")).slice(0, 5), v = xao(LOI.filter(x => x.mon === "v")).slice(0, 5); return e.flatMap((x, i) => [x, v[i]]); },
    "xep-chu": () => xao(tuVung()).slice(0, 10).map(w => ({ ...w, chu: tron(w.tu) }))
  };
  const nhan = m => `<span class="tc-mon ${m}">${MON[m]}</span>`;
  const loi = (g, ok, ten, html) => `<div class="feedback-box ${ok ? "good" : "try"}" role="status"><h3>${ten}</h3><p>${html}</p></div><div class="answer-actions"><button type="button" class="btn-primary to" data-tc="sau">${g.index >= g.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →"}</button></div>`;
  const VE = {
    "that-hay-bia": g => { const q = g.questions[g.index], x = g.chon !== undefined, ok = g.chon === q.that, nut = (v, t) => `<button type="button" class="tc-to ${v ? "that" : "bia"} ${x ? v === q.that ? "dung" : v === g.chon ? "sai" : "" : ""}" data-tc="fact" data-v="${v ? 1 : 0}" ${x ? "disabled" : ""}>${t}</button>`; return `${nhan(q.mon)}<h2 class="tc-cau">${esc(q.chu)}</h2><div class="tc-hai">${nut(true, "Thật")}${nut(false, "Bịa")}</div>${x ? loi(g, ok, `${ok ? "Đúng rồi!" : "Bị lừa rồi!"} Câu này là ${q.that ? "thật" : "bịa"}.`, esc(q.vi)) : ""}`; },
    "bat-loi": g => { const q = g.questions[g.index], x = g.chon !== undefined, ok = g.chon === q.sai; return `${nhan(q.mon)}<h2 class="tc-cau">Có một từ sai. Em chạm vào từ đó nhé.</h2><div class="tc-tu" ${q.mon === "e" ? 'lang="en"' : ""}>${q.tu.map((t, i) => `<button type="button" class="db-the ${x ? i === q.sai ? "dung" : i === g.chon ? "sai" : "" : ""}" data-tc="tu" data-v="${i}" ${x ? "disabled" : ""}><span>${esc(t)}</span></button>`).join("")}</div>${x ? loi(g, ok, ok ? "Bắt trúng lỗi rồi!" : "Chưa phải từ đó.", `Sửa thành <b>${esc(q.sua)}</b>. ${esc(q.vi)}`) : ""}`; },
    "xep-chu": g => { const q = g.questions[g.index], x = g.chon !== undefined, d = g.dung || (g.dung = []); return `${nhan("e")}<h2 class="tc-cau">Ghép chữ thành từ có nghĩa là “${esc(q.nghia)}”</h2><figure class="hv-khung">${window.HinhVe.ve(["tranh", q.hinh])}</figure><div class="tc-o">${q.chu.map((_, i) => `<span class="${d[i] !== undefined ? "co" : ""}">${d[i] !== undefined ? q.chu[d[i]] : ""}</span>`).join("")}</div>${x ? loi(g, g.chon, g.chon ? "Ghép đúng rồi!" : "Đáp án đây, lần sau em sẽ nhớ.", `<b lang="en">${esc(q.tu)}</b> ${esc(q.ipa || "")}: ${esc(q.nghia)}. Từ này ở Unit ${q.u.n}.`) : `<div class="tc-tu">${q.chu.map((c, i) => `<button type="button" class="db-the tc-chu" data-tc="chu" data-v="${i}" ${d.includes(i) ? "disabled" : ""}><span>${c}</span></button>`).join("")}</div>${d.length === q.chu.length ? '<p class="ta-ghi" role="status">Chưa đúng thứ tự. Em xóa bớt chữ rồi thử lại nhé.</p>' : ""}${g.goi ? `<p class="ta-nho">Chữ đầu tiên là <b>${q.tu[0]}</b>.</p>` : ""}<div class="hl-nut"><button type="button" class="btn-secondary" data-tc="xoa" ${d.length ? "" : "disabled"}>Xóa một chữ</button><button type="button" class="btn-secondary" data-tc="goi">Gợi ý</button><button type="button" class="btn-secondary" data-tc="xem">Xem đáp án</button></div>`}`; }
  };
  const TEN = { "that-hay-bia": "Thật hay bịa?", "bat-loi": "Thám tử bắt lỗi", "xep-chu": "Xếp chữ bí mật" };
  let g = null;
  function ve(s) { g = s; const t = g.questions.length; return `<div class="tc"><header class="choi-dau"><button type="button" class="lui" data-nav="fun">← Vui học</button><h1>${TEN[g.id]}</h1></header><div class="choi-vach"><div class="vach"><i style="width:${Math.round((g.index + (g.chon !== undefined)) / t * 100)}%"></i></div><span>Câu ${g.index + 1}/${t}, đúng ${g.score}</span></div><section class="question-card">${VE[g.id](g)}</section></div>`; }
  document.addEventListener("click", e => {
    const n = e.target.closest("[data-tc]"); if (!n || n.disabled || !g || g.finished) return;
    const a = window.SaoApp, q = g.questions[g.index], v = Number(n.dataset.v), l = n.dataset.tc, xong = ok => { if (ok) g.score += 1; a.am(ok ? "correct" : "wrong"); };
    if (l === "fact") { g.chon = v === 1; xong(g.chon === q.that); }
    else if (l === "tu") { g.chon = v; xong(v === q.sai); }
    else if (l === "chu") { g.dung.push(v); if (g.dung.length === q.chu.length && g.dung.map(i => q.chu[i]).join("") === q.tu) { g.chon = true; xong(true); setTimeout(() => { if (g.questions[g.index] === q) window.DocTo.docAnh(q.tu); }, 1100); } }
    else if (l === "xoa") g.dung.pop();
    else if (l === "goi") g.goi = true;
    else if (l === "xem") { g.chon = false; g.dung = []; let con = q.chu.map((c, i) => [c, i]); q.tu.split("").forEach(c => { const k = con.findIndex(x => x[0] === c); g.dung.push(con[k][1]); con.splice(k, 1); }); window.DocTo.docAnh(q.tu); }
    else if (l === "sau") { if (g.index >= g.questions.length - 1) { a.xongTro(); return; } g.index += 1; delete g.chon; delete g.goi; delete g.dung; }
    a.ve(true);
  });
  window.TroChoi = { co: id => !!TAO[id], tao: id => TAO[id](), ve, ds: [
    { id: "that-hay-bia", title: "Thật hay bịa?", subject: "Ba môn", icon: "🤔", desc: "Đoán xem câu nào thật, câu nào bịa. Mỗi câu có lời giải thích.", unit: "/ 10" },
    { id: "bat-loi", title: "Thám tử bắt lỗi", subject: "Tiếng Việt, Tiếng Anh", icon: "🔎", desc: "Mỗi câu có một từ viết sai. Em tìm ra nó nhé.", unit: "/ 10" },
    { id: "xep-chu", title: "Xếp chữ bí mật", subject: "Tiếng Anh 3", icon: "🔤", desc: "Nhìn hình rồi ghép chữ cái thành từ tiếng Anh.", unit: "/ 10" }
  ] };
})();
