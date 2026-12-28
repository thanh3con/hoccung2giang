# Sao Học Giỏi 3

App học lớp 3 của Cherry và Berry: Toán, Tiếng Việt (SGK bộ Kết nối tri thức) và Tiếng Anh (Global Success). Mở `index.html` qua máy chủ web hoặc bản đã cài để dùng được ngoại tuyến.

## Tệp chính

| Tệp | Nội dung |
|---|---|
| `content.js`, `question-bank.js`, `extra-lop3.js` | Kho câu hỏi cũ |
| `sua-cau-hoi.js` | Sửa các câu cũ có đáp án sai |
| `cau-hoi-toan.js`, `cau-hoi-tv.js` | Câu hỏi thêm |
| `toan-loi-van.js` | 14 dạng, 94 bài toán có lời văn |
| `viet-doan.js` | 30 đề viết đoạn văn cảm nghĩ |
| `bai-hoc.js`, `so-do-tu-duy-data.js` | Bài học và sơ đồ tư duy |
| `tieng-anh-data.js` | 20 Unit: từ, mẫu câu, phát âm, hội thoại, đoạn đọc. Bài tập được sinh từ đây |
| `tieng-anh-truyen.js` | 12 truyện song ngữ |
| `tieng-anh-tu-dien.js`, `tieng-anh-chu-de.js`, `tieng-anh-kho.js`, `tu-dien/` | Từ điển mang từ app lớp 7 |
| `hinh-ve.js`, `bieu-tuong.js` | Hình minh họa và biểu tượng |
| `dang-bai.js`, `hoc-lieu.js`, `trang-chu.js`, `tieng-anh.js`, `app.js` | Phần chạy của app |
| `tro-choi.js` | Thật hay bịa, Thám tử bắt lỗi, Xếp chữ bí mật |
| `nhac-nen.js` | Nhạc nền khi suy nghĩ, bật tắt ở trang làm bài |
| `doc-truyen.js` | Kể truyện liền mạch, đổi giọng theo nhân vật |
| `am-thanh.js` | Tiếng trả lời đúng, sai lấy từ thư mục `âm thanh`, gắn sẵn trong app |
| `giao-dien.css` | Giao diện mới, nạp sau `styles.css` |
| `khoi-dong.js` | Tệp duy nhất `index.html` gọi: nạp các tệp khác theo thứ tự, ghi từng bước, mở trang an toàn khi lần trước máy tắt app |
| `kiem-tra.js`, `sua.html` | Kiểm tra máy từng bước, và trang cứu hộ cho máy cứ bị tắt app |
| `cap-nhat.js` | Tự thay bản mới lúc rảnh, chế độ nhẹ và nhật ký khi iPad tắt app đột ngột |
| `dong-bo.js` | Lưu tiến độ chung, chỉ dùng ở bản đăng trên Claude |

Sửa tệp nào thì tăng số của `CACHE` trong `service-worker.js` để máy nhận bản mới. Mọi tệp ghi trong `FILES` phải có đủ trên web, thiếu một tệp là máy không lên được bản mới.

Tránh lỗi iPad tự tắt app: không gọi `speechSynthesis.getVoices()` lúc mở app hay trong `voiceschanged`, không đặt hoạt ảnh `infinite` ở trang chủ, chỉ tạo tiếng và tải từ điển khi cần. Không dùng `backdrop-filter` hay `filter` ở trang chủ, tranh lớn để dạng ảnh (`lamAnh` trong `trang-chu.js`) chứ không để nét vẽ trong trang.

## Khi iPad tự tắt app

- Thêm tệp `.js` hay `.css` thì ghi vào danh sách trong `khoi-dong.js` và `FILES` trong `service-worker.js`.
- App bị tắt trong phút đầu thì lần mở sau hiện trang an toàn chỉ có chữ, bấm mới vào app. Mỗi lần bị tắt app nhẹ thêm một mức: 1 bỏ tranh nền và hiệu ứng, 2 bỏ thêm hình trang chủ, phông chữ, bóng, 3 chỉ còn chữ và nút. Chân trang có nút để nâng lên lại.
- Nút "Kiểm tra máy" thử lần lượt 15 thứ app dùng rồi chỉ ra thứ làm máy tắt. Mở thẳng: thêm `#kiem-tra` vào địa chỉ app.
- App cứ tắt ngay khi vào: mở `sua.html` ở cùng địa chỉ. Không xóa biểu tượng app hay dữ liệu trang web, vì tiến độ của bé nằm ở đó.

## Lịch học và bài hôm nay

- `ke-hoach-tuan.js`: tuần học của từng chặng. Tuần 1 đến 18 là học kì I, 19 đến 35 là học kì II. Trường dạy khác hẳn thì sửa số tuần ở đây; lệch ít tuần thì bố mẹ chỉnh ngay trong app, nút "Chỉnh lịch, sao lưu".
- `lich-hoc.js`, `lich-hoc.css`: tính tuần học, chọn 9 câu mỗi ngày, hẹn câu sai quay lại (1, 3, 7, 21 ngày), chuỗi ngày (mỗi tuần được nghỉ 2 ngày, Tết không tính), lưu và khôi phục tiến độ. Hai tệp này dùng chung cho app lớp 3 và lớp 7, sửa một bên thì chép sang bên kia.
- Kế hoạch tuần lấy theo kế hoạch dạy học mẫu, một số tuần là ước tính, không phải lịch của trường. Ngày bắt đầu học kì II và ngày nghỉ Tết là mặc định, cần sửa theo thông báo của trường.

