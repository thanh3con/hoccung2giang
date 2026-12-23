// Bài học lớp 3: mỗi chặng một bài, chia thành các ý ngắn có hình, ví dụ làm từng bước, chỗ hay nhầm và câu tự thử.
// Ý: [tên, [các câu giảng], hình, [đề ví dụ, [các bước], đáp số]]
(() => {
  "use strict";
  const BAI = {};
  const B = (id, mo, sgk, y, nham, thu) => { BAI[id] = { id, mo, sgk, y: y.map(([ten, loi, fig, vd]) => ({ ten, loi, fig, vd: vd && { de: vd[0], buoc: vd[1], dap: vd[2] } })), nham, thu }; };

  B("m-numbers-1000", "Đếm 347 chiếc kẹo từng chiếc một thì rất lâu. Nếu gói thành trăm, chục và lẻ, em chỉ cần nhìn là biết ngay.", "Toán 3 tập 1, bài 1 đến 3", [
    ["Số có ba chữ số", ["Chữ số đầu tiên chỉ số trăm, chữ số giữa chỉ số chục, chữ số cuối chỉ số đơn vị.", "347 gồm 3 trăm, 4 chục và 7 đơn vị."], ["khoi", 347], ["Viết 347 thành tổng", ["3 trăm là 300", "4 chục là 40", "7 đơn vị là 7"], "347 = 300 + 40 + 7"]],
    ["Đọc số có chữ số 0", ["Hàng chục là 0 thì đọc “linh”: 305 là ba trăm linh năm.", "Hàng đơn vị là 0 thì đọc tròn chục: 350 là ba trăm năm mươi."], ["hang", 305]],
    ["So sánh hai số", ["So hàng trăm trước. Số nào nhiều trăm hơn thì lớn hơn.", "Hàng trăm bằng nhau thì so hàng chục, rồi đến hàng đơn vị."], ["tia", 440, 10, 8, []], ["So sánh 467 và 476", ["Hàng trăm đều là 4", "Hàng chục: 6 bé hơn 7"], "467 < 476"]],
    ["Cộng, trừ có nhớ", ["Viết số thẳng cột: đơn vị dưới đơn vị, chục dưới chục, trăm dưới trăm.", "Tính từ phải sang trái. Cộng đủ 10 thì nhớ 1 sang hàng bên trái."], ["dat-tinh", 368, "+", 215, 583], ["Tính 368 + 215", ["8 + 5 = 13, viết 3 nhớ 1", "6 + 1 = 7, thêm 1 là 8, viết 8", "3 + 2 = 5, viết 5"], "583"]],
    ["Tìm số chưa biết", ["Số hạng = tổng − số hạng kia.", "Số bị trừ = hiệu + số trừ.", "Số trừ = số bị trừ − hiệu."], null, ["Tìm □, biết □ + 125 = 340", ["Đây là tìm số hạng", "Lấy tổng trừ số hạng đã biết: 340 − 125"], "□ = 215"]]
  ], [["Viết 4 trăm 5 đơn vị là 45", "Hàng chục không có gì thì viết chữ số 0: 405"], ["Quên cộng số nhớ", "Ghi số nhớ nhỏ xíu phía trên cột bên trái"]], [["Số gồm 6 trăm và 8 đơn vị viết thế nào?", "608"], ["Số liền trước của 700 là số nào?", "699"], ["□ − 120 = 300, □ là số nào?", "300 + 120 = 420"]]);

  B("m-tables", "Có 6 đĩa, mỗi đĩa 7 quả cherry. Thay vì cộng 7 sáu lần, em chỉ cần nhớ 7 × 6 = 42.", "Toán 3 tập 1, bài 4 đến 15", [
    ["Phép nhân là cộng nhiều lần", ["Mỗi nhóm có số lượng bằng nhau thì dùng phép nhân.", "6 được lấy 4 lần: 6 + 6 + 6 + 6 = 6 × 4 = 24."], ["nhom", 4, 6, "cherry"]],
    ["Đổi chỗ, tích không đổi", ["7 × 8 và 8 × 7 đều bằng 56.", "Quên phép này thì nhớ phép kia. Nhờ vậy em chỉ phải học một nửa bảng nhân."], ["luoi", 8, 7]],
    ["Mẹo bảng nhân 9 bằng ngón tay", ["Xòe mười ngón. Muốn tính 9 × 4 thì gập ngón thứ 4.", "Bên trái ngón gập là số chục, bên phải là số đơn vị."], ["ban-tay-9", 4], ["Tính 9 × 4 bằng ngón tay", ["Bên trái có 3 ngón: 3 chục", "Bên phải có 6 ngón: 6 đơn vị"], "36"]],
    ["Phép chia đi ngược phép nhân", ["Từ 6 × 7 = 42, em có ngay 42 : 6 = 7 và 42 : 7 = 6.", "Quên phép chia thì hỏi: số nào nhân với số chia thì ra số bị chia?"], ["nhom", 6, 7, "berry"]],
    ["Một phần mấy", ["Chia một hình thành 4 phần bằng nhau, lấy 1 phần là 1/4 hình.", "Tìm 1/4 của một số: lấy số đó chia cho 4."], ["phan", 4, 1, "tron"], ["Tìm 1/4 của 24 bông hoa", ["Chia thành 4 phần bằng nhau", "24 : 4 = 6"], "6 bông hoa"]],
    ["Tìm số chưa biết", ["Thừa số = tích : thừa số kia.", "Số bị chia = thương × số chia.", "Số chia = số bị chia : thương."], null, ["Tìm □, biết □ × 8 = 48", ["Lấy tích chia cho thừa số đã biết", "48 : 8 = 6"], "□ = 6"]]
  ], [["8 × 0 = 8", "Số nào nhân với 0 cũng bằng 0"], ["Hình chia lệch vẫn gọi là 1/3", "Các phần phải bằng nhau"]], [["7 × 9 bằng bao nhiêu?", "63"], ["1/5 của 35 là bao nhiêu?", "35 : 5 = 7"], ["□ : 6 = 8, □ là số nào?", "8 × 6 = 48"]]);

  B("m-shapes", "Nhìn quanh phòng em xem: mặt bàn, chiếc đồng hồ, hộp bút đều là hình học đấy!", "Toán 3 tập 1, bài 16 đến 22; tập 2, bài 50 đến 53", [
    ["Trung điểm của đoạn thẳng", ["Trung điểm nằm giữa hai đầu đoạn thẳng và cách đều hai đầu.", "M là trung điểm của AB thì MA = MB."], ["trung-diem", 6]],
    ["Hình tròn", ["O là tâm. OM là bán kính. AB đi qua tâm là đường kính.", "Đường kính dài gấp 2 lần bán kính."], ["duong-tron"], ["Bán kính 6 cm, tìm đường kính", ["Đường kính = bán kính × 2", "6 × 2 = 12"], "12 cm"]],
    ["Góc vuông và góc không vuông", ["Dùng ê ke để kiểm tra. Khít hai cạnh góc vuông của ê ke thì là góc vuông.", "Góc quyển vở, góc bảng là góc vuông."], ["goc", 90, 1]],
    ["Chu vi: đi một vòng quanh hình", ["Chu vi là tổng độ dài các cạnh.", "Hình chữ nhật: (dài + rộng) × 2. Hình vuông: cạnh × 4."], ["hcn", 7, 3], ["Chu vi hình chữ nhật dài 7 cm, rộng 3 cm", ["Cộng dài và rộng: 7 + 3 = 10", "Nhân 2: 10 × 2 = 20"], "20 cm"]],
    ["Diện tích: phủ kín mặt hình", ["Diện tích đếm bằng số ô vuông 1 cm² phủ kín hình.", "Hình chữ nhật: dài × rộng. Hình vuông: cạnh × cạnh."], ["hcn", 7, 3, "cm", 1], ["Diện tích hình chữ nhật dài 7 cm, rộng 3 cm", ["Mỗi hàng 7 ô, có 3 hàng", "7 × 3 = 21"], "21 cm²"]],
    ["Khối lập phương, khối hộp chữ nhật", ["Cả hai đều có 6 mặt, 8 đỉnh, 12 cạnh.", "Khối lập phương có các mặt là hình vuông, giống viên xúc xắc."], ["hop", "lap-phuong"]]
  ], [["Chu vi hình chữ nhật = dài + rộng", "Mới được nửa vòng. Phải nhân 2 nữa"], ["Diện tích ghi đơn vị cm", "Diện tích ghi cm², chu vi mới ghi cm"]], [["Hình vuông cạnh 5 cm có chu vi bao nhiêu?", "5 × 4 = 20 cm"], ["Hình vuông cạnh 5 cm có diện tích bao nhiêu?", "5 × 5 = 25 cm²"], ["Đường kính 18 cm thì bán kính bao nhiêu?", "18 : 2 = 9 cm"]]);

  B("m-multiply-divide", "Có 23 quả cherry, mỗi đĩa xếp 4 quả. Xếp mãi vẫn thừa 3 quả! Đó chính là số dư.", "Toán 3 tập 1, bài 23 đến 29 và 36 đến 40", [
    ["Nhân số có nhiều chữ số", ["Nhân lần lượt từ hàng đơn vị sang trái, nhớ thì cộng thêm vào hàng sau."], ["dat-tinh", 37, "×", 4, 148], ["Tính 37 × 4", ["4 nhân 7 bằng 28, viết 8 nhớ 2", "4 nhân 3 bằng 12, thêm 2 bằng 14, viết 14"], "148"]],
    ["Chia số có nhiều chữ số", ["Chia từ hàng cao nhất. Mỗi lần làm ba việc: chia, nhân, trừ, rồi hạ chữ số tiếp theo."], ["chia", 75, 5, 15], ["Tính 75 : 5", ["7 chia 5 được 1, 1 nhân 5 bằng 5, 7 trừ 5 còn 2", "Hạ 5 được 25, 25 chia 5 được 5"], "15"]],
    ["Phép chia có dư", ["Số dư luôn bé hơn số chia.", "Thử lại: thương × số chia + số dư = số bị chia."], ["nhom", 5, 4, "cherry", 3], ["Tính 23 : 4", ["4 × 5 = 20, gần 23 nhất", "23 − 20 = 3"], "23 : 4 = 5 (dư 3)"]],
    ["Gấp lên, giảm đi", ["Gấp 4 lần thì nhân với 4.", "Giảm 4 lần thì chia cho 4.", "Muốn biết số lớn gấp mấy lần số bé: lấy số lớn chia số bé."], ["gap", 6, 4]],
    ["Tính giá trị biểu thức", ["Có ngoặc: làm trong ngoặc trước.", "Không ngoặc: nhân, chia trước; cộng, trừ sau.", "Chỉ có cộng, trừ hoặc chỉ có nhân, chia: làm từ trái sang phải."], ["bac-thang", "( ) trước", "× : tiếp", "+ − sau"], ["Tính 20 + 5 × 4", ["Nhân trước: 5 × 4 = 20", "Cộng sau: 20 + 20"], "40"]]
  ], [["20 + 5 × 4 = 100", "Phải nhân trước: 20 + 20 = 40"], ["23 : 4 = 4 (dư 7)", "Số dư 7 lớn hơn 4 nên còn chia được nữa"]], [["12 gấp lên 5 lần được bao nhiêu?", "12 × 5 = 60"], ["(8 + 2) × 6 bằng bao nhiêu?", "10 × 6 = 60"], ["29 : 6 được mấy, dư mấy?", "4, dư 5"]]);

  B("m-measure", "Quyển vở dày mấy mi-li-mét? Quả táo nặng mấy gam? Có dụng cụ đo là trả lời được hết!", "Toán 3 tập 1, bài 30 đến 35", [
    ["Mi-li-mét", ["Mi-li-mét viết tắt là mm, bằng một vạch nhỏ trên thước.", "1 cm = 10 mm; 1 m = 1 000 mm."], ["thuoc", 73], ["Đọc độ dài chiếc bút", ["Đầu bút ở quá số 7 thêm 3 vạch", "7 cm là 70 mm, thêm 3 mm"], "73 mm"]],
    ["Gam", ["Gam viết tắt là g, dùng cho vật nhẹ như quả táo, gói kẹo.", "1 kg = 1 000 g."], ["can", "tao", ["100g", "50g"]], ["Quả táo nặng bao nhiêu?", ["Cân thăng bằng nên hai bên bằng nhau", "100 + 50 = 150"], "150 g"]],
    ["Mi-li-lít", ["Mi-li-lít viết tắt là ml, dùng đo lượng nước ít.", "1 l = 1 000 ml. Một hộp sữa nhỏ khoảng 180 ml."], ["coc", 600]],
    ["Nhiệt độ", ["Đo bằng nhiệt kế, đơn vị là độ C, viết °C.", "Nước đá tan ở 0°C, nước sôi ở 100°C. Cơ thể khỏe mạnh khoảng 37°C."], ["nhiet-ke", 27]],
    ["Cùng đơn vị rồi mới tính", ["Đổi về cùng một đơn vị trước khi cộng, trừ, so sánh."], null, ["1 kg và 900 g, bên nào nặng hơn?", ["Đổi 1 kg = 1 000 g", "1 000 > 900"], "1 kg nặng hơn"]]
  ], [["1 m = 10 mm", "1 m = 1 000 mm; 1 cm mới bằng 10 mm"], ["200 cm dài hơn 3 m vì 200 > 3", "Đổi 3 m = 300 cm, dài hơn 200 cm"]], [["4 cm 5 mm bằng bao nhiêu mm?", "45 mm"], ["2 kg bằng bao nhiêu g?", "2 000 g"], ["Nửa lít bằng bao nhiêu ml?", "500 ml"]]);

  B("m-10000", "Thư viện thành phố có 2 314 quyển truyện tranh. Số lớn thế này có thêm một hàng mới: hàng nghìn.", "Toán 3 tập 2, bài 45 đến 49 và 54 đến 58", [
    ["Số có bốn chữ số", ["Từ trái sang phải: nghìn, trăm, chục, đơn vị.", "10 trăm bằng 1 nghìn; 10 nghìn là 10 000."], ["khoi", 2314], ["Viết 2 314 thành tổng", ["2 nghìn là 2 000", "3 trăm, 1 chục, 4 đơn vị"], "2 000 + 300 + 10 + 4"]],
    ["So sánh", ["Số có nhiều chữ số hơn thì lớn hơn.", "Cùng số chữ số thì so từng hàng từ trái sang phải."], ["hang", 4628]],
    ["Chữ số La Mã", ["I là 1, V là 5, X là 10.", "Chữ nhỏ đứng sau thì cộng: VI là 6. Chữ nhỏ đứng trước thì trừ: IV là 4."], ["la-ma", "I=1", "IV=4", "V=5", "VI=6", "IX=9", "X=10"]],
    ["Làm tròn số", ["Làm tròn đến hàng trăm thì nhìn chữ số hàng chục.", "0, 1, 2, 3, 4 thì làm tròn xuống; 5, 6, 7, 8, 9 thì làm tròn lên."], ["tron-so", 368, 300, 400], ["Làm tròn 368 đến hàng trăm", ["Chữ số hàng chục là 6", "6 lớn hơn 5 nên làm tròn lên"], "400"]],
    ["Cộng, trừ, nhân, chia", ["Làm giống số có ba chữ số, chỉ thêm một hàng.", "Nhớ đặt thẳng cột và tính từ phải sang trái (riêng phép chia từ trái sang phải)."], ["dat-tinh", 2456, "+", 1327, 3783]]
  ], [["Đọc 7 035 là bảy nghìn ba mươi lăm", "Đọc đủ: bảy nghìn không trăm ba mươi lăm"], ["IIII là 4", "Số 4 viết là IV"]], [["Số XIV là bao nhiêu?", "14"], ["Làm tròn 1 450 đến hàng trăm?", "1 500, vì hàng chục là 5"], ["Số liền sau của 9 999?", "10 000"]]);

  B("m-100000", "Quyển truyện giá 34 500 đồng, sân vận động có 40 192 chỗ ngồi. Những số ấy có tới năm chữ số!", "Toán 3 tập 2, bài 59 đến 65 và 70 đến 72", [
    ["Số có năm chữ số", ["Từ trái sang phải: chục nghìn, nghìn, trăm, chục, đơn vị.", "Khi viết, để một khoảng trống nhỏ sau hàng nghìn cho dễ đọc: 34 521."], ["hang", 34521]],
    ["Mẹo đọc số lớn", ["Tách số thành hai phần: phần nghìn và ba chữ số cuối.", "Đọc phần nghìn, nói “nghìn”, rồi đọc ba chữ số cuối."], null, ["Đọc số 45 216", ["Phần nghìn: bốn mươi lăm nghìn", "Phần sau: hai trăm mười sáu"], "bốn mươi lăm nghìn hai trăm mười sáu"]],
    ["Làm tròn đến hàng nghìn, chục nghìn", ["Đến hàng nghìn: nhìn chữ số hàng trăm.", "Đến hàng chục nghìn: nhìn chữ số hàng nghìn."], ["tron-so", 34720, 34000, 35000]],
    ["Cộng, trừ trong phạm vi 100 000", ["Đặt thẳng cột, tính từ phải sang trái."], ["dat-tinh", 34215, "+", 21463, 55678]],
    ["Nhân, chia với số có một chữ số", ["Nhân từ phải sang trái. Chia từ trái sang phải.", "Số tròn nghìn thì tính nhẩm: 12 nghìn × 3 = 36 nghìn."], null, ["Tính nhẩm 80 000 : 4", ["8 chục nghìn chia 4", "được 2 chục nghìn"], "20 000"]]
  ], [["Viết ba mươi nghìn năm trăm là 30 5", "Phần sau phải đủ ba chữ số: 30 500"], ["Đặt tính lệch cột", "Viết hàng đơn vị trước, rồi viết ngược sang trái"]], [["Số lớn nhất có năm chữ số?", "99 999"], ["Làm tròn 67 480 đến hàng nghìn?", "67 000"], ["12 000 × 3 = ?", "36 000"]]);

  B("m-time-data", "Biết xem đồng hồ, em không bao giờ lỡ phim hoạt hình. Biết tính tiền, em đi chợ giúp mẹ được rồi!", "Toán 3 tập 2, bài 66 đến 69 và 73 đến 75", [
    ["Xem đồng hồ", ["Kim ngắn chỉ giờ, kim dài chỉ phút.", "Kim dài đi từ số này sang số kế tiếp hết 5 phút. Kim dài chỉ số 3 là 15 phút."], ["dong-ho", 7, 15]],
    ["Đọc giờ kém", ["Khi kim dài đi quá số 6, em có thể đọc giờ kém.", "Hỏi: còn mấy phút nữa thì đến giờ tiếp theo?"], ["dong-ho", 7, 45], ["Đọc 7 giờ 45 phút theo cách khác", ["Từ 45 phút đến 60 phút còn 15 phút", "Giờ tiếp theo là 8 giờ"], "8 giờ kém 15 phút"]],
    ["Tháng, năm và tờ lịch", ["Một năm có 12 tháng. Tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 hoặc 29 ngày. Các tháng còn lại có 31 ngày.", "Cách nhau 7 ngày thì trùng thứ."], ["lich", 5, 2, 31, [7, 14, 21, 28]]],
    ["Tiền Việt Nam", ["Cộng tờ có giá trị lớn trước.", "Tiền trả lại = tiền đưa − tiền mua hàng."], ["tien", 50000, 20000, 5000], ["Mua hết 36 000 đồng, đưa 50 000 đồng", ["Lấy tiền đưa trừ tiền mua", "50 000 − 36 000"], "Trả lại 14 000 đồng"]],
    ["Bảng số liệu và biểu đồ tranh", ["Dóng hàng ngang với cột dọc để tìm số cần đọc.", "Biểu đồ tranh: xem mỗi hình thay cho bao nhiêu."], ["bang", ["Đồ vật", "Tổ 1", "Tổ 2"], [["Vở", 25, 30], ["Bút", 20, 22]]]],
    ["Chắc chắn, có thể, không thể", ["Túi chỉ có bóng đỏ: chắc chắn lấy được bóng đỏ, không thể lấy được bóng xanh.", "Túi có cả đỏ và xanh: có thể lấy được bóng đỏ."], ["tui", "do", "xanh", "do", "xanh"]]
  ], [["Kim dài chỉ số 4 là 4 phút", "Kim dài chỉ số 4 là 4 × 5 = 20 phút"], ["7 giờ 45 phút là 7 giờ kém 15", "Phải là 8 giờ kém 15 phút"]], [["Kim dài chỉ số 9 là bao nhiêu phút?", "45 phút"], ["Thứ Hai là ngày 5, thứ Hai tuần sau là ngày mấy?", "Ngày 12"], ["19 giờ là mấy giờ tối?", "7 giờ tối"]]);

  B("v-experiences", "Muốn kể lại một ngày hè thật vui, em cần đủ ba loại từ: từ gọi tên, từ chỉ việc làm và từ tả.", "Tiếng Việt 3 tập 1, tuần 1 đến 4", [
    ["Ba giỏ từ", ["Từ chỉ sự vật: gọi tên người, đồ vật, con vật, cây cối, hiện tượng.", "Từ chỉ hoạt động: trả lời câu hỏi “làm gì?”.", "Từ chỉ đặc điểm: trả lời câu hỏi “thế nào?”."], ["ba-gio-tu"], ["Phân loại từ trong câu “Bé ôm con mèo trắng.”", ["Sự vật: bé, con mèo", "Hoạt động: ôm", "Đặc điểm: trắng"], "3 giỏ đều có từ"]],
    ["Câu giới thiệu", ["Thường có từ “là”: Mẹ em là bác sĩ.", "Trả lời câu hỏi: Ai là gì?"], ["so-sanh", "Mẹ em", "là", "bác sĩ"]],
    ["Câu nêu hoạt động, câu nêu đặc điểm", ["Các bạn tắm biển. (làm gì?)", "Bầu trời trong xanh. (thế nào?)"], null, ["Câu “Chú mèo đang rửa mặt.” thuộc loại nào?", ["Hỏi: Chú mèo làm gì?", "Trả lời: đang rửa mặt"], "Câu nêu hoạt động"]],
    ["Đọc hiểu hai lượt", ["Lượt 1: đọc cả bài để biết ai, ở đâu, chuyện gì.", "Lượt 2: đọc câu hỏi, tìm từ khóa rồi dò lại trong bài."], ["bac-thang", "Đọc lướt", "Từ khóa", "Trả lời"]]
  ], [["Xếp “vui vẻ” vào từ chỉ hoạt động", "“Vui vẻ” trả lời câu hỏi thế nào nên là từ chỉ đặc điểm"], ["Trả lời theo ý mình đoán", "Phải tìm được câu trong bài làm bằng chứng"]], [["“Cầu vồng” là từ chỉ gì?", "Sự vật (hiện tượng thiên nhiên)"], ["Đặt một câu giới thiệu về em.", "Ví dụ: Em là học sinh lớp 3."], ["Tìm 2 từ chỉ đặc điểm của mùa hè.", "Ví dụ: nóng nực, rực rỡ"]]);

  B("v-school", "Cùng một ý “đẹp”, em có thể kể, hỏi, khen hoặc nhờ. Mỗi cách là một kiểu câu!", "Tiếng Việt 3 tập 1, tuần 5 đến 8", [
    ["Bốn kiểu câu", ["Câu kể: kể, tả, giới thiệu, kết thúc bằng dấu chấm.", "Câu hỏi: hỏi điều chưa biết, kết thúc bằng dấu chấm hỏi.", "Câu cảm: bộc lộ cảm xúc, có từ “ôi, quá, lắm”, kết thúc bằng dấu chấm than.", "Câu khiến: yêu cầu, đề nghị, có từ “hãy, đừng, nhé”, kết thúc bằng dấu chấm than hoặc dấu chấm."], ["bon-cau"]],
    ["Dấu kết thúc câu", ["Đọc to câu lên: xuống giọng là dấu chấm, lên giọng để hỏi là dấu chấm hỏi, đọc đầy cảm xúc là dấu chấm than."], ["dau-cau", ".|chấm", "?|chấm hỏi", "!|chấm than"]],
    ["Dấu phẩy", ["Dấu phẩy ngăn cách các từ cùng loại đứng cạnh nhau: sách, vở và bút.", "Dấu phẩy cũng tách phần chỉ thời gian ở đầu câu: Sáng nay, em đi học."], ["dau-cau", ",|phẩy"]],
    ["Từ ngữ về nhà trường", ["Người: thầy cô, bạn bè, bác bảo vệ.", "Nơi chốn: lớp học, thư viện, sân trường.", "Việc: học bài, phát biểu, xếp hàng."], ["bac-thang", "Người", "Nơi chốn", "Việc làm"]]
  ], [["“Bạn làm bài chưa.” (dấu chấm)", "Đây là câu hỏi nên dùng dấu chấm hỏi"], ["Đặt dấu phẩy trước chữ “và”", "Đã có “và” thì thường không cần dấu phẩy"]], [["“Hãy giữ trật tự!” là kiểu câu gì?", "Câu khiến"], ["Đổi “Lớp học sạch.” thành câu cảm.", "Lớp học sạch quá!"], ["Đổi thành câu hỏi.", "Lớp học có sạch không?"]]);

  B("v-family", "“Mắt em bé tròn như hai hòn bi ve.” Chỉ thêm hình ảnh so sánh, câu văn đã sinh động hẳn lên.", "Tiếng Việt 3 tập 1, tuần 10 đến 13", [
    ["Phép so sánh", ["So sánh là đặt hai sự vật có điểm giống nhau cạnh nhau.", "Từ so sánh hay gặp: như, là, tựa, giống như."], ["so-sanh", "Tóc bà", "như", "cước", "màu trắng"], ["Tìm hình ảnh so sánh: “Tiếng ru êm như dòng suối.”", ["Sự vật 1: tiếng ru", "Sự vật 2: dòng suối", "Giống nhau: êm"], "tiếng ru – dòng suối"]],
    ["Dấu hai chấm", ["Báo hiệu phần liệt kê: Vườn có nhiều cây: cam, bưởi, ổi.", "Báo hiệu lời nói của nhân vật."], ["dau-cau", ":|hai chấm"]],
    ["Từ chỉ người thân", ["Bên nội: ông nội, bà nội, bác, chú, cô.", "Bên ngoại: ông ngoại, bà ngoại, bác, cậu, dì.", "Cách gọi có thể khác nhau tùy vùng miền."], ["bac-thang", "Ông bà", "Bố mẹ", "Anh chị em"]],
    ["Từ trái nghĩa", ["Hai từ có nghĩa ngược nhau: hiền – dữ, chăm – lười, ấm – lạnh."], ["cap-tu", "chăm chỉ", "↔", "lười biếng"]]
  ], [["Câu có “như” nào cũng là so sánh hình ảnh", "Phải có hai sự vật được đặt cạnh nhau"], ["So sánh hai thứ chẳng giống nhau", "Hãy tìm điểm giống: hình dáng, màu sắc, âm thanh, hoạt động"]], [["Điền tiếp: “Má bé hồng như …”", "Ví dụ: quả đào chín"], ["Từ trái nghĩa với “già”?", "trẻ"], ["Đặt câu có dấu hai chấm để kể 3 món em thích.", "Ví dụ: Em thích ba món: phở, chả giò và canh chua."]]);

  B("v-community", "Từ sáng đến tối, biết bao người làm việc để phố em sạch, để em có cơm ngon, sách mới.", "Tiếng Việt 3 tập 1, tuần 14 đến 17", [
    ["Từ ngữ về nghề nghiệp", ["Từ chỉ người: bác sĩ, nông dân, công nhân, thợ may.", "Từ chỉ việc: khám bệnh, cấy lúa, xây nhà, may áo."], ["bac-thang", "Ai?", "Làm gì?", "Ở đâu?"]],
    ["Viết hoa tên người", ["Viết hoa chữ cái đầu của tất cả các tiếng trong tên: Võ Thị Sáu, Nguyễn Văn An."], ["chu-hoa", "Võ", "Thị", "Sáu"]],
    ["Câu hỏi: Ở đâu? Khi nào?", ["“Trên cánh đồng” trả lời câu hỏi Ở đâu?", "“Từ sáng sớm” trả lời câu hỏi Khi nào?"], null, ["Đặt câu hỏi cho phần “trong bệnh viện” ở câu “Cô y tá làm việc trong bệnh viện.”", ["“Trong bệnh viện” chỉ nơi chốn", "Dùng từ để hỏi: ở đâu"], "Cô y tá làm việc ở đâu?"]],
    ["Lời đề nghị lịch sự", ["Có lời gọi: Bác ơi, Cô ơi.", "Có từ lễ phép: ạ, với ạ, giúp cháu nhé.", "Nhớ nói lời cảm ơn."], ["bac-thang", "Lời gọi", "Điều nhờ", "Cảm ơn"]]
  ], [["Viết “Nguyễn thị Hoa”", "Cả ba tiếng đều viết hoa: Nguyễn Thị Hoa"], ["Nhờ người lớn mà nói trống không", "Thêm lời gọi và từ “ạ”"]], [["Nghề nào làm ra lúa gạo?", "Nông dân"], ["Viết đúng tên cô giáo của em.", "Mỗi tiếng đều viết hoa chữ cái đầu"], ["“Mỗi buổi tối” trả lời câu hỏi gì?", "Khi nào?"]]);

  B("v-nature", "Đứng yên một phút, em nghe được gì? Lá xào xạc, suối róc rách, chim ríu rít…", "Tiếng Việt 3 tập 2, tuần 19 đến 22", [
    ["Từ gợi âm thanh, hình ảnh", ["Âm thanh: róc rách, vi vu, lộp độp, ríu rít.", "Hình ảnh: long lanh, mênh mông, rực rỡ."], ["bac-thang", "Nghe", "Nhìn", "Ngửi", "Chạm"]],
    ["Từ cùng nghĩa", ["Bao la, mênh mông, bát ngát đều chỉ sự rộng lớn.", "Dùng từ cùng nghĩa để câu văn không bị lặp."], ["cap-tu", "bao la", "=", "mênh mông"]],
    ["So sánh khi tả cảnh", ["Tìm vật quen thuộc có hình dáng, màu sắc giống cảnh em tả."], ["trang-thuyen"], ["Tả mặt trời bằng một câu so sánh", ["Mặt trời: tròn, đỏ rực", "Vật giống: quả cầu lửa"], "Mặt trời đỏ rực như quả cầu lửa."]],
    ["Câu cảm, câu khiến", ["Câu cảm: Ôi, cầu vồng đẹp quá!", "Câu khiến: Bạn hãy nhìn kìa!"], ["bon-cau"]]
  ], [["Dùng “róc rách” để tả gió", "Gió thì vi vu, xào xạc; suối mới róc rách"], ["Tả cảnh mà chỉ viết “đẹp, rất đẹp”", "Nói rõ đẹp thế nào: màu gì, hình gì, giống gì"]], [["Từ cùng nghĩa với “lấp lánh”?", "long lanh"], ["Tiếng mưa trên mái tôn?", "lộp độp"], ["Đổi “Hoa nở.” thành câu cảm.", "Hoa nở đẹp quá!"]]);

  B("v-life-lessons", "Muốn biết ai đang nói trong truyện, hãy tìm dấu hai chấm, dấu gạch ngang và dấu ngoặc kép.", "Tiếng Việt 3 tập 2, tuần 23 đến 26", [
    ["Dấu gạch ngang", ["Đứng ở đầu dòng, đánh dấu chỗ bắt đầu lời nói của nhân vật trong đoạn hội thoại."], ["dau-cau", "–|gạch ngang", ":|hai chấm"]],
    ["Dấu ngoặc kép", ["Đánh dấu lời nói trực tiếp của nhân vật.", "Đánh dấu tên truyện, tên bài hát: “Sự tích Hồ Gươm”."], ["dau-cau", "“ ”|ngoặc kép"], ["Viết lại lời Nam: Mình cùng vẽ lại nhé!", ["Viết Nam nói, thêm dấu hai chấm", "Đặt lời nói trong ngoặc kép"], "Nam nói: “Mình cùng vẽ lại nhé!”"]],
    ["Trình tự câu chuyện", ["Đầu tiên, sau đó, tiếp theo, cuối cùng.", "Dùng các từ này để kể rõ việc nào trước, việc nào sau."], ["bac-thang", "Đầu tiên", "Sau đó", "Cuối cùng"]],
    ["Rút ra bài học", ["Hỏi: Nhân vật làm gì đúng, làm gì sai?", "Hỏi: Nếu là em, em sẽ làm thế nào?"], ["cap-tu", "Việc làm", "→", "Bài học"]]
  ], [["Quên đóng ngoặc kép", "Ngoặc kép luôn đi thành đôi"], ["Kể lộn thứ tự", "Đánh số 1, 2, 3 trước khi viết"]], [["Dấu nào thường đứng trước lời nói trong ngoặc kép?", "Dấu hai chấm"], ["Từ nào mở đầu việc cuối cùng?", "Cuối cùng"], ["Từ cùng nghĩa với “trung thực”?", "thật thà"]]);

  B("v-country", "Tên của núi, của sông, của người anh hùng đều viết hoa để tỏ lòng trân trọng.", "Tiếng Việt 3 tập 2, tuần 28 đến 31", [
    ["Viết hoa tên địa lí", ["Viết hoa chữ cái đầu của mỗi tiếng trong tên riêng: Hà Nội, Sa Pa, Cần Thơ.", "Chữ “sông, núi, thành phố” đứng trước không viết hoa: sông Hương."], ["chu-hoa", "Hà Nội", "sông Hương"], ["Sửa câu: “Sông hương chảy qua thành phố huế.”", ["Tên riêng: Hương, Huế", "Chữ Sông đứng đầu câu nên viết hoa"], "Sông Hương chảy qua thành phố Huế."]],
    ["Từ ngữ về đất nước, lễ hội", ["Đất nước: Tổ quốc, non sông, quê hương.", "Lễ hội: rước kiệu, đua thuyền, kéo co, hát quan họ."], ["bac-thang", "Tên lễ hội", "Hoạt động", "Cảm xúc"]],
    ["Câu hỏi: Để làm gì? Bằng gì?", ["“Để tỏ lòng biết ơn” trả lời câu hỏi Để làm gì?", "“Bằng gỗ lim” trả lời câu hỏi Bằng gì?"], null, ["Đặt câu hỏi cho phần “bằng đồng” ở câu “Trống được đúc bằng đồng.”", ["“Bằng đồng” chỉ chất liệu"], "Trống được đúc bằng gì?"]],
    ["Đọc truyện lịch sử", ["Tìm nhân vật, thời gian, địa điểm.", "Nhớ sự việc chính và lòng yêu nước của nhân vật."], ["bac-thang", "Ai?", "Khi nào?", "Làm gì?"]]
  ], [["Viết “hà nội”, “Hà nội”", "Viết hoa cả hai tiếng: Hà Nội"], ["Viết “Sông Hương” ở giữa câu", "Giữa câu viết: sông Hương"]], [["Viết đúng: vịnh hạ long", "vịnh Hạ Long"], ["Từ gần nghĩa với “đất nước”?", "Tổ quốc, non sông"], ["Ai cưỡi ngựa sắt đánh giặc Ân?", "Thánh Gióng"]]);

  B("v-earth", "Trái Đất như ngôi nhà chung. Nhà mình, mình phải dọn, phải giữ!", "Tiếng Việt 3 tập 2, tuần 32 đến 34", [
    ["Từ ngữ về môi trường", ["Việc nên làm: trồng cây, phân loại rác, tiết kiệm nước.", "Việc không nên làm: xả rác, bẻ cành, lãng phí điện."], ["cap-tu", "trong lành", "↔", "ô nhiễm"]],
    ["Viết tên nước ngoài", ["Tên phiên âm: viết hoa chữ cái đầu mỗi bộ phận, giữa các tiếng có gạch nối: Lu-i Pa-xtơ."], ["chu-hoa", "Lu-i", "Pa-xtơ"]],
    ["Viết hướng dẫn theo bước", ["Mỗi bước một việc, bắt đầu bằng từ chỉ hoạt động: gom, rửa, cắt, dán."], ["bac-thang", "Chuẩn bị", "Làm", "Kiểm tra"], ["Viết 3 bước làm chậu cây từ chai nhựa", ["Rửa sạch chai", "Nhờ người lớn cắt đôi chai", "Cho đất và cây vào"], "Đủ 3 bước, đúng thứ tự"]],
    ["Ôn lại các dấu câu", ["Dấu chấm, chấm hỏi, chấm than: kết thúc câu.", "Dấu phẩy: ngăn cách các từ cùng loại.", "Dấu hai chấm, gạch ngang, ngoặc kép: báo hiệu và đánh dấu lời nói."], ["dau-cau", ".|chấm", ",|phẩy", ":|hai chấm", "“ ”|ngoặc kép"]]
  ], [["Viết “Pa Xtơ”", "Viết: Pa-xtơ, chỉ hoa chữ đầu, có gạch nối"], ["Viết hướng dẫn thành một câu thật dài", "Tách mỗi bước thành một câu ngắn"]], [["Từ trái nghĩa với “ô nhiễm”?", "trong lành"], ["Việc nào nên làm với pin cũ?", "Bỏ vào thùng thu gom riêng"], ["Đặt một câu khiến để bảo vệ cây.", "Ví dụ: Đừng bẻ cành cây nhé!"]]);

  window.BAI_HOC = BAI;
})();
