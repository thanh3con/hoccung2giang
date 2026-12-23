// Góc "Toán có lời văn": 14 dạng bài, mỗi dạng có cách nhận ra, cách làm, bài giải mẫu và bài tự làm từng bước.
// Mỗi bài: [đề, [[câu lời giải, phép tính, đơn vị], ...], hình (không bắt buộc)]. Kết quả từng phép tính do máy tính lại nên không lệch.
(() => {
  "use strict";
  const DANG = [
    {
      id: "them-bot", ten: "Thêm vào, bớt đi, gộp lại", mod: "m-numbers-1000", bieuTuong: "cong",
      nhan: "Đề có chữ: thêm, tất cả, cả hai, bớt, cho đi, còn lại.",
      cach: ["Hỏi “tất cả”, “cả hai” thì làm phép cộng.", "Hỏi “còn lại” thì làm phép trừ.", "Viết câu lời giải dựa vào câu hỏi: bỏ chữ “Hỏi” và chữ “bao nhiêu”."],
      hinh: ["doan", 125, 240, "Sáng", "Chiều"],
      bai: [
        ["Buổi sáng, cửa hàng bán được 125 chiếc bánh. Buổi chiều bán được 240 chiếc bánh. Hỏi cả hai buổi cửa hàng bán được bao nhiêu chiếc bánh?", [["Cả hai buổi cửa hàng bán được số chiếc bánh là:", "125 + 240", "chiếc bánh"]], ["doan", 125, 240, "Sáng", "Chiều"]],
        ["Thư viện trường có 536 quyển truyện. Các bạn mượn về nhà 148 quyển. Hỏi thư viện còn lại bao nhiêu quyển truyện?", [["Thư viện còn lại số quyển truyện là:", "536 − 148", "quyển truyện"]]],
        ["Vườn nhà bà có 215 cây cà chua và 178 cây dưa chuột. Hỏi vườn nhà bà có tất cả bao nhiêu cây?", [["Vườn nhà bà có tất cả số cây là:", "215 + 178", "cây"]], ["doan", 215, 178, "Cà chua", "Dưa"]],
        ["Cherry có một cuốn sổ 200 trang. Cherry đã viết hết 85 trang. Hỏi cuốn sổ còn lại bao nhiêu trang chưa viết?", [["Cuốn sổ còn lại số trang chưa viết là:", "200 − 85", "trang"]]],
        ["Một đoàn tàu chở 325 hành khách. Đến ga, có 96 người xuống và không ai lên thêm. Hỏi trên tàu còn lại bao nhiêu hành khách?", [["Trên tàu còn lại số hành khách là:", "325 − 96", "hành khách"]]],
        ["Hội chợ có 460 vé người lớn và 385 vé trẻ em được bán ra. Hỏi hội chợ bán được tất cả bao nhiêu vé?", [["Hội chợ bán được tất cả số vé là:", "460 + 385", "vé"]], ["doan", 460, 385, "Người lớn", "Trẻ em"]],
        ["Berry nuôi một đàn cá vàng. Mẹ mua thêm 15 con thì trong bể có 42 con. Hỏi lúc đầu Berry có bao nhiêu con cá?", [["Lúc đầu Berry có số con cá là:", "42 − 15", "con cá"]]]
      ]
    },
    {
      id: "hon-kem", ten: "Nhiều hơn, ít hơn", mod: "m-numbers-1000", bieuTuong: "can",
      nhan: "Đề có chữ: nhiều hơn, ít hơn, cao hơn, ngắn hơn, nặng hơn.",
      cach: ["Vẽ hai đoạn thẳng, đoạn của số lớn vẽ dài hơn.", "Tìm số lớn: lấy số bé cộng phần hơn.", "Tìm số bé: lấy số lớn trừ phần hơn.", "Hỏi “hơn bao nhiêu” thì lấy số lớn trừ số bé."],
      hinh: ["doan", 150, 185, "Nam", "Lan"],
      bai: [
        ["Khối lớp Ba có 185 học sinh. Khối lớp Hai có nhiều hơn khối lớp Ba 27 học sinh. Hỏi khối lớp Hai có bao nhiêu học sinh?", [["Khối lớp Hai có số học sinh là:", "185 + 27", "học sinh"]]],
        ["Cây xoài cao 320 cm. Cây ổi thấp hơn cây xoài 75 cm. Hỏi cây ổi cao bao nhiêu xăng-ti-mét?", [["Cây ổi cao số xăng-ti-mét là:", "320 − 75", "cm"]]],
        ["Ngày thứ nhất Cherry đọc 24 trang truyện, ngày thứ hai đọc 36 trang. Hỏi ngày thứ hai Cherry đọc nhiều hơn ngày thứ nhất bao nhiêu trang?", [["Ngày thứ hai đọc nhiều hơn ngày thứ nhất số trang là:", "36 − 24", "trang"]]],
        ["Bao gạo nặng 50 kg. Bao ngô nhẹ hơn bao gạo 12 kg. Hỏi bao ngô nặng bao nhiêu ki-lô-gam?", [["Bao ngô nặng số ki-lô-gam là:", "50 − 12", "kg"]]],
        ["Nhà An cách trường 850 m. Nhà Chi cách trường 1 200 m. Hỏi nhà Chi xa trường hơn nhà An bao nhiêu mét?", [["Nhà Chi xa trường hơn nhà An số mét là:", "1200 − 850", "m"]]],
        ["Lớp 3A thu được 145 vỏ chai nhựa. Lớp 3A thu được nhiều hơn lớp 3B 18 vỏ chai. Hỏi lớp 3B thu được bao nhiêu vỏ chai?", [["Lớp 3B thu được số vỏ chai là:", "145 − 18", "vỏ chai"]]],
        ["Chị cao 142 cm. Em thấp hơn chị 19 cm. Hỏi em cao bao nhiêu xăng-ti-mét?", [["Em cao số xăng-ti-mét là:", "142 − 19", "cm"]]]
      ]
    },
    {
      id: "nhan", ten: "Mỗi nhóm có mấy, có mấy nhóm", mod: "m-tables", bieuTuong: "nhan",
      nhan: "Đề có chữ “mỗi” và hỏi “tất cả”.",
      cach: ["Tìm số lượng của một nhóm.", "Tìm số nhóm.", "Lấy số lượng của một nhóm nhân với số nhóm. Đơn vị ghi theo thứ cần tìm."],
      hinh: ["nhom", 5, 6, "hoa"],
      bai: [
        ["Cô giáo cắm 5 lọ hoa, mỗi lọ có 6 bông. Hỏi cô giáo đã cắm tất cả bao nhiêu bông hoa?", [["Cô giáo đã cắm tất cả số bông hoa là:", "6 × 5", "bông hoa"]], ["nhom", 5, 6, "hoa"]],
        ["Mỗi hộp bánh có 8 chiếc. Hỏi 7 hộp bánh như thế có bao nhiêu chiếc bánh?", [["7 hộp bánh có số chiếc bánh là:", "8 × 7", "chiếc bánh"]], ["nhom", 7, 8, "banh"]],
        ["Một tuần có 7 ngày. Hỏi 9 tuần có bao nhiêu ngày?", [["9 tuần có số ngày là:", "7 × 9", "ngày"]]],
        ["Mỗi bàn học có 2 bạn ngồi. Lớp 3C có 18 bàn đều đủ chỗ. Hỏi lớp 3C có bao nhiêu bạn?", [["Lớp 3C có số bạn là:", "2 × 18", "bạn"]]],
        ["Mỗi bộ quần áo may hết 3 m vải. Hỏi may 24 bộ như thế hết bao nhiêu mét vải?", [["May 24 bộ quần áo hết số mét vải là:", "3 × 24", "m"]]],
        ["Một ngày Berry uống 6 cốc nước. Hỏi trong tháng Sáu có 30 ngày, Berry uống bao nhiêu cốc nước?", [["Trong tháng Sáu Berry uống số cốc nước là:", "6 × 30", "cốc nước"]]],
        ["Mỗi chuyến xe chở được 215 thùng sữa. Hỏi 4 chuyến như thế chở được bao nhiêu thùng sữa?", [["4 chuyến xe chở được số thùng sữa là:", "215 × 4", "thùng sữa"]]]
      ]
    },
    {
      id: "chia", ten: "Chia đều, chia theo nhóm", mod: "m-tables", bieuTuong: "chia",
      nhan: "Đề có chữ: chia đều, xếp đều, mỗi … được bao nhiêu.",
      cach: ["Hỏi mỗi phần có bao nhiêu: lấy tổng chia cho số phần.", "Hỏi có bao nhiêu phần: lấy tổng chia cho số lượng mỗi phần.", "Thử lại bằng phép nhân."],
      hinh: ["nhom", 4, 6, "cherry"],
      bai: [
        ["Cherry chia đều 24 quả cherry vào 4 đĩa. Hỏi mỗi đĩa có bao nhiêu quả cherry?", [["Mỗi đĩa có số quả cherry là:", "24 : 4", "quả cherry"]], ["nhom", 4, 6, "cherry"]],
        ["Có 45 học sinh xếp thành các hàng, mỗi hàng 9 bạn. Hỏi xếp được bao nhiêu hàng?", [["Xếp được số hàng là:", "45 : 9", "hàng"]]],
        ["Cô có 56 nhãn vở, chia đều cho 8 bạn. Hỏi mỗi bạn được bao nhiêu nhãn vở?", [["Mỗi bạn được số nhãn vở là:", "56 : 8", "nhãn vở"]]],
        ["Một sợi dây ruy băng dài 63 cm được cắt thành 7 đoạn bằng nhau để buộc nơ. Hỏi mỗi đoạn dài bao nhiêu xăng-ti-mét?", [["Mỗi đoạn dây dài số xăng-ti-mét là:", "63 : 7", "cm"]]],
        ["Có 96 quyển vở được xếp đều vào 3 ngăn tủ. Hỏi mỗi ngăn có bao nhiêu quyển vở?", [["Mỗi ngăn có số quyển vở là:", "96 : 3", "quyển vở"]]],
        ["Bác bảo vệ trồng 124 cây hoa thành 4 luống đều nhau. Hỏi mỗi luống có bao nhiêu cây hoa?", [["Mỗi luống có số cây hoa là:", "124 : 4", "cây hoa"]]],
        ["Người ta đóng 246 chiếc bút vào các hộp, mỗi hộp 6 chiếc. Hỏi đóng được bao nhiêu hộp bút?", [["Đóng được số hộp bút là:", "246 : 6", "hộp"]]]
      ]
    },
    {
      id: "phan-may", ten: "Tìm một phần mấy của một số", mod: "m-tables", bieuTuong: "phan",
      nhan: "Đề có chữ: 1/2, 1/3, 1/4 số …",
      cach: ["Nhìn số ở dưới gạch phân số: đó là số phần bằng nhau.", "Lấy số đã cho chia cho số phần đó."],
      hinh: ["phan", 12, 4, "vat"],
      bai: [
        ["Mẹ mua 12 bông hoa, 1/3 số hoa là hoa hồng. Hỏi mẹ mua bao nhiêu bông hoa hồng?", [["Mẹ mua số bông hoa hồng là:", "12 : 3", "bông hoa hồng"]], ["phan", 12, 4, "vat"]],
        ["Berry có 40 chiếc kẹp tóc, 1/5 số kẹp tóc có màu tím. Hỏi Berry có bao nhiêu chiếc kẹp tóc màu tím?", [["Berry có số chiếc kẹp tóc màu tím là:", "40 : 5", "chiếc kẹp tóc"]]],
        ["Một giờ có 60 phút. Hỏi 1/4 giờ là bao nhiêu phút?", [["1/4 giờ có số phút là:", "60 : 4", "phút"]]],
        ["Lớp 3A có 36 học sinh, 1/4 số học sinh thích vẽ. Hỏi lớp 3A có bao nhiêu học sinh thích vẽ?", [["Lớp 3A có số học sinh thích vẽ là:", "36 : 4", "học sinh"]]],
        ["Cửa hàng có 84 m vải, đã bán 1/7 số vải đó. Hỏi cửa hàng đã bán bao nhiêu mét vải?", [["Cửa hàng đã bán số mét vải là:", "84 : 7", "m"]]],
        ["Quyển truyện có 96 trang. Lan đã đọc 1/3 số trang. Hỏi Lan còn phải đọc bao nhiêu trang nữa?", [["Lan đã đọc số trang là:", "96 : 3", "trang"], ["Lan còn phải đọc số trang là:", "96 − 32", "trang"]]],
        ["Một thùng có 48 lít nước. Người ta dùng hết 1/6 số nước. Hỏi trong thùng còn lại bao nhiêu lít nước?", [["Số lít nước đã dùng là:", "48 : 6", "lít"], ["Trong thùng còn lại số lít nước là:", "48 − 8", "lít"]]]
      ]
    },
    {
      id: "gap-giam", ten: "Gấp lên, giảm đi một số lần", mod: "m-multiply-divide", bieuTuong: "gap",
      nhan: "Đề có chữ: gấp … lần, giảm … lần.",
      cach: ["Gấp mấy lần thì nhân với bấy nhiêu.", "Giảm mấy lần thì chia cho bấy nhiêu.", "Đừng nhầm: “gấp 3 lần” là × 3, còn “nhiều hơn 3” là + 3."],
      hinh: ["gap", 8, 3, "Em", "Chị"],
      bai: [
        ["Năm nay em 8 tuổi, tuổi mẹ gấp 4 lần tuổi em. Hỏi năm nay mẹ bao nhiêu tuổi?", [["Năm nay mẹ có số tuổi là:", "8 × 4", "tuổi"]], ["gap", 8, 4, "Em", "Mẹ"]],
        ["Cherry gấp được 7 ngôi sao giấy. Chị gấp được số ngôi sao gấp 5 lần Cherry. Hỏi chị gấp được bao nhiêu ngôi sao giấy?", [["Chị gấp được số ngôi sao giấy là:", "7 × 5", "ngôi sao"]], ["gap", 7, 5, "Cherry", "Chị"]],
        ["Một đôi giày giá 90 nghìn đồng. Nhân dịp năm học mới, cửa hàng giảm giá đôi giày đó 2 lần. Hỏi giá đôi giày sau khi giảm là bao nhiêu nghìn đồng?", [["Giá đôi giày sau khi giảm là:", "90 : 2", "nghìn đồng"]]],
        ["Công việc làm bằng tay hết 30 giờ. Nếu làm bằng máy thì thời gian giảm 5 lần. Hỏi làm công việc đó bằng máy hết bao nhiêu giờ?", [["Làm công việc đó bằng máy hết số giờ là:", "30 : 5", "giờ"]]],
        ["Ngày thứ Bảy vườn hoa có 126 khách. Chủ nhật số khách gấp 3 lần ngày thứ Bảy. Hỏi chủ nhật vườn hoa có bao nhiêu khách?", [["Chủ nhật vườn hoa có số khách là:", "126 × 3", "khách"]]],
        ["Đoạn dây xanh dài 12 dm. Đoạn dây đỏ dài gấp 6 lần đoạn dây xanh. Hỏi đoạn dây đỏ dài bao nhiêu đề-xi-mét?", [["Đoạn dây đỏ dài số đề-xi-mét là:", "12 × 6", "dm"]], ["gap", 12, 6, "Dây xanh", "Dây đỏ"]],
        ["Bác Năm có 48 con gà. Sau khi bán, số gà giảm đi 4 lần. Hỏi bác Năm còn lại bao nhiêu con gà?", [["Bác Năm còn lại số con gà là:", "48 : 4", "con gà"]]]
      ]
    },
    {
      id: "may-lan", ten: "Số lớn gấp mấy lần số bé", mod: "m-multiply-divide", bieuTuong: "tim",
      nhan: "Câu hỏi có chữ: gấp mấy lần.",
      cach: ["Lấy số lớn chia cho số bé.", "Đơn vị của kết quả là “lần”, không ghi trong ngoặc.", "Hai số phải cùng đơn vị đo."],
      hinh: ["gap", 6, 4, "Con", "Mẹ", "hien"],
      bai: [
        ["Bao gạo to nặng 40 kg, bao gạo bé nặng 8 kg. Hỏi bao gạo to nặng gấp mấy lần bao gạo bé?", [["Bao gạo to nặng gấp bao gạo bé số lần là:", "40 : 8", "lần"]]],
        ["Trong vườn có 6 cây cam và 42 cây quýt. Hỏi số cây quýt gấp mấy lần số cây cam?", [["Số cây quýt gấp số cây cam số lần là:", "42 : 6", "lần"]]],
        ["Cherry sưu tầm được 72 con tem, Berry sưu tầm được 9 con tem. Hỏi số tem của Cherry gấp mấy lần số tem của Berry?", [["Số tem của Cherry gấp số tem của Berry số lần là:", "72 : 9", "lần"]]],
        ["Sợi dây thứ nhất dài 3 m, sợi dây thứ hai dài 27 m. Hỏi sợi dây thứ hai dài gấp mấy lần sợi dây thứ nhất?", [["Sợi dây thứ hai dài gấp sợi dây thứ nhất số lần là:", "27 : 3", "lần"]]],
        ["Đoạn đường nhựa dài 8 km, đoạn đường đất dài 2 km. Hỏi đoạn đường nhựa dài gấp mấy lần đoạn đường đất?", [["Đoạn đường nhựa dài gấp đoạn đường đất số lần là:", "8 : 2", "lần"]]],
        ["Con thỏ nặng 3 kg, con chó nặng 18 kg. Hỏi con chó nặng gấp mấy lần con thỏ?", [["Con chó nặng gấp con thỏ số lần là:", "18 : 3", "lần"]]]
      ]
    },
    {
      id: "hai-buoc-hon", ten: "Hai bước: nhiều hơn, ít hơn rồi tính tổng", mod: "m-multiply-divide", bieuTuong: "bac",
      nhan: "Biết một số, số kia nhiều hơn hoặc ít hơn, hỏi cả hai.",
      cach: ["Bước 1: tìm số chưa biết (cộng hoặc trừ phần hơn).", "Bước 2: cộng hai số lại.", "Viết đủ hai câu lời giải và hai phép tính."],
      hinh: ["doan", 26, 32, "Mai", "Hà"],
      bai: [
        ["Mai có 26 nhãn vở. Hà có nhiều hơn Mai 6 nhãn vở. Hỏi cả hai bạn có bao nhiêu nhãn vở?", [["Hà có số nhãn vở là:", "26 + 6", "nhãn vở"], ["Cả hai bạn có số nhãn vở là:", "26 + 32", "nhãn vở"]]],
        ["Đàn gà có 48 con gà mái, số gà trống ít hơn gà mái 35 con. Hỏi đàn gà có tất cả bao nhiêu con?", [["Đàn gà có số con gà trống là:", "48 − 35", "con"], ["Đàn gà có tất cả số con là:", "48 + 13", "con"]]],
        ["Buổi sáng cửa hàng bán 145 kg gạo, buổi chiều bán nhiều hơn buổi sáng 30 kg. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?", [["Buổi chiều cửa hàng bán được số ki-lô-gam gạo là:", "145 + 30", "kg"], ["Cả ngày cửa hàng bán được số ki-lô-gam gạo là:", "145 + 175", "kg"]]],
        ["Anh cắt được 34 bông hoa giấy, em cắt được ít hơn anh 9 bông. Hỏi hai anh em cắt được tất cả bao nhiêu bông hoa giấy?", [["Em cắt được số bông hoa giấy là:", "34 − 9", "bông hoa"], ["Hai anh em cắt được tất cả số bông hoa giấy là:", "34 + 25", "bông hoa"]]],
        ["Thùng thứ nhất đựng 120 lít nước mắm, thùng thứ hai đựng ít hơn thùng thứ nhất 25 lít. Hỏi cả hai thùng đựng bao nhiêu lít nước mắm?", [["Thùng thứ hai đựng số lít nước mắm là:", "120 − 25", "lít"], ["Cả hai thùng đựng số lít nước mắm là:", "120 + 95", "lít"]]],
        ["Nhà trường trồng 1 250 cây keo, số cây bạch đàn nhiều hơn số cây keo 300 cây. Hỏi nhà trường trồng tất cả bao nhiêu cây?", [["Nhà trường trồng số cây bạch đàn là:", "1250 + 300", "cây"], ["Nhà trường trồng tất cả số cây là:", "1250 + 1550", "cây"]]],
        ["Lan có 15 bút màu. Minh có nhiều hơn Lan 5 bút màu. Hỏi cả hai bạn có bao nhiêu bút màu?", [["Minh có số bút màu là:", "15 + 5", "bút màu"], ["Cả hai bạn có số bút màu là:", "15 + 20", "bút màu"]]]
      ]
    },
    {
      id: "hai-buoc-gap", ten: "Hai bước: gấp, giảm rồi tính tiếp", mod: "m-multiply-divide", bieuTuong: "bac",
      nhan: "Đề có “gấp … lần” và hỏi cả hai, hoặc hỏi hơn kém nhau.",
      cach: ["Bước 1: nhân hoặc chia để tìm số thứ hai.", "Bước 2: hỏi cả hai thì cộng, hỏi hơn kém thì trừ.", "Vẽ sơ đồ đoạn thẳng để nhìn cho rõ."],
      hinh: ["gap", 18, 2, "Sáng", "Chiều"],
      bai: [
        ["Buổi sáng cửa hàng bán 18 chiếc nơ. Buổi chiều bán được số nơ gấp 2 lần buổi sáng. Hỏi cả hai buổi bán được bao nhiêu chiếc nơ?", [["Buổi chiều bán được số chiếc nơ là:", "18 × 2", "chiếc nơ"], ["Cả hai buổi bán được số chiếc nơ là:", "18 + 36", "chiếc nơ"]], ["gap", 18, 2, "Sáng", "Chiều"]],
        ["Em có 9 viên bi, anh có số viên bi gấp 4 lần em. Hỏi anh có nhiều hơn em bao nhiêu viên bi?", [["Anh có số viên bi là:", "9 × 4", "viên bi"], ["Anh có nhiều hơn em số viên bi là:", "36 − 9", "viên bi"]], ["gap", 9, 4, "Em", "Anh"]],
        ["Vườn có 60 cây cam, số cây bưởi bằng số cây cam giảm đi 3 lần. Hỏi vườn có tất cả bao nhiêu cây cam và cây bưởi?", [["Vườn có số cây bưởi là:", "60 : 3", "cây"], ["Vườn có tất cả số cây cam và cây bưởi là:", "60 + 20", "cây"]]],
        ["Tấm vải xanh dài 45 m. Tấm vải hoa dài gấp 3 lần tấm vải xanh. Hỏi cả hai tấm vải dài bao nhiêu mét?", [["Tấm vải hoa dài số mét là:", "45 × 3", "m"], ["Cả hai tấm vải dài số mét là:", "45 + 135", "m"]], ["gap", 45, 3, "Xanh", "Hoa"]],
        ["Con 9 tuổi, tuổi ông gấp 7 lần tuổi con. Hỏi ông hơn con bao nhiêu tuổi?", [["Tuổi của ông là:", "9 × 7", "tuổi"], ["Ông hơn con số tuổi là:", "63 − 9", "tuổi"]]],
        ["Ngày thứ nhất bán được 2 150 kg thóc, ngày thứ hai bán được gấp 2 lần ngày thứ nhất. Hỏi cả hai ngày bán được bao nhiêu ki-lô-gam thóc?", [["Ngày thứ hai bán được số ki-lô-gam thóc là:", "2150 × 2", "kg"], ["Cả hai ngày bán được số ki-lô-gam thóc là:", "2150 + 4300", "kg"]]]
      ]
    },
    {
      id: "hai-buoc-nhan", ten: "Hai bước: nhân, chia cùng cộng, trừ", mod: "m-multiply-divide", bieuTuong: "bac",
      nhan: "Có nhiều nhóm bằng nhau và thêm phần lẻ, hoặc bớt đi rồi mới chia.",
      cach: ["Tự hỏi: muốn trả lời câu hỏi của bài, mình còn thiếu số nào?", "Bước 1: tìm số còn thiếu đó.", "Bước 2: trả lời câu hỏi của bài."],
      hinh: ["nhom", 4, 6, "keo", 3],
      bai: [
        ["Mẹ mua 5 hộp sữa chua, mỗi hộp 4 cốc. Cả nhà đã ăn 7 cốc. Hỏi còn lại bao nhiêu cốc sữa chua?", [["Mẹ mua số cốc sữa chua là:", "4 × 5", "cốc"], ["Còn lại số cốc sữa chua là:", "20 − 7", "cốc"]]],
        ["Có 50 quả trứng, đã dùng 14 quả. Số trứng còn lại xếp đều vào 6 khay. Hỏi mỗi khay có bao nhiêu quả trứng?", [["Số quả trứng còn lại là:", "50 − 14", "quả trứng"], ["Mỗi khay có số quả trứng là:", "36 : 6", "quả trứng"]]],
        ["Cherry có 27 bông hoa vải, Berry có 21 bông. Hai bạn gộp lại rồi kết thành các vòng, mỗi vòng 8 bông. Hỏi kết được bao nhiêu vòng hoa?", [["Cả hai bạn có số bông hoa vải là:", "27 + 21", "bông hoa"], ["Kết được số vòng hoa là:", "48 : 8", "vòng hoa"]]],
        ["Một cửa hàng nhập 6 thùng bút, mỗi thùng 125 chiếc. Cửa hàng đã bán 300 chiếc. Hỏi cửa hàng còn lại bao nhiêu chiếc bút?", [["Cửa hàng đã nhập số chiếc bút là:", "125 × 6", "chiếc bút"], ["Cửa hàng còn lại số chiếc bút là:", "750 − 300", "chiếc bút"]]],
        ["Lớp 3B xếp thành 4 hàng, mỗi hàng 8 bạn, và còn 3 bạn cầm cờ đứng riêng. Hỏi lớp 3B có tất cả bao nhiêu bạn?", [["Số bạn đứng trong 4 hàng là:", "8 × 4", "bạn"], ["Lớp 3B có tất cả số bạn là:", "32 + 3", "bạn"]]],
        ["Một xe chở 3 bao ngô, mỗi bao 45 kg và một bao đậu nặng 30 kg. Hỏi xe chở tất cả bao nhiêu ki-lô-gam?", [["3 bao ngô nặng số ki-lô-gam là:", "45 × 3", "kg"], ["Xe chở tất cả số ki-lô-gam là:", "135 + 30", "kg"]]],
        ["Thùng có 72 lít dầu. Người ta rót ra 5 can, mỗi can 10 lít. Hỏi trong thùng còn lại bao nhiêu lít dầu?", [["Số lít dầu đã rót ra là:", "10 × 5", "lít"], ["Trong thùng còn lại số lít dầu là:", "72 − 50", "lít"]]]
      ]
    },
    {
      id: "rut-ve-don-vi", ten: "Tìm một phần trước (rút về đơn vị)", mod: "m-10000", bieuTuong: "mot",
      nhan: "Biết nhiều phần bằng nhau, hỏi một số phần khác.",
      cach: ["Bước 1: chia để tìm giá trị của một phần.", "Bước 2: nhân để tìm giá trị của nhiều phần.", "Hai bước này luôn là: chia trước, nhân sau (khi hỏi giá trị của nhiều phần)."],
      hinh: ["nhom", 3, 8, "keo"],
      bai: [
        ["Có 3 túi kẹo như nhau đựng 24 chiếc kẹo. Hỏi 5 túi kẹo như thế có bao nhiêu chiếc kẹo?", [["Mỗi túi có số chiếc kẹo là:", "24 : 3", "chiếc kẹo"], ["5 túi có số chiếc kẹo là:", "8 × 5", "chiếc kẹo"]], ["nhom", 3, 8, "keo"]],
        ["Có 35 lít mật ong đựng đều trong 7 can. Hỏi 4 can như thế đựng bao nhiêu lít mật ong?", [["Mỗi can đựng số lít mật ong là:", "35 : 7", "lít"], ["4 can đựng số lít mật ong là:", "5 × 4", "lít"]]],
        ["Mua 4 quyển vở hết 36 nghìn đồng. Hỏi mua 6 quyển vở như thế hết bao nhiêu nghìn đồng?", [["Mua một quyển vở hết số tiền là:", "36 : 4", "nghìn đồng"], ["Mua 6 quyển vở hết số tiền là:", "9 × 6", "nghìn đồng"]]],
        ["5 thùng sách như nhau có 1 205 quyển. Hỏi 3 thùng sách như thế có bao nhiêu quyển?", [["Mỗi thùng có số quyển sách là:", "1205 : 5", "quyển"], ["3 thùng có số quyển sách là:", "241 × 3", "quyển"]]],
        ["Một vòi nước chảy trong 6 phút được 90 lít. Hỏi trong 8 phút vòi đó chảy được bao nhiêu lít nước?", [["Mỗi phút vòi chảy được số lít nước là:", "90 : 6", "lít"], ["Trong 8 phút vòi chảy được số lít nước là:", "15 × 8", "lít"]]],
        ["May 5 bộ váy búp bê hết 10 m vải. Hỏi may 9 bộ váy như thế hết bao nhiêu mét vải?", [["May một bộ váy hết số mét vải là:", "10 : 5", "m"], ["May 9 bộ váy hết số mét vải là:", "2 × 9", "m"]]]
      ]
    },
    {
      id: "co-du", ten: "Bài toán có dư", mod: "m-multiply-divide", bieuTuong: "du",
      nhan: "Chia không hết. Câu hỏi có chữ: nhiều nhất, ít nhất, thừa bao nhiêu.",
      cach: ["Làm phép chia có dư.", "Hỏi “nhiều nhất” thì lấy thương, phần dư bỏ ra ngoài.", "Hỏi “cần ít nhất” để chứa hết thì lấy thương cộng thêm 1."],
      hinh: ["nhom", 5, 4, "cherry", 3], du: true,
      bai: [
        ["Có 23 quả cherry, xếp vào các đĩa, mỗi đĩa 4 quả. Hỏi xếp được nhiều nhất bao nhiêu đĩa đủ 4 quả và còn thừa mấy quả?", [["Thực hiện phép chia:", "23 : 4", "đĩa"]], ["nhom", 5, 4, "cherry", 3]],
        ["Có 31 m vải, may mỗi bộ quần áo hết 3 m. Hỏi may được nhiều nhất bao nhiêu bộ quần áo và còn thừa mấy mét vải?", [["Thực hiện phép chia:", "31 : 3", "bộ"]]],
        ["Có 50 bông hoa, bó mỗi bó 8 bông. Hỏi bó được nhiều nhất bao nhiêu bó và còn thừa mấy bông?", [["Thực hiện phép chia:", "50 : 8", "bó"]]],
        ["Lớp 3A có 33 học sinh, phòng học chỉ có loại bàn 2 chỗ ngồi. Hỏi cần ít nhất bao nhiêu bàn để cả lớp đều có chỗ?", [["Thực hiện phép chia:", "33 : 2", "bàn"], ["Còn 1 bạn nên cần thêm 1 bàn. Số bàn cần ít nhất là:", "16 + 1", "bàn"]]],
        ["Có 45 bạn đi tham quan, mỗi xe chở được nhiều nhất 7 bạn. Hỏi cần ít nhất bao nhiêu xe để chở hết các bạn?", [["Thực hiện phép chia:", "45 : 7", "xe"], ["Còn 3 bạn nên cần thêm 1 xe. Số xe cần ít nhất là:", "6 + 1", "xe"]]],
        ["Có 100 quyển vở, chia mỗi bạn 6 quyển. Hỏi chia được cho nhiều nhất bao nhiêu bạn và còn thừa mấy quyển?", [["Thực hiện phép chia:", "100 : 6", "bạn"]]]
      ]
    },
    {
      id: "chu-vi-dien-tich", ten: "Chu vi, diện tích trong đời sống", mod: "m-shapes", bieuTuong: "hinh",
      nhan: "Làm hàng rào, viền khăn, đi một vòng là chu vi. Lát nền, dán giấy, trồng kín là diện tích.",
      cach: ["Xem bài hỏi đường bao quanh (chu vi) hay phần bề mặt (diện tích).", "Kiểm tra các số đo đã cùng đơn vị chưa.", "Viết đơn vị: cm, m cho chu vi; cm² cho diện tích."],
      hinh: ["hcn", 8, 5, "m"],
      bai: [
        ["Vườn rau hình chữ nhật dài 8 m, rộng 5 m. Bà rào lưới xung quanh vườn. Hỏi bà cần bao nhiêu mét lưới?", [["Số mét lưới bà cần là:", "(8 + 5) × 2", "m"]], ["hcn", 8, 5, "m"]],
        ["Chiếc khăn hình vuông có cạnh 9 dm. Cherry khâu viền ren xung quanh khăn. Hỏi cần bao nhiêu đề-xi-mét ren?", [["Số đề-xi-mét ren cần là:", "9 × 4", "dm"]], ["vuong", 9, "dm"]],
        ["Tấm bưu thiếp hình chữ nhật dài 9 cm, rộng 6 cm. Hỏi diện tích tấm bưu thiếp là bao nhiêu xăng-ti-mét vuông?", [["Diện tích tấm bưu thiếp là:", "9 × 6", "cm²"]], ["hcn", 9, 6, "cm", 1]],
        ["Miếng nhãn vở hình vuông có cạnh 5 cm. Hỏi diện tích miếng nhãn vở là bao nhiêu xăng-ti-mét vuông?", [["Diện tích miếng nhãn vở là:", "5 × 5", "cm²"]], ["vuong", 5, "cm", 1]],
        ["Mảnh giấy màu hình chữ nhật có chiều rộng 4 cm, chiều dài gấp 3 lần chiều rộng. Hỏi diện tích mảnh giấy là bao nhiêu xăng-ti-mét vuông?", [["Chiều dài mảnh giấy là:", "4 × 3", "cm"], ["Diện tích mảnh giấy là:", "12 × 4", "cm²"]]],
        ["Sân trường hình chữ nhật có chiều dài 50 m, chiều rộng ngắn hơn chiều dài 18 m. Hỏi chu vi sân trường là bao nhiêu mét?", [["Chiều rộng sân trường là:", "50 − 18", "m"], ["Chu vi sân trường là:", "(50 + 32) × 2", "m"]]],
        ["Một hình vuông có chu vi 36 cm. Hỏi diện tích hình vuông đó là bao nhiêu xăng-ti-mét vuông?", [["Cạnh hình vuông dài là:", "36 : 4", "cm"], ["Diện tích hình vuông là:", "9 × 9", "cm²"]]]
      ]
    },
    {
      id: "doi-song", ten: "Tiền, thời gian, cân nặng", mod: "m-time-data", bieuTuong: "tien",
      nhan: "Đề nói về mua bán, giờ giấc, cân nặng, lượng nước.",
      cach: ["Đổi về cùng đơn vị trước khi tính.", "Mua hàng: tiền trả lại = tiền đưa − tiền hàng.", "Thời gian: 1 giờ = 60 phút, 1 ngày = 24 giờ, 1 tuần = 7 ngày."],
      hinh: ["tien", 50000, 20000],
      bai: [
        ["Mẹ mua một bó hoa giá 45 000 đồng và một túi cam giá 38 000 đồng. Hỏi mẹ mua hết bao nhiêu tiền?", [["Mẹ mua hết số tiền là:", "45000 + 38000", "đồng"]]],
        ["Cherry mua 3 quyển truyện, mỗi quyển giá 12 000 đồng. Cherry đưa cô bán hàng tờ 50 000 đồng. Hỏi cô trả lại Cherry bao nhiêu tiền?", [["3 quyển truyện có giá tiền là:", "12000 × 3", "đồng"], ["Cô bán hàng trả lại Cherry số tiền là:", "50000 − 36000", "đồng"]], ["tien", 50000]],
        ["Một hộp kẹo cả vỏ nặng 500 g, vỏ hộp nặng 80 g. Hỏi số kẹo trong hộp nặng bao nhiêu gam?", [["Số kẹo trong hộp nặng là:", "500 − 80", "g"]]],
        ["Bình có 1 lít sữa (1 lít = 1 000 ml). Mẹ rót ra 4 cốc, mỗi cốc 200 ml. Hỏi trong bình còn lại bao nhiêu mi-li-lít sữa?", [["Số mi-li-lít sữa mẹ đã rót là:", "200 × 4", "ml"], ["Trong bình còn lại số mi-li-lít sữa là:", "1000 − 800", "ml"]], ["coc", 1000]],
        ["Mỗi ngày Berry tập đàn 25 phút. Hỏi trong một tuần Berry tập đàn bao nhiêu phút?", [["Trong một tuần Berry tập đàn số phút là:", "25 × 7", "phút"]]],
        ["Bạn Nam có 100 000 đồng. Nam mua hộp bút giá 35 000 đồng và ủng hộ quỹ từ thiện 20 000 đồng. Hỏi Nam còn lại bao nhiêu tiền?", [["Nam đã dùng số tiền là:", "35000 + 20000", "đồng"], ["Nam còn lại số tiền là:", "100000 − 55000", "đồng"]], ["tien", 100000]],
        ["Đi từ nhà đến trường hết 15 phút, từ trường đến nhà bà hết 28 phút. Hỏi đi từ nhà qua trường rồi đến nhà bà hết bao nhiêu phút?", [["Đi từ nhà qua trường rồi đến nhà bà hết số phút là:", "15 + 28", "phút"]]]
      ]
    }
  ];

  const so = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const dep = bt => bt.replace(/\d+/g, so);
  // Tính giá trị phép tính viết bằng dấu lớp 3 (chỉ gồm số, + − × : và ngoặc).
  function tinh(bt) {
    const tk = bt.match(/\d+|[+−×:()]/g); let i = 0;
    const nguyen = () => { const t = tk[i++]; if (t === "(") { const v = tong(); i++; return v; } return Number(t); };
    const tich = () => { let v = nguyen(); while (tk[i] === "×" || tk[i] === ":") { const d = tk[i++], w = nguyen(); v = d === "×" ? v * w : v / w; } return v; };
    const tong = () => { let v = tich(); while (tk[i] === "+" || tk[i] === "−") { const d = tk[i++], w = tich(); v = d === "+" ? v + w : v - w; } return v; };
    return tong();
  }
  // Phép tính nhiễu: đổi dấu, giữ các số.
  function nhieu(bt) {
    const ngoac = /\((\d+) \+ (\d+)\) × 2/.exec(bt); if (ngoac) return [`${ngoac[1]} × ${ngoac[2]}`, `${ngoac[1]} + ${ngoac[2]}`];
    const [, a, d, b] = /^(\d+) (.) (\d+)$/.exec(bt), doi = { "+": ["−", "×"], "−": ["+", ":"], "×": ["+", ":"], ":": ["−", "×"] }[d], A = Math.max(a, b), B = Math.min(a, b);
    return doi.map(x => x === "−" || x === ":" ? `${A} ${x} ${B}` : `${a} ${x} ${b}`);
  }
  let k = 0;
  DANG.forEach(d => {
    d.bai = d.bai.map(([de, buoc, fig], i) => {
      const b = { id: `lv-${d.id}-${i}`, de, fig, buoc: buoc.map(([loi, bt, dv]) => { const v = tinh(bt), chiaDu = !Number.isInteger(v), m = /^(\d+) : (\d+)$/.exec(bt); const kq = chiaDu ? Math.floor(v) : v, du = chiaDu ? m[1] % m[2] : 0; return { loi, bt, dep: dep(bt), kq, du, dv, sai: nhieu(bt).map(dep) }; }) };
      const cuoi = b.buoc[b.buoc.length - 1], dvc = cuoi.dv;
      b.dapSo = d.id === "co-du" && b.buoc.length === 1 ? `${so(cuoi.kq)} ${dvc}, thừa ${cuoi.du} ${/quả/.test(de) ? "quả" : /mét vải/.test(de) ? "m vải" : /bông/.test(de) ? "bông" : "quyển"}` : `${so(cuoi.kq)} ${dvc}`;
      b.baiGiai = b.buoc.map(s => `${s.loi} ${s.dep} = ${so(s.kq)}${s.du ? ` (dư ${s.du})` : dvLan(s.dv) ? " (lần)" : ` (${s.dv})`}`);
      return b;
    });
    d.mau = d.bai[0];
    // Đưa bài vào kho câu hỏi của chặng tương ứng.
    const m = window.GRADE3_COURSES && window.GRADE3_COURSES.math.modules.find(x => x.id === d.mod);
    if (m) d.bai.forEach(b => {
      const cuoi = b.buoc[b.buoc.length - 1], coDu = d.id === "co-du" && b.buoc.length === 1;
      m.questions.push({ id: b.id, kieu: "nhap", loiVan: d.id, level: b.buoc.length > 1 ? "Thử thách" : "Luyện tập", context: "", prompt: coDu ? b.de.replace(/ và còn thừa.*\?$/, "?") : b.de, dapAn: String(cuoi.kq), donVi: cuoi.dv, options: [`${so(cuoi.kq)} ${cuoi.dv}`], answer: 0, fig: b.fig, hint: d.cach[0] + (b.buoc.length > 1 ? " Bài này cần hai bước tính." : ""), explanation: b.baiGiai.join(" ") + " Đáp số: " + b.dapSo + "." }); k += 1;
    });
  });
  function dvLan(dv) { return dv === "lần"; }

  window.TOAN_LOI_VAN = { dang: DANG, so, soBai: k, tinh };
})();
