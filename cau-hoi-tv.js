// Bài tập Tiếng Việt bổ sung, tự soạn theo mạch kiến thức SGK Tiếng Việt 3 (Kết nối tri thức): đọc hiểu, luyện từ và câu, sắp xếp câu, ghép đôi.
(() => {
  "use strict";
  const courses = window.GRADE3_COURSES;
  if (!courses) return;
  const kho = {}; let mod = "", dem = 0;
  const vao = q => (kho[mod] = kho[mod] || []).push({ id: `${mod}-b${dem++}`, level: "Luyện tập", context: "", hint: "Đọc kĩ câu hỏi rồi loại dần đáp án chưa đúng.", ...q });
  const bat = id => { mod = id; dem = 0; };
  // Đọc hiểu: đoạn văn dùng chung cho các câu
  const D = (doan, ds) => ds.forEach(([prompt, dung, s1, s2, s3, explanation]) => vao({ prompt, context: doan, options: [dung, s1, s2, s3], answer: 0, hint: "Tìm câu trong đoạn có chứa từ ngữ của câu hỏi.", explanation }));
  const C = (prompt, dung, sai, hint, explanation, them = {}) => vao({ prompt, options: [dung, ...sai], answer: 0, hint, explanation, ...them });
  const X = (cau, prompt = "Sắp xếp các từ ngữ thành câu đúng.") => { const manh = cau.split(" / "); vao({ kieu: "xep", prompt, manh, options: [manh.join(" ")], answer: 0, noi: " ", hint: "Từ viết hoa đứng đầu câu. Từ có dấu câu đứng cuối câu.", explanation: `Câu đúng: ${manh.join(" ")}` }); };
  const G = (prompt, cap, hint, explanation) => vao({ kieu: "noi", prompt, cap, options: [cap.map(c => c.join(" ↔ ")).join("; ")], answer: 0, hint, explanation });

  /* ===== 1. Những trải nghiệm thú vị ===== */
  bat("v-experiences");
  D("Kì nghỉ hè, Ngân về quê thăm ông bà. Lần đầu tiên, em được theo ông ra đồng thả diều. Gió thổi vù vù. Con diều giấy hình bươm bướm bay lên cao, cái đuôi vẫy vẫy như đang chào Ngân. Em nắm chặt cuộn dây, vừa chạy vừa cười. Tối về, Ngân thủ thỉ với bà: “Mai cháu lại đi thả diều với ông nhé!”.", [
    ["Ngân về quê vào dịp nào?", "Kì nghỉ hè", "Tết Nguyên đán", "Cuối tuần", "Ngày khai trường", "Câu đầu tiên cho biết Ngân về quê vào kì nghỉ hè."],
    ["Lần đầu tiên Ngân được làm việc gì?", "Theo ông ra đồng thả diều", "Đi tắm biển", "Hái quả với bà", "Đi câu cá", "Câu thứ hai: lần đầu tiên em được theo ông ra đồng thả diều."],
    ["Con diều có hình gì?", "Hình bươm bướm", "Hình con cá", "Hình ngôi sao", "Hình con chim", "Đoạn văn tả con diều giấy hình bươm bướm."],
    ["Lời Ngân nói với bà cho thấy điều gì?", "Ngân rất thích thả diều cùng ông", "Ngân muốn về thành phố ngay", "Ngân bị mệt", "Ngân sợ gió to", "Ngân xin mai lại đi thả diều nên em rất thích."]
  ]);
  D("Chủ nhật, Minh vào bếp cùng mẹ làm bánh trôi. Mẹ nhào bột, còn Minh nặn những viên bột tròn và đặt vào giữa một viên đường nhỏ. Lúc đầu, bánh của Minh méo mó. Mẹ bảo: “Con xoay nhẹ hai lòng bàn tay nhé!”. Minh làm theo, viên bánh tròn dần. Khi bánh nổi lên mặt nước, cả nhà cùng reo vui.", [
    ["Minh và mẹ làm món gì?", "Bánh trôi", "Bánh rán", "Bánh chưng", "Bánh mì", "Câu đầu tiên nêu rõ hai mẹ con làm bánh trôi."],
    ["Lúc đầu, bánh của Minh như thế nào?", "Méo mó", "Tròn xoe", "To bằng cái bát", "Bị cháy", "Đoạn văn viết: lúc đầu, bánh của Minh méo mó."],
    ["Nhờ đâu viên bánh của Minh tròn dần?", "Minh xoay nhẹ hai lòng bàn tay như mẹ dặn", "Mẹ nặn hộ Minh", "Minh dùng khuôn", "Minh thêm nhiều đường", "Minh làm theo lời mẹ: xoay nhẹ hai lòng bàn tay."],
    ["Dấu hiệu nào cho biết bánh đã chín?", "Bánh nổi lên mặt nước", "Bánh đổi màu đỏ", "Bánh chìm xuống đáy", "Nước cạn hết", "Khi bánh nổi lên mặt nước, cả nhà reo vui."]
  ]);
  C("Trong câu “Bà nội trồng nhiều hoa hồng.”, từ nào chỉ hoạt động?", "trồng", ["bà nội", "nhiều", "hoa hồng"], "Tìm từ trả lời cho câu hỏi “làm gì?”.", "“Trồng” là việc bà nội làm.", { fig: ["ba-gio-tu"] });
  C("Dòng nào chỉ gồm các từ chỉ sự vật?", "bút chì, đám mây, bác sĩ", ["chạy, đám mây, đọc", "xanh, đỏ, bút chì", "vui vẻ, bác sĩ, hát"], "Sự vật là người, đồ vật, con vật, cây cối, hiện tượng.", "Bút chì (đồ vật), đám mây (hiện tượng), bác sĩ (người).", { fig: ["ba-gio-tu"] });
  C("Dòng nào chỉ gồm các từ chỉ đặc điểm?", "tròn xoe, xanh biếc, hiền lành", ["tròn xoe, quả bóng, xanh biếc", "hiền lành, nói, cười", "quả bóng, dòng sông, em bé"], "Đặc điểm là hình dáng, màu sắc, tính nết.", "Tròn xoe (hình dáng), xanh biếc (màu sắc), hiền lành (tính nết).", { fig: ["ba-gio-tu"] });
  C("Câu “Chú mèo đang rửa mặt.” là kiểu câu nào?", "Câu nêu hoạt động", ["Câu giới thiệu", "Câu nêu đặc điểm"], "Chú mèo làm gì, là gì hay thế nào?", "Câu cho biết chú mèo làm gì nên là câu nêu hoạt động.");
  C("Câu nào là câu giới thiệu?", "Mẹ em là bác sĩ.", ["Mẹ em rất hiền.", "Mẹ em đang nấu cơm.", "Mẹ em cười tươi quá!"], "Câu giới thiệu thường có từ “là”.", "“Mẹ em là bác sĩ.” giới thiệu nghề của mẹ.");
  C("Câu nào là câu nêu đặc điểm?", "Bầu trời mùa hè trong xanh.", ["Em là học sinh lớp 3.", "Các bạn tắm biển.", "Ông kể chuyện cổ tích."], "Tìm câu trả lời cho câu hỏi “thế nào?”.", "“Trong xanh” tả đặc điểm của bầu trời.");
  C("Từ nào không cùng nhóm với các từ còn lại?", "bơi lội", ["bãi biển", "sóng", "cát"], "Ba từ chỉ sự vật, một từ chỉ hoạt động.", "Bơi lội là hoạt động; bãi biển, sóng, cát là sự vật.");
  X("Em bé / đang / tập đi / trong sân.");
  X("Chúng em / nhặt vỏ sò / trên bãi biển.");
  X("Ông / dạy em / cách làm / diều giấy.");
  G("Ghép mỗi từ với nhóm của nó.", [["cô giáo", "Từ chỉ người"], ["nhảy dây", "Từ chỉ hoạt động"], ["trắng tinh", "Từ chỉ đặc điểm"], ["cơn mưa", "Từ chỉ hiện tượng thiên nhiên"]], "Hỏi: Ai? Làm gì? Thế nào?", "Mỗi từ trả lời cho một câu hỏi khác nhau.");
  G("Ghép hai phần để được câu đúng.", [["Con diều giấy", "bay lượn trên trời."], ["Dòng sông quê em", "uốn quanh làng."], ["Bố em", "là thợ mộc."], ["Quả dưa hấu", "ngọt lịm."]], "Đọc thử cả câu xem có hợp nghĩa không.", "Câu đúng phải có nghĩa trọn vẹn.");

  /* ===== 2. Cổng trường rộng mở ===== */
  bat("v-school");
  D("Sáng thứ Hai, cả trường tập trung dưới sân. Trống đánh ba hồi, lá cờ đỏ được kéo lên trong tiếng quốc ca vang vang. Cô hiệu trưởng khen lớp 3A đã quyên góp được nhiều sách tặng các bạn vùng cao nhất trường. Cả lớp ngồi thẳng lưng, mắt ai cũng sáng lên. Chi ghé tai Hà: “Tuần sau mình mang thêm hai quyển nữa nhé!”.", [
    ["Buổi tập trung diễn ra vào lúc nào?", "Sáng thứ Hai", "Chiều thứ Hai", "Sáng chủ nhật", "Chiều thứ Sáu", "Câu đầu tiên nêu: sáng thứ Hai."],
    ["Lớp 3A được khen vì việc gì?", "Quyên góp được nhiều sách nhất trường", "Hát quốc ca to nhất", "Đến trường sớm nhất", "Trồng nhiều cây nhất", "Cô hiệu trưởng khen lớp 3A quyên góp nhiều sách nhất."],
    ["Chi tiết nào cho thấy cả lớp rất vui và tự hào?", "Ngồi thẳng lưng, mắt ai cũng sáng lên", "Trống đánh ba hồi", "Lá cờ được kéo lên", "Cô hiệu trưởng đứng trên bục", "Ngồi thẳng lưng, mắt sáng lên là dáng vẻ của người vui và tự hào."],
    ["Theo em, Chi là người bạn thế nào?", "Biết quan tâm, muốn giúp các bạn vùng cao", "Hay nói chuyện riêng", "Không thích đọc sách", "Hay quên", "Chi rủ bạn mang thêm sách để tặng."]
  ]);
  D("Thư viện trường em nằm cuối dãy nhà hai tầng. Bên trong có những giá sách cao, xếp theo màu: màu vàng là truyện cổ tích, màu xanh là sách khoa học, màu hồng là thơ. Muốn mượn sách, em ghi tên vào sổ và nhớ trả sau một tuần. Trong thư viện, chúng em đi nhẹ, nói khẽ để không làm phiền người khác.", [
    ["Sách khoa học được xếp ở giá màu gì?", "Màu xanh", "Màu vàng", "Màu hồng", "Màu trắng", "Đoạn văn viết: màu xanh là sách khoa học."],
    ["Muốn mượn sách, em phải làm gì?", "Ghi tên vào sổ", "Trả tiền", "Mang sách khác đến đổi", "Xin phép cô hiệu trưởng", "Muốn mượn sách, em ghi tên vào sổ."],
    ["Vì sao cần đi nhẹ, nói khẽ trong thư viện?", "Để không làm phiền người khác", "Vì sàn nhà trơn", "Vì thư viện rất tối", "Để sách không rơi", "Câu cuối nêu rõ lí do."],
    ["Dấu hai chấm trong đoạn văn dùng để làm gì?", "Báo hiệu phần giải thích, liệt kê", "Kết thúc câu hỏi", "Báo hiệu lời nói của nhân vật", "Ngăn cách tên người", "Sau dấu hai chấm là phần giải thích từng màu giá sách."]
  ]);
  C("Câu nào là câu hỏi?", "Bạn đã làm xong bài tập chưa?", ["Bạn làm bài tập thật nhanh.", "Bạn hãy làm bài tập đi!", "Bạn làm bài giỏi quá!"], "Câu hỏi kết thúc bằng dấu chấm hỏi.", "Câu có “đã … chưa” và dấu chấm hỏi.", { fig: ["bon-cau"] });
  C("Cuối câu “Hôm nay lớp em có bạn mới” cần đặt dấu gì?", "Dấu chấm", ["Dấu chấm hỏi", "Dấu phẩy", "Dấu hai chấm"], "Câu này kể lại một việc.", "Câu kể kết thúc bằng dấu chấm.", { fig: ["dau-cau", ".|chấm", "?|chấm hỏi", "!|chấm than"] });
  C("Cuối câu “Sân trường mình đẹp quá” nên đặt dấu gì?", "Dấu chấm than", ["Dấu chấm hỏi", "Dấu phẩy", "Dấu hai chấm"], "Câu này bộc lộ cảm xúc.", "Từ “quá” cho thấy cảm xúc khen ngợi, dùng dấu chấm than.", { fig: ["dau-cau", ".|chấm", "?|chấm hỏi", "!|chấm than"] });
  C("Nhóm từ nào chỉ đồ dùng học tập?", "thước kẻ, cục tẩy, bảng con", ["bảng con, sân trường, trống", "thước kẻ, cô giáo, bút", "lớp học, thư viện, vở"], "Đồ dùng học tập là vật em mang theo để học.", "Thước kẻ, cục tẩy, bảng con đều dùng khi học.");
  C("Từ nào chỉ người làm việc trong trường học?", "thầy hiệu trưởng", ["bác nông dân", "chú phi công", "cô bán hàng"], "Ai làm việc hằng ngày ở trường em?", "Thầy hiệu trưởng làm việc ở trường.");
  C("Đặt dấu phẩy ở đâu cho đúng: “Trong cặp em có sách vở và bút.”?", "Trong cặp em có sách, vở và bút.", ["Trong cặp, em có, sách vở và bút.", "Trong cặp em, có sách vở và bút.", "Trong cặp em có sách vở, và bút."], "Dấu phẩy ngăn cách các từ cùng loại đứng cạnh nhau.", "Sách, vở và bút là ba đồ vật cùng loại.");
  C("Câu nào hỏi đúng cho phần in hoa: “Lớp em học Mĩ thuật VÀO CHIỀU THỨ BA.”?", "Lớp em học Mĩ thuật khi nào?", ["Lớp em học Mĩ thuật ở đâu?", "Ai học Mĩ thuật?", "Lớp em học Mĩ thuật để làm gì?"], "“Chiều thứ Ba” chỉ thời gian.", "Hỏi về thời gian dùng “khi nào”.");
  X("Giờ ra chơi, / chúng em / chơi nhảy dây / dưới bóng cây.");
  X("Bạn / có thích / đọc truyện cổ tích / không?");
  X("Cô giáo / dạy chúng em / hát bài hát mới.");
  G("Ghép câu với kiểu câu.", [["Bạn tên là gì?", "Câu hỏi"], ["Em học lớp 3B.", "Câu kể"], ["Ôi, bức tranh đẹp quá!", "Câu cảm"], ["Các em hãy mở sách ra!", "Câu khiến"]], "Nhìn dấu câu và các từ: hãy, quá, gì.", "Hỏi điều chưa biết; kể việc; bộc lộ cảm xúc; yêu cầu, đề nghị.");
  G("Ghép nơi ở trường với việc em làm ở đó.", [["Thư viện", "đọc sách"], ["Sân trường", "chơi nhảy dây"], ["Phòng y tế", "khám sức khỏe"], ["Vườn trường", "tưới rau"]], "Nhớ lại em hay làm gì ở mỗi nơi.", "Mỗi nơi trong trường có một công dụng.");

  /* ===== 3. Mái nhà yêu thương ===== */
  bat("v-family");
  D("Mỗi tối, sau bữa cơm, bà lại ngồi bên cửa sổ khâu áo. Đôi tay bà nhăn nheo nhưng mũi khâu đều tăm tắp. Berry ngồi cạnh, xâu kim giúp bà. Bà cười, đôi mắt nheo lại như hai vầng trăng khuyết. Bà bảo: “Có mắt sáng của cháu, bà khâu nhanh hơn hẳn!”. Berry ước ngày nào cũng được ngồi bên bà như thế.", [
    ["Mỗi tối bà làm gì?", "Khâu áo bên cửa sổ", "Đọc báo", "Xem ti vi", "Nấu cơm", "Câu đầu tiên cho biết bà ngồi khâu áo."],
    ["Berry giúp bà việc gì?", "Xâu kim", "Gấp áo", "Cắt vải", "Rót nước", "Berry ngồi cạnh, xâu kim giúp bà."],
    ["Đôi mắt bà khi cười được so sánh với gì?", "Hai vầng trăng khuyết", "Hai vì sao", "Hai hạt nhãn", "Hai giọt nước", "Tìm từ “như” trong đoạn: như hai vầng trăng khuyết."],
    ["Đoạn văn cho em thấy tình cảm gì?", "Tình cảm yêu thương giữa bà và cháu", "Nỗi buồn khi xa bà", "Sự lo lắng của bà", "Niềm vui được đi chơi", "Hai bà cháu quấn quýt, giúp đỡ nhau."]
  ]);
  D("Bố của Cherry là lính cứu hỏa nên hay vắng nhà. Sinh nhật Cherry, bố chưa kịp về. Em hơi buồn, nhưng rồi thấy một tờ giấy nhỏ dán trên cửa tủ lạnh: “Bố đang giúp một gia đình bạn nhỏ khác. Bố thương con nhiều lắm!”. Cherry cất tờ giấy vào hộp quý. Em cắt sẵn cho bố miếng bánh to nhất.", [
    ["Bố của Cherry làm nghề gì?", "Lính cứu hỏa", "Bác sĩ", "Công an", "Thợ làm bánh", "Câu đầu tiên nêu nghề của bố."],
    ["Vì sao bố chưa về dự sinh nhật Cherry?", "Vì bố đang giúp một gia đình khác", "Vì bố quên mất", "Vì bố bị ốm", "Vì bố đi du lịch", "Lời nhắn của bố nêu rõ lí do."],
    ["Việc Cherry cất tờ giấy vào hộp quý cho thấy điều gì?", "Em trân trọng tình cảm của bố", "Em giận bố", "Em thích sưu tầm giấy", "Em sợ mẹ thấy", "Em coi lời nhắn của bố là món quà quý."],
    ["Câu nào nói về việc Cherry quan tâm đến bố?", "Em cắt sẵn cho bố miếng bánh to nhất.", "Em hơi buồn.", "Bố hay vắng nhà.", "Bố chưa kịp về.", "Để dành miếng bánh to nhất là quan tâm bố."]
  ]);
  C("Câu nào có hình ảnh so sánh?", "Mái tóc bà trắng như cước.", ["Mái tóc bà bạc trắng.", "Bà chải tóc bên hiên.", "Bà em tóc rất dài."], "Tìm từ so sánh: như, tựa, giống như, là.", "Mái tóc bà được so sánh với cước, giống nhau ở màu trắng.", { fig: ["so-sanh", "Tóc bà", "như", "cước", "màu trắng"] });
  C("Trong câu “Mẹ là ngọn gió mát của con.”, từ nào là từ so sánh?", "là", ["của", "mát", "con"], "Từ nào nối “mẹ” với “ngọn gió”?", "Từ “là” nối hai sự vật được so sánh.");
  C("Điền từ thích hợp: “Hai chị em giống nhau như hai ___.”", "giọt nước", ["ngọn núi", "cây bút", "đám mây"], "Nhớ câu nói quen thuộc khi hai người rất giống nhau.", "Người ta nói: giống nhau như hai giọt nước.");
  C("Dấu hai chấm trong câu “Vườn nhà em có nhiều cây: cam, bưởi, ổi.” dùng để làm gì?", "Báo hiệu phần liệt kê", ["Báo hiệu lời nói", "Kết thúc câu", "Thể hiện cảm xúc"], "Sau dấu hai chấm là gì?", "Sau dấu hai chấm kể ra các loại cây.", { fig: ["dau-cau", ":|hai chấm"] });
  C("Nhóm từ nào chỉ người thân bên bố (cách gọi miền Bắc)?", "ông nội, chú, cô", ["ông ngoại, cậu, dì", "bà ngoại, dì, mợ", "cậu, mợ, dì"], "Bên bố gọi là bên nội.", "Ông nội, chú, cô thuộc bên nội.");
  C("Câu nào là câu khiến?", "Con mặc thêm áo ấm nhé!", ["Con đã mặc áo ấm.", "Con mặc áo ấm chưa?", "Áo ấm của con đẹp quá!"], "Câu khiến nêu yêu cầu, đề nghị, khuyên nhủ.", "Mẹ khuyên con mặc thêm áo, có từ “nhé”.");
  C("Từ nào trái nghĩa với “ấm áp”?", "lạnh lẽo", ["nóng nực", "ấm cúng", "êm đềm"], "Tìm từ có nghĩa ngược lại.", "Ấm áp trái nghĩa với lạnh lẽo.");
  X("Chiều nào / em cũng / tưới cây / giúp ông.");
  X("Con / hãy giữ gìn / đồ chơi / cẩn thận nhé!");
  X("Tiếng ru / của mẹ / êm như / dòng suối.");
  G("Ghép để được hình ảnh so sánh đẹp.", [["Mắt bé tròn", "như hai hòn bi ve"], ["Má em hồng", "như quả đào chín"], ["Tiếng mẹ ru êm", "như làn gió nhẹ"], ["Bàn tay bố chắc", "như gọng kìm"]], "Tìm điểm giống nhau: hình dáng, màu sắc, âm thanh, sự chắc khỏe.", "Hai sự vật được so sánh phải có một điểm giống nhau.");
  G("Ghép từ với từ trái nghĩa.", [["hiền", "dữ"], ["chăm chỉ", "lười biếng"], ["vui", "buồn"], ["già", "trẻ"]], "Trái nghĩa là có nghĩa ngược nhau.", "Hiền và dữ, chăm chỉ và lười biếng, vui và buồn, già và trẻ.");

  /* ===== 4. Cộng đồng gắn bó ===== */
  bat("v-community");
  D("Đầu ngõ nhà An có bác Tư sửa xe. Bác không nói nhiều nhưng ai nhờ cũng giúp. Hôm ấy trời mưa to, xe đạp của An tuột xích. Bác Tư kéo xe vào mái hiên, lắp lại xích rồi lau khô yên xe cho An. An rút tiền trả, bác xua tay: “Cháu về kẻo mẹ mong. Tiền để dành mua sách!”. Từ đó, đi học về, An thường vẫy tay chào bác.", [
    ["Bác Tư làm nghề gì?", "Sửa xe", "Bán sách", "Lái xe", "Bảo vệ", "Câu đầu tiên: bác Tư sửa xe."],
    ["Xe của An bị hỏng gì?", "Tuột xích", "Thủng lốp", "Gãy phanh", "Mất chuông", "Xe đạp của An tuột xích."],
    ["Vì sao bác Tư không nhận tiền?", "Bác muốn giúp An và bảo để tiền mua sách", "Bác chưa sửa xong", "An không đủ tiền", "Bác là chú của An", "Bác xua tay, bảo An để dành tiền mua sách."],
    ["Từ nào tả đúng tính cách bác Tư?", "Tốt bụng", "Nóng tính", "Tham lam", "Lười biếng", "Bác giúp mọi người mà không đòi hỏi."]
  ]);
  D("Phố em có một tủ sách nhỏ làm từ chiếc tủ lạnh cũ. Ai có sách không dùng nữa thì đặt vào, ai cần thì lấy về đọc rồi trả lại. Cô Hoa bán nước nhận việc lau tủ mỗi sáng. Các anh chị sinh viên thì dán lại những quyển bị rách. Chiếc tủ lạnh cũ giờ không còn giữ thức ăn mà giữ những câu chuyện.", [
    ["Tủ sách được làm từ vật gì?", "Chiếc tủ lạnh cũ", "Thùng giấy", "Tủ quần áo", "Hộp gỗ mới", "Câu đầu tiên cho biết điều đó."],
    ["Cô Hoa nhận việc gì?", "Lau tủ mỗi sáng", "Dán sách rách", "Ghi tên người mượn", "Mua sách mới", "Cô Hoa bán nước nhận việc lau tủ mỗi sáng."],
    ["Câu cuối muốn nói điều gì?", "Chiếc tủ cũ nay có ích theo cách mới", "Tủ lạnh vẫn giữ thức ăn", "Mọi người không thích tủ lạnh", "Câu chuyện rất lạnh", "Tủ không giữ thức ăn mà giữ sách, giữ những câu chuyện."],
    ["Việc làm trong đoạn văn cho thấy người dân phố em thế nào?", "Biết chia sẻ và cùng chăm lo việc chung", "Thích mua đồ mới", "Không quan tâm nhau", "Chỉ thích bán hàng", "Mỗi người góp một việc cho tủ sách chung."]
  ]);
  C("Từ nào chỉ nghề nghiệp?", "kĩ sư", ["bệnh viện", "chăm sóc", "tận tụy"], "Nghề nghiệp là từ chỉ người làm công việc nào đó.", "Kĩ sư là tên một nghề.");
  C("“Người chữa bệnh cho mọi người” là ai?", "bác sĩ", ["giáo viên", "nông dân", "ca sĩ"], "Người này làm việc ở bệnh viện.", "Bác sĩ khám và chữa bệnh.");
  C("Cặp từ nào trái nghĩa với nhau?", "đông vui – vắng vẻ", ["đông vui – nhộn nhịp", "sạch sẽ – gọn gàng", "chăm chỉ – siêng năng"], "Trái nghĩa là nghĩa ngược nhau.", "Đông vui ngược với vắng vẻ.");
  C("Lời đề nghị nào lịch sự nhất khi nhờ bác hàng xóm?", "Bác ơi, bác giúp cháu nhặt quả cầu với ạ!", ["Nhặt quả cầu đi!", "Bác nhặt cầu cho tôi!", "Này, quả cầu đâu?"], "Lời đề nghị lịch sự có thưa gửi và từ “ạ”.", "Câu có lời gọi “Bác ơi” và từ “ạ” lễ phép.");
  C("Phần in hoa trong câu “Các bác nông dân gặt lúa TRÊN CÁNH ĐỒNG.” trả lời câu hỏi nào?", "Ở đâu?", ["Khi nào?", "Vì sao?", "Để làm gì?"], "“Trên cánh đồng” chỉ nơi chốn.", "Chỉ nơi chốn thì trả lời câu hỏi “Ở đâu?”.");
  C("Tên người nào viết hoa đúng?", "Nguyễn Thị Hoa", ["Nguyễn thị Hoa", "nguyễn Thị Hoa", "Nguyễn Thị hoa"], "Viết hoa chữ cái đầu của mỗi tiếng trong tên người.", "Cả ba tiếng đều viết hoa chữ cái đầu.", { fig: ["chu-hoa", "Nguyễn", "Thị", "Hoa"] });
  C("Tục ngữ nào khuyên mọi người giúp đỡ nhau?", "Lá lành đùm lá rách", ["Có công mài sắt, có ngày nên kim", "Gần mực thì đen, gần đèn thì sáng", "Đói cho sạch, rách cho thơm"], "“Đùm” là che chở, bao bọc.", "Lá lành che lá rách: người đủ đầy giúp người khó khăn.");
  X("Chú công nhân / sửa đường / dưới trời nắng.");
  X("Bác bảo vệ / mở cổng trường / từ sáng sớm.");
  X("Chúng em / biết ơn / các cô chú / lao công.");
  G("Ghép người với việc làm.", [["Bác nông dân", "cấy lúa"], ["Chú lính cứu hỏa", "dập lửa"], ["Cô giáo", "dạy học"], ["Thợ may", "may quần áo"]], "Nghĩ xem mỗi người làm ra điều gì.", "Mỗi nghề đều có ích cho mọi người.");
  G("Ghép nơi làm việc với người làm ở đó.", [["bệnh viện", "y tá"], ["trường học", "giáo viên"], ["nhà máy", "công nhân"], ["sân bay", "phi công"]], "Ai làm việc ở nơi đó?", "Bệnh viện có y tá, nhà máy có công nhân…");

  /* ===== 5. Sắc màu thiên nhiên ===== */
  bat("v-nature");
  D("Sau cơn mưa rào, khu vườn như vừa được tắm gội. Những giọt nước còn đọng trên lá sen, lăn qua lăn lại như những viên ngọc. Chú ốc sên thò hai cái râu ra khỏi vỏ, chậm rãi bò lên cành bưởi. Phía chân trời, cầu vồng hiện ra, cong cong như chiếc cầu nối hai ngọn đồi.", [
    ["Đoạn văn tả cảnh vào lúc nào?", "Sau cơn mưa rào", "Trong cơn bão", "Lúc nửa đêm", "Giữa trưa nắng", "Câu đầu tiên cho biết thời điểm."],
    ["Giọt nước trên lá sen được so sánh với gì?", "Những viên ngọc", "Những vì sao", "Những viên kẹo", "Những bông hoa", "Đoạn văn viết: như những viên ngọc."],
    ["Đoạn văn có mấy hình ảnh so sánh dùng từ “như”?", "3", "1", "2", "4", "Khu vườn như vừa được tắm gội; giọt nước như viên ngọc; cầu vồng như chiếc cầu."],
    ["Từ nào tả cách đi của ốc sên?", "chậm rãi", "cong cong", "nhanh nhẹn", "vội vàng", "Chú ốc sên chậm rãi bò lên cành bưởi."]
  ]);
  D("Rừng ngập mặn là bức tường xanh che chở bờ biển. Rễ cây đước cắm sâu xuống bùn, đan vào nhau, giữ cho đất không bị sóng cuốn đi. Tôm, cua, cá nhỏ trú ẩn giữa các chùm rễ. Khi có bão, rừng làm sóng yếu bớt trước khi vào đến làng. Vì vậy, người dân ven biển thường nhắc nhau trồng và giữ rừng.", [
    ["Rừng ngập mặn được gọi là gì?", "Bức tường xanh", "Lá phổi", "Chiếc áo", "Mái nhà", "Câu đầu tiên: rừng ngập mặn là bức tường xanh."],
    ["Rễ cây đước giúp ích gì?", "Giữ đất không bị sóng cuốn đi", "Làm nước ngọt hơn", "Cho quả để ăn", "Làm biển sâu hơn", "Rễ cây đan vào nhau, giữ đất."],
    ["Con vật nào trú ẩn giữa các chùm rễ?", "Tôm, cua, cá nhỏ", "Voi, hổ", "Gà, vịt", "Chim cánh cụt", "Đoạn văn nêu tôm, cua, cá nhỏ."],
    ["Vì sao người dân trồng và giữ rừng?", "Vì rừng giúp làm yếu sóng, bảo vệ làng", "Vì rừng làm biển đẹp", "Vì rừng cho gỗ quý", "Vì ai cũng thích leo cây", "Khi có bão, rừng làm sóng yếu bớt trước khi vào làng."]
  ]);
  C("Từ nào chỉ hiện tượng thiên nhiên?", "sấm sét", ["dòng kênh đào", "chiếc ô", "khu vườn"], "Hiện tượng thiên nhiên tự xảy ra, không do người làm.", "Sấm sét là hiện tượng của thiên nhiên.");
  C("Từ nào cùng nghĩa với “bao la”?", "mênh mông", ["chật hẹp", "lấp lánh", "xanh thẳm"], "Bao la nghĩa là rất rộng.", "Mênh mông cũng nghĩa là rất rộng.");
  C("Câu nào là câu cảm?", "Ôi, cầu vồng đẹp làm sao!", ["Cầu vồng có bảy màu.", "Bạn thấy cầu vồng chưa?", "Hãy nhìn cầu vồng kìa!"], "Câu cảm bộc lộ cảm xúc, hay có từ “ôi”, “quá”, “làm sao”.", "“Ôi … đẹp làm sao!” bộc lộ sự thích thú.", { fig: ["bon-cau"] });
  C("Phần in hoa trong câu “MÙA XUÂN, trăm hoa đua nở.” trả lời câu hỏi nào?", "Khi nào?", ["Ở đâu?", "Vì sao?", "Bằng gì?"], "“Mùa xuân” chỉ thời gian.", "Chỉ thời gian thì trả lời câu hỏi “Khi nào?”.");
  C("Câu “Trăng khuyết như con thuyền trôi.” so sánh dựa vào điểm giống nhau nào?", "Hình dáng cong cong", ["Màu xanh", "Âm thanh", "Mùi thơm"], "Nhìn hình: trăng và thuyền giống nhau ở đâu?", "Trăng khuyết và con thuyền đều cong cong.", { fig: ["trang-thuyen"] });
  C("Từ nào tả âm thanh của gió?", "vi vu", ["róc rách", "ríu rít", "lộp độp"], "Đọc to từng từ lên xem giống tiếng gì.", "Gió thổi vi vu; suối róc rách; chim ríu rít; mưa lộp độp.");
  C("Điền từ thích hợp: “Mặt trời đỏ rực như ___.”", "quả cầu lửa", ["tờ giấy trắng", "dòng suối", "chiếc lá xanh"], "Vật nào cũng tròn và đỏ rực?", "Quả cầu lửa giống mặt trời ở hình tròn và màu đỏ.");
  X("Đàn chim én / chao liệng / báo hiệu / mùa xuân về.");
  X("Những giọt sương / long lanh / trên ngọn cỏ.");
  X("Ôi, / vườn hoa / nở rộ / đẹp quá!");
  G("Ghép sự vật với âm thanh của nó.", [["Suối", "róc rách"], ["Chim", "ríu rít"], ["Mưa trên mái tôn", "lộp độp"], ["Gió", "vi vu"]], "Tưởng tượng em đang nghe thấy.", "Từ mô phỏng âm thanh làm câu văn sống động.");
  G("Ghép từ với từ cùng nghĩa.", [["bao la", "mênh mông"], ["lấp lánh", "long lanh"], ["yên tĩnh", "lặng lẽ"], ["xinh đẹp", "xinh tươi"]], "Cùng nghĩa là có nghĩa giống hoặc gần giống nhau.", "Có thể thay hai từ cho nhau trong nhiều câu.");

  /* ===== 6. Bài học từ cuộc sống ===== */
  bat("v-life-lessons");
  D("Trong giờ Thủ công, Hà lỡ tay làm đổ lọ hồ lên bức tranh của Nam. Không ai nhìn thấy. Hà định im lặng, nhưng thấy Nam loay hoay buồn bã, em đỏ mặt bước tới: “Tớ làm đổ đấy, tớ xin lỗi cậu!”. Nam ngạc nhiên rồi cười: “Mình cùng vẽ lại nhé!”. Hai bạn cặm cụi vẽ, bức tranh mới còn đẹp hơn bức cũ.", [
    ["Hà đã lỡ làm gì?", "Làm đổ lọ hồ lên tranh của Nam", "Làm rách vở của Nam", "Lấy bút của Nam", "Làm gãy thước", "Câu đầu tiên kể lại việc này."],
    ["Lúc đầu Hà định làm gì?", "Im lặng", "Xin lỗi ngay", "Đổ lỗi cho bạn khác", "Báo cô giáo", "Không ai thấy nên Hà định im lặng."],
    ["Vì sao Hà quyết định nhận lỗi?", "Vì thấy Nam loay hoay buồn bã", "Vì cô giáo hỏi", "Vì có bạn nhìn thấy", "Vì Nam đòi đền", "Thấy bạn buồn, Hà đã bước tới nhận lỗi."],
    ["Câu chuyện khuyên em điều gì?", "Biết nhận lỗi và sửa lỗi", "Không nên học Thủ công", "Nên vẽ tranh một mình", "Phải giữ bí mật", "Hà nhận lỗi, hai bạn cùng sửa, kết quả rất vui."]
  ]);
  D("Nai con khoe với các bạn: “Tớ chạy nhanh nhất rừng, tớ chẳng cần luyện tập!”. Thỏ và Sóc vẫn chăm chỉ tập chạy mỗi sáng. Ngày hội thể thao, Nai chạy được nửa đường thì mỏi chân, phải ngồi nghỉ. Thỏ về nhất, Sóc về nhì. Nai cúi đầu: “Từ mai, cho tớ tập cùng nhé!”. Thỏ và Sóc vui vẻ gật đầu.", [
    ["Vì sao Nai con không luyện tập?", "Vì nghĩ mình chạy nhanh nhất rừng", "Vì bị đau chân", "Vì bận việc nhà", "Vì không có bạn", "Nai khoe mình nhanh nhất, chẳng cần luyện tập."],
    ["Ai về nhất trong ngày hội?", "Thỏ", "Nai", "Sóc", "Cả ba bạn", "Thỏ về nhất, Sóc về nhì."],
    ["Cuối truyện, Nai con đã thay đổi thế nào?", "Muốn tập luyện cùng các bạn", "Giận các bạn", "Bỏ đi nơi khác", "Khoe khoang hơn", "Nai xin từ mai được tập cùng."],
    ["Bài học của câu chuyện là gì?", "Không nên chủ quan, cần chăm chỉ luyện tập", "Chạy nhanh là quan trọng nhất", "Không nên chơi với bạn giỏi hơn", "Thể thao rất mệt", "Nai chủ quan nên thua; Thỏ, Sóc chăm chỉ nên thắng."]
  ]);
  C("Dấu gạch ngang ở đầu dòng trong đoạn hội thoại dùng để làm gì?", "Đánh dấu lời nói của nhân vật", ["Kết thúc câu", "Nối hai số", "Thể hiện cảm xúc"], "Nhớ lại các đoạn đối thoại trong truyện.", "Mỗi lời nói mới của nhân vật bắt đầu bằng dấu gạch ngang ở đầu dòng.", { fig: ["dau-cau", "–|gạch ngang"] });
  C("Trong câu: Mẹ hỏi: “Con ăn cơm chưa?”, dấu ngoặc kép dùng để làm gì?", "Đánh dấu lời nói trực tiếp của nhân vật", ["Đánh dấu tên cuốn sách", "Liệt kê đồ vật", "Kết thúc câu kể"], "Trong ngoặc kép là lời của ai?", "Phần trong ngoặc kép là đúng lời mẹ nói.", { fig: ["dau-cau", "“ ”|ngoặc kép"] });
  C("Phần in hoa trong câu “Bé vẽ tranh BẰNG BÚT SÁP.” trả lời câu hỏi nào?", "Bằng gì?", ["Khi nào?", "Ở đâu?", "Vì sao?"], "Bút sáp là đồ dùng để vẽ.", "Chỉ phương tiện, chất liệu thì trả lời câu hỏi “Bằng gì?”.");
  C("Từ nào cùng nghĩa với “trung thực”?", "thật thà", ["dối trá", "khéo léo", "nhút nhát"], "Trung thực là luôn nói đúng sự thật.", "Thật thà cũng là luôn nói đúng sự thật.");
  C("Từ nào trái nghĩa với “khiêm tốn”?", "kiêu căng", ["nhường nhịn", "chăm chỉ", "dịu dàng"], "Khiêm tốn là không khoe khoang.", "Kiêu căng là hay khoe, coi thường người khác.");
  C("“Có công mài sắt, có ngày nên kim” khuyên ta điều gì?", "Kiên trì thì sẽ thành công", ["Nên mua nhiều kim", "Cần tiết kiệm sắt", "Phải nghe lời thầy cô"], "Mài thanh sắt thành cây kim mất rất nhiều công.", "Bền bỉ, chịu khó thì việc khó cũng làm được.");
  C("Từ nối nào phù hợp: “Rùa về đích trước ___ Rùa kiên trì.”?", "vì", ["nhưng", "hoặc", "để"], "Vế sau nêu lí do.", "“Vì” nêu nguyên nhân Rùa về đích trước.");
  X("Đầu tiên, em vò giấy. / Sau đó, em dán các mảnh giấy. / Cuối cùng, em tô màu bức tranh.", "Sắp xếp các việc theo đúng thứ tự.");
  X("Hai bạn / bắt tay nhau / và cùng / làm lại từ đầu.");
  X("Bạn / đừng ngại / hỏi khi / chưa hiểu bài nhé!");
  G("Ghép câu tục ngữ, thành ngữ với bài học.", [["Uống nước nhớ nguồn", "Biết ơn"], ["Đói cho sạch, rách cho thơm", "Sống trong sạch"], ["Kính trên nhường dưới", "Lễ phép"], ["Một cây làm chẳng nên non", "Đoàn kết"]], "Nghĩ xem mỗi câu khuyên điều gì.", "Tục ngữ ngắn gọn nhưng chứa bài học quý.");
  G("Ghép dấu câu với công dụng.", [["Dấu hai chấm", "báo hiệu lời nói hoặc phần liệt kê"], ["Dấu ngoặc kép", "đánh dấu lời nói trực tiếp"], ["Dấu phẩy", "ngăn cách các từ cùng loại"], ["Dấu chấm hỏi", "kết thúc câu hỏi"]], "Nhớ lại ví dụ em đã gặp.", "Dùng đúng dấu câu giúp người đọc hiểu rõ.");

  /* ===== 7. Đất nước ngàn năm ===== */
  bat("v-country");
  D("Mỗi năm, vào mùng Mười tháng Ba âm lịch, người dân khắp nơi về Phú Thọ dự Giỗ Tổ Hùng Vương. Đoàn rước kiệu đi giữa rừng cờ hoa. Trên bàn thờ có bánh chưng, bánh giầy, gợi nhớ chuyện chàng Lang Liêu. Em theo ông leo hết các bậc đá lên đền Thượng, mồ hôi ướt áo mà lòng rất vui.", [
    ["Giỗ Tổ Hùng Vương diễn ra vào ngày nào?", "Mùng Mười tháng Ba âm lịch", "Mùng Một tháng Giêng", "Rằm tháng Tám", "Mùng Hai tháng Chín", "Câu đầu tiên nêu rõ ngày giỗ Tổ."],
    ["Lễ hội được tổ chức ở đâu?", "Phú Thọ", "Hà Nội", "Huế", "Cần Thơ", "Người dân khắp nơi về Phú Thọ."],
    ["Bánh chưng, bánh giầy gợi nhớ đến ai?", "Lang Liêu", "Thánh Gióng", "Sơn Tinh", "Mai An Tiêm", "Đoạn văn nhắc chuyện chàng Lang Liêu."],
    ["Câu cuối cho thấy cảm xúc gì của bạn nhỏ?", "Vui, dù leo núi mệt", "Buồn vì mỏi chân", "Sợ độ cao", "Tiếc vì trời mưa", "Mồ hôi ướt áo mà lòng rất vui."]
  ]);
  D("Hồ Gươm nằm giữa lòng Hà Nội, soi bóng Tháp Rùa cổ kính. Cầu Thê Húc màu son, cong như con tôm, dẫn vào đền Ngọc Sơn. Buổi sáng, các cụ già tập thể dục quanh hồ. Buổi tối cuối tuần, phố đi bộ rộn rã tiếng đàn, tiếng hát. Ai đã đến Hà Nội cũng muốn một lần dạo quanh hồ.", [
    ["Tháp Rùa nằm ở đâu?", "Hồ Gươm", "Hồ Tây", "Sông Hồng", "Vịnh Hạ Long", "Hồ Gươm soi bóng Tháp Rùa cổ kính."],
    ["Cầu Thê Húc được so sánh với gì?", "Con tôm", "Cầu vồng", "Con rồng", "Dải lụa", "Cầu cong như con tôm."],
    ["Cầu Thê Húc dẫn vào đâu?", "Đền Ngọc Sơn", "Tháp Rùa", "Chùa Một Cột", "Lăng Bác", "Câu thứ hai: dẫn vào đền Ngọc Sơn."],
    ["Quanh hồ rộn rã tiếng đàn, tiếng hát vào lúc nào?", "Buổi tối cuối tuần", "Buổi sáng sớm", "Giữa trưa", "Mỗi đầu tháng", "Buổi tối cuối tuần, phố đi bộ rộn rã tiếng đàn."]
  ]);
  C("Tên địa danh nào viết hoa đúng?", "Thành phố Hồ Chí Minh", ["Thành phố Hồ chí minh", "Thành Phố hồ Chí Minh", "thành phố Hồ Chí minh"], "Viết hoa chữ cái đầu mỗi tiếng của tên riêng.", "Hồ Chí Minh là tên riêng nên viết hoa cả ba tiếng.", { fig: ["chu-hoa", "Hồ", "Chí", "Minh"] });
  C("Trong câu “Sông hương chảy qua thành phố huế.” có mấy tên riêng viết sai?", "2", ["1", "3", "0"], "Tên sông và tên thành phố là tên riêng.", "Phải viết: sông Hương, thành phố Huế.");
  C("Dấu ngoặc kép trong câu: Em rất thích truyện “Sự tích Hồ Gươm”. dùng để làm gì?", "Đánh dấu tên câu chuyện", ["Đánh dấu lời nói", "Kết thúc câu", "Liệt kê"], "Phần trong ngoặc kép là gì?", "“Sự tích Hồ Gươm” là tên câu chuyện.");
  C("Từ nào chỉ một hoạt động trong lễ hội?", "đua thuyền", ["làm bài tập", "khám răng", "soạn sách"], "Nghĩ đến các ngày hội làng.", "Đua thuyền là hoạt động thường có ở lễ hội.");
  C("Từ nào gần nghĩa với “đất nước”?", "Tổ quốc", ["xóm làng", "gia đình", "trường học"], "Tìm từ chỉ cả quốc gia.", "Tổ quốc, đất nước, non sông đều chỉ nước ta.");
  C("Nhân vật nào cưỡi ngựa sắt đánh giặc Ân trong truyền thuyết?", "Thánh Gióng", ["Hai Bà Trưng", "Lang Liêu", "Mai An Tiêm"], "Cậu bé lên ba bỗng lớn nhanh như thổi.", "Thánh Gióng cưỡi ngựa sắt, dùng roi sắt đánh giặc.");
  C("Phần in hoa trong câu “Nhân dân lập đền thờ ĐỂ TỎ LÒNG BIẾT ƠN.” trả lời câu hỏi nào?", "Để làm gì?", ["Ở đâu?", "Khi nào?", "Bằng gì?"], "Phần đó nêu mục đích.", "Nêu mục đích thì trả lời câu hỏi “Để làm gì?”.");
  X("Vịnh Hạ Long / có hàng nghìn / hòn đảo / lớn nhỏ.");
  X("Em / rất tự hào / về đất nước / Việt Nam.");
  X("Hai Bà Trưng / phất cờ / khởi nghĩa / đánh đuổi giặc.");
  G("Ghép cảnh đẹp với nơi có cảnh đẹp đó.", [["Chùa Một Cột", "Hà Nội"], ["Vịnh Hạ Long", "Quảng Ninh"], ["Sông Hương", "Huế"], ["Chợ nổi Cái Răng", "Cần Thơ"]], "Nhớ lại những nơi em từng nghe kể.", "Mỗi vùng đất nước ta đều có cảnh đẹp riêng.");
  G("Ghép nhân vật với việc làm.", [["Thánh Gióng", "đánh giặc Ân"], ["Lang Liêu", "làm bánh chưng, bánh giầy"], ["Mai An Tiêm", "trồng dưa hấu"], ["Sơn Tinh", "chống lũ của Thủy Tinh"]], "Nhớ lại các truyện truyền thuyết.", "Các truyện này kể về nguồn gốc và lòng yêu nước.");

  /* ===== 8. Trái đất của chúng mình ===== */
  bat("v-earth");
  D("Một chiếc túi ni lông chỉ dùng vài phút nhưng phải rất nhiều năm mới phân hủy. Túi trôi ra biển, rùa tưởng là sứa nên ăn nhầm. Để giúp rùa, lớp của Linh làm túi vải từ áo cũ. Mỗi bạn vẽ lên túi một con vật biển. Cuối tuần, các bạn đem túi tặng người đi chợ. Ai nhận túi cũng khen đẹp và hứa sẽ dùng.", [
    ["Vì sao rùa ăn nhầm túi ni lông?", "Vì tưởng túi là sứa", "Vì túi có mùi thơm", "Vì rùa thích màu sắc", "Vì túi đựng thức ăn", "Rùa tưởng túi là sứa nên ăn nhầm."],
    ["Lớp của Linh làm túi từ vật gì?", "Áo cũ", "Giấy báo", "Lá cây", "Vải mới mua", "Các bạn làm túi vải từ áo cũ."],
    ["Các bạn làm gì với những chiếc túi?", "Tặng người đi chợ", "Bán lấy tiền", "Treo trong lớp", "Để dành dùng riêng", "Cuối tuần, các bạn đem túi tặng người đi chợ."],
    ["Đoạn văn khuyên em điều gì?", "Hạn chế dùng túi ni lông", "Nên nuôi rùa", "Không nên đi chợ", "Nên mua nhiều túi", "Túi ni lông gây hại cho rùa và biển."]
  ]);
  D("Giờ Trái Đất diễn ra vào một tối cuối tháng Ba. Đúng 20 giờ 30 phút, nhà Berry tắt hết đèn trong một giờ. Cả nhà ngồi quanh ngọn nến. Bố kể chuyện ngày xưa làng chưa có điện, mẹ đố vui, còn Berry làm hình con thỏ bằng bóng tay trên tường. Hết giờ, Berry nói: “Tối mai mình lại tắt bớt đèn mẹ nhé!”.", [
    ["Giờ Trái Đất kéo dài bao lâu?", "Một giờ", "Nửa giờ", "Hai giờ", "Cả đêm", "Nhà Berry tắt đèn trong một giờ."],
    ["Trong lúc tắt đèn, bố làm gì?", "Kể chuyện ngày xưa", "Đố vui", "Làm bóng tay", "Đi ngủ", "Bố kể chuyện ngày xưa làng chưa có điện."],
    ["Berry làm hình con vật gì trên tường?", "Con thỏ", "Con chó", "Con chim", "Con mèo", "Berry làm hình con thỏ bằng bóng tay."],
    ["Câu nói của Berry cho thấy điều gì?", "Berry muốn tiếp tục tiết kiệm điện", "Berry sợ bóng tối", "Berry không thích đèn", "Berry buồn ngủ", "Berry muốn tối mai lại tắt bớt đèn."]
  ]);
  C("Tên nước ngoài nào viết đúng theo cách phiên âm trong sách?", "Lu-i Pa-xtơ", ["Lu-I Pa-Xtơ", "lu-i pa-xtơ", "Lu i Pa xtơ"], "Viết hoa chữ cái đầu mỗi bộ phận, giữa các tiếng có gạch nối.", "Có hai bộ phận: Lu-i và Pa-xtơ, mỗi bộ phận viết hoa chữ cái đầu.");
  C("Việc nào giúp bảo vệ môi trường?", "Phân loại rác", ["Đốt rác ngoài sân", "Vứt pin cũ xuống ao", "Để vòi nước chảy khi đánh răng"], "Chọn việc làm giảm rác và giữ sạch đất, nước.", "Phân loại rác giúp tái chế được nhiều hơn.");
  C("Dấu nào điền vào chỗ trống: “Muốn cây lớn nhanh, em cần làm ba việc ___ tưới nước, bón phân và nhổ cỏ.”?", "Dấu hai chấm", ["Dấu chấm hỏi", "Dấu chấm than", "Dấu ngoặc kép"], "Sau chỗ trống là phần liệt kê.", "Dấu hai chấm báo hiệu phần liệt kê ba việc.");
  C("Phần in hoa trong câu “Em trồng cây ĐỂ KHÔNG KHÍ TRONG LÀNH HƠN.” trả lời câu hỏi nào?", "Để làm gì?", ["Khi nào?", "Ở đâu?", "Bằng gì?"], "Phần đó nêu mục đích.", "Nêu mục đích thì trả lời câu hỏi “Để làm gì?”.");
  C("Từ nào trái nghĩa với “ô nhiễm”?", "trong lành", ["bụi bặm", "ồn ào", "khói bụi"], "Ô nhiễm là bẩn, độc hại.", "Trong lành là sạch, tốt cho sức khỏe.");
  C("Câu khẩu hiệu nào là câu khiến?", "Hãy tắt vòi nước khi không dùng!", ["Nước rất quý.", "Bạn có tiết kiệm nước không?", "Nước mát quá!"], "Tìm câu có “hãy”, “đừng”.", "“Hãy tắt …” nêu lời kêu gọi.");
  C("Câu nào có hình ảnh so sánh?", "Trái Đất như ngôi nhà chung của muôn loài.", ["Trái Đất quay quanh Mặt Trời.", "Trái Đất có nhiều đại dương.", "Chúng ta sống trên Trái Đất."], "Tìm từ “như”.", "Trái Đất được so sánh với ngôi nhà chung.", { fig: ["so-sanh", "Trái Đất", "như", "ngôi nhà chung", "che chở mọi người"] });
  X("Mỗi người / hãy trồng / một cây xanh.");
  X("Gom giấy cũ. / Phân loại giấy. / Mang giấy đến nơi thu gom.", "Sắp xếp các bước tái chế giấy theo thứ tự.");
  X("Chúng em / dùng chai nhựa cũ / để làm / chậu hoa.");
  G("Ghép việc làm với ích lợi.", [["Trồng cây", "không khí trong lành"], ["Tắt đèn khi ra khỏi phòng", "tiết kiệm điện"], ["Khóa chặt vòi nước", "tiết kiệm nước"], ["Dùng túi vải", "bớt rác ni lông"]], "Mỗi việc nhỏ có một ích lợi riêng.", "Nhiều việc nhỏ góp lại sẽ giúp Trái Đất xanh hơn.");
  G("Ghép rác với thùng rác phù hợp.", [["Vỏ chuối", "Rác hữu cơ"], ["Chai nhựa sạch", "Rác tái chế"], ["Pin cũ", "Rác nguy hại"], ["Hộp xốp bẩn", "Rác còn lại"]], "Thứ gì mục được, thứ gì làm lại được?", "Phân loại đúng giúp tái chế và không gây độc cho đất.");

  courses.vietnamese.modules.forEach(m => { if (kho[m.id]) m.questions.push(...kho[m.id]); });
})();
