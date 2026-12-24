// Bài tập Toán bổ sung: phần lớn có hình. Số liệu sinh bằng bộ số cố định nên mã câu và nội dung không đổi giữa các lần mở.
// Ba kiểu bài: chọn đáp án; kieu "nhap" (bé gõ số); kieu "xep" (sắp xếp); kieu "noi" (ghép đôi). Hình nằm ở trường fig, vẽ bởi hinh-ve.js.
(() => {
  "use strict";
  const courses = window.GRADE3_COURSES;
  if (!courses) return;
  let hat = 20261223;
  const rnd = () => { hat = (hat * 1103515245 + 12345) & 0x7fffffff; return hat / 0x7fffffff; };
  const R = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const chon = a => a[R(0, a.length - 1)];
  const tron = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = R(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const so = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const TEN = ["Mai", "Nam", "Lan", "Việt", "Hà", "Minh", "Ngân", "Linh", "An", "Chi"];

  const kho = {};
  let mod = "", dem = 0;
  const vao = q => { (kho[mod] = kho[mod] || []).push({ id: `${mod}-b${dem++}`, level: "Luyện tập", context: "", ...q }); };
  // Câu chọn: đáp án đúng + các đáp án nhiễu (tự bỏ số trùng, số âm).
  const C = (prompt, dung, sai, hint, explanation, them = {}) => {
    const ds = [String(dung)]; for (const s of sai) { const t = String(s); if (!ds.includes(t) && !/^-|NaN/.test(t)) ds.push(t); if (ds.length === 4) break; }
    vao({ prompt, options: ds, answer: 0, hint, explanation, ...them });
  };
  const gan = (n, b = 10, dv = "") => tron([n + b, n - b, n + 1, n - 1, n + 2 * b].filter(v => v > 0 && v !== n)).slice(0, 5).map(v => so(v) + dv);
  const N = (prompt, dapAn, donVi, hint, explanation, them = {}) => vao({ kieu: "nhap", prompt, dapAn: String(dapAn), donVi, options: [so(dapAn) + (donVi ? " " + donVi : "")], answer: 0, hint, explanation, ...them });
  const X = (prompt, manh, hint, explanation, them = {}) => vao({ kieu: "xep", prompt, manh, options: [manh.join(them.noi || ", ")], answer: 0, hint, explanation, ...them });
  const G = (prompt, cap, hint, explanation, them = {}) => vao({ kieu: "noi", prompt, cap, options: [cap.map(c => c.join(" ↔ ")).join("; ")], answer: 0, hint, explanation, ...them });
  const bat = id => { mod = id; dem = 0; };

  /* ---------- Đọc số ---------- */
  const CS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
  const hai = (n, sau) => { const c = Math.floor(n / 10), d = n % 10; if (!c) return d ? (sau ? "linh " : "") + CS[d] : ""; const dau = c === 1 ? "mười" : CS[c] + " mươi"; return dau + (d ? " " + (d === 1 && c > 1 ? "mốt" : d === 4 && c > 1 ? "tư" : d === 5 ? "lăm" : CS[d]) : ""); };
  const ba = (n, sau) => { const t = Math.floor(n / 100), r = hai(n % 100, t > 0 || sau); return (t || sau ? CS[t] + " trăm" + (r ? " " + r : "") : r); };
  const doc = n => { const g = Math.floor(n / 1000), r = n % 1000; return ((g ? hai(g) + " nghìn" + (r ? " " : "") : "") + (r ? ba(r, g > 0) : "")).trim(); };

  /* ===== 1. Số đến 1 000 ===== */
  bat("m-numbers-1000");
  for (const n of [234, 305, 160, 421, 512, 108]) C("Các khối trong hình biểu diễn số nào?", n, [String(n).split("").reverse().join("").replace(/^0+/, ""), n + 100, n + 10, n - 1], "Tấm vuông lớn là 100, thanh dài là 10, khối nhỏ là 1.", `Có ${Math.floor(n / 100)} trăm, ${Math.floor(n / 10) % 10} chục, ${n % 10} đơn vị nên là số ${n}.`, { fig: ["khoi", n] });
  for (const n of [143, 226, 350, 407]) N("Đếm các khối rồi gõ số thích hợp.", n, "", "Đếm trăm trước, rồi đến chục, cuối cùng là đơn vị.", `${Math.floor(n / 100)} trăm ${Math.floor(n / 10) % 10} chục ${n % 10} đơn vị là ${n}.`, { fig: ["khoi", n] });
  for (const [a, b, k] of [[300, 10, 4], [450, 50, 3], [196, 1, 5], [125, 25, 5], [600, 100, 2]]) { const n = b === 100 ? 5 : 8; N("Số nào nằm ở ô dấu hỏi trên tia số?", a + b * k, "", `Mỗi bước nhảy thêm ${b} đơn vị.`, `Số đứng trước là ${a + b * (k - 1)}, thêm ${b} được ${a + b * k}.`, { fig: ["tia", a, b, n, [k], true] }); }
  for (const n of [399, 510, 700, 899]) N(`Số liền sau của ${n} là số nào?`, n + 1, "", "Số liền sau lớn hơn số đã cho 1 đơn vị.", `${n} + 1 = ${n + 1}.`);
  for (const n of [300, 501, 640]) N(`Số liền trước của ${n} là số nào?`, n - 1, "", "Số liền trước bé hơn số đã cho 1 đơn vị.", `${n} − 1 = ${n - 1}.`);
  for (const d of [[285, 528, 582, 825], [109, 190, 901, 910], [367, 376, 637, 736]]) X("Sắp xếp các số theo thứ tự từ bé đến lớn.", d.map(String), "So sánh hàng trăm trước. Hàng trăm bằng nhau thì so hàng chục.", `Thứ tự đúng: ${d.join(" < ")}.`);
  for (const [a, b] of [[347, 128], [456, 271], [519, 384]]) C("Kết quả của phép cộng đặt tính trong hình là bao nhiêu?", a + b, [a + b - 10, a + b + 10, a + b - 100], "Cộng từ hàng đơn vị. Đủ 10 thì nhớ 1 sang hàng bên trái.", `${a} + ${b} = ${a + b}.`, { fig: ["dat-tinh", a, "+", b] });
  for (const [a, b] of [[532, 217], [640, 265], [803, 458]]) N("Tính hiệu theo cột dọc trong hình.", a - b, "", "Trừ từ hàng đơn vị. Không trừ được thì mượn 1 ở hàng bên trái.", `${a} − ${b} = ${a - b}. Thử lại: ${a - b} + ${b} = ${a}.`, { fig: ["dat-tinh", a, "−", b] });
  for (const [x, y] of [[125, 340], [208, 500], [175, 420]]) N(`□ + ${x} = ${y}. Số cần điền vào ô trống là số nào?`, y - x, "", "Muốn tìm số hạng chưa biết, lấy tổng trừ đi số hạng đã biết.", `${y} − ${x} = ${y - x}.`);
  for (const [b, h] of [[145, 230], [268, 312]]) N(`□ − ${b} = ${h}. Số bị trừ là bao nhiêu?`, b + h, "", "Muốn tìm số bị trừ, lấy hiệu cộng với số trừ.", `${h} + ${b} = ${b + h}.`);
  G("Ghép mỗi số với tổng các trăm, chục, đơn vị.", [["364", "300 + 60 + 4"], ["346", "300 + 40 + 6"], ["634", "600 + 30 + 4"], ["604", "600 + 4"]], "Nhìn chữ số hàng trăm trước.", "Mỗi chữ số có giá trị theo hàng của nó.");
  G("Ghép mỗi số với cách đọc.", [205, 250, 520, 502].map(n => [String(n), doc(n)]), "Hàng chục là 0 thì đọc “linh”.", "Ví dụ: 205 đọc là hai trăm linh năm.");

  /* ===== 2. Bảng nhân, bảng chia ===== */
  bat("m-tables");
  for (const [a, b, v] of [[3, 6, "cherry"], [4, 7, "berry"], [5, 8, "cherry"], [6, 4, "banh"], [7, 3, "hoa"], [4, 9, "berry"]]) C("Phép nhân nào phù hợp với hình vẽ?", `${b} × ${a} = ${a * b}`, [`${b} + ${a} = ${a + b}`, `${b} × ${a + 1} = ${b * (a + 1)}`, `${b - 1} × ${a} = ${(b - 1) * a}`], "Đếm số vật trong một nhóm, rồi đếm số nhóm.", `Mỗi nhóm có ${b} vật, lấy ${a} lần: ${b} × ${a} = ${a * b}.`, { fig: ["nhom", a, b, v] });
  for (const [a, b, v] of [[3, 7, "cherry"], [6, 6, "berry"], [5, 9, "hoa"], [4, 8, "cherry"]]) N("Có tất cả bao nhiêu vật trong hình? Em dùng phép nhân nhé!", a * b, "", "Số vật mỗi nhóm nhân với số nhóm.", `${b} × ${a} = ${a * b}.`, { fig: ["nhom", a, b, v] });
  for (const [n, d] of [[3, "tron"], [4, "tron"], [5, "bang"], [6, "tron"], [8, "tron"], [9, "bang"], [7, "bang"]]) C("Đã tô màu một phần mấy của hình?", `1/${n}`, [`1/${n + 1}`, `1/${n - 1}`, `1/${n + 2}`], "Đếm xem hình được chia thành mấy phần bằng nhau.", `Hình chia thành ${n} phần bằng nhau, tô 1 phần, tức là 1/${n} hình.`, { fig: ["phan", n, 1, d] });
  C("Vì sao phần tô màu trong hình không phải là 1/3?", "Vì ba phần không bằng nhau", ["Vì hình chưa tô màu", "Vì có bốn phần", "Vì hình quá dài"], "Muốn nói “một phần ba” thì các phần phải thế nào với nhau?", "Chỉ được gọi là 1/3 khi hình chia thành 3 phần bằng nhau.", { fig: ["phan-lech"] });
  for (const [t, n, vat] of [[24, 6, "bông hoa"], [35, 5, "cái kẹo"], [48, 8, "quả cherry"], [27, 9, "viên bi"], [42, 7, "nhãn vở"], [32, 4, "quả trứng"]]) N(`1/${n} của ${t} ${vat} là bao nhiêu ${vat}?`, t / n, vat.split(" ").pop() === "vở" ? "nhãn vở" : "", "Muốn tìm một phần mấy của một số, lấy số đó chia cho số phần.", `${t} : ${n} = ${t / n}.`);
  for (const [n, k] of [[6, 4], [7, 6], [8, 3], [9, 7]]) N(`Đếm thêm ${n}: số nào ở ô dấu hỏi?`, n * k, "", `Lấy số đứng trước cộng thêm ${n}.`, `${n * (k - 1)} + ${n} = ${n * k}, cũng là ${n} × ${k}.`, { fig: ["tia", 0, n, 9, [k], true] });
  for (const [a, b] of [[6, 7], [8, 9], [7, 8], [9, 6], [4, 8], [3, 9]]) N(`□ × ${b} = ${a * b}. Thừa số chưa biết là số nào?`, a, "", "Lấy tích chia cho thừa số đã biết.", `${a * b} : ${b} = ${a}.`);
  for (const [t, b] of [[9, 7], [6, 8], [8, 5]]) N(`□ : ${b} = ${t}. Số bị chia là bao nhiêu?`, t * b, "", "Lấy thương nhân với số chia.", `${t} × ${b} = ${t * b}.`);
  C("Gập ngón số 4 để tính 9 × 4. Kết quả là bao nhiêu?", 36, [45, 27, 63], "Bên trái ngón gập là số chục, bên phải là số đơn vị.", "Bên trái có 3 ngón, bên phải có 6 ngón: 3 chục 6 đơn vị là 36.", { fig: ["ban-tay-9", 4] });
  C("Gập ngón số 7 để tính 9 × 7. Kết quả là bao nhiêu?", 63, [36, 72, 54], "Đếm ngón bên trái được chục, ngón bên phải được đơn vị.", "6 chục và 3 đơn vị là 63.", { fig: ["ban-tay-9", 7] });
  G("Ghép phép tính với kết quả.", [["6 × 8", "48"], ["7 × 7", "49"], ["9 × 5", "45"], ["8 × 7", "56"]], "Làm phép em chắc nhất trước.", "6 × 8 = 48; 7 × 7 = 49; 9 × 5 = 45; 8 × 7 = 56.");
  G("Ghép phép chia với kết quả.", [["54 : 6", "9"], ["63 : 9", "7"], ["64 : 8", "8"], ["42 : 7", "6"]], "Nhớ lại bảng nhân để tìm thương.", "9 × 6 = 54; 7 × 9 = 63; 8 × 8 = 64; 6 × 7 = 42.");
  G("Ghép hai phép nhân có cùng kết quả.", [["4 × 6", "3 × 8"], ["6 × 6", "4 × 9"], ["2 × 9", "3 × 6"], ["5 × 8", "4 × 10"]], "Tính cả hai cột rồi tìm số giống nhau.", "24, 36, 18 và 40.");

  /* ===== 3. Hình học ===== */
  bat("m-shapes");
  for (const d of [4, 7, 9]) C(`M là trung điểm của đoạn thẳng AB và AM = ${d} cm. Đoạn AB dài bao nhiêu?`, `${2 * d} cm`, [`${d} cm`, `${2 * d + 2} cm`, `${d + 2} cm`], "Trung điểm chia đoạn thẳng thành hai phần bằng nhau.", `AM = MB = ${d} cm nên AB = ${d} × 2 = ${2 * d} cm.`, { fig: ["trung-diem", d] });
  C("Nhìn hình: điểm N có phải là trung điểm của đoạn thẳng AB không?", "Không, vì AN và NB không bằng nhau", ["Có, vì N nằm giữa A và B", "Có, vì A, N, B thẳng hàng", "Không, vì N nằm ngoài đoạn AB"], "Trung điểm cần đủ hai điều: nằm giữa và cách đều hai đầu.", "N ở giữa A và B nhưng AN ngắn hơn NB nên N không phải trung điểm.", { fig: ["trung-diem", 0, 0, 1] });
  C("Ba điểm nào trong hình thẳng hàng?", "A, B, C", ["A, B, D", "B, C, D", "A, C, D"], "Ba điểm thẳng hàng cùng nằm trên một đường thẳng.", "A, B, C cùng nằm trên một đường thẳng; D nằm ngoài.", { fig: ["diem-hang"] });
  for (const r of [3, 6, 8, 10]) N(`Hình tròn có bán kính ${r} cm. Đường kính dài bao nhiêu?`, 2 * r, "cm", "Đường kính dài gấp 2 lần bán kính.", `${r} × 2 = ${2 * r} cm.`, { fig: ["duong-tron", "ban-kinh", r + " cm"] });
  for (const d of [14, 18]) N(`Hình tròn có đường kính ${d} cm. Bán kính dài bao nhiêu?`, d / 2, "cm", "Bán kính bằng một nửa đường kính.", `${d} : 2 = ${d / 2} cm.`, { fig: ["duong-tron", "duong-kinh", d + " cm"] });
  C("Trong hình tròn tâm O, đoạn thẳng nào là đường kính?", "AB", ["OM", "OA", "OB"], "Đường kính đi qua tâm và nối hai điểm trên đường tròn.", "AB đi qua tâm O nên là đường kính. OM, OA, OB là bán kính.", { fig: ["duong-tron"] });
  for (const [g, d] of [[90, "Góc vuông"], [40, "Góc không vuông"], [125, "Góc không vuông"], [65, "Góc không vuông"]]) C("Góc trong hình là góc gì?", d, [d === "Góc vuông" ? "Góc không vuông" : "Góc vuông"], "Đặt ê ke vào góc: khít hai cạnh thì là góc vuông.", d === "Góc vuông" ? "Hai cạnh của góc trùng với hai cạnh góc vuông của ê ke." : g < 90 ? "Góc này nhỏ hơn góc vuông của ê ke." : "Góc này lớn hơn góc vuông của ê ke.", { fig: ["goc", g, g === 90 ? 1 : 0] });
  for (const [a, b, c] of [[3, 4, 5], [6, 7, 9], [8, 8, 8], [12, 15, 10]]) N("Tính chu vi hình tam giác trong hình.", a + b + c, "cm", "Chu vi là tổng độ dài các cạnh.", `${a} + ${b} + ${c} = ${a + b + c} cm.`, { fig: ["tam-giac", a, b, c] });
  for (const [a, b, c, d] of [[4, 5, 6, 3], [10, 12, 14, 9], [7, 8, 11, 6]]) N("Tính chu vi hình tứ giác trong hình.", a + b + c + d, "cm", "Cộng độ dài cả bốn cạnh.", `${a} + ${b} + ${c} + ${d} = ${a + b + c + d} cm.`, { fig: ["tu-giac", a, b, c, d] });
  for (const [d, r] of [[6, 4], [8, 5], [9, 3], [7, 6]]) { C("Chu vi hình chữ nhật trong hình là bao nhiêu?", `${2 * (d + r)} cm`, [`${d + r} cm`, `${d * r} cm`, `${2 * d + r} cm`], "Lấy chiều dài cộng chiều rộng rồi nhân 2.", `(${d} + ${r}) × 2 = ${2 * (d + r)} cm.`, { fig: ["hcn", d, r] }); C("Diện tích hình chữ nhật trong hình là bao nhiêu?", `${d * r} cm²`, [`${2 * (d + r)} cm²`, `${d + r} cm²`, `${d * r + r} cm²`], "Lấy chiều dài nhân chiều rộng (cùng đơn vị đo).", `${d} × ${r} = ${d * r} cm².`, { fig: ["hcn", d, r, "cm", 1] }); }
  for (const a of [5, 6, 7]) { N("Tính chu vi hình vuông trong hình.", a * 4, "cm", "Chu vi hình vuông bằng một cạnh nhân 4.", `${a} × 4 = ${a * 4} cm.`, { fig: ["vuong", a] }); N("Tính diện tích hình vuông trong hình.", a * a, "cm²", "Diện tích hình vuông bằng một cạnh nhân với chính nó.", `${a} × ${a} = ${a * a} cm².`, { fig: ["vuong", a, "cm", 1] }); }
  for (const m of ["110/111/011", "111/100/111", "0110/1111/0110", "101/111/101"]) { const k = (m.match(/1/g) || []).length; N("Mỗi ô vuông có diện tích 1 cm². Hình bên có diện tích bao nhiêu?", k, "cm²", "Đếm số ô vuông.", `Có ${k} ô vuông 1 cm² nên diện tích là ${k} cm².`, { fig: ["o-ghep", m] }); }
  C("Hình bên là khối gì?", "Khối hộp chữ nhật", ["Khối lập phương", "Khối cầu", "Khối trụ"], "Nhìn hình dạng các mặt của khối.", "Các mặt đều là hình chữ nhật nên là khối hộp chữ nhật.", { fig: ["hop"] });
  C("Khối lập phương có bao nhiêu mặt?", 6, [4, 8, 12], "Nghĩ đến viên xúc xắc.", "Khối lập phương có 6 mặt, đều là hình vuông.", { fig: ["hop", "lap-phuong"] });
  C("Khối hộp chữ nhật có bao nhiêu đỉnh?", 8, [6, 12, 4], "Đếm 4 đỉnh ở mặt trên, 4 đỉnh ở mặt dưới.", "4 + 4 = 8 đỉnh.", { fig: ["hop"] });
  C("Khối lập phương có bao nhiêu cạnh?", 12, [6, 8, 10], "Mặt trên 4 cạnh, mặt dưới 4 cạnh, thêm các cạnh đứng.", "4 + 4 + 4 = 12 cạnh.", { fig: ["hop", "lap-phuong"] });
  G("Ghép mỗi hình với cách tính.", [["Chu vi hình chữ nhật", "(dài + rộng) × 2"], ["Diện tích hình chữ nhật", "dài × rộng"], ["Chu vi hình vuông", "cạnh × 4"], ["Diện tích hình vuông", "cạnh × cạnh"]], "Chu vi là đi một vòng quanh hình. Diện tích là phủ kín mặt hình.", "Chu vi đo bằng cm, diện tích đo bằng cm².");

  /* ===== 4. Nhân, chia ===== */
  bat("m-multiply-divide");
  for (const [a, k] of [[6, 4], [8, 3], [12, 5], [15, 2], [9, 6]]) C(`Berry có ${a} nhãn vở. Số nhãn vở của Cherry gấp ${k} lần số nhãn vở của Berry. Cherry có bao nhiêu nhãn vở?`, `${a * k} nhãn vở`, [`${a + k} nhãn vở`, `${a * k + a} nhãn vở`, `${a * k - k} nhãn vở`], "Gấp một số lên nhiều lần thì lấy số đó nhân với số lần.", `${a} × ${k} = ${a * k} (nhãn vở).`, { fig: ["gap", a, k] });
  for (const [t, k, v] of [[36, 4, "quả cam"], [45, 5, "quyển truyện"], [56, 7, "bông hoa"], [48, 6, "chiếc kẹp tóc"]]) N(`Có ${t} ${v}. Sau khi giảm ${k} lần thì còn bao nhiêu ${v}?`, t / k, "", "Giảm một số đi một số lần thì lấy số đó chia cho số lần.", `${t} : ${k} = ${t / k}.`);
  for (const [a, b] of [[24, 6], [35, 5], [48, 8], [63, 9]]) N(`Số ${a} gấp mấy lần số ${b}?`, a / b, "lần", "Lấy số lớn chia cho số bé.", `${a} : ${b} = ${a / b}. Vậy ${a} gấp ${a / b} lần ${b}.`);
  for (const [n, d] of [[14, 4], [17, 5], [20, 6], [22, 4], [13, 3], [23, 7]]) C("Nhìn hình rồi chọn phép chia đúng.", `${n} : ${d} = ${Math.floor(n / d)} (dư ${n % d})`, [`${n} : ${d} = ${Math.floor(n / d) + 1} (dư ${n % d})`, `${n} : ${d} = ${Math.floor(n / d)} (dư ${(n % d) + 1})`, `${n} : ${d} = ${Math.floor(n / d) - 1} (dư ${n % d})`], "Đếm số nhóm đủ, phần trong khung nét đứt là số dư.", `Xếp được ${Math.floor(n / d)} nhóm, mỗi nhóm ${d}, còn thừa ${n % d}.`, { fig: ["nhom", Math.floor(n / d), d, "cherry", n % d] });
  for (const [a, b] of [[23, 3], [46, 2], [37, 4], [128, 3], [214, 4], [106, 5]]) N(`Đặt tính rồi tính: ${a} × ${b}.`, a * b, "", "Nhân từ hàng đơn vị, nhớ sang hàng chục nếu có.", `${a} × ${b} = ${a * b}.`, { fig: ["dat-tinh", a, "×", b] });
  for (const [a, b] of [[84, 4], [96, 3], [75, 5], [248, 2], [366, 6], [525, 5]]) N(`Đặt tính rồi tính: ${a} : ${b}.`, a / b, "", "Chia từ hàng cao nhất, lần lượt chia, nhân, trừ, hạ.", `${a} : ${b} = ${a / b}. Thử lại: ${a / b} × ${b} = ${a}.`);
  for (const [bt, kq, gt] of [["20 + 5 × 4", 40, "Nhân trước: 5 × 4 = 20; 20 + 20 = 40."], ["(20 + 5) × 4", 100, "Trong ngoặc trước: 20 + 5 = 25; 25 × 4 = 100."], ["60 − 24 : 6", 56, "Chia trước: 24 : 6 = 4; 60 − 4 = 56."], ["(60 − 24) : 6", 6, "Trong ngoặc trước: 60 − 24 = 36; 36 : 6 = 6."], ["48 : 6 × 3", 24, "Chỉ có nhân, chia thì tính từ trái sang phải: 8 × 3 = 24."], ["75 − 25 + 30", 80, "Chỉ có cộng, trừ thì tính từ trái sang phải: 50 + 30 = 80."]]) N(`Tính giá trị của biểu thức: ${bt}`, kq, "", "Có ngoặc thì làm trong ngoặc trước. Không có ngoặc thì nhân, chia trước; cộng, trừ sau.", gt);
  C("Trong phép chia cho 6, số dư lớn nhất có thể là số nào?", 5, [6, 7, 1], "Số dư luôn bé hơn số chia.", "Số dư bé hơn 6 nên lớn nhất là 5.");
  C("Phép chia nào là phép chia hết?", "42 : 6", ["43 : 6", "44 : 6", "45 : 6"], "Tìm số có trong bảng nhân 6.", "42 = 6 × 7 nên 42 chia hết cho 6.");
  X("Sắp xếp các bước để tính 25 + 15 : 5 × 2.", ["15 : 5 = 3", "3 × 2 = 6", "25 + 6 = 31"], "Nhân và chia làm trước, từ trái sang phải.", "Chia, rồi nhân, cuối cùng mới cộng.", { noi: " → " });
  G("Ghép biểu thức với giá trị.", [["8 + 2 × 5", "18"], ["(8 + 2) × 5", "50"], ["40 : 5 + 3", "11"], ["40 : (5 + 3)", "5"]], "Để ý dấu ngoặc.", "Dấu ngoặc làm thay đổi thứ tự tính.");

  /* ===== 5. Đo lường ===== */
  bat("m-measure");
  for (const t of [18, 25, 32, 37, 8, 40]) C("Nhiệt kế trong hình chỉ bao nhiêu độ?", `${t}°C`, [`${t + 5}°C`, `${t - 3}°C`, `${t + 10}°C`], "Nhìn mép trên của cột màu đỏ. Vạch dài cách nhau 10 độ, vạch ngắn ở giữa là 5 độ.", `Cột đỏ dừng ở mức ${t}°C.`, { fig: ["nhiet-ke", t] });
  for (const [mm, v] of [[60, "but"], [45, "day"], [72, "but"], [38, "day"], [85, "but"]]) N(`${v === "but" ? "Chiếc bút chì" : "Sợi dây"} trong hình dài bao nhiêu mi-li-mét?`, mm, "mm", "Mỗi vạch nhỏ là 1 mm, mỗi số là 1 cm, tức 10 mm.", `${mm % 10 ? `${Math.floor(mm / 10)} cm và ${mm % 10} mm` : `${mm / 10} cm`} là ${mm} mm.`, { fig: ["thuoc", mm, v] });
  for (const [v, q, kq] of [["tao", ["100g", "50g"], 150], ["Gạo", ["500g", "200g", "50g"], 750], ["Bột", ["200g", "200g"], 400], ["Đường", ["500g", "100g"], 600], ["tao", ["100g", "20g"], 120]]) N(`Cân thăng bằng. ${v === "tao" ? "Quả táo" : "Gói " + v.toLowerCase()} nặng bao nhiêu gam?`, kq, "g", "Cân thăng bằng thì hai bên nặng bằng nhau. Cộng các quả cân lại.", `${q.map(t => t.replace("g", "")).join(" + ")} = ${kq} g.`, { fig: ["can", v, q] });
  for (const [ml, b] of [[600, 200], [400, 200], [800, 200], [300, 100], [500, 250]]) C("Bình trong hình đang có bao nhiêu mi-li-lít nước?", `${ml} ml`, [`${ml + b} ml`, `${ml - b || 50} ml`, `${ml + 50} ml`], `Mỗi vạch cách nhau ${b} ml.`, `Mặt nước ngang vạch ${ml} ml.`, { fig: ["coc", ml, b === 100 ? 500 : 1000, b] });
  for (const [h, kq, dv, g] of [["3 cm = □ mm", 30, "mm", "1 cm = 10 mm"], ["2 kg = □ g", 2000, "g", "1 kg = 1 000 g"], ["5 l = □ ml", 5000, "ml", "1 l = 1 000 ml"], ["1 kg 250 g = □ g", 1250, "g", "1 kg = 1 000 g rồi cộng thêm 250 g"], ["4 cm 5 mm = □ mm", 45, "mm", "4 cm = 40 mm rồi cộng thêm 5 mm"], ["1 m = □ mm", 1000, "mm", "1 m = 100 cm = 1 000 mm"], ["2 km = □ m", 2000, "m", "1 km = 1 000 m"]]) N(`Đổi đơn vị: ${h}`, kq, dv, g + ".", `${g}, nên kết quả là ${so(kq)} ${dv}.`);
  for (const [v, d, s] of [["Độ dày của một quyển vở", "5 mm", ["5 m", "5 km", "5 dm"]], ["Cân nặng của một quả trứng gà", "50 g", ["50 kg", "5 kg", "500 kg"]], ["Lượng nước trong một chai nhỏ", "500 ml", ["500 l", "5 ml", "50 l"]], ["Chiều cao của một bạn lớp 3", "130 cm", ["130 mm", "130 m", "13 cm"]], ["Cân nặng của một bạn lớp 3", "27 kg", ["27 g", "270 g", "2 g"]], ["Nhiệt độ của ngày hè nóng", "36°C", ["3°C", "96°C", "10°C"]], ["Quãng đường từ Hà Nội đến Hải Phòng", "khoảng 120 km", ["khoảng 120 m", "khoảng 120 cm", "khoảng 12 m"]], ["Độ dài một con kiến", "4 mm", ["4 cm", "4 dm", "4 m"]]]) C(`${v} phù hợp với số đo nào?`, d, s, "Hình dung vật thật rồi chọn đơn vị hợp lí.", `${d} là số đo hợp lí.`);
  C("Cách nào nặng hơn: 1 kg bông hay 900 g sắt?", "1 kg bông", ["900 g sắt", "Nặng bằng nhau", "Không so sánh được"], "Đổi 1 kg ra gam rồi so sánh.", "1 kg = 1 000 g, lớn hơn 900 g.");
  X("Sắp xếp các số đo từ ngắn đến dài.", ["8 mm", "2 cm", "1 dm", "1 m"], "Đổi tất cả ra mi-li-mét.", "8 mm; 20 mm; 100 mm; 1 000 mm.");
  X("Sắp xếp từ nhẹ đến nặng.", ["500 g", "1 kg", "1 kg 200 g", "2 kg"], "Đổi tất cả ra gam.", "500 g; 1 000 g; 1 200 g; 2 000 g.");
  G("Ghép dụng cụ với thứ mà nó đo.", [["Nhiệt kế", "nhiệt độ"], ["Thước kẻ", "độ dài"], ["Cân", "khối lượng"], ["Ca chia vạch", "lượng nước"]], "Nhớ lại em đã dùng dụng cụ nào khi nào.", "Mỗi dụng cụ đo một đại lượng khác nhau.");

  /* ===== 6. Số đến 10 000 ===== */
  bat("m-10000");
  for (const n of [2314, 1205, 3140, 2031]) C("Các khối trong hình biểu diễn số nào?", so(n), [so(n + 100), so(n + 1000), so(n + 9), so(n - 10)], "Khối lớn là 1 000, tấm vuông là 100, thanh là 10, khối nhỏ là 1.", `${Math.floor(n / 1000)} nghìn, ${Math.floor(n / 100) % 10} trăm, ${Math.floor(n / 10) % 10} chục, ${n % 10} đơn vị là ${so(n)}.`, { fig: ["khoi", n] });
  for (const n of [4628, 7035, 9150, 8406]) C("Số trong bảng đọc là gì?", doc(n), [doc(Number(String(n).split("").reverse().join("")) || n + 1), doc(n + 10), doc(n + 100)], "Đọc nghìn trước, rồi trăm, chục, đơn vị.", `${so(n)} đọc là ${doc(n)}.`, { fig: ["hang", n] });
  for (const [r, n] of [["IV", 4], ["IX", 9], ["XII", 12], ["XIV", 14], ["XVII", 17], ["XIX", 19]]) N(`Chữ số La Mã ${r} là số nào?`, n, "", "I = 1, V = 5, X = 10. Chữ nhỏ đứng trước thì trừ, đứng sau thì cộng.", `${r} = ${n}.`, { fig: ["la-ma", r] });
  C("Số 16 viết bằng chữ số La Mã là gì?", "XVI", ["XIV", "VXI", "XIIIIII"], "16 = 10 + 5 + 1.", "X là 10, V là 5, I là 1: XVI.");
  for (const n of [368, 742, 1450, 2380]) { const a = Math.floor(n / 100) * 100, k = n - a >= 50 ? a + 100 : a; C(`Làm tròn số ${so(n)} đến hàng trăm thì được số nào?`, so(k), [so(k === a ? a + 100 : a), so(n), so(k + 100), so(k - 100)], "Nhìn chữ số hàng chục: 0 đến 4 thì làm tròn xuống, 5 đến 9 thì làm tròn lên.", `Chữ số hàng chục là ${Math.floor(n / 10) % 10} nên được ${so(k)}.`, { fig: ["tron-so", n, a, a + 100] }); }
  for (const n of [43, 87]) { const a = Math.floor(n / 10) * 10, k = n % 10 >= 5 ? a + 10 : a; N(`Làm tròn số ${n} đến hàng chục.`, k, "", "Nhìn chữ số hàng đơn vị.", `Hàng đơn vị là ${n % 10} nên được ${k}.`, { fig: ["tron-so", n, a, a + 10] }); }
  for (const [a, b] of [[4521, 4512], [7089, 7098], [6999, 7000], [3405, 3450]]) C(`Chọn dấu thích hợp: ${so(a)} □ ${so(b)}`, a > b ? ">" : "<", [a > b ? "<" : ">", "="], "So từng hàng từ trái sang phải.", `${so(a)} ${a > b ? "lớn hơn" : "bé hơn"} ${so(b)}.`);
  for (const d of [[2075, 2570, 2705, 2750], [4899, 4989, 8499, 9048]]) X("Sắp xếp các số theo thứ tự từ bé đến lớn.", d.map(so), "So sánh hàng nghìn trước.", `Thứ tự đúng: ${d.map(so).join(" < ")}.`);
  for (const [a, b] of [[2456, 1327], [5048, 2764], [3675, 4182]]) N("Tính tổng theo cột dọc trong hình.", a + b, "", "Cộng từ hàng đơn vị, nhớ khi đủ 10.", `${so(a)} + ${so(b)} = ${so(a + b)}.`, { fig: ["dat-tinh", a, "+", b] });
  for (const [a, b] of [[6543, 2718], [8000, 3456], [5204, 1867]]) N("Tính hiệu theo cột dọc trong hình.", a - b, "", "Trừ từ hàng đơn vị, mượn khi cần.", `${so(a)} − ${so(b)} = ${so(a - b)}.`, { fig: ["dat-tinh", a, "−", b] });
  for (const [a, b] of [[1213, 3], [2041, 4], [1605, 5]]) N(`Đặt tính rồi tính: ${so(a)} × ${b}.`, a * b, "", "Nhân từ hàng đơn vị sang trái.", `${so(a)} × ${b} = ${so(a * b)}.`, { fig: ["dat-tinh", a, "×", b] });
  for (const [a, b] of [[4826, 2], [9369, 3], [8420, 4]]) N(`Đặt tính rồi tính: ${so(a)} : ${b}.`, a / b, "", "Chia từ hàng nghìn.", `${so(a)} : ${b} = ${so(a / b)}.`);
  for (const [a, b, n, k] of [[3000, 1000, 7, 3], [5400, 100, 7, 4], [9996, 1, 5, 4]]) N("Số nào ở ô dấu hỏi trên tia số?", a + b * k, "", `Mỗi vạch thêm ${so(b)}.`, `${so(a + b * (k - 1))} + ${so(b)} = ${so(a + b * k)}.`, { fig: ["tia", a, b, n, [k]] });
  G("Ghép chữ số La Mã với số.", [["VI", "6"], ["XI", "11"], ["XV", "15"], ["XX", "20"]], "X là 10, V là 5, I là 1.", "VI = 6; XI = 11; XV = 15; XX = 20.");
  G("Ghép số với tổng.", [["5 073", "5 000 + 70 + 3"], ["5 703", "5 000 + 700 + 3"], ["5 730", "5 000 + 700 + 30"], ["5 037", "5 000 + 30 + 7"]], "Chữ số 0 ở hàng nào thì hàng đó không có gì.", "Viết mỗi chữ số theo giá trị hàng của nó.");

  /* ===== 7. Số đến 100 000 ===== */
  bat("m-100000");
  for (const [n, i] of [[34521, 2], [70846, 0], [52693, 1], [18307, 4], [96420, 3]]) { const d = String(n)[i]; const ten = ["chục nghìn", "nghìn", "trăm", "chục", "đơn vị"]; C(`Trong số ${so(n)}, chữ số ${d} thuộc hàng nào?`, "Hàng " + ten[i], ten.filter((_, k) => k !== i).map(t => "Hàng " + t), "Đếm từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn.", `Chữ số ${d} đứng ở hàng ${ten[i]}.`, { fig: ["hang", n] }); }
  for (const n of [45216, 30508, 81034, 62715]) C(`Số ${so(n)} đọc là gì?`, doc(n), [doc(n + 1000), doc(n + 10), doc(n - 100 > 0 ? n + 100 : n + 200)], "Tách thành hai lớp: phần nghìn và phần còn lại.", `${so(n)} đọc là ${doc(n)}.`);
  for (const n of [27418, 50603, 94005]) N(`Viết số: ${doc(n)}.`, n, "", "Viết phần nghìn trước, sau đó đủ ba chữ số trăm, chục, đơn vị.", `Số đó là ${so(n)}.`);
  for (const n of [34720, 67480, 52600]) { const a = Math.floor(n / 1000) * 1000, k = n - a >= 500 ? a + 1000 : a; C(`Làm tròn số ${so(n)} đến hàng nghìn thì được số nào?`, so(k), [so(k === a ? a + 1000 : a), so(k + 1000), so(n)], "Nhìn chữ số hàng trăm.", `Chữ số hàng trăm là ${Math.floor(n / 100) % 10} nên được ${so(k)}.`, { fig: ["tron-so", n, a, a + 1000] }); }
  for (const n of [43500, 76200]) { const a = Math.floor(n / 10000) * 10000, k = n - a >= 5000 ? a + 10000 : a; C(`Làm tròn số ${so(n)} đến hàng chục nghìn thì được số nào?`, so(k), [so(k === a ? a + 10000 : a), so(n), so(k + 5000)], "Nhìn chữ số hàng nghìn.", `Chữ số hàng nghìn là ${Math.floor(n / 1000) % 10} nên được ${so(k)}.`, { fig: ["tron-so", n, a, a + 10000] }); }
  for (const [a, b] of [[34215, 21463], [56708, 27345], [48096, 35217]]) N("Tính tổng theo cột dọc trong hình.", a + b, "", "Cộng từ phải sang trái, nhớ khi đủ 10.", `${so(a)} + ${so(b)} = ${so(a + b)}.`, { fig: ["dat-tinh", a, "+", b] });
  for (const [a, b] of [[75432, 23817], [60000, 24568], [83205, 41736]]) N("Tính hiệu theo cột dọc trong hình.", a - b, "", "Trừ từ phải sang trái, mượn khi cần.", `${so(a)} − ${so(b)} = ${so(a - b)}.`, { fig: ["dat-tinh", a, "−", b] });
  for (const [a, b] of [[12034, 6], [21305, 4], [15216, 3]]) N(`Đặt tính rồi tính: ${so(a)} × ${b}.`, a * b, "", "Nhân lần lượt từ hàng đơn vị.", `${so(a)} × ${b} = ${so(a * b)}.`, { fig: ["dat-tinh", a, "×", b] });
  for (const [a, b] of [[36936, 3], [84420, 4], [65015, 5]]) N(`Đặt tính rồi tính: ${so(a)} : ${b}.`, a / b, "", "Chia từ hàng chục nghìn.", `${so(a)} : ${b} = ${so(a / b)}.`);
  for (const [h, n, g] of [["Số liền sau của 99 999", 100000, "99 999 + 1 = 100 000."], ["Số liền trước của 40 000", 39999, "40 000 − 1 = 39 999."], ["Số tròn nghìn lớn nhất có 5 chữ số", 99000, "Đó là 99 000."], ["Số lớn nhất có 5 chữ số", 99999, "Cả năm chữ số đều là 9."]]) N(`${h} là số nào?`, n, "", "Nghĩ đến tia số.", g);
  X("Sắp xếp các số từ lớn đến bé.", [82510, 81520, 28510, 21850].map(so), "So hàng chục nghìn trước.", "82 510 > 81 520 > 28 510 > 21 850.");
  X("Sắp xếp các số từ bé đến lớn.", [40356, 43056, 45306, 46305].map(so), "Hàng chục nghìn bằng nhau thì so hàng nghìn.", "40 356 < 43 056 < 45 306 < 46 305.");
  N("Tính nhẩm: 40 000 + 25 000 − 5 000.", 60000, "", "Tính với số nghìn: 40 + 25 − 5.", "60 nghìn là 60 000.");
  N("Tính nhẩm: 80 000 : 4 × 3.", 60000, "", "8 chục nghìn chia 4 được 2 chục nghìn.", "20 000 × 3 = 60 000.");
  G("Ghép số với cách đọc.", [30405, 34050, 30450, 34500].map(n => [so(n), doc(n)]), "Chú ý các chữ số 0.", "Hàng trăm bằng 0 đọc là “không trăm”.");

  /* ===== 8. Thời gian, tiền, số liệu ===== */
  bat("m-time-data");
  const gio = (h, m) => m ? `${h} giờ ${m} phút` : `${h} giờ đúng`;
  for (const [h, m] of [[3, 0], [7, 30], [9, 15], [4, 20], [10, 10], [1, 55], [6, 40], [8, 5]]) C("Đồng hồ trong hình chỉ mấy giờ?", gio(h, m), [gio(h % 12 + 1, m), gio(Math.max(1, Math.round(m / 5)) || 12, h * 5 % 60), gio(h, (m + 10) % 60)], "Kim ngắn màu đỏ chỉ giờ, kim dài màu tím chỉ phút. Mỗi số cách nhau 5 phút.", m ? `Kim ngắn đi qua số ${h}, kim dài chỉ số ${m / 5}: ${gio(h, m)}.` : `Kim dài chỉ số 12, kim ngắn chỉ số ${h}: ${h} giờ đúng.`, { fig: ["dong-ho", h, m] });
  for (const [h, m] of [[7, 45], [2, 50], [11, 35], [5, 40]]) C("Đồng hồ trong hình còn đọc theo cách nào?", `${h % 12 + 1} giờ kém ${60 - m} phút`, [`${h} giờ kém ${60 - m} phút`, `${h % 12 + 1} giờ ${m} phút`, `${h % 12 + 1} giờ kém ${m} phút`], "Qua 30 phút, em có thể đọc “giờ kém”: còn mấy phút nữa thì tới giờ sau?", `${gio(h, m)}, còn ${60 - m} phút nữa là ${h % 12 + 1} giờ.`, { fig: ["dong-ho", h, m] });
  C("Ngày 14 trong tờ lịch là thứ mấy?", "Thứ Ba", ["Thứ Hai", "Thứ Tư", "Thứ Năm"], "Dóng thẳng lên hàng tên các thứ.", "Ngày 14 nằm ở cột thứ Ba.", { fig: ["lich", 5, 2, 31, [14]] });
  N("Tháng trong tờ lịch có bao nhiêu ngày chủ nhật?", 4, "ngày", "Đếm các ngày ở cột cuối cùng.", "Các ngày chủ nhật: 5, 12, 19, 26.", { fig: ["lich", 5, 2, 31, [5, 12, 19, 26]] });
  C("Sinh nhật Berry là thứ Bảy đầu tiên của tháng trong lịch. Đó là ngày nào?", "Ngày 6", ["Ngày 7", "Ngày 13", "Ngày 1"], "Tìm cột Bảy, nhìn số ở trên cùng.", "Thứ Bảy đầu tiên là ngày 6.", { fig: ["lich", 6, 0, 30, []] });
  C("Hôm nay là thứ Tư ngày 10. Một tuần nữa là ngày nào?", "Thứ Tư ngày 17", ["Thứ Tư ngày 16", "Thứ Năm ngày 17", "Thứ Tư ngày 20"], "Một tuần có 7 ngày.", "10 + 7 = 17 và vẫn là thứ Tư.");
  C("Những tháng nào có 30 ngày?", "Tháng 4, 6, 9, 11", ["Tháng 1, 3, 5, 7", "Tháng 2, 4, 6, 8", "Tháng 8, 10, 12"], "Dùng mẹo nắm tay: chỗ lõm là tháng có 30 ngày, trừ tháng 2.", "Tháng 4, 6, 9, 11 có 30 ngày.");
  for (const ds of [[20000, 5000], [10000, 10000, 2000], [50000, 20000, 5000], [5000, 2000, 1000], [50000, 10000, 10000, 5000]]) N("Trong hình có tất cả bao nhiêu tiền?", ds.reduce((a, b) => a + b, 0), "đồng", "Cộng tờ có giá trị lớn trước.", `${ds.map(so).join(" + ")} = ${so(ds.reduce((a, b) => a + b, 0))} đồng.`, { fig: ["tien", ...ds] });
  C("Mua chiếc kẹp tóc giá 15 000 đồng, em đưa những tờ tiền nào thì vừa đủ?", "Một tờ 10 000 và một tờ 5 000", ["Hai tờ 10 000", "Một tờ 20 000", "Một tờ 10 000 và một tờ 2 000"], "Tìm các tờ có tổng đúng bằng 15 000.", "10 000 + 5 000 = 15 000 đồng.");
  const bt1 = [["Lớp 3A", 20], ["Lớp 3B", 30], ["Lớp 3C", 25]];
  N("Biểu đồ cho biết số cây hoa mỗi lớp đã trồng. Lớp 3B trồng bao nhiêu cây?", 30, "cây", "Mỗi bông hoa trong hình thay cho 5 cây.", "6 bông, mỗi bông là 5 cây: 6 × 5 = 30 cây.", { fig: ["bieu-tuong", bt1, "hoa", 5, "cây"] });
  C("Nhìn biểu đồ: lớp nào trồng ít cây nhất?", "Lớp 3A", ["Lớp 3B", "Lớp 3C", "Ba lớp bằng nhau"], "Hàng nào có ít bông hoa nhất?", "Lớp 3A chỉ có 4 bông, tức 20 cây.", { fig: ["bieu-tuong", bt1, "hoa", 5, "cây"] });
  N("Nhìn biểu đồ: cả ba lớp trồng được bao nhiêu cây?", 75, "cây", "Tính số cây từng lớp rồi cộng lại.", "20 + 30 + 25 = 75 cây.", { fig: ["bieu-tuong", bt1, "hoa", 5, "cây"] });
  const bt2 = [["Thứ Hai", 3], ["Thứ Ba", 5], ["Thứ Tư", 2], ["Thứ Năm", 4]];
  N("Biểu đồ ghi số trang truyện Cherry đọc mỗi ngày. Thứ Ba đọc nhiều hơn thứ Tư mấy trang?", 3, "trang", "Đếm số ngôi sao ở hai hàng rồi lấy số lớn trừ số bé.", "5 − 2 = 3 trang.", { fig: ["bieu-tuong", bt2, "sao", 1, "trang"] });
  const b1 = [["Đồ vật", "Tổ 1", "Tổ 2", "Tổ 3"], [["Vở", 25, 30, 28], ["Truyện", 12, 8, 15], ["Bút", 20, 22, 18]]];
  N("Nhìn bảng: tổ 3 quyên góp bao nhiêu quyển truyện?", 15, "quyển", "Tìm hàng Truyện và cột Tổ 3.", "Ô giao nhau ghi số 15.", { fig: ["bang", ...b1] });
  C("Nhìn bảng: tổ nào quyên góp nhiều vở nhất?", "Tổ 2", ["Tổ 1", "Tổ 3", "Ba tổ bằng nhau"], "So sánh ba số ở hàng Vở.", "30 lớn hơn 28 và 25.", { fig: ["bang", ...b1] });
  N("Nhìn bảng: cả ba tổ quyên góp bao nhiêu chiếc bút?", 60, "chiếc", "Cộng ba số ở hàng Bút.", "20 + 22 + 18 = 60 chiếc.", { fig: ["bang", ...b1] });
  C("Nhắm mắt lấy một quả bóng trong túi. Điều nào chắc chắn xảy ra?", "Lấy được bóng đỏ", ["Lấy được bóng xanh", "Lấy được bóng vàng", "Không lấy được bóng nào"], "Xem trong túi có những màu nào.", "Tất cả bóng đều màu đỏ nên chắc chắn lấy được bóng đỏ.", { fig: ["tui", "do", "do", "do", "do"] });
  C("Nhắm mắt lấy một quả bóng trong túi. Điều nào không thể xảy ra?", "Lấy được bóng vàng", ["Lấy được bóng đỏ", "Lấy được bóng xanh", "Lấy được một quả bóng"], "Màu nào không có trong túi?", "Túi không có bóng vàng.", { fig: ["tui", "do", "xanh", "do", "xanh"] });
  C("Lấy một quả bóng trong túi mà không nhìn. Bóng đỏ là khả năng nào?", "Có thể xảy ra", ["Chắc chắn xảy ra", "Không thể xảy ra"], "Trong túi có bóng đỏ và cả bóng màu khác.", "Có bóng đỏ nhưng cũng có màu khác, nên chỉ là “có thể”.", { fig: ["tui", "do", "xanh", "vang", "la"] });
  for (const [h, m, t] of [[8, 0, 45], [14, 20, 30], [9, 40, 35]]) { const e = h * 60 + m + t; C(`Phim bắt đầu lúc ${gio(h, m)} và dài ${t} phút. Phim kết thúc lúc nào?`, gio(Math.floor(e / 60), e % 60), [gio(Math.floor(e / 60), (e + 5) % 60), gio(Math.floor(e / 60) + 1, e % 60), gio(h, t === 30 ? 40 : t)], "Đủ 60 phút thì đổi thành 1 giờ.", `${gio(h, m)} thêm ${t} phút là ${gio(Math.floor(e / 60), e % 60)}.`); }
  X("Sắp xếp các việc trong ngày theo thứ tự thời gian.", ["6 giờ 30 phút: thức dậy", "7 giờ 15 phút: đi học", "11 giờ 30 phút: ăn trưa", "20 giờ: học bài"], "Buổi sáng, buổi trưa, rồi buổi tối.", "Giờ càng lớn thì việc đó diễn ra càng muộn trong ngày.", { noi: " → " });
  G("Ghép hai cách đọc cùng một giờ buổi chiều hoặc tối.", [["13 giờ", "1 giờ chiều"], ["15 giờ", "3 giờ chiều"], ["19 giờ", "7 giờ tối"], ["21 giờ", "9 giờ tối"]], "Lấy số giờ trừ đi 12.", "13 − 12 = 1; 15 − 12 = 3; 19 − 12 = 7; 21 − 12 = 9.");

  courses.math.modules.forEach(m => { if (kho[m.id]) m.questions.push(...kho[m.id]); });
  window.DocSo3 = doc;
})();