## Nguồn

Bài tập, ví dụ, hội thoại và truyện tiếng Anh là tự soạn theo chủ đề của sách, không chép sách. Bố mẹ và thầy cô nên xem lại trước khi dùng để kiểm tra. Từ điển có dữ liệu mở, xem `GIAY-PHEP-TU-DIEN.txt` và `tu-dien/GIAY-PHEP.txt`. Phông chữ Baloo 2 và Nunito theo giấy phép OFL.

Bản trước khi nâng cấp nằm trong thư mục `sao lưu`.

## Đỉnh Mây (khu nâng cao)

- `nang-cao-bai.js`: 120 bài và 2 đề kiểu Kangaroo. Mỗi dạng có ba tầng Khởi động, Leo núi, Lên đỉnh; giải 3 bài tầng dưới thì mở tầng trên. Tiến độ lưu riêng cho Cherry và Berry.
- `nang-cao.js`, `nang-cao.css`: cách chấm, gợi ý, tính sao và bài thi. Hai tệp này giống hệt nhau ở app lớp 3 và lớp 7: sửa bên này thì chép sang bên kia.
- Thêm bài: viết vào cuối danh sách của dạng, không chèn giữa và không xóa bài cũ, vì tiến độ lưu theo số thứ tự. Ghi `tu` là tuần lớp học tới kiến thức cần dùng, để bài kì II không hiện trong kì I.
- Sao: 3 sao khi tự giải, bớt 1 cho mỗi gợi ý hoặc mỗi lần chọn sai, ít nhất còn 1. Xem lời giải thì hôm đó không có sao, từ hôm sau làm lại được tối đa 2 sao.
- Nhãn "Thử thách" của kho câu cũ được chỉnh ở cuối `sua-cau-hoi.js`.

## Truyện, trùm cuối tuần và khu vườn

- `phieu-luu.js`, `phieu-luu.css`: phần chạy của truyện dài kì và trùm. Hai tệp này giống hệt nhau ở app lớp 3 và lớp 7: sửa bên này thì chép sang bên kia.
- `phieu-luu-truyen.js`: truyện "Bí mật Đỉnh Mây", 12 chương, mỗi chương 5 đoạn. Có sẵn đoạn đầu, mỗi ngày học xong Bài hôm nay thì mở thêm một đoạn. Viết thêm chương thì thêm vào cuối, giữ nguyên 5 đoạn mỗi chương. `{ban}` là tên cáo nhỏ do bé đặt.
- `phieu-luu-trum.js`: 22 trùm, mỗi trùm 4 vòng. `tu` là tuần lớp học tới kiến thức cần dùng. Trùm tới vào thứ Sáu và ở lại tới khi có trùm mới. Mỗi vòng 1 sao, vòng cuối 2 sao; sai không mất gì. Lời giải mở khi trùm đã rời đi.
- `vuon.js`, `vuon.css`: 20 loại cây, 12 bạn thú. Cứ 10 sao được 1 hạt giống nhưng sao không bị trừ. Mỗi ngày học cây lớn một bậc, bốn ngày là lớn hẳn, không bao giờ héo. Thú tới khi đủ điều kiện ghi sẵn, không có quay thưởng. Thêm cây hoặc thú thì viết ở cuối danh sách và không đổi mã `id` cũ.
- Tiến độ nằm trong hồ sơ của từng bé, ở hai mục `phieuLuu` và `vuon`.

## Báo cáo tuần cho bố mẹ

- `bao-cao.js`, `bao-cao.css`: sổ ghi hằng ngày (câu đã làm theo từng bài, sao, việc khác) và bảng "Báo cáo tuần cho bố mẹ" mở từ thẻ lịch ở trang chủ. Hai tệp này giống hệt nhau ở app lớp 3 và lớp 7: sửa bên này thì chép sang bên kia.
- Một bài cần từ 5 câu mới được nhận xét; dưới 70% là cần ôn, hơn trước từ 15 điểm phần trăm là tiến bộ. Chỉ nhận xét bài lớp đã học tới trong học kì của tuần đó.
- Sổ nằm ở mục `nhatKy` của tiến độ. Chi tiết giữ 12 tuần, sao theo tuần giữ hơn 2 năm.

## Công viên chung của Cherry và Berry

- `viec-chung.js`, `viec-chung.css`: 14 công trình. Sao hai bé kiếm được trong tuần cộng lại để dựng, sao của từng bé không bị trừ. Chưa xong thì tuần sau góp tiếp; mỗi tuần xong nhiều nhất một công trình. Tiến độ tính lại từ sổ sao theo tuần của từng bé nên không lưu thêm gì. Thêm công trình thì viết vào cuối danh sách, giữ nguyên thứ tự và số sao của công trình cũ.
- Bảng điểm hai bé không còn trên thanh chính, mở từ cuối trang Công viên. Sau mỗi lượt làm bài app hiện phần góp chung thay cho hộp so điểm.
