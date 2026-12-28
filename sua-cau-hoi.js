// Sửa các câu có lỗi trong kho câu hỏi cũ, giữ nguyên mã câu để tiến độ đã lưu vẫn dùng được.
// 1) Phép chia ra số lẻ (25.5 quyển, 11.25 đội) và phép chia cho số có hai chữ số: thay bằng số liệu đúng chương trình lớp 3.
// 2) 80 câu chính tả có đáp án nhiễu gõ sai kiểu "chiă", "rả ríkh": thay bằng câu điền từ có lỗi bé hay gặp thật.
// 3) Giờ viết kiểu 8:53 đổi thành "8 giờ 53 phút" như sách giáo khoa.
// 4) Câu tính một bước hoặc chỉ cần tìm lại trong đoạn đọc mà mang nhãn "Thử thách" thì đưa về "Luyện tập", để câu khó mỗi ngày khó thật.
(() => {
  "use strict";
  const courses = window.GRADE3_COURSES;
  if (!courses) return;
  const tim = {};
  Object.values(courses).forEach(c => c.modules.forEach(m => m.questions.forEach(q => { tim[q.id] = q; })));
  const thay = (id, prompt, options, answer, hint, explanation) => { if (tim[id]) Object.assign(tim[id], { prompt, options, answer, hint, explanation, context: "" }); };

  thay("m-tables:15", "Chia đều 63 chiếc bánh vào 7 đĩa. Mỗi đĩa có mấy chiếc?", ["9 chiếc", "8 chiếc", "7 chiếc", "10 chiếc"], 0, "Nhớ lại bảng nhân 7: 7 nhân mấy bằng 63?", "63 : 7 = 9 (chiếc bánh).");
  thay("m-tables:28", "81 hạt giống chia đều vào 9 chậu. Mỗi chậu có bao nhiêu hạt?", ["8 hạt", "6 hạt", "9 hạt", "7 hạt"], 2, "Nhớ lại bảng nhân 9.", "81 : 9 = 9 (hạt).");
  thay("m-multiply-divide:15", "□ × 6 = 66. Tìm thừa số chưa biết.", ["10", "12", "11", "9"], 2, "Lấy tích chia cho thừa số đã biết.", "66 : 6 = 11.");
  thay("m-multiply-divide:17", "104 quyển vở xếp đều vào 4 ngăn. Mỗi ngăn có bao nhiêu quyển?", ["26 quyển", "24 quyển", "28 quyển", "100 quyển"], 0, "Xếp đều nên làm phép chia.", "104 : 4 = 26 (quyển).");
  thay("m-multiply-divide:21", "□ × 4 = 72. Tìm thừa số chưa biết.", ["18", "16", "17", "68"], 0, "Lấy tích chia cho thừa số đã biết.", "72 : 4 = 18.");
  thay("m-multiply-divide:23", "135 quyển vở xếp đều vào 5 ngăn. Mỗi ngăn có bao nhiêu quyển?", ["29 quyển", "25 quyển", "27 quyển", "130 quyển"], 2, "Xếp đều nên làm phép chia.", "135 : 5 = 27 (quyển).");
  thay("m-multiply-divide:25", "96 bạn chia thành các đội, mỗi đội 8 bạn. Có bao nhiêu đội?", ["12 đội", "14 đội", "11 đội", "88 đội"], 0, "Lấy số bạn chia cho số bạn của mỗi đội.", "96 : 8 = 12 (đội).");
  thay("m-multiply-divide:28", "Có 49 chiếc cúc, xếp mỗi túi 9 chiếc. Đóng được nhiều nhất bao nhiêu túi đủ 9 chiếc?", ["6 túi", "5 túi", "4 túi", "9 túi"], 1, "Làm phép chia có dư, thương là số túi đầy.", "49 : 9 = 5 (dư 4), vậy đóng được nhiều nhất 5 túi.");
  thay("m-multiply-divide:34", "Có 67 chiếc cúc, xếp mỗi túi 8 chiếc. Đóng được nhiều nhất bao nhiêu túi đủ 8 chiếc?", ["9 túi", "7 túi", "8 túi", "3 túi"], 2, "Làm phép chia có dư, thương là số túi đầy.", "67 : 8 = 8 (dư 3), vậy đóng được nhiều nhất 8 túi.");

  const doiGio = t => String(t).replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => m === "00" ? `${+h} giờ` : `${+h} giờ ${+m} phút`);
  courses.math.modules.find(m => m.id === "m-time-data").questions.forEach(q => { if (/\d{1,2}:\d{2}\b/.test(q.prompt + q.options.join(" "))) { q.prompt = doiGio(q.prompt); q.options = q.options.map(doiGio); q.explanation = doiGio(q.explanation); q.hint = doiGio(q.hint); } });

  // câu có chỗ trống | từ đúng | các từ viết sai | nhóm lỗi
  const CT = {
    "v-experiences": `Mặt trời lên cao, nắng vàng ___.|rực rỡ|dực dỡ|giực giỡ|r và d
Mưa rơi ___ suốt đêm.|rả rích|dả dích|giả rích|r và d
Em viết từng chữ thật ___.|nắn nót|lắn lót|nắn lót|n và l
Lá khô ___ dưới chân.|xào xạc|sào sạc|xào sạc|x và s
Bạn Lan ___ đồ chơi với em.|chia sẻ|chia sẽ|tria sẻ|ch và tr, dấu hỏi và ngã
Cả nhà đi ___ ở biển.|nghỉ mát|ngỉ mát|nghĩ mát|ngh và ng, dấu hỏi và ngã
Hai bà cháu ngồi trò ___ vui vẻ.|chuyện|truyện|chuyệng|ch và tr
Con đường làng ___ quanh co.|uốn lượn|uốn nượn|uống lượn|l và n
Em bé ngủ ___ trong nôi.|say sưa|xay xưa|say xưa|s và x
Trời nắng ___ khắp sân.|chang chang|trang trang|chan chan|ch và tr`,
    "v-school": `Cô giáo ___ bài rất dễ hiểu.|giảng|dảng|rảng|gi và d
Sân ___ rộn ràng tiếng cười.|trường|chường|trườn|tr và ch
Em ___ sách vở ngăn nắp vào cặp.|xếp|sếp|xệp|x và s
Bạn Nam ___ tay phát biểu.|giơ|dơ|rơ|gi và d
Chúng em chơi ___ trong giờ ra chơi.|trốn tìm|chốn tìm|trốn tiềm|tr và ch
Tiếng trống trường vang lên ___.|giòn giã|dòn dã|ròn rã|gi và d
Chị cho em mượn chiếc thước ___.|kẻ|kẽ|ghẻ|dấu hỏi và ngã
Lớp em ___ cây xanh ở góc sân.|chăm sóc|trăm sóc|chăm xóc|ch và tr
Bút ___ của em vừa được gọt nhọn.|chì|trì|chìa|ch và tr
Thầy dặn chúng em không được ___ giấy ra lớp.|vứt|vức|dứt|t và c`,
    "v-family": `Mẹ nấu ___ thơm phức.|canh chua|canh trua|cang chua|ch và tr
Ông trồng cây ___ trước cổng.|sấu|xấu|sáu|s và x
Bố ___ xe đạp giúp em.|sửa|xửa|sữa|s và x, dấu hỏi và ngã
Em bé uống ___ mỗi tối.|sữa|sửa|xữa|dấu ngã và hỏi
Bà ___ tóc cho em thật đẹp.|tết|tếch|tếc|t và ch
Chị gái em rất ___ dàng.|dịu|giịu|rịu|d và gi
Cả nhà ___ quần bên mâm cơm.|quây|quay|quầy|vần ây và ay
Mẹ ru em ngủ bằng giọng hát ngọt ___.|ngào|nghào|ngàu|ng và ngh
Em ___ mẹ rửa bát.|giúp|dúp|rúp|gi và d
Mái ___ bà bạc trắng.|tóc|tốc|tót|c và t`,
    "v-community": `Bác lao công ___ rác mỗi sáng.|quét|quéc|quyét|t và c
Chú công nhân ___ nhà cao tầng.|xây|sây|xay|x và s
Bác nông dân ___ lúa ngoài đồng.|gặt|gặc|ghặt|t và c
Bác sĩ khám bệnh rất ___ đáo.|chu|tru|chư|ch và tr
Mọi người ___ rau quả ở chợ.|bày bán|bầy bán|bày báng|vần ay và ây
Chú bộ đội canh ___ biển đảo.|giữ|dữ|giử|gi và d, dấu ngã và hỏi
Bác đưa thư ___ thư đến từng nhà.|trao|chao|trau|tr và ch
Khu phố em luôn ___ sẽ.|sạch|xạch|sạt|s và x
Các cô chú ___ góp quần áo cho bạn nghèo.|quyên|quên|quyêng|vần uyên
Tiếng rao bán hàng ___ cả con ngõ.|rộn rã|dộn dã|rộn rả|r và d, dấu ngã`,
    "v-nature": `Đàn ___ bay thành hàng trên trời.|sếu|xếu|sểu|s và x
Những bông hoa ___ nở trong sương.|xinh xắn|sinh sắn|xinh sắn|x và s
Dòng suối chảy ___ qua khe đá.|róc rách|dóc dách|róc rắc|r và d
Mùa xuân, cây cối đâm ___.|chồi|trồi|chòi|ch và tr
Trăng tròn như cái đĩa ___ trên trời.|treo|cheo|treu|tr và ch
Cánh đồng ___ một màu vàng.|lúa chín|núa chín|lúa trín|l và n
Đàn cá ___ lội trong hồ.|tung tăng|tung tăn|tung căng|vần ăng và ăn
Cầu vồng có bảy ___ rực rỡ.|sắc màu|xắc màu|sắt màu|s và x, c và t
Gió thổi mạnh làm cành cây ___.|nghiêng ngả|ngiêng ngả|nghiên ngả|ngh và ng
Con ___ kêu râm ran suốt mùa hè.|ve sầu|ve xầu|vé sầu|s và x`,
    "v-life-lessons": `Rùa kiên ___ bò từng bước.|trì|chì|trìa|tr và ch
Bạn ấy luôn nói thật, không nói ___.|dối|giối|rối|d và gi
Chúng ta nên ___ người khác nói hết câu.|lắng nghe|nắng nghe|lắng nge|l và n, ngh và ng
Có công mài ___, có ngày nên kim.|sắt|xắt|sắc|s và x
Cậu bé biết nhận ___ và sửa sai.|lỗi|nỗi|lổi|l và n, dấu ngã và hỏi
Đi một ngày đàng học một ___ khôn.|sàng|xàng|sàn|s và x
Em không ___ chí khi gặp bài khó.|nản|lản|nảng|n và l
Hai bạn làm lành và ___ tay nhau.|nắm|lắm|nấm|n và l
Khiêm ___ là một đức tính tốt.|tốn|tống|tổn|n và ng
Chú thỏ ___ nên về đích sau rùa.|chủ quan|trủ quan|chủ quang|ch và tr`,
    "v-country": `Lá cờ đỏ ___ vàng tung bay.|sao|xao|sau|s và x
Vịnh Hạ Long là một ___ cảnh đẹp.|danh lam thắng|ranh lam thắng|danh nam thắng|d và r, l và n
Nhân dân ta có truyền ___ yêu nước.|thống|thốn|thóng|ng và n
Em thăm khu di ___ lịch sử.|tích|tít|tiếc|ch và t
Bà Trưng, Bà ___ cưỡi voi ra trận.|Triệu|Chiệu|Triêu|tr và ch
Dòng sông ___ lững lờ trôi.|Hương|Hươn|hương|ng và n, viết hoa tên riêng
Thuyền rồng lướt nhẹ trên mặt ___.|nước|lước|nướt|n và l, c và t
Bánh ___ là món ăn ngày Tết.|chưng|trưng|chưn|ch và tr
Tiếng ___ đồng vang vọng núi rừng.|trống|chống|trốn|tr và ch
Ruộng bậc thang ___ đẹp như tranh vẽ.|Sa Pa|Xa Pa|Sa pa|s và x, viết hoa tên riêng`,
    "v-earth": `Chúng em ___ rác trên bãi biển.|nhặt|nhặc|nhạt|t và c
Hãy tắt điện khi ra khỏi ___.|phòng|phòn|phồng|ng và n
Trồng cây giúp không khí trong ___.|lành|nành|làng|l và n
Chim cánh cụt sống ở nơi ___ giá.|băng|băn|bang|ng và n
Rừng là lá phổi ___ của Trái Đất.|xanh|sanh|xăn|x và s
Đừng để vòi nước chảy ___ phí.|lãng|nãng|lảng|l và n, dấu ngã
Chai nhựa có thể tái ___.|chế|trế|chể|ch và tr
Voi, hổ, tê ___ cần được bảo vệ.|giác|dác|rác|gi và d
Mặt trăng ___ quanh Trái Đất.|quay|quây|quai|vần ay
Mỗi việc nhỏ đều ___ phần bảo vệ môi trường.|góp|gớp|gốp|vần op`
  };
  Object.entries(CT).forEach(([mod, bai]) => bai.split("\n").forEach((dong, i) => {
    const [cau, dung, s1, s2, nhom] = dong.split("|"), vt = (i * 2 + mod.length) % 3, ds = [s1, s2]; ds.splice(vt, 0, dung);
    thay(`${mod}-sp${i}`, `Từ nào viết đúng để điền vào chỗ trống? “${cau}”`, ds, vt, `Để ý chỗ dễ lẫn: ${nhom}. Em đọc chậm và nhớ lại chữ đã gặp trong sách.`, `Viết đúng là “${dung}”. Câu đầy đủ: “${cau.replace("___", dung)}”`);
  }));

  /* ---------- Gắn lại nhãn độ khó ---------- */
  const DE = [
    /^m-numbers-1000:(24|29|30|35)$/, /^m1-w\d+$/, // cộng trừ một bước
    /^m-tables:(28|34)$/, /^m-multiply-divide:(25|31)$/, // chia một bước
    /^m-shapes:(24|26|27|28|30|32|33|34)$/, /^m3-(p|sq|fix)\d+$/, // thay số vào công thức chu vi, diện tích
    /^m-measure:(27|28|29|33|34|35)$/, /^m-10000:(26|28|32|34)$/, /^m6-c\d+$/, /^m-100000:(29|35)$/,
    /^m-time-data:(26|29|32|35)$/, /^m8-(cal|fix)\d+$/, // cộng số liệu, khả năng xảy ra
    /^v-[a-z-]+-(sm|sa)\d+$/ // chỉ ra sự vật được so sánh, từ cùng nghĩa và trái nghĩa
  ];
  const TIM_LAI = /^(Ai được nhắc đến trong đoạn đọc|Việc nào bạn ấy hoặc nhóm đã làm)/;
  Object.values(tim).forEach(q => { if (q.level === "Thử thách" && (DE.some(r => r.test(q.id)) || /^v-/.test(q.id) && TIM_LAI.test(q.prompt))) q.level = "Luyện tập"; });
})();
