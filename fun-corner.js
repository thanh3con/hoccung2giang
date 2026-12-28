// Dữ liệu Kiến thức chi tiết theo giai đoạn, Mẹo học nhanh, Bảng đổi đơn vị, Xem đồng hồ, Hình học (ký hiệu & cách vẽ),
// 20 Truyện ngụ ngôn, 24 Đố vui dân gian, 24 Đố tư duy, 12 Truyện vui & 4 Mini-game
window.GRADE3_FUN = {
  knowledgeStages: [
    {
      id: "mid-hk1",
      examId: "mid-hk1",
      title: "Giai đoạn 1: Giữa học kì I",
      icon: "🍂",
      subtitle: "Ôn nền tảng số đến 1 000, bảng nhân chia 2–9, từ loại và câu kể",
      math: [
        {
          lead: "Cấu tạo và so sánh số đến 1 000:",
          text: "Mỗi số có ba chữ số gồm hàng trăm, hàng chục và hàng đơn vị. So sánh lần lượt từ hàng trăm → hàng chục → hàng đơn vị.",
          example: "Số 609 gồm 6 trăm, 0 chục, 9 đơn vị (viết thành tổng: 609 = 600 + 9). So sánh: 609 < 690 vì cùng 6 trăm nhưng 0 chục < 9 chục."
        },
        {
          lead: "Cộng, trừ có nhớ & Tính thuận tiện:",
          text: "Đặt tính thẳng cột theo từng hàng, tính từ phải sang trái. Khi cộng nhiều số, nhóm các cặp có đuôi cộng lại bằng 10 để tạo số tròn chục, tròn trăm.",
          example: "125 + 340 + 75 = (125 + 75) + 340 = 200 + 340 = 540. Đặt trừ: 425 - 138 = 287."
        },
        {
          lead: "Bảng nhân, chia 2 đến 9 & Tìm thành phần chưa biết:",
          text: "Muốn tìm thừa số chưa biết, lấy tích chia cho thừa số đã biết. Muốn tìm số bị chia, lấy thương nhân với số chia.",
          example: "Tìm x biết: x × 7 = 56 → x = 56 : 7 = 8. Tìm y biết: y : 6 = 9 → y = 9 × 6 = 54."
        },
        {
          lead: "Gấp lên, giảm đi nhiều lần & Một phần mấy:",
          text: "Gấp một số lên a lần → lấy số đó nhân a. Giảm một số đi a lần → lấy số đó chia a. Tìm 1/a của một số → chia số đó cho a.",
          example: "Gấp 7 lên 4 lần được 7 × 4 = 28. Tìm 1/6 của 42 quả cam: 42 : 6 = 7 (quả cam)."
        }
      ],
      vietnamese: [
        {
          lead: "Từ chỉ sự vật:",
          text: "Là những từ gọi tên người, con vật, cây cối, đồ vật, hiện tượng tự nhiên (trả lời câu hỏi Ai? Cái gì? Con gì?).",
          example: "Cô giáo, học sinh (người); cây phượng, bông hoa (cây cối); quyển vở, trống trường (đồ vật); bầu trời, cơn mưa (tự nhiên)."
        },
        {
          lead: "Từ chỉ hoạt động & Từ chỉ đặc điểm:",
          text: "Từ chỉ hoạt động nêu việc làm (trả lời Làm gì?). Từ chỉ đặc điểm nêu màu sắc, hình dáng, tính nết (trả lời Thế nào?).",
          example: "Hoạt động: đọc sách, chạy nhảy, tưới cây. Đặc điểm: xanh biếc, chăm chỉ, ngăn nắp, rực rỡ."
        },
        {
          lead: "Kiểu câu kể:",
          text: "Dùng để kể, tả hoặc giới thiệu về sự vật, sự việc; cuối câu kể luôn đặt dấu chấm (.).",
          example: "Em là học sinh lớp 3A. / Sân trường hôm nay rợp bóng cây phượng vĩ."
        },
        {
          lead: "Phương pháp Đọc hiểu 2 lượt:",
          text: "Lượt 1 đọc to nắm cốt truyện (ai, ở đâu, chuyện gì xảy ra); lượt 2 đọc thầm và gạch chân từ khóa trả lời đúng trọng tâm câu hỏi.",
          example: "Câu hỏi 'Vì sao bạn nhỏ rất vui?' → Tìm trong bài các từ 'vì', 'bởi vì', 'nên' để chép đủ ý."
        }
      ]
    },
    {
      id: "end-hk1",
      examId: "end-hk1",
      title: "Giai đoạn 2: Cuối học kì I",
      icon: "🎄",
      subtitle: "Nhân chia số nhiều chữ số, biểu thức số, chu vi, biện pháp so sánh và câu hỏi – câu cảm",
      math: [
        {
          lead: "Nhân, chia số có 2–3 chữ số với số có 1 chữ số:",
          text: "Phép nhân thực hiện từ phải sang trái; phép chia thực hiện từ trái sang phải. Trong phép chia có dư, số dư luôn nhỏ hơn số chia.",
          example: "124 × 3 = 372. Phép chia có dư: 86 : 8 = 10 (dư 6). Số dư lớn nhất khi chia cho 8 là 7."
        },
        {
          lead: "Tính giá trị biểu thức số:",
          text: "Quy tắc vàng: Tính trong ngoặc đơn (...) trước → Nhân, chia trước → Cộng, trừ sau. Nếu chỉ có cộng–trừ hoặc nhân–chia thì tính từ trái sang phải.",
          example: "(245 + 155) : 5 = 400 : 5 = 80. Biểu thức 120 × 4 - 80 = 480 - 80 = 400."
        },
        {
          lead: "Hình tròn, góc vuông và hình khối:",
          text: "Đường kính gấp 2 lần bán kính. Trung điểm chia đoạn thẳng thành hai phần bằng nhau. Dùng ê ke để kiểm tra góc vuông.",
          example: "Bán kính 4 cm thì đường kính 4 × 2 = 8 cm. Khối lập phương có 6 mặt, 8 đỉnh, 12 cạnh."
        },
        {
          lead: "Giải bài toán bằng hai bước tính:",
          text: "Đọc kĩ dữ kiện, xác định đại lượng trung gian cần tìm ở bước 1 trước khi tính câu hỏi chính ở bước 2.",
          example: "Ngày 1 bán 120 quyển, ngày 2 bán gấp đôi ngày 1. Bước 1: Ngày 2 bán 120 × 2 = 240. Bước 2: Cả hai ngày: 120 + 240 = 360 (quyển)."
        },
        {
          lead: "Đổi đơn vị đo độ dài, khối lượng, dung tích:",
          text: "Luôn đổi về cùng một đơn vị trước khi cộng, trừ hoặc so sánh (xem chi tiết ở Bảng đổi đơn vị trong mục Mẹo hay).",
          example: "2 m 35 cm = 235 cm; 1 kg 250 g = 1 250 g; 1 lít - 350 ml = 1 000 ml - 350 ml = 650 ml."
        }
      ],
      vietnamese: [
        {
          lead: "Biện pháp so sánh:",
          text: "Đối chiếu hai sự vật có nét tương đồng bằng các từ so sánh ('như', 'là', 'tựa như', 'như là') giúp câu văn sinh động, giàu hình ảnh.",
          example: "Nắng vàng trải dài trên cánh đồng như mật ong. / Trái Đất là ngôi nhà chung của muôn loài."
        },
        {
          lead: "Câu hỏi & Câu cảm:",
          text: "Câu hỏi dùng để hỏi điều chưa biết, cuối câu có dấu (?). Câu cảm bộc lộ cảm xúc (vui, ngạc nhiên, thán phục), thường có 'quá, lắm, thật, biết bao' và dấu (!).",
          example: "Câu hỏi: Cậu đã chuẩn bị xong sách vở chưa? / Câu cảm: Bông hoa phượng nở đỏ rực đẹp biết bao!"
        },
        {
          lead: "Dấu phẩy & Dấu hai chấm:",
          text: "Dấu phẩy ngăn cách các bộ phận cùng chức vụ hoặc tách bộ phận chỉ thời gian, nơi chốn. Dấu hai chấm báo hiệu lời nói trực tiếp hoặc phần liệt kê.",
          example: "Mùa xuân, hoa đào, hoa mai đua nhau nở. / Trong cặp em có: sách giáo khoa, vở viết và hộp bút."
        },
        {
          lead: "Viết đoạn văn tả đồ vật / người thân:",
          text: "Xây dựng đủ 3 phần: Mở bài (giới thiệu) → Thân bài (tả 2–3 đặc điểm nổi bật + 1 câu so sánh) → Kết bài (tình cảm, cách giữ gìn).",
          example: "Mở bài: Em rất thích chiếc cặp sách màu hồng mẹ tặng. Thân bài: Chiếc cặp hình chữ nhật, gọn nhẹ như người bạn nhỏ..."
        }
      ]
    },
    {
      id: "mid-hk2",
      examId: "mid-hk2",
      title: "Giai đoạn 3: Giữa học kì II",
      icon: "🌷",
      subtitle: "Các số đến 10 000, số La Mã, chu vi, diện tích, câu khiến và chính tả",
      math: [
        {
          lead: "Các số đến 10 000 & Làm tròn số:",
          text: "Số có 4 chữ số gồm hàng nghìn, trăm, chục, đơn vị. Khi làm tròn đến hàng nghìn: nếu chữ số hàng trăm ≥ 5 thì làm tròn lên, dưới 5 thì giữ nguyên.",
          example: "Làm tròn 4 680 đến hàng nghìn → vì hàng trăm là 6 ≥ 5 nên làm tròn thành 5 000. Số 4 320 → làm tròn thành 4 000."
        },
        {
          lead: "Chữ số La Mã từ I đến XX:",
          text: "Ba kí hiệu gốc: I = 1, V = 5, X = 10. Viết I bên trái V hoặc X thì bớt 1; viết bên phải thì cộng thêm.",
          example: "IV = 5 - 1 = 4; VI = 5 + 1 = 6; IX = 10 - 1 = 9; XIV = 14; XIX = 19; XX = 20."
        },
        {
          lead: "Chu vi, diện tích hình chữ nhật, hình vuông:",
          text: "Chu vi hình chữ nhật = (dài + rộng) × 2, hình vuông = cạnh × 4. Diện tích hình chữ nhật = dài × rộng, hình vuông = cạnh × cạnh. Các cạnh phải cùng đơn vị đo.",
          example: "Hình chữ nhật dài 5 cm, rộng 3 cm: chu vi (5 + 3) × 2 = 16 cm, diện tích 5 × 3 = 15 cm²."
        },
        {
          lead: "Bài toán rút về đơn vị:",
          text: "Bước 1 tìm giá trị của 1 phần (dùng phép chia). Bước 2 tìm giá trị của nhiều phần (dùng phép nhân).",
          example: "Mua 4 quyển vở hết 32 000 đồng. Hỏi mua 7 quyển hết bao nhiêu? Bước 1: 1 quyển = 32 000 : 4 = 8 000 đ. Bước 2: 7 quyển = 8 000 × 7 = 56 000 đ."
        }
      ],
      vietnamese: [
        {
          lead: "Kiểu câu khiến (câu cầu khiến):",
          text: "Dùng để nêu yêu cầu, đề nghị, lời khuyên; thường có các từ 'hãy, đừng, chớ, đi, nào, nhé' và kết thúc bằng dấu (!) hoặc dấu (.).",
          example: "Chúng ta hãy cùng nhau giữ gìn sân trường sạch đẹp nhé! / Em đừng quên mang theo áo mưa!"
        },
        {
          lead: "Từ cùng nghĩa & Từ trái nghĩa:",
          text: "Từ cùng nghĩa có nghĩa giống hoặc gần giống nhau; từ trái nghĩa có nghĩa đối lập nhau hoàn toàn.",
          example: "Cùng nghĩa: đoàn kết – gắn bó; chăm chỉ – siêng năng. Trái nghĩa: trung thực – gian dối; khiêm tốn – kiêu ngạo."
        },
        {
          lead: "Mẹo chính tả âm đầu & dấu thanh:",
          text: "Khi phân vân ch/tr, s/x, l/n, r/d/gi hay hỏi/ngã, hãy thử tạo từ ghép hoặc từ láy quen thuộc để kiểm tra.",
          example: "Viết đúng: lan tỏa (không phải nan tỏa), chăm chút (ch), chia sẻ (s), rả rích (r), di tích (d), hãnh diện (dấu ngã)."
        },
        {
          lead: "Kể lại câu chuyện theo 3 chặng:",
          text: "Trình bày mạch lạc: Mở đầu (giới thiệu nhân vật, hoàn cảnh) → Diễn biến (sự việc chính, lời thoại) → Kết thúc (bài học rút ra).",
          example: "Truyện 'Con quạ và cái bình': Quạ khát nước → thả từng viên sỏi vào bình → nước dâng lên, Quạ uống được nước."
        }
      ]
    },
    {
      id: "end-year",
      examId: "end-year",
      title: "Giai đoạn 4: Cuối năm lớp 3",
      icon: "🏆",
      subtitle: "Các số đến 100 000, diện tích, xem đồng hồ, tiền Việt Nam và tổng ôn Tiếng Việt",
      math: [
        {
          lead: "Các số đến 100 000 & Tính nhẩm nhanh:",
          text: "Số có 5 chữ số gồm hàng chục nghìn, nghìn, trăm, chục, đơn vị. Nhẩm nhanh các số tròn nghìn bằng cách cộng trừ phần nghìn.",
          example: "Trong số 75 420, chữ số 5 ở hàng nghìn có giá trị 5 000. Tính nhẩm: 45 000 + 35 000 - 20 000 = 60 000."
        },
        {
          lead: "Diện tích Hình chữ nhật & Hình vuông:",
          text: "Diện tích HCN = chiều dài × chiều rộng (cùng đơn vị đo, kết quả ghi cm²). Diện tích hình vuông = cạnh × cạnh.",
          example: "HCN dài 9 cm, rộng 5 cm → Diện tích S = 9 × 5 = 45 cm². Hình vuông cạnh 6 cm → S = 6 × 6 = 36 cm²."
        },
        {
          lead: "Xem đồng hồ (giờ hơn, giờ kém) & Lịch:",
          text: "Đổi giờ kém bằng cách lùi 1 giờ và lấy 60 trừ số phút kém. Nhớ các tháng có 30 ngày: 4, 6, 9, 11; tháng 2 có 28 hoặc 29 ngày.",
          example: "8 giờ kém 15 phút = 7 giờ 45 phút. Bắt đầu lúc 7 giờ 15 phút, học 30 phút → xong lúc 7 giờ 45 phút."
        },
        {
          lead: "Tiền Việt Nam & Khả năng xảy ra (Xác suất):",
          text: "Biết tính tổng tiền hàng và tiền trả lại. Phân biệt 3 mức khả năng: Chắc chắn, Có thể, Không thể.",
          example: "Mua 3 hộp sữa giá 18 000 đ/hộp = 54 000 đ. Đưa tờ 100 000 đ → nhận lại 100 000 - 54 000 = 46 000 đồng."
        }
      ],
      vietnamese: [
        {
          lead: "Quy tắc viết hoa tên riêng Việt Nam:",
          text: "Khi viết tên người và tên địa lí Việt Nam, phải viết hoa chữ cái đầu của TẤT CẢ các tiếng tạo thành tên riêng đó.",
          example: "Viết đúng: Hà Nội, Thành phố Hồ Chí Minh, Vịnh Hạ Long, Sông Hồng, Nguyễn Trãi."
        },
        {
          lead: "Tổng ôn 4 kiểu câu Tiếng Việt 3:",
          text: "Phân biệt chuẩn xác và biết đặt câu theo yêu cầu: Câu kể (.), Câu hỏi (?), Câu cảm (!), Câu khiến (! hoặc .).",
          example: "Cùng chủ đề cây xanh: Cây phượng nở hoa đỏ rực. (Kể) / Cây phượng nở hoa đẹp quá! (Cảm) / Hãy cùng tưới cây nhé! (Khiến)"
        },
        {
          lead: "Cảm thụ hình ảnh & Ý nghĩa tục ngữ:",
          text: "Hiểu lời khuyên của các câu tục ngữ quen thuộc và nhận diện chi tiết đẹp trong thơ văn về quê hương, Trái Đất.",
          example: "'Có công mài sắt, có ngày nên kim' → khuyên kiên trì rèn luyện. 'Uống nước nhớ nguồn' → khuyên biết ơn thế hệ đi trước."
        },
        {
          lead: "Viết đoạn văn hoàn chỉnh 6–8 câu:",
          text: "Viết đúng chủ đề, trình bày sạch đẹp (lùi đầu dòng 1 ô), kết hợp ít nhất 1 câu so sánh hoặc câu cảm để bài viết giàu cảm xúc.",
          example: "Em yêu biết bao những buổi sáng mùa hè ở quê ngoại! Cánh đồng lúa chín vàng rực như tấm thảm khổng lồ..."
        }
      ]
    }
  ],

  // BẢNG ĐỔI ĐƠN VỊ ĐO CHI TIẾT (TÁCH RIÊNG)
  unitConversion: {
    lengthLadder: ["km", "hm", "dam", "m", "dm", "cm", "mm"],
    groups: [
      {
        title: "📏 Bảng đổi đơn vị Độ dài",
        color: "math",
        rule: "Quy tắc nhớ nhanh: Mỗi đơn vị lớn hơn gấp 10 lần đơn vị bé hơn liền kề (sang phải thêm một số 0, sang trái bớt một số 0).",
        rows: [
          ["1 km", "= 1 000 m", "Ví dụ: 3 km = 3 000 m"],
          ["1 m", "= 10 dm = 100 cm = 1 000 mm", "Ví dụ: 2 m 35 cm = 235 cm"],
          ["1 dm", "= 10 cm = 100 mm", "Ví dụ: 5 dm 4 cm = 54 cm"],
          ["1 cm", "= 10 mm", "Ví dụ: 8 cm 5 mm = 85 mm"]
        ]
      },
      {
        title: "⚖️ Bảng đổi đơn vị Khối lượng",
        color: "vietnamese",
        rule: "Quy tắc nhớ nhanh: Ki-lô-gam (kg) lớn gấp 1 000 lần gam (g).",
        rows: [
          ["1 kg", "= 1 000 g", "Ví dụ: 4 kg = 4 000 g"],
          ["1/2 kg (nửa cân)", "= 500 g", "Ví dụ: 1 kg 500 g = 1 500 g"],
          ["1 kg 250 g", "= 1 250 g", "Ví dụ: 2 kg 80 g = 2 080 g"]
        ]
      },
      {
        title: "🥛 Bảng đổi đơn vị Dung tích",
        color: "math",
        rule: "Quy tắc nhớ nhanh: Lít (l) lớn gấp 1 000 lần mi-li-lít (ml).",
        rows: [
          ["1 lít (1 l)", "= 1 000 ml", "Ví dụ: 2 lít = 2 000 ml"],
          ["1/2 lít", "= 500 ml", "Ví dụ: 1 cốc nước lớn ≈ 250 ml"],
          ["1 lít 250 ml", "= 1 250 ml", "Ví dụ: 1 l - 400 ml = 600 ml"]
        ]
      },
      {
        title: "📅 Bảng đổi đơn vị Thời gian",
        color: "vietnamese",
        rule: "Quy tắc nhớ nhanh: Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 ngày (năm nhuận 29 ngày); các tháng còn lại có 31 ngày.",
        rows: [
          ["1 năm", "= 12 tháng = 365 ngày (nhuận: 366)", "1 năm có 4 quý"],
          ["1 tuần lễ", "= 7 ngày", "Từ Thứ Hai đến Chủ Nhật"],
          ["1 ngày", "= 24 giờ", "Sáng, trưa, chiều, tối, đêm"],
          ["1 giờ", "= 60 phút", "1/2 giờ = 30 phút; 1/4 giờ = 15 phút"],
          ["1 phút", "= 60 giây", "Ví dụ: 2 giờ 15 phút = 135 phút"]
        ]
      }
    ]
  },

  // HƯỚNG DẪN XEM ĐỒNG HỒ (TÁCH RIÊNG)
  clockGuide: [
    {
      title: "1. Giờ đúng (Kim dài chỉ số 12)",
      label: "3 giờ đúng (3:00)",
      h: 3, m: 0,
      rule: "Cách đọc: Khi kim phút (kim dài màu hồng) chỉ thẳng số 12, kim giờ (kim ngắn màu đen) chỉ số nào thì đọc đúng giờ đó."
    },
    {
      title: "2. Giờ hơn & Giờ rưỡi (Kim dài nửa bên phải)",
      label: "7 giờ 30 phút (7 giờ rưỡi)",
      h: 7, m: 30,
      rule: "Cách đọc: Lấy số kim phút chỉ nhân với 5 để ra số phút (số 6 → 6 × 5 = 30 phút, gọi là giờ rưỡi)."
    },
    {
      title: "3. Giờ kém (Kim dài nửa bên trái)",
      label: "7 giờ 45 phút = 8 giờ kém 15",
      h: 7, m: 45,
      rule: "Cách đổi nhanh: Khi kim phút chỉ quá số 6 (số 9 là 45 phút), còn thiếu 60 - 45 = 15 phút nữa là đến 8 giờ → đọc là 8 giờ kém 15 phút."
    }
  ],

  // HÌNH HỌC: GHI CHÚ KÝ HIỆU & CÁCH VẼ CÁC LOẠI ĐƯỜNG
  geometryGuide: {
    symbols: [
      { sym: "A, B, C, O, M", meaning: "Ký hiệu Điểm: Luôn viết bằng chữ cái IN HOA (ví dụ: điểm A, tâm O, trung điểm M)." },
      { sym: "AB = 5 cm", meaning: "Ký hiệu Đoạn thẳng & độ dài: Nối hai điểm A và B, ghi kèm đơn vị đo cm, dm, m." },
      { sym: "O, r, d", meaning: "Ký hiệu Hình tròn: O là tâm; r là bán kính (OA, OB); d là đường kính (d = r × 2)." },
      { sym: "∟ (ô vuông nhỏ)", meaning: "Ký hiệu Góc vuông: Vẽ một ô vuông nhỏ ngay đỉnh góc để đánh dấu góc vuông 90°." },
      { sym: "P và S", meaning: "Ký hiệu Chu vi & Diện tích: P là chu vi (độ dài đường bao quanh); S là diện tích (đơn vị cm²)." }
    ],
    drawings: [
      {
        title: "1. Cách vẽ Đoạn thẳng AB (dài 4 cm)",
        steps: "Bước 1: Chấm điểm A trùng vạch số 0 trên thước. Bước 2: Chấm điểm B trùng vạch số 4. Bước 3: Giữ chắc thước, dùng bút nối thẳng từ A đến B.",
        svg: `<svg viewBox="0 0 280 78" class="tip-svg" aria-hidden="true">
          <rect x="20" y="44" width="240" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <line x1="40" y1="44" x2="40" y2="54" stroke="#92400e" stroke-width="1.5"/><text x="40" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">0</text>
          <line x1="90" y1="44" x2="90" y2="52" stroke="#92400e" stroke-width="1.5"/><text x="90" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">1</text>
          <line x1="140" y1="44" x2="140" y2="52" stroke="#92400e" stroke-width="1.5"/><text x="140" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">2</text>
          <line x1="190" y1="44" x2="190" y2="52" stroke="#92400e" stroke-width="1.5"/><text x="190" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">3</text>
          <line x1="240" y1="44" x2="240" y2="54" stroke="#92400e" stroke-width="1.5"/><text x="240" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">4 cm</text>
          <line x1="40" y1="32" x2="240" y2="32" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
          <circle cx="40" cy="32" r="5" fill="#ff5c8d"/><text x="40" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#24293f">A</text>
          <circle cx="240" cy="32" r="5" fill="#ff5c8d"/><text x="240" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="#24293f">B</text>
          <text x="140" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">AB = 4 cm</text>
        </svg>`
      },
      {
        title: "2. Đường thẳng & 3 điểm thẳng hàng",
        steps: "Cách vẽ: Đường thẳng kéo dài mãi về hai phía (không bị giới hạn hai đầu). Ba điểm A, M, B thẳng hàng khi cùng nằm trên một mép thước thẳng.",
        svg: `<svg viewBox="0 0 280 78" class="tip-svg" aria-hidden="true">
          <line x1="16" y1="44" x2="264" y2="44" stroke="#6c63ff" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="10,44 22,38 22,50" fill="#6c63ff"/>
          <polygon points="270,44 258,38 258,50" fill="#6c63ff"/>
          <circle cx="66" cy="44" r="5" fill="#ff5c8d"/><text x="66" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#24293f">A</text>
          <circle cx="140" cy="44" r="5" fill="#10b981"/><text x="140" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">M (ở giữa)</text>
          <circle cx="214" cy="44" r="5" fill="#ff5c8d"/><text x="214" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#24293f">B</text>
          <text x="140" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">A, M, B cùng nằm trên 1 đường thẳng</text>
        </svg>`
      },
      {
        title: "3. Đường gấp khúc ABCD",
        steps: "Cách vẽ: Nối liên tiếp các đoạn thẳng AB, BC, CD sao cho chúng đổi hướng tại các đỉnh B, C. Độ dài = AB + BC + CD.",
        svg: `<svg viewBox="0 0 280 78" class="tip-svg" aria-hidden="true">
          <polyline points="26,58 96,20 176,56 254,22" fill="none" stroke="#f97316" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
          <circle cx="26" cy="58" r="5" fill="#24293f"/><text x="18" y="48" font-size="13" font-weight="800" fill="#24293f">A</text>
          <circle cx="96" cy="20" r="5" fill="#24293f"/><text x="96" y="13" text-anchor="middle" font-size="13" font-weight="800" fill="#24293f">B</text>
          <circle cx="176" cy="56" r="5" fill="#24293f"/><text x="176" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="#24293f">C</text>
          <circle cx="254" cy="22" r="5" fill="#24293f"/><text x="262" y="20" font-size="13" font-weight="800" fill="#24293f">D</text>
        </svg>`
      },
      {
        title: "4. Đường cong",
        steps: "Cách vẽ: Không dùng thước thẳng, đưa bút vẽ nét uốn lượn mềm mại liên tục như làn sóng hoặc con suối uốn quanh.",
        svg: `<svg viewBox="0 0 280 78" class="tip-svg" aria-hidden="true">
          <path d="M20,54 C68,8 112,74 156,28 C196,-6 226,68 262,24" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
          <text x="140" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">Đường cong uốn lượn mềm mại</text>
        </svg>`
      },
      {
        title: "5. Vẽ Góc vuông bằng Ê-ke",
        steps: "Bước 1: Đặt đỉnh góc vuông của thước ê-ke trùng điểm O. Bước 2: Vẽ 2 cạnh theo hai mép vuông góc của ê-ke. Bước 3: Đánh dấu ô vuông nhỏ ∟ ở đỉnh O.",
        svg: `<svg viewBox="0 0 280 78" class="tip-svg" aria-hidden="true">
          <polygon points="74,62 74,14 146,62" fill="#e0f2fe" opacity="0.65"/>
          <polyline points="74,12 74,62 214,62" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="74" y="48" width="14" height="14" fill="none" stroke="#ff5c8d" stroke-width="2.5"/>
          <text x="58" y="68" font-size="13" font-weight="800" fill="#24293f">O</text>
          <text x="165" y="42" font-size="11.5" font-weight="800" fill="#0369a1">Đặt ê-ke &amp; kí hiệu ∟</text>
        </svg>`
      },
      {
        title: "6. Vẽ Hình tròn tâm O bằng Compa",
        steps: "Bước 1: Mở compa đúng bằng bán kính r (đo trên thước). Bước 2: Đặt cố định đầu nhọn vào tâm O. Bước 3: Xoay đầu bút chì đúng 1 vòng khép kín.",
        svg: `<svg viewBox="0 0 280 78" class="tip-svg" aria-hidden="true">
          <circle cx="140" cy="39" r="31" fill="#fdf2f8" stroke="#ec4899" stroke-width="3"/>
          <line x1="109" y1="39" x2="171" y2="39" stroke="#6c63ff" stroke-width="2.5" stroke-dasharray="4 3"/>
          <line x1="140" y1="39" x2="162" y2="18" stroke="#ff5c8d" stroke-width="2.5"/>
          <circle cx="140" cy="39" r="3.5" fill="#24293f"/>
          <text x="132" y="34" font-size="12" font-weight="800" fill="#24293f">O</text>
          <text x="157" y="25" font-size="11.5" font-weight="800" fill="#be185d">r</text>
          <text x="140" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="#4f46e5">đường kính d = r × 2</text>
        </svg>`
      }
    ]
  },

  // MẸO HỌC NHANH TIẾNG VIỆT & TOÁN (CÓ HÌNH VẼ MINH HỌA)
  tips: [
    {
      id: "tip-v1",
      subject: "vietnamese",
      icon: "📖",
      title: "Mẹo Đọc hiểu 2 lượt & Công thức 3 câu",
      svg: `<svg viewBox="0 0 320 96" class="tip-svg" aria-hidden="true">
        <rect x="6" y="16" width="88" height="62" rx="14" fill="#ffedd5" stroke="#f97316" stroke-width="2.5"/>
        <text x="50" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">1. NHÂN VẬT</text>
        <text x="50" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#24293f">Làm gì?</text>
        <path d="M98 47 L112 47" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
        <polygon points="110,41 118,47 110,53" fill="#f97316"/>
        <rect x="120" y="16" width="84" height="62" rx="14" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
        <text x="162" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">2. SỰ VIỆC</text>
        <text x="162" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#24293f">Gặp gì?</text>
        <path d="M208 47 L222 47" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
        <polygon points="220,41 228,47 220,53" fill="#f59e0b"/>
        <rect x="230" y="16" width="84" height="62" rx="14" fill="#dcfce7" stroke="#10b981" stroke-width="2.5"/>
        <text x="272" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">3. BÀI HỌC</text>
        <text x="272" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#24293f">Kết quả!</text>
      </svg>`,
      points: [
        { lead: "Đọc lướt – Đọc kĩ 2 lượt:", text: "Lượt 1 đọc to nắm mạch truyện; lượt 2 gạch chân từ khóa gắn với câu hỏi." },
        { lead: "Chốt ý theo công thức 3 câu:", text: "Nhân vật chính làm gì? → Gặp chuyện gì? → Kết quả/bài học là gì?" },
        { lead: "Đóng vai kể chuyện:", text: "Kể lại ngắn gọn bằng lời của mình để nhớ cực lâu các bài đọc." }
      ]
    },
    {
      id: "tip-v2",
      subject: "vietnamese",
      icon: "🏷️",
      title: "Phân biệt 3 nhóm từ loại trong 3 giây",
      svg: `<svg viewBox="0 0 320 96" class="tip-svg" aria-hidden="true">
        <rect x="8" y="14" width="94" height="68" rx="16" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5"/>
        <text x="55" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">🌳 Sự vật</text>
        <text x="55" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Ai? Cái gì?</text>
        <text x="55" y="72" text-anchor="middle" font-size="10.5" fill="#64748b">bàn học, cây</text>
        <rect x="113" y="14" width="94" height="68" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.5"/>
        <text x="160" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">🏃 Hoạt động</text>
        <text x="160" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Làm gì?</text>
        <text x="160" y="72" text-anchor="middle" font-size="10.5" fill="#64748b">đọc, chạy</text>
        <rect x="218" y="14" width="94" height="68" rx="16" fill="#fdf2f8" stroke="#ec4899" stroke-width="2.5"/>
        <text x="265" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#be185d">🌈 Đặc điểm</text>
        <text x="265" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Thế nào?</text>
        <text x="265" y="72" text-anchor="middle" font-size="10.5" fill="#64748b">xanh, chăm</text>
      </svg>`,
      points: [
        { lead: "Từ chỉ sự vật:", text: "Chỉ được, gọi tên được, sờ được (cây phượng, quyển vở, cô giáo)." },
        { lead: "Từ chỉ hoạt động:", text: "Trả lời câu hỏi 'Làm gì?' (đọc sách, chạy nhảy, chăm sóc)." },
        { lead: "Từ chỉ đặc điểm:", text: "Trả lời câu hỏi 'Thế nào?' (xanh biếc, chăm chỉ, vui mừng)." }
      ]
    },
    {
      id: "tip-v3",
      subject: "vietnamese",
      icon: "💬",
      title: "Nhận diện 4 kiểu câu theo 'Mục đích + Dấu câu'",
      svg: `<svg viewBox="0 0 320 96" class="tip-svg" aria-hidden="true">
        <rect x="6" y="14" width="72" height="68" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="42" y="42" text-anchor="middle" font-size="22" font-weight="800" fill="#0284c7">.</text>
        <text x="42" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Câu kể</text>
        <rect x="85" y="14" width="72" height="68" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="121" y="44" text-anchor="middle" font-size="22" font-weight="800" fill="#d97706">?</text>
        <text x="121" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Câu hỏi</text>
        <rect x="164" y="14" width="72" height="68" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
        <text x="200" y="44" text-anchor="middle" font-size="22" font-weight="800" fill="#db2777">!</text>
        <text x="200" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Câu cảm</text>
        <rect x="243" y="14" width="72" height="68" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <text x="279" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">Hãy / Đừng</text>
        <text x="279" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Câu khiến</text>
      </svg>`,
      points: [
        { lead: "Câu kể (.):", text: "Kể, tả, giới thiệu về sự vật, sự việc." },
        { lead: "Câu hỏi (?):", text: "Hỏi điều chưa biết (có các từ ai, gì, sao, không, chưa...)." },
        { lead: "Câu cảm (!):", text: "Bộc lộ cảm xúc vui, buồn, ngạc nhiên (quá, lắm, thật, biết bao...)." },
        { lead: "Câu khiến (! hoặc .):", text: "Đề nghị, khuyên bảo (có hãy, đừng, chớ, đi, nào, nhé...)." }
      ]
    },
    {
      id: "tip-v4",
      subject: "vietnamese",
      icon: "✍️",
      title: "Mẹo Chính tả & Khung 3 ý viết văn",
      svg: `<svg viewBox="0 0 320 96" class="tip-svg" aria-hidden="true">
        <rect x="24" y="8" width="272" height="24" rx="10" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
        <text x="160" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">1. MỞ BÀI — Giới thiệu ngắn gọn</text>
        <rect x="24" y="36" width="272" height="26" rx="10" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        <text x="160" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#854d0e">2. THÂN BÀI — 2–3 chi tiết + Câu so sánh</text>
        <rect x="24" y="66" width="272" height="24" rx="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
        <text x="160" y="82" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">3. KẾT BÀI — Nêu cảm nghĩ / lời hứa</text>
      </svg>`,
      points: [
        { lead: "Chính tả âm – vần – nghĩa:", text: "Phân vân l/n, s/x, ch/tr thì thử ghép thành từ láy hoặc từ cùng gốc." },
        { lead: "Khung 3 ý mạch lạc:", text: "Mở bài (giới thiệu) → Thân bài (2–3 chi tiết) → Kết bài (cảm xúc)." },
        { lead: "Thêm hình ảnh so sánh:", text: "Gắn vật tả với thứ quen thuộc ('nắng vàng như mật', 'sách như cánh cửa')." }
      ]
    },
    {
      id: "tip-m1",
      subject: "math",
      icon: "⚡",
      title: "Mẹo Tính thuận tiện (Nhóm số tròn chục, trăm)",
      svg: `<svg viewBox="0 0 320 96" class="tip-svg" aria-hidden="true">
        <text x="58" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#0284c7">125</text>
        <text x="108" y="64" text-anchor="middle" font-size="18" font-weight="800" fill="#64748b">+ 340 +</text>
        <text x="166" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#0284c7">75</text>
        <path d="M58 42 Q112 4 166 42" fill="none" stroke="#ff5c8d" stroke-width="3" stroke-dasharray="5 3"/>
        <rect x="86" y="8" width="54" height="22" rx="8" fill="#ff5c8d"/>
        <text x="113" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">= 200</text>
        <text x="250" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">200 + 340</text>
        <text x="250" y="72" text-anchor="middle" font-size="22" font-weight="800" fill="#10b981">= 540</text>
      </svg>`,
      points: [
        { lead: "Nhóm cặp cộng tròn chục:", text: "Ghép đuôi 1+9, 2+8, 3+7, 4+6, 5+5 (125 + 75 = 200, rồi + 340 = 540)." },
        { lead: "Nhóm cặp nhân vàng:", text: "2 × 5 = 10; 4 × 25 = 100; 8 × 125 = 1 000." },
        { lead: "Thứ tự biểu thức:", text: "Trong ngoặc trước → Nhân, chia trước → Cộng, trừ sau." }
      ]
    },
    {
      id: "tip-m4",
      subject: "math",
      icon: "🧩",
      title: "Mẹo Giải toán lời văn 2 bước bằng sơ đồ",
      svg: `<svg viewBox="0 0 320 96" class="tip-svg" aria-hidden="true">
        <text x="14" y="34" font-size="12" font-weight="800" fill="#0369a1">Số bé:</text>
        <rect x="78" y="20" width="66" height="20" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <text x="111" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">1 phần</text>
        <text x="14" y="68" font-size="12" font-weight="800" fill="#be185d">Gấp 3:</text>
        <rect x="78" y="54" width="66" height="20" rx="6" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
        <rect x="148" y="54" width="66" height="20" rx="6" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
        <rect x="218" y="54" width="66" height="20" rx="6" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/>
        <text x="181" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">3 phần (× 3)</text>
      </svg>`,
      points: [
        { lead: "Gấp lên & Giảm đi:", text: "Gấp lên a lần → phép nhân (× a); Giảm đi a lần → phép chia (: a)." },
        { lead: "Nhiều hơn & Ít hơn:", text: "Nhiều hơn → cộng; Ít hơn → trừ; Số dư lớn nhất = số chia - 1." },
        { lead: "Bài toán có dư thực tế:", text: "Chở khách/xếp hộp còn dư thì nhớ cộng thêm 1 xe hoặc 1 hộp nữa nhé!" }
      ]
    }
  ],

  stories: [
    { id: "st-m1", subject: "math", tag: "Phép chia", emoji: "🧁", title: "Phép chia 'công bằng'", body: "Mẹ mua 12 chiếc bánh và bảo Bi: \"Chia đều cho 3 anh em nhé!\". Bi suy nghĩ một lúc rồi reo lên: \"Con chia xong rồi ạ! Mỗi người 0 cái, còn 12 cái mẹ giữ hộ tụi con cho đỡ... sâu răng!\"", takeaway: "Mẹo toán: Nếu chia đều thật sự, mỗi người nhận 12 : 3 = 4 chiếc bánh!" },
    { id: "st-m2", subject: "math", tag: "Phép nhân", emoji: "🐄", title: "Bài toán 'đếm chân'", body: "Thầy giáo hỏi: \"Trên đồng có 5 con bò, hỏi có bao nhiêu cái chân?\". Nam đáp ngay: \"Dạ, 20 cái chân ạ!\". Thầy hỏi tiếp: \"Thế nếu một con nằm nghỉ thì còn mấy cái?\". Nam đáp: \"Dạ vẫn 20 cái ạ, chỉ là có 4 cái... không chịu chạy thôi!\"", takeaway: "Mẹo toán: 4 × 5 = 20 cái chân. Đọc kĩ câu hỏi mẹo kẻo bị lừa trừ bớt nhé!" },
    { id: "st-m3", subject: "math", tag: "Giá trị chữ số", emoji: "🔢", title: "Số 0 biết giận", body: "Trong vở của Minh, số 0 đứng cạnh số 5 thở dài: \"Cậu đứng trước tớ thì chẳng có nghĩa gì cả\". Số 5 cười: \"Thế cậu đứng sau tớ thì thành 50 đấy!\". Số 0 vênh mặt: \"Vậy tớ sang đứng cạnh số 1 thành 100... à nhầm, 10 thôi, nhưng vẫn oách!\"", takeaway: "Mẹo toán: Thêm một chữ số 0 vào bên phải số tự nhiên thì số đó tăng lên gấp 10 lần!" },
    { id: "st-m4", subject: "math", tag: "Phép trừ", emoji: "⚡", title: "Phép trừ 'thần tốc'", body: "Cô giáo kiểm tra miệng: \"Lan, 25 trừ 8 bằng mấy?\". Lan lúng túng: \"Dạ... 17 ạ\". Cô khen: \"Tốt. Thế còn 100 trừ 100?\". Lan trả lời cái rụp: \"Dạ, sạch trơn ạ!\"", takeaway: "Mẹo toán: Bất kì số nào trừ đi chính nó đều bằng 0!" },
    { id: "st-m5", subject: "math", tag: "Nhân & Chia", emoji: "🐿️", title: "Biệt đội giải cứu rổ táo", body: "Sóc Nâu hái 24 quả táo, xếp đều vào 4 giỏ (mỗi giỏ 6 quả). Có thêm 2 bạn Thỏ Trắng nên cần chia thành 6 giỏ. Nhím Con cười: \"Cậu chỉ cần lấy mỗi giỏ ra 2 quả ghép thành 2 giỏ mới, thế là thành 6 giỏ, mỗi giỏ 4 quả!\"", takeaway: "Mẹo toán: Tính chất giao hoán 4 × 6 = 6 × 4 = 24 giúp chia giỏ siêu nhanh!" },
    { id: "st-m6", subject: "math", tag: "Xem đồng hồ", emoji: "🐻", title: "Chuyến tàu 'không bao giờ muộn'", body: "Gấu Con dậy lúc 7 giờ đúng, ăn sáng 15 phút, đi bộ tới trường 20 phút nên đến lớp lúc 7 giờ 35 phút. Gấu tưởng sát giờ vào học lúc 8 giờ kém 15, nào ngờ Cún Đốm cười: \"8 giờ kém 15 là 7 giờ 45 phút! Cậu đi sớm tận 10 phút cơ đấy!\"", takeaway: "Mẹo toán: Đổi giờ kém bằng cách lùi 1 giờ và lấy 60 trừ số phút kém (8 giờ kém 15 = 7 giờ 45)." },
    { id: "st-m7", subject: "math", tag: "Đo độ dài", emoji: "🦒", title: "Cuộc thi đo chiều cao", body: "Voi Con dõng dạc: \"Tớ cao tới 200 xăng-ti-mét! Chắc chắn thắng Hươu Cao Cổ chỉ cao 3 mét!\". Bác Khỉ Già phân xử: \"1 mét bằng 100 xăng-ti-mét. Cháu cao 200 cm tức là mới được 2 mét thôi, vẫn kém Hươu 1 mét đấy!\"", takeaway: "Mẹo toán: Luôn đổi về CÙNG ĐƠN VỊ ĐO trước khi so sánh hoặc cộng trừ nhé!" },
    { id: "st-m8", subject: "math", tag: "Chu vi HCN", emoji: "🐰", title: "Mảnh đất của Thỏ Lười", body: "Thỏ Lười muốn rào vườn hình chữ nhật dài 5 m, rộng 3 m. Thỏ tính 5 + 3 = 8 m rồi mua đúng 8 m lưới. Về nhà căng xong 1 cạnh dài và 1 cạnh rộng thì hết sạch lưới! Thỏ mới nhớ phải nhân 2 để đủ 4 cạnh: (5 + 3) × 2 = 16 m.", takeaway: "Mẹo toán: Chu vi hình chữ nhật = (dài + rộng) × 2 (cùng đơn vị đo)." },
    { id: "st-v1", subject: "vietnamese", tag: "Truyện cười dân gian", emoji: "🥣", title: "Đi chợ", body: "Bà đưa cậu bé hai đồng tiền và hai cái bát, dặn mua một đồng tương, một đồng mắm. Gần tới chợ, cậu chạy về hỏi: \"Bà ơi, bát nào đựng tương, bát nào đựng mắm?\". Bà phì cười: \"Bát nào chẳng được!\". Đến chợ cậu lại chạy về hỏi: \"Nhưng đồng nào mua mắm, đồng nào mua tương ạ?\"", takeaway: "Bài học Tiếng Việt: Hiểu linh hoạt lời dặn và nhớ thành ngữ 'ba chân bốn cẳng' (chạy rất nhanh, rất vội)." },
    { id: "st-v2", subject: "vietnamese", tag: "Truyện cười dân gian", emoji: "👕", title: "Lợn cưới, áo mới", body: "Anh hay khoe đứng hóng ở cửa chờ ai khen áo mới. Anh khác chạy qua hỏi: \"Tôi có con lợn cưới, bác có thấy nó chạy qua không?\". Anh kia phanh hai vạt áo ra đáp: \"Từ lúc tôi mặc cái áo mới này, tôi chẳng thấy con lợn nào chạy qua cả!\"", takeaway: "Bài học Tiếng Việt: Giao tiếp cần trả lời đúng trọng tâm câu hỏi và giữ đức tính khiêm tốn." },
    { id: "st-v3", subject: "vietnamese", tag: "Truyện cười dân gian", emoji: "🐟", title: "Treo biển", body: "Cửa hàng treo biển 'Ở đây có bán cá tươi'. Nghe từng người khách chê thừa chữ 'tươi', 'Ở đây', 'có bán' rồi cuối cùng là 'cá', ông chủ xóa dần đến lúc cất luôn cả tấm biển!", takeaway: "Bài học Tiếng Việt: Biết lắng nghe góp ý nhưng cần suy xét kĩ và giữ chính kiến." },
    { id: "st-v4", subject: "vietnamese", tag: "Truyện cười dân gian", emoji: "🌳", title: "Nói dóc gặp nhau", body: "Anh thứ nhất khoe chiếc ghe dài đi từ mũi tới lái đã bạc đầu. Anh thứ hai đáp: \"Tớ thấy cái cây cao đến mức hạt đa rơi giữa cành đã mọc thành cây đa con!\". Anh kia không tin thì anh thứ hai cười: \"Không có cây đó lấy gỗ đâu đóng chiếc ghe của cậu!\"", takeaway: "Bài học Tiếng Việt: Nhận biết biện pháp nói quá hài hước trong truyện cười và rèn tính trung thực." }
  ],

  fables: [
    { id: "fb-1", emoji: "🦊", origin: "Ngụ ngôn thế giới", title: "Cáo và Sếu", body: "Cáo mời Sếu đến ăn trưa và bày canh ra đĩa thật cạn khiến Sếu mỏ dài chẳng ăn được gì. Hôm sau Sếu mời Cáo đến và dọn thức ăn trong chiếc bình cổ dài khiến Cáo không thò mõm vào được.", moral: "Bài học rút ra: Đối xử với người khác ra sao thì mình sẽ nhận lại đúng như vậy; hãy sống chân thành với bạn bè." },
    { id: "fb-2", emoji: "🐿️", origin: "Ngụ ngôn thế giới", title: "Sói và Sóc", body: "Sóc nhảy chuyền cành rơi trúng chú Sói đang ngủ. Sói hỏi vì sao họ nhà Sóc lúc nào cũng vui vẻ còn Sói luôn buồn rầu. Sóc nhảy lên cành cây đáp: \"Ông buồn rầu vì hay làm điều xấu, còn chúng cháu vui vì luôn hiền lành!\"", moral: "Bài học rút ra: Lòng nhân hậu và sống hiền lành chính là bí quyết mang lại niềm vui mỗi ngày." },
    { id: "fb-3", emoji: "🐦‍⬛", origin: "Ngụ ngôn thế giới", title: "Con quạ và cái bình", body: "Chú Quạ khát nước tìm thấy chiếc bình có ít nước dưới đáy nhưng cổ bình hẹp quá. Quạ bình tĩnh gắp từng viên sỏi nhỏ thả vào bình, nước từ từ dâng lên miệng bình và Quạ uống thỏa thích.", moral: "Bài học rút ra: Bình tĩnh suy nghĩ và kiên trì sẽ giúp em tìm ra cách giải quyết mọi khó khăn." },
    { id: "fb-4", emoji: "🕊️", origin: "Ngụ ngôn thế giới", title: "Kiến và Chim bồ câu", body: "Kiến rơi xuống suối sắp chìm, Chim bồ câu liền ngắt lá thả xuống làm thuyền cứu Kiến. Ít lâu sau thấy thợ săn định bắn Bồ câu, Kiến chạy tới cắn vào chân thợ săn cứu sống Bồ câu.", moral: "Bài học rút ra: Giúp đỡ người khác lúc hoạn nạn sẽ gieo mầm cho tình bạn đẹp và lòng biết ơn." },
    { id: "fb-5", emoji: "☀️", origin: "Ngụ ngôn thế giới", title: "Mặt Trời và Gió", body: "Gió và Mặt Trời thi làm người đi đường cởi áo khoác. Gió thổi càng mạnh thì người kia càng kéo chặt áo. Đến lượt Mặt Trời chiếu nắng dịu dàng ấm áp, chỉ một lát người đi đường tự cởi áo ra ngay.", moral: "Bài học rút ra: Sự dịu dàng, thuyết phục nhẹ nhàng luôn hiệu quả hơn sự nóng nảy, ép buộc." },
    { id: "fb-6", emoji: "🐸", origin: "Ngụ ngôn Việt Nam", title: "Ếch ngồi đáy giếng", body: "Chú Ếch sống lâu ngày dưới đáy giếng, nhìn lên chỉ thấy bầu trời bé bằng chiếc vung nên tưởng mình oai nhất. Khi mưa lớn đưa Ếch ra ngoài, vì kiêu ngạo không chịu quan sát, Ếch bị chú trâu đi qua giẫm phải.", moral: "Bài học rút ra: Phải khiêm tốn, chăm chỉ học hỏi để mở rộng hiểu biết, đừng kiêu ngạo khi mới biết chút ít." },
    { id: "fb-7", emoji: "🐘", origin: "Ngụ ngôn Việt Nam", title: "Thầy bói xem voi", body: "Năm ông thầy bói cùng sờ một con voi: người sờ vòi bảo như con đỉa, người sờ tai bảo như quạt thóc, người sờ chân bảo như cột đình... Ai cũng cãi mình đúng mà không chịu nghe nhau.", moral: "Bài học rút ra: Muốn hiểu đúng sự việc cần nhìn nhận toàn diện và biết lắng nghe ý kiến của mọi người." },
    { id: "fb-8", emoji: "🥢", origin: "Ngụ ngôn Việt Nam", title: "Câu chuyện bó đũa", body: "Người cha lấy một bó đũa buộc chặt đố các con bẻ gãy — không ai bẻ nổi. Khi cởi dây đưa từng chiếc đũa thì ai cũng bẻ dễ dàng. Ông dặn: \"Chia lẻ ra thì yếu, hợp lại thì mạnh\".", moral: "Bài học rút ra: Đoàn kết, yêu thương và gắn bó sẽ tạo nên sức mạnh to lớn vượt qua mọi thử thách." },
    { id: "fb-9", emoji: "🪓", origin: "Ngụ ngôn Việt Nam", title: "Đẽo cày giữa đường", body: "Bác thợ mộc mang gỗ ra bên đường đẽo cày. Nghe người qua đường bảo đẽo cao bác sửa cao, người khác bảo đẽo thấp bác sửa thấp. Cuối cùng khúc gỗ quý chỉ còn là mẩu gỗ vụn.", moral: "Bài học rút ra: Phải có lập trường vững vàng, suy nghĩ kĩ trước khi nghe theo lời góp ý." },
    { id: "fb-10", emoji: "🧀", origin: "Ngụ ngôn thế giới", title: "Quạ và Cáo", body: "Quạ ngậm miếng phô mai đậu trên cành cao. Cáo đứng dưới gốc cây khen bộ lông và giọng hát của Quạ nức nở. Quạ khoái chí mở mỏ hát, miếng phô mai liền rơi ngay xuống miệng Cáo.", moral: "Bài học rút ra: Hãy cảnh giác trước những lời khen quá đà, nịnh nọt để không bị đánh lừa." },
    { id: "fb-11", emoji: "🐢", origin: "Ngụ ngôn thế giới", title: "Thỏ và Rùa", body: "Thỏ chê Rùa chậm chạp nên thách thi chạy. Mới chạy được nửa đường, Thỏ chủ quan nằm ngủ dưới gốc cây. Rùa kiên trì bước từng bước không nghỉ và về đích trước khi Thỏ kịp tỉnh giấc.", moral: "Bài học rút ra: Kiên trì, chăm chỉ sẽ chiến thắng sự chủ quan và kiêu ngạo." },
    { id: "fb-12", emoji: "🐜", origin: "Ngụ ngôn thế giới", title: "Ve sầu và Kiến", body: "Suốt mùa hè nắng ấm, Kiến chăm chỉ tha thóc về tổ dự trữ, còn Ve sầu chỉ mải ca hát. Mùa đông gió lạnh ùa về, Ve sầu đói rét phải sang gõ cửa xin Kiến chia sẻ thức ăn.", moral: "Bài học rút ra: Biết chăm chỉ làm việc, chuẩn bị trước từ hôm nay sẽ giúp ta vững vàng cho ngày mai." },
    { id: "fb-13", emoji: "🍇", origin: "Ngụ ngôn thế giới", title: "Cáo và Chùm nho", body: "Cáo thấy chùm nho chín mọng treo trên giàn cao nên nhảy lên hái mãi nhưng không với tới. Bỏ đi trong bực tức, Cáo tự an ủi: \"Chùm nho ấy còn xanh lắm, ăn chua chứ ngon lành gì!\"", moral: "Bài học rút ra: Khi chưa làm được việc gì, hãy cố gắng tìm cách rèn luyện chứ đừng chê bai hay đổ lỗi." },
    { id: "fb-14", emoji: "🦁", origin: "Ngụ ngôn thế giới", title: "Sư tử và Chuột nhắt", body: "Chuột nhắt lỡ chạy qua lưng làm Sư tử thức giấc nhưng Sư tử tốt bụng thả đi. Vài hôm sau Sư tử mắc lưới thợ săn không thoát được, Chuột nhắt liền chạy tới gặm đứt từng mắt lưới cứu Sư tử.", moral: "Bài học rút ra: Đừng bao giờ coi thường người nhỏ bé hơn mình; lòng tốt luôn được đền đáp xứng đáng." },
    { id: "fb-15", emoji: "🐑", origin: "Ngụ ngôn thế giới", title: "Cậu bé chăn cừu", body: "Vì buồn chán, cậu bé chăn cừu hai lần hét to 'Sói tới!' để trêu dân làng chạy ra cứu rồi cười khoái chí. Đến lần thứ ba sói đến thật, cậu kêu cứu khản cổ nhưng chẳng còn ai tin nữa.", moral: "Bài học rút ra: Nói dối sẽ làm mất lòng tin của mọi người; hãy luôn trung thực trong lời nói." },
    { id: "fb-16", emoji: "🐐", origin: "Ngụ ngôn thế giới", title: "Hai chú dê qua cầu", body: "Dê Đen và Dê Trắng cùng đi ngược chiều trên chiếc cầu gỗ hẹp chỉ vừa một con qua. Không ai chịu nhường ai, cả hai húc nhau giữa cầu rồi cùng rơi tõm xuống suối.", moral: "Bài học rút ra: Biết nhường nhịn và cư xử lịch sự sẽ giúp cả hai cùng an toàn, vui vẻ." },
    { id: "fb-17", emoji: "🦅", origin: "Ngụ ngôn thế giới", title: "Rùa và Đại bàng", body: "Rùa ao ước được bay lên trời cao nên năn nỉ Đại bàng cắp mình bay lên. Nhưng Rùa không có cánh, vừa rời móng Đại bàng liền rơi xuống bãi cỏ mềm mới hiểu mỗi loài có thế mạnh riêng.", moral: "Bài học rút ra: Biết trân trọng khả năng riêng của mình và không đòi hỏi những điều vượt quá sức." },
    { id: "fb-18", emoji: "🐴", origin: "Ngụ ngôn thế giới", title: "Con lừa và Con ngựa", body: "Lừa vác nặng mệt lả nhờ Ngựa san sẻ bớt hàng nhưng Ngựa ích kỉ từ chối. Một lúc sau Lừa ngã quỵ, người chủ phải chất toàn bộ hàng của Lừa lên lưng Ngựa.", moral: "Bài học rút ra: Sẵn lòng chia sẻ, giúp đỡ bạn lúc khó khăn cũng chính là giúp ích cho chính mình." },
    { id: "fb-19", emoji: "🐺", origin: "Ngụ ngôn thế giới", title: "Chó sói và Chú cừu non", body: "Sói muốn bắt Cừu non uống nước dưới hạ nguồn nên bịa chuyện Cừu làm đục nước của mình. Cừu non bình tĩnh chỉ ra nước chảy từ chỗ Sói xuống chỗ Cừu, làm lộ rõ sự vô lí của Sói.", moral: "Bài học rút ra: Hãy giữ bình tĩnh, dùng lí lẽ rõ ràng và cảnh giác trước kẻ gian dối." },
    { id: "fb-20", emoji: "🎒", origin: "Ngụ ngôn thế giới", title: "Đôi bạn đường", body: "Hai người đi chung đường nhặt được túi tiền. Người trẻ giành lấy bảo: 'Của riêng tôi!'. Khi có người đuổi theo đòi lại túi tiền bị mất, người trẻ sợ hãi kêu 'chúng ta gặp họa', người già nhắc lại rằng anh chỉ nhận của riêng mình.", moral: "Bài học rút ra: Trong tình bạn cần biết chia sẻ công bằng cả lúc vui lẫn khi gặp khó khăn." }
  ],

  folkRiddles: [
    { id: "fr-1", emoji: "🍌", q: "Cây gì thân xốp, lá to – Buồng sai trĩu quả thơm tho ngọt lành?", a: "Cây chuối! (Thân cây chuối mềm xốp, lá bản rộng, trổ buồng sai quả)." },
    { id: "fr-2", emoji: "🍍", q: "Quả gì có mắt xung quanh – Trên đầu đội chiếc vương miện lá xanh?", a: "Quả dứa (quả thơm)! (Vỏ có nhiều mắt, đỉnh quả có chùm lá như vương miện)." },
    { id: "fr-3", emoji: "🧹", q: "Mình gầy đuôi xòe chổi rơm – Sáng chiều quét sạch khắp sân trong nhà?", a: "Cái chổi! (Giúp giữ nhà cửa và sân vườn luôn sạch sẽ)." },
    { id: "fr-4", emoji: "🐌", q: "Con gì đi đâu cũng mang – Cả ngôi nhà nhỏ trên lưng nhẹ nhàng?", a: "Con ốc sên (hoặc con rùa)! (Đi chậm rãi nhưng luôn mang vỏ nhà theo mình)." },
    { id: "fr-5", emoji: "🎋", q: "Thân cao đốt thẳng xanh rờn – Làm nhà, làm sáo, giữ làng Việt Nam?", a: "Cây tre! (Biểu tượng kiên cường, gắn bó với làng quê Việt Nam)." },
    { id: "fr-6", emoji: "🌾", q: "Hạt gì nhỏ bé vàng ươm – Nấu lên thành bát cơm thơm mỗi ngày?", a: "Hạt lúa (hạt gạo)! (Nuôi lớn bao thế hệ người Việt)." },
    { id: "fr-7", emoji: "👤", q: "Đi đâu cũng bước theo em – Trời râm biến mất, nắng lên hiện hình?", a: "Cái bóng của chính mình! (Xuất hiện khi có ánh sáng chiếu vào)." },
    { id: "fr-8", emoji: "🟩", q: "Vuông vắn áo lá xanh tươi – Bên trong đỗ thịt, Tết vui nhà nhà?", a: "Bánh chưng! (Món bánh truyền thống ngày Tết cổ truyền Việt Nam)." },
    { id: "fr-9", emoji: "🐛", q: "Con gì ăn lá dâu xanh – Nhả ra sợi óng dệt thành lụa tơ?", a: "Con tằm! (Chăm chỉ ăn lá dâu và nhả tơ dệt lụa)." },
    { id: "fr-10", emoji: "👒", q: "Hình chóp, vành rộng trắng ngần – Che mưa che nắng theo chân mẹ hiền?", a: "Chiếc nón lá! (Nét duyên dáng quen thuộc của quê hương Việt Nam)." },
    { id: "fr-11", emoji: "🕯️", q: "Mình trắng đứng thẳng như cây – Càng cho ánh sáng càng gầy nhỏ đi?", a: "Ngọn nến (cây đèn cầy)! (Càng cháy sáng thì sáp nến càng ngắn lại)." },
    { id: "fr-12", emoji: "🍈", q: "Da cóc mà bọc trứng gà – Bổ ra thơm phức cả nhà muốn ăn?", a: "Quả mít! (Vỏ ngoài sần sùi gai nhỏ nhưng bên trong múi vàng ươm thơm ngọt)." },
    { id: "fr-13", emoji: "🥥", q: "Đứng trên cao vút gió đưa – Trong bình nước mát giữa trưa hè nồng?", a: "Quả dừa! (Mọc thành buồng trên ngọn dừa cao, bên trong chứa nước ngọt mát)." },
    { id: "fr-14", emoji: "🐝", q: "Con gì nhỏ bé chăm ngoan – Bay tìm hoa nở góp ngàn mật thơm?", a: "Con ong mật! (Biểu tượng của sự chăm chỉ, cần cù)." },
    { id: "fr-15", emoji: "🪷", q: "Gần bùn mà chẳng hôi tanh – Cánh hồng nhị thắm ngát xanh mặt hồ?", a: "Hoa sen! (Loài hoa thanh cao, biểu tượng đẹp của Việt Nam)." },
    { id: "fr-16", emoji: "🥁", q: "Mình tròn da căng hai đầu – Tùng tùng báo hiệu giờ vào học ngay?", a: "Cái trống trường! (Người bạn thân thiết gọi học sinh vào lớp mỗi ngày)." },
    { id: "fr-17", emoji: "🐓", q: "Đầu đội mũ đỏ chót cao – Sáng tinh mơ gọi: ò ó o ơi?", a: "Con gà trống! (Chiếc đồng hồ báo thức tự nhiên ở làng quê)." },
    { id: "fr-18", emoji: "✏️", q: "Áo gỗ bọc ruột than đen – Gọt đầu càng nhọn viết tên càng đều?", a: "Cây bút chì! (Người bạn không thể thiếu trong hộp bút của bé)." },
    { id: "fr-19", emoji: "📘", q: "Không có miệng mà biết kể – Hàng trăm câu chuyện, muôn điều hay ho?", a: "Quyển sách! (Mở trang sách ra là mở cả kho tàng tri thức)." },
    { id: "fr-20", emoji: "⬛", q: "Mặt đen đứng lặng trên tường – Phấn trắng đi tới, chữ thương hiện dần?", a: "Cái bảng đen (bảng lớp)! (Nơi thầy cô viết bài giảng mỗi ngày)." },
    { id: "fr-21", emoji: "🍉", q: "Áo xanh sọc thẫm tròn xoe – Bổ ra ruột đỏ giải hè mát rươi?", a: "Quả dưa hấu! (Món quả ngọt mát gắn với sự tích Mai An Tiêm)." },
    { id: "fr-22", emoji: "🪰", q: "Bay thấp thì mưa, bay cao thì nắng – Bay vừa thì râm, đố là con gì?", a: "Con chuồn chuồn! (Câu ca dao dân gian dự báo thời tiết cực thú vị)." },
    { id: "fr-23", emoji: "🌉", q: "Đứng yên hai bên bờ sông – Cõng người qua lại chẳng mong trả tiền?", a: "Cây cầu! (Nối liền đôi bờ giúp mọi người đi lại thuận tiện)." },
    { id: "fr-24", emoji: "☀️", q: "Sáng thức dậy ở đằng Đông – Chiều về đằng Tây ngủ trong mây hồng?", a: "Ông Mặt Trời! (Mang ánh sáng và sự ấm áp cho Trái Đất mỗi ngày)." }
  ],

  riddles: [
    { id: "r1", subject: "math", q: "Khi nào nhìn số 2 mà lại đọc là 10?", a: "Khi xem đồng hồ! Kim phút chỉ số 2 là 10 phút (hoặc nhìn 2 bàn tay có 10 ngón tay, 2 ngôi sao 5 cánh có 10 cánh).", emoji: "🕒" },
    { id: "r2", subject: "math", q: "5 con mèo bắt 5 con chuột trong 5 phút. Hỏi cần mấy con mèo để bắt 100 con chuột trong 100 phút?", a: "Vẫn chỉ cần 5 con mèo! Vì cứ 5 phút đội 5 con mèo đó bắt thêm 5 con chuột, sau 100 phút sẽ bắt đủ 100 con.", emoji: "🐱" },
    { id: "r3", subject: "math", q: "Trong cuộc thi chạy, An chạy nhanh thứ 50 và cũng chậm thứ 50. Hỏi có tất cả bao nhiêu bạn tham gia?", a: "99 bạn! Vì đứng trước An có 49 bạn và đứng sau An cũng có 49 bạn: 49 + 1 + 49 = 99.", emoji: "🏃" },
    { id: "r4", subject: "math", q: "Một con ốc sên leo cột cao 10 m. Ban ngày leo lên 4 m, ban đêm tuột xuống 3 m. Sau mấy ngày ốc sên tới đỉnh?", a: "7 ngày! Sau 6 ngày đêm ốc sên ở độ cao 6 m; sang ban ngày thứ 7 leo thêm 4 m là chạm đỉnh 10 m!", emoji: "🐌" },
    { id: "r5", subject: "math", q: "Mỗi năm có 7 tháng có 31 ngày. Đố em có bao nhiêu tháng có 28 ngày?", a: "Cả 12 tháng! Vì tháng nào cũng có ngày 28 cả!", emoji: "📅" },
    { id: "r6", subject: "math", q: "Cắt một khúc vải dài thành 10 khúc, mỗi lần cắt mất 5 giây. Hỏi cần bao nhiêu giây?", a: "45 giây! Muốn chia thành 10 khúc chỉ cần 9 lần cắt (9 × 5 = 45 giây).", emoji: "✂️" },
    { id: "r7", subject: "math", q: "Tí nhiều tuổi hơn Sửu, Dần ít tuổi hơn Mão, Sửu nhiều tuổi hơn Mão. Ai nhiều tuổi nhất, ai ít tuổi nhất?", a: "Tí nhiều tuổi nhất và Dần ít tuổi nhất! (Thứ tự: Tí > Sửu > Mão > Dần).", emoji: "🎂" },
    { id: "r8", subject: "vietnamese", q: "Cái gì chứa nhiều nước nhất mà không ướt tí ti nào?", a: "Tấm bản đồ (có cả sông, hồ, biển và đại dương nhưng hoàn toàn khô ráo)!", emoji: "🗺️" },
    { id: "r9", subject: "vietnamese", q: "Con gì mang được khúc gỗ lớn nhưng không mang nổi một hòn sỏi nhỏ?", a: "Con sông! (Khúc gỗ nổi trên sông còn hòn sỏi thì chìm).", emoji: "🌊" },
    { id: "r10", subject: "vietnamese", q: "Ở Việt Nam, nơi nào rồng bay lên và nơi nào rồng đáp xuống?", a: "Rồng bay ở Thăng Long (Hà Nội) và đáp xuống ở Hạ Long (Quảng Ninh)!", emoji: "🐉" },
    { id: "r11", subject: "vietnamese", q: "Quần nào rộng nhất thế giới mà chẳng ai mặc vừa?", a: "Quần đảo!", emoji: "🏝️" },
    { id: "r12", subject: "vietnamese", q: "Xanh xanh, đỏ đỏ, vàng vàng — Bắc cầu thiên lí, nằm ngang một mình. Đố là gì?", a: "Cầu vồng sau cơn mưa!", emoji: "🌈" },
    { id: "r13", subject: "vietnamese", q: "Cái gì bằng cái vung, vùng xuống ao, đào chẳng thấy, lấy chẳng được?", a: "Mặt Trăng in bóng dưới mặt nước ao!", emoji: "🌕" },
    { id: "r14", subject: "vietnamese", q: "Con gì càng dài lại càng to?", a: "Con số! (Càng nhiều chữ số viết dài ra thì giá trị càng lớn).", emoji: "🔟" },
    { id: "r15", subject: "math", q: "Bằng một can 5 lít và một can 3 lít, làm thế nào đong được đúng 2 lít nước?", a: "Đổ đầy can 5 lít rồi rót sang đầy can 3 lít → trong can 5 lít còn lại đúng 5 - 3 = 2 lít!", emoji: "🪣" },
    { id: "r16", subject: "math", q: "Có 3 bạn Trí, Dũng, Minh thi cờ. Trí không nhất, Dũng không nhì, Minh không nhất cũng không ba. Ai giải Nhất?", a: "Minh đạt giải Nhì, Dũng đạt giải Nhất, Trí đạt giải Ba! (Minh chỉ có thể là Nhì → Trí không Nhất nên Trí là Ba → Dũng là Nhất).", emoji: "♟️" },
    { id: "r17", subject: "math", q: "Trong hộp có 10 bi đỏ và 10 bi xanh. Không nhìn vào hộp, cần lấy ít nhất mấy viên để chắc chắn có 2 viên cùng màu?", a: "Chỉ cần lấy 3 viên bi! Vì chỉ có 2 màu nên lấy 3 viên chắc chắn có ít nhất 2 viên cùng màu.", emoji: "🔴" },
    { id: "r18", subject: "math", q: "Một chiếc cầu thang có 10 bậc. Đứng ở bậc giữa là bậc mấy? Có đúng một bậc ở chính giữa không?", a: "Không có 1 bậc chính giữa duy nhất! Vì 10 là số chẵn nên ở giữa là hai bậc số 5 và số 6.", emoji: "🪜" },
    { id: "r19", subject: "math", q: "Lan hái 10 bông hoa vừa hồng vừa cúc, hoa hồng nhiều hơn hoa cúc. Lan cắm 5 bông vào lọ, có chắc chắn có ít nhất 1 bông hồng không?", a: "Chắc chắn có! Vì hoa hồng nhiều hơn hoa cúc nên hoa cúc nhiều nhất chỉ có 4 bông; lấy 5 bông thì nhất định phải có ít nhất 1 bông hồng.", emoji: "🌹" },
    { id: "r20", subject: "math", q: "Đoàn tàu có 4 toa: Đỏ, Xanh, Trắng, Vàng. Toa đầu màu Trắng, Xanh không phải đầu/cuối, Vàng không cạnh Trắng và Đỏ. Thứ tự các toa?", a: "Trắng → Đỏ → Xanh → Vàng! (Vàng chỉ có thể đứng cạnh Xanh ở cuối cùng).", emoji: "🚂" },
    { id: "r21", subject: "vietnamese", q: "Để nguyên là bộ phận giúp em nhìn rõ mọi vật xung quanh, đổi dấu sắc thành dấu nặng lại là khuôn phía trước của đầu. Đố em là cặp từ nào?", a: "Mắt và Mặt! ('Mắt' có dấu sắc, đổi thành dấu nặng là 'Mặt'.)", accept: ["mắt và mặt", "mắt - mặt", "mắt, mặt", "mắt mặt", "mat va mat"], hint: "Hai từ chỉ khác nhau duy nhất ở dấu sắc và dấu nặng!", emoji: "🧩" },
    { id: "r22", subject: "vietnamese", q: "Cái gì càng rửa thì lại càng bẩn?", a: "Nước! (Khi dùng nước rửa đồ bẩn thì đồ sạch hơn còn nước thì bẩn đi).", emoji: "💧" },
    { id: "r23", subject: "vietnamese", q: "Cái gì có cổ nhưng không có đầu, có hai tay nhưng không có bàn tay?", a: "Chiếc áo sơ mi (hoặc áo khoác)!", emoji: "👔" },
    { id: "r24", subject: "vietnamese", q: "Bánh gì không ăn được nhưng chạy khắp mọi con đường?", a: "Bánh xe! (Chơi chữ đồng âm thú vị trong Tiếng Việt).", emoji: "🛞" }
  ],

  wordHunterPool: [
    { word: "Cây phượng", cat: "sv", explain: "'Cây phượng' là tên một loài cây → Từ chỉ sự vật." },
    { word: "Chạy nhảy", cat: "hd", explain: "'Chạy nhảy' trả lời câu hỏi Làm gì? → Từ chỉ hoạt động." },
    { word: "Xanh biếc", cat: "dd", explain: "'Xanh biếc' tả màu sắc, trả lời Thế nào? → Từ chỉ đặc điểm." },
    { word: "Quyển vở", cat: "sv", explain: "'Quyển vở' là đồ vật → Từ chỉ sự vật." },
    { word: "Đọc sách", cat: "hd", explain: "'Đọc sách' là việc làm → Từ chỉ hoạt động." },
    { word: "Chăm chỉ", cat: "dd", explain: "'Chăm chỉ' tả tính nết → Từ chỉ đặc điểm." },
    { word: "Cô giáo", cat: "sv", explain: "'Cô giáo' chỉ người → Từ chỉ sự vật." },
    { word: "Tưới cây", cat: "hd", explain: "'Tưới cây' là việc làm → Từ chỉ hoạt động." },
    { word: "Rực rỡ", cat: "dd", explain: "'Rực rỡ' tả vẻ đẹp tươi sáng → Từ chỉ đặc điểm." },
    { word: "Bầu trời", cat: "sv", explain: "'Bầu trời' là hiện tượng/sự vật tự nhiên → Từ chỉ sự vật." },
    { word: "Viết bài", cat: "hd", explain: "'Viết bài' là việc làm của học sinh → Từ chỉ hoạt động." },
    { word: "Trong veo", cat: "dd", explain: "'Trong veo' tả độ trong của nước/bầu trời → Từ chỉ đặc điểm." },
    { word: "Trống trường", cat: "sv", explain: "'Trống trường' là đồ vật → Từ chỉ sự vật." },
    { word: "Chăm sóc", cat: "hd", explain: "'Chăm sóc' là hành động yêu thương → Từ chỉ hoạt động." },
    { word: "Ấm áp", cat: "dd", explain: "'Ấm áp' tả cảm giác, trạng thái → Từ chỉ đặc điểm." },
    { word: "Đàn chim", cat: "sv", explain: "'Đàn chim' chỉ con vật → Từ chỉ sự vật." },
    { word: "Bay lượn", cat: "hd", explain: "'Bay lượn' là hoạt động của chim → Từ chỉ hoạt động." },
    { word: "Ngăn nắp", cat: "dd", explain: "'Ngăn nắp' tả trạng thái gọn gàng → Từ chỉ đặc điểm." },
    { word: "Dòng sông", cat: "sv", explain: "'Dòng sông' là sự vật tự nhiên → Từ chỉ sự vật." },
    { word: "Quét sân", cat: "hd", explain: "'Quét sân' là hoạt động dọn dẹp → Từ chỉ hoạt động." },
    { word: "Dịu dàng", cat: "dd", explain: "'Dịu dàng' tả tính cách/cử chỉ → Từ chỉ đặc điểm." }
  ],

  spellingDoctorPool: [
    { sentence: "Ánh nắng sớm ___ khắp khu vườn.", options: ["lan tỏa", "nan tỏa"], answer: 0, explain: "Viết đúng là 'lan tỏa' (phụ âm l)." },
    { sentence: "Mẹ luôn ___ cho từng bữa cơm gia đình.", options: ["chăm chút", "trăm chút"], answer: 0, explain: "'Chăm chút' viết bằng âm 'ch'." },
    { sentence: "Bạn bè biết ___ niềm vui cùng nhau.", options: ["chia sẻ", "chia xẻ"], answer: 0, explain: "'Chia sẻ' tình cảm viết bằng âm 's'." },
    { sentence: "Ngoài trời mưa rơi ___ suốt buổi chiều.", options: ["rả rích", "dả dích"], answer: 0, explain: "Từ láy 'rả rích' viết bằng âm 'r'." },
    { sentence: "Gặp bài khó, em không bao giờ ___.", options: ["nản chí", "lản chí"], answer: 0, explain: "'Nản chí' viết đúng bằng âm 'n'." },
    { sentence: "Những ___ lịch sử giúp em thêm yêu đất nước.", options: ["di tích", "gi tích"], answer: 0, explain: "'Di tích' viết đúng bằng âm 'd'." },
    { sentence: "Chúng em cùng nhau ___ rác thải nhựa.", options: ["thu gom", "thu dôm"], answer: 0, explain: "'Thu gom' viết đúng bằng âm 'g'." },
    { sentence: "Cô giáo khen em viết chữ rất ___.", options: ["nắn nót", "lắn lót"], answer: 0, explain: "Từ láy 'nắn nót' viết bằng âm 'n'." },
    { sentence: "Mặt hồ buổi sáng ___ như gương.", options: ["phẳng lặng", "phảng lặng"], answer: 0, explain: "'Phẳng lặng' dùng vần 'ăng'." },
    { sentence: "Đàn chim én ___ bay về báo mùa xuân.", options: ["chao liệng", "trao liệng"], answer: 0, explain: "'Chao liệng' viết bằng âm 'ch'." },
    { sentence: "Em giữ gìn sách vở luôn ___.", options: ["sạch sẽ", "xạch xẽ"], answer: 0, explain: "'Sạch sẽ' viết bằng âm 's'." },
    { sentence: "Cơn gió thu thổi ___ qua rặng tre.", options: ["xào xạc", "sào sạc"], answer: 0, explain: "Từ láy tả tiếng lá khô 'xào xạc' viết bằng âm 'x'." },
    { sentence: "Ông bà kể cho em nghe nhiều ___ xưa.", options: ["chuyện cổ", "truyện cổ"], answer: 1, explain: "'Truyện cổ' (tác phẩm truyện) viết bằng âm 'tr', còn 'kể chuyện' viết bằng 'ch'." },
    { sentence: "Em rất ___ khi đạt điểm 10 môn Toán.", options: ["hãnh diện", "hảnh diện"], answer: 0, explain: "'Hãnh diện' viết bằng dấu ngã (~)." },
    { sentence: "Tiếng trống trường vang lên ___.", options: ["giòn giã", "dòn dã"], answer: 0, explain: "'Giòn giã' viết bằng âm 'gi' và dấu ngã ở tiếng 'giã'." },
    { sentence: "Chú mèo con nằm ___ bên hiên nhà.", options: ["cuộn tròn", "cuộn chòn"], answer: 0, explain: "'Tròn' (tròn trĩnh) viết bằng âm 'tr'." }
  ]
};
