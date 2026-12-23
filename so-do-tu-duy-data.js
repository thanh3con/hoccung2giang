// Sơ đồ tư duy cho bé lớp 3. Mỗi sơ đồ 3 đến 5 nhánh, mỗi nhánh vài ý thật ngắn kèm một hình.
// Nhánh: [tên, biểu tượng, [ý hoặc [ý, ví dụ]], hình]
(() => {
  "use strict";
  const maps = {};
  const M = (id, ten, ngan, nhanh) => { maps[id] = { id, ten, ngan, nhanh: nhanh.map(([t, bt, y, fig]) => ({ ten: t, bt, y: y.map(v => Array.isArray(v) ? { chu: v[0], vd: v[1] } : { chu: v }), fig })) }; };

  M("m-numbers-1000", "Số đến 1 000", "Trăm, chục, đơn vị", [
    ["Cấu tạo số", "so", [["Trăm, chục, đơn vị", "347 = 300 + 40 + 7"]], ["khoi", 347]],
    ["Đọc số", "loa", [["Hàng chục là 0: đọc “linh”", "305: ba trăm linh năm"], ["Tận cùng 1, 4, 5: mốt, tư, lăm", "221: hai trăm hai mươi mốt"]]],
    ["So sánh", "can", ["Trăm trước, rồi chục, rồi đơn vị", ["Số lớn hơn nằm bên phải tia số", "467 < 476"]]],
    ["Cộng, trừ", "cong", ["Đặt thẳng cột", "Tính từ phải sang trái", "Đủ 10 thì nhớ 1"], ["dat-tinh", 368, "+", 215, 583]],
    ["Tìm số chưa biết", "tim", [["Số hạng = tổng − số hạng kia", "□ + 5 = 12 → 12 − 5"], ["Số bị trừ = hiệu + số trừ", "□ − 5 = 7 → 7 + 5"]]]
  ]);
  M("m-tables", "Bảng nhân, bảng chia", "Nhân, chia, một phần mấy", [
    ["Phép nhân", "nhan", [["Cộng nhiều số bằng nhau", "6 + 6 + 6 = 6 × 3"], ["Đổi chỗ, tích không đổi", "7 × 8 = 8 × 7"]], ["nhom", 3, 6, "cherry"]],
    ["Phép chia", "chia", [["Đi ngược phép nhân", "42 : 6 = 7 vì 7 × 6 = 42"], "Chia đều hoặc chia theo nhóm"]],
    ["Mẹo nhớ", "sao", [["Bảng 9: gập ngón tay", "9 × 4 = 36"], ["Bảng 5: tận cùng 0 hoặc 5", "5, 10, 15, 20…"]], ["ban-tay-9", 4]],
    ["Một phần mấy", "phan", [["Các phần phải bằng nhau", "Tô 1 trong 4 phần là 1/4"], ["Tìm 1/4 của 24", "24 : 4 = 6"]], ["phan", 4, 1, "tron"]],
    ["Tìm số chưa biết", "tim", [["Thừa số = tích : thừa số kia", "□ × 8 = 48 → 48 : 8"], ["Số bị chia = thương × số chia", "□ : 6 = 8 → 8 × 6"]]]
  ]);
  M("m-shapes", "Hình học", "Hình phẳng, hình khối, chu vi, diện tích", [
    ["Điểm, đoạn thẳng", "but", ["Ba điểm thẳng hàng: cùng một đường", ["Trung điểm: ở giữa, cách đều", "MA = MB"]], ["trung-diem", 6]],
    ["Hình tròn", "tron", ["Tâm O, bán kính, đường kính", ["Đường kính = bán kính × 2", "Bán kính 6 → đường kính 12"]], ["duong-tron"]],
    ["Góc", "goc", ["Dùng ê ke để kiểm tra", "Góc vuông, góc không vuông"], ["goc", 90, 1]],
    ["Chu vi", "vong", [["Đi một vòng quanh hình", "đơn vị: cm, m"], ["Chữ nhật: (dài + rộng) × 2", "(7 + 3) × 2 = 20 cm"], ["Vuông: cạnh × 4", "5 × 4 = 20 cm"]]],
    ["Diện tích", "luoi", [["Phủ kín mặt hình", "đơn vị: cm²"], ["Chữ nhật: dài × rộng", "7 × 3 = 21 cm²"], ["Vuông: cạnh × cạnh", "5 × 5 = 25 cm²"]], ["hcn", 7, 3, "cm", 1]],
    ["Hình khối", "hop", ["6 mặt, 8 đỉnh, 12 cạnh", "Lập phương: mặt vuông"], ["hop", "lap-phuong"]]
  ]);
  M("m-multiply-divide", "Nhân, chia và biểu thức", "Có dư, gấp, giảm, thứ tự tính", [
    ["Nhân", "nhan", ["Nhân từ phải sang trái", "Có nhớ thì cộng thêm"], ["dat-tinh", 37, "×", 4, 148]],
    ["Chia", "chia", ["Chia từ trái sang phải", "Chia → nhân → trừ → hạ"]],
    ["Có dư", "du", [["Số dư bé hơn số chia", "23 : 4 = 5 (dư 3)"], ["Thử lại", "5 × 4 + 3 = 23"]], ["nhom", 5, 4, "cherry", 3]],
    ["Gấp, giảm", "gap", [["Gấp 4 lần: nhân 4", "6 × 4 = 24"], ["Giảm 4 lần: chia 4", "24 : 4 = 6"], ["Gấp mấy lần: số lớn : số bé", "24 : 6 = 4 lần"]], ["gap", 6, 4]],
    ["Biểu thức", "bac", [["Có ngoặc: trong ngoặc trước", "(20 + 5) × 4 = 100"], ["Nhân, chia trước; cộng, trừ sau", "20 + 5 × 4 = 40"]]]
  ]);
  M("m-measure", "Đo lường", "mm, g, ml, °C", [
    ["Độ dài", "thuoc", [["1 cm = 10 mm", "4 cm 5 mm = 45 mm"], "1 m = 1 000 mm", "1 km = 1 000 m"], ["thuoc", 45]],
    ["Khối lượng", "can", [["1 kg = 1 000 g", "quả trứng khoảng 50 g"]], ["can", "tao", ["100g", "50g"]]],
    ["Dung tích", "coc", [["1 l = 1 000 ml", "nửa lít = 500 ml"]], ["coc", 600]],
    ["Nhiệt độ", "nhiet", [["Đo bằng nhiệt kế, °C", "cơ thể khoảng 37°C"]], ["nhiet-ke", 37]],
    ["Nhớ nhé", "sao", ["Cùng đơn vị rồi mới tính, mới so sánh"]]
  ]);
  M("m-10000", "Số đến 10 000", "Hàng nghìn, số La Mã, làm tròn", [
    ["Cấu tạo số", "so", [["Nghìn, trăm, chục, đơn vị", "2 314 = 2 000 + 300 + 10 + 4"], "10 trăm = 1 nghìn"], ["khoi", 2314]],
    ["So sánh", "can", ["Nhiều chữ số hơn thì lớn hơn", "Bằng nhau thì so từ trái sang phải"]],
    ["Số La Mã", "lama", [["Nhỏ đứng sau: cộng", "VI = 5 + 1 = 6"], ["Nhỏ đứng trước: trừ", "IV = 5 − 1 = 4"]], ["la-ma", "I=1", "V=5", "X=10"]],
    ["Làm tròn", "tron", [["Nhìn chữ số đứng ngay sau", "368 → 400"], "0 đến 4: xuống. 5 đến 9: lên"], ["tron-so", 368, 300, 400]]
  ]);
  M("m-100000", "Số đến 100 000", "Hàng chục nghìn, bốn phép tính", [
    ["Cấu tạo số", "so", [["Thêm hàng chục nghìn", "34 521 có 3 chục nghìn"]], ["hang", 34521]],
    ["Đọc, viết số", "loa", ["Tách phần nghìn và ba chữ số cuối", ["Phần sau luôn đủ ba chữ số", "ba mươi nghìn năm trăm: 30 500"]]],
    ["Làm tròn", "tron", [["Đến hàng nghìn: nhìn hàng trăm", "34 720 → 35 000"], ["Đến chục nghìn: nhìn hàng nghìn", "43 500 → 40 000"]]],
    ["Bốn phép tính", "cong", ["Cộng, trừ, nhân: từ phải sang trái", "Chia: từ trái sang phải", ["Nhẩm số tròn nghìn", "12 nghìn × 3 = 36 nghìn"]], ["dat-tinh", 34215, "+", 21463, 55678]]
  ]);
  M("m-time-data", "Thời gian, tiền, số liệu", "Đồng hồ, lịch, tiền, bảng", [
    ["Đồng hồ", "dongho", ["Kim ngắn: giờ. Kim dài: phút", ["Mỗi số cách nhau 5 phút", "kim dài chỉ 3 là 15 phút"], ["Giờ kém", "7 giờ 45 = 8 giờ kém 15"]], ["dong-ho", 7, 45]],
    ["Lịch", "lich", ["1 năm 12 tháng, 1 tuần 7 ngày", ["Tháng 4, 6, 9, 11", "có 30 ngày"], ["Tháng 2", "28 hoặc 29 ngày"]]],
    ["Tiền", "tien", ["Cộng tờ lớn trước", ["Tiền trả lại = tiền đưa − tiền mua", "50 000 − 36 000 = 14 000"]], ["tien", 20000, 5000]],
    ["Bảng, biểu đồ", "bang", ["Dóng hàng ngang với cột dọc", "Xem mỗi hình thay cho mấy"], ["bieu-tuong", [["3A", 20], ["3B", 30]], "hoa", 5, "cây"]],
    ["Khả năng", "tui", ["Chắc chắn, có thể, không thể"], ["tui", "do", "xanh", "do", "xanh"]]
  ]);
  M("loi-van", "Giải toán có lời văn", "Bốn bước và cách chọn phép tính", [
    ["Bốn bước", "bac", ["1. Đọc đề hai lần", "2. Tìm: đề cho gì, hỏi gì", "3. Chọn phép tính, viết bài giải", "4. Thử lại"]],
    ["Chọn phép tính", "tim", [["Tất cả, cả hai", "cộng"], ["Còn lại, hơn bao nhiêu", "trừ"], ["Mỗi … có …, hỏi tất cả", "nhân"], ["Chia đều, mỗi … được mấy", "chia"]]],
    ["Gấp và hơn", "gap", [["Gấp 3 lần", "× 3"], ["Nhiều hơn 3", "+ 3"]], ["gap", 6, 3]],
    ["Hai bước tính", "bac", ["Tìm số còn thiếu trước", "Rồi mới trả lời câu hỏi"]],
    ["Viết bài giải", "but", [["Câu lời giải", "Cả hai bạn có số nhãn vở là:"], ["Phép tính, đơn vị trong ngoặc", "26 + 32 = 58 (nhãn vở)"], ["Đáp số", "58 nhãn vở"]]]
  ]);

  M("v-experiences", "Từ và câu", "Sự vật, hoạt động, đặc điểm", [
    ["Từ chỉ sự vật", "hoa", [["Ai? Cái gì? Con gì?", "cô giáo, bông hoa, cơn mưa"]]],
    ["Từ chỉ hoạt động", "chay", [["Làm gì?", "chạy, hát, tưới cây"]]],
    ["Từ chỉ đặc điểm", "mau", [["Thế nào?", "đỏ thắm, tròn xoe, chăm chỉ"]]],
    ["Ba mẫu câu", "but", [["Giới thiệu: Ai là gì?", "Mẹ em là bác sĩ."], ["Hoạt động: Ai làm gì?", "Bé tắm biển."], ["Đặc điểm: Ai thế nào?", "Trời trong xanh."]]],
    ["Đọc hiểu", "sach", ["Lượt 1: ai, ở đâu, chuyện gì", "Lượt 2: tìm từ khóa để trả lời"]]
  ]);
  M("v-school", "Kiểu câu và dấu câu", "Kể, hỏi, cảm, khiến", [
    ["Câu kể", "but", [["Kể, tả, giới thiệu", "Em học lớp 3."]]],
    ["Câu hỏi", "hoi", [["Có: ai, gì, chưa, không", "Bạn làm bài chưa?"]]],
    ["Câu cảm", "tim", [["Có: ôi, quá, lắm", "Ôi, đẹp quá!"]]],
    ["Câu khiến", "loa", [["Có: hãy, đừng, nhé, đi", "Hãy giữ trật tự!"]]],
    ["Bốn gương mặt", "sao", ["Nhìn mặt, nhớ kiểu câu"], ["bon-cau"]],
    ["Dấu phẩy", "phay", [["Ngăn cách từ cùng loại", "sách, vở và bút"]]]
  ]);
  M("v-family", "So sánh và từ trái nghĩa", "Như, là, tựa, giống như", [
    ["So sánh", "can", ["Hai sự vật có điểm giống nhau", ["Từ so sánh", "như, là, tựa, giống như"]], ["so-sanh", "Tóc bà", "như", "cước", "màu trắng"]],
    ["Giống ở đâu?", "tim", [["Hình dáng", "mắt tròn như hòn bi"], ["Màu sắc", "má hồng như quả đào"], ["Âm thanh", "tiếng ru êm như suối"]]],
    ["Dấu hai chấm", "haicham", [["Báo hiệu liệt kê", "có ba cây: cam, bưởi, ổi"], "Báo hiệu lời nói"]],
    ["Từ trái nghĩa", "doi", [["Nghĩa ngược nhau", "hiền – dữ, chăm – lười"]]],
    ["Người thân", "nha", ["Bên nội, bên ngoại"]]
  ]);
  M("v-community", "Nghề nghiệp và tên riêng", "Người quanh em, viết hoa, hỏi đáp", [
    ["Nghề nghiệp", "nguoi", [["Từ chỉ người", "bác sĩ, nông dân"], ["Từ chỉ việc", "khám bệnh, cấy lúa"]]],
    ["Viết tên người", "but", [["Hoa chữ đầu mỗi tiếng", "Võ Thị Sáu"]], ["chu-hoa", "Võ", "Thị", "Sáu"]],
    ["Hỏi đáp", "hoi", [["Ở đâu? – nơi chốn", "trên cánh đồng"], ["Khi nào? – thời gian", "từ sáng sớm"]]],
    ["Nói lịch sự", "tim", ["Lời gọi, điều nhờ, cảm ơn", ["Có từ “ạ”", "Bác giúp cháu với ạ!"]]]
  ]);
  M("v-nature", "Tả thiên nhiên", "Âm thanh, hình ảnh, từ cùng nghĩa", [
    ["Tai nghe", "loa", [["Từ tả âm thanh", "róc rách, vi vu, lộp độp"]]],
    ["Mắt nhìn", "mat", [["Từ tả hình ảnh", "long lanh, mênh mông"]]],
    ["Từ cùng nghĩa", "doi", [["Nghĩa giống nhau", "bao la = mênh mông"], "Giúp câu văn không lặp từ"]],
    ["So sánh cảnh", "can", ["Tìm vật quen giống cảnh"], ["trang-thuyen"]],
    ["Câu cảm", "tim", [["Bộc lộ sự thích thú", "Cầu vồng đẹp quá!"]]]
  ]);
  M("v-life-lessons", "Lời nói và bài học", "Gạch ngang, ngoặc kép, trình tự", [
    ["Dấu gạch ngang", "but", ["Đầu dòng, trước lời nhân vật"], ["dau-cau", "–|gạch ngang"]],
    ["Dấu ngoặc kép", "ngoac", ["Lời nói trực tiếp", ["Tên truyện, tên bài", "“Sự tích Hồ Gươm”"]], ["dau-cau", "“ ”|ngoặc kép"]],
    ["Trình tự", "bac", ["Đầu tiên → Sau đó → Cuối cùng"], ["bac-thang", "Đầu tiên", "Sau đó", "Cuối cùng"]],
    ["Bài học", "sao", ["Nhân vật làm đúng hay sai?", "Nếu là em, em sẽ làm gì?"]]
  ]);
  M("v-country", "Tên riêng và lễ hội", "Viết hoa, đất nước, hỏi để làm gì", [
    ["Viết hoa địa danh", "but", [["Hoa chữ đầu mỗi tiếng", "Hà Nội, Sa Pa"], ["Từ chung không hoa", "sông Hương, thành phố Huế"]], ["chu-hoa", "Hà Nội", "Sa Pa"]],
    ["Lễ hội", "co", [["Hoạt động", "rước kiệu, đua thuyền, kéo co"]]],
    ["Hỏi đáp", "hoi", [["Để làm gì? – mục đích", "để tỏ lòng biết ơn"], ["Bằng gì? – chất liệu", "bằng gỗ, bằng đồng"]]],
    ["Đọc truyện lịch sử", "sach", ["Ai? Khi nào? Làm gì?", "Lòng yêu nước ở đâu?"]]
  ]);
  M("v-earth", "Giữ gìn Trái Đất", "Môi trường, tên nước ngoài, hướng dẫn", [
    ["Nên làm", "la", ["Trồng cây, phân loại rác", "Tiết kiệm điện, nước"]],
    ["Không nên", "cam", ["Xả rác, bẻ cành", "Lãng phí điện, nước"]],
    ["Tên nước ngoài", "but", [["Hoa chữ đầu, có gạch nối", "Lu-i Pa-xtơ"]], ["chu-hoa", "Lu-i", "Pa-xtơ"]],
    ["Viết hướng dẫn", "bac", ["Mỗi bước một câu ngắn", ["Bắt đầu bằng từ chỉ việc làm", "gom, rửa, cắt, dán"]], ["bac-thang", "Chuẩn bị", "Làm", "Kiểm tra"]]
  ]);
  M("viet-cam-nghi", "Viết đoạn văn cảm nghĩ", "Mở đoạn, kể tả, cảm xúc, kết đoạn", [
    ["1. Mở đoạn", "but", [["Giới thiệu điều sẽ viết", "Em yêu nhất là bà nội."]]],
    ["2. Kể và tả", "mat", [["Trông thế nào? Làm gì?", "Tóc bà bạc trắng như cước."]]],
    ["3. Cảm xúc", "tim", [["Em thấy thế nào? Vì sao?", "Em thương bà vì bà luôn lo cho em."], ["Từ cảm xúc", "yêu, quý, nhớ, tự hào, biết ơn"]]],
    ["4. Kết đoạn", "sao", [["Mong muốn, việc sẽ làm", "Em mong bà luôn khỏe."]]],
    ["Nhớ như chiếc bánh", "banh", ["Có đủ các lớp thì mới ngon"], ["doan-van"]]
  ]);
  M("chinh-ta", "Mẹo chính tả", "ch/tr, s/x, l/n, r/d/gi", [
    ["ch và tr", "but", [["Đồ trong nhà hay viết ch", "chăn, chiếu, chổi, chén"], ["Láy âm đầu cả từ", "chăm chỉ, tròn trịa"]]],
    ["s và x", "but", [["Tên cây, con vật hay viết s", "sen, sung, sáo, sên"], ["Món ăn hay viết x", "xôi, xúc xích"]]],
    ["l và n", "but", [["Từ láy vần, tiếng đầu hay là l", "lò dò, lơ mơ"], ["Láy âm đầu thì cùng l hoặc cùng n", "long lanh, no nê"]]],
    ["r, d và gi", "loa", [["Từ tả tiếng động viết r", "róc rách, rì rào"], ["Láy âm đầu thì cùng một chữ", "dịu dàng, giòn giã"]]],
    ["c, k và ng, ngh", "sao", [["Trước i, e, ê viết k", "kéo co, kể chuyện"], ["Trước i, e, ê viết ngh", "nghe, nghỉ"]]]
  ]);

  window.SO_DO = {
    maps,
    nhom: {
      math: [["Số và phép tính", ["m-numbers-1000", "m-tables", "m-multiply-divide", "m-10000", "m-100000"]], ["Hình và đo lường", ["m-shapes", "m-measure"]], ["Đời sống", ["m-time-data", "loi-van"]]],
      vietnamese: [["Từ và câu", ["v-experiences", "v-school", "v-family", "v-community"]], ["Đọc và tả", ["v-nature", "v-life-lessons", "v-country", "v-earth"]], ["Viết", ["viet-cam-nghi", "chinh-ta"]]]
    }
  };
})();
