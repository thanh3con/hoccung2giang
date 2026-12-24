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
| `dong-bo.js` | Lưu tiến độ chung, chỉ dùng ở bản đăng trên Claude |

Sửa tệp nào thì tăng số của `CACHE` trong `service-worker.js` để máy nhận bản mới.

## Nguồn

Bài tập, ví dụ, hội thoại và truyện tiếng Anh là tự soạn theo chủ đề của sách, không chép sách. Bố mẹ và thầy cô nên xem lại trước khi dùng để kiểm tra. Từ điển có dữ liệu mở, xem `GIAY-PHEP-TU-DIEN.txt` và `tu-dien/GIAY-PHEP.txt`. Phông chữ Baloo 2 và Nunito theo giấy phép OFL.

Bản trước khi nâng cấp nằm trong thư mục `sao lưu`.
