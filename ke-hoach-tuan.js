/* Kế hoạch dạy theo tuần, lớp 3. Sửa số tuần ở đây nếu trường dạy khác hẳn; lệch ít tuần thì chỉnh ngay trong app.
   Mỗi dòng: [mã chặng, tên ngắn, tuần bắt đầu, tuần kết thúc]. Tuần 1 đến 18 là học kì I, 19 đến 35 là học kì II.
   Theo kế hoạch dạy học mẫu của Toán 3, Tiếng Việt 3 (Kết nối tri thức) và Tiếng Anh 3 (Global Success), không phải lịch của trường.
   Chặng "m-shapes@2" là phần chu vi, diện tích của chặng Hình học, vì sách để phần này ở học kì II. */
(() => {
  "use strict";
  const anh = [[1, 3], [3, 4], [5, 6], [6, 7], [8, 9], [10, 11], [11, 13], [13, 14], [14, 16], [16, 17], [19, 20], [20, 21], [22, 23], [23, 24], [25, 26], [27, 28], [28, 30], [30, 31], [31, 33], [33, 34]];
  window.KE_HOACH = {
    app: "sao-hoc-gioi-lop3", tienTo: "sao-hoc-gioi-", khoa: "sao-hoc-gioi-lop3-lich", khoaChinh: "sao-hoc-gioi-lop3-v5",
    mon: {
      math: { ten: "Toán", bai: [
        ["m-numbers-1000", "Số đến 1 000", 1, 3], ["m-tables", "Bảng nhân, bảng chia", 4, 7], ["m-shapes", "Hình phẳng, hình khối", 7, 9], ["m-multiply-divide", "Nhân, chia số có nhiều chữ số", 9, 12], ["m-measure", "Đo độ dài, khối lượng, dung tích", 13, 18],
        ["m-10000", "Số đến 10 000", 19, 21], ["m-shapes@2", "Chu vi, diện tích", 21, 25], ["m-100000", "Số đến 100 000", 26, 28], ["m-time-data", "Đồng hồ, tiền, thống kê", 29, 34]
      ] },
      vietnamese: { ten: "Tiếng Việt", bai: [
        ["v-experiences", "Những trải nghiệm thú vị", 1, 4], ["v-school", "Cổng trường rộng mở", 5, 9], ["v-family", "Mái nhà yêu thương", 10, 13], ["v-community", "Cộng đồng gắn bó", 14, 18],
        ["v-nature", "Những sắc màu thiên nhiên", 19, 22], ["v-life-lessons", "Bài học từ cuộc sống", 23, 27], ["v-country", "Đất nước ngàn năm", 28, 31], ["v-earth", "Trái Đất của chúng mình", 32, 35]
      ] },
      english: { ten: "Tiếng Anh", bai: anh.map(([a, b], i) => [`e-${i + 1}`, `Unit ${i + 1}`, a, b]) }
    },
    // Bản khôi phục phải mới hơn bản lưu chung (nếu có), nếu không sẽ bị ghi đè ngược lại.
    sauNhap: chu => { try { const x = JSON.parse(chu); Object.values(x.profiles || {}).forEach(p => { p.capNhat = Date.now(); }); return JSON.stringify(x); } catch { return chu; } }
  };
  const lonNhat = q => Math.max(0, ...[q.prompt, q.context, ...(q.options || [])].flatMap(t => String(t || "").match(/\d{1,3}(?:[ .\u00a0]\d{3})+(?!\d)|\d+/g) || []).map(s => Number(s.replace(/\D/g, ""))));
  /* Tuần mà lớp học tới nội dung của MỘT câu. Một chặng Toán có thể lẫn câu của hai học kì, nên phải xét từng câu. */
  window.KE_HOACH.tuanCau = (q, m) => {
    const b = window.KE_HOACH.tuanChang(m.id); if (!m.id.startsWith("m-")) return b;
    const chu = [q.prompt, q.context, ...(q.options || [])].join(" "), to = m.id === "m-measure" ? 0 : lonNhat(q); let w = b;
    if (/chu vi|diện tích|hàng rào|cm²|m²|xăng-ti-mét vuông/i.test(chu)) w = Math.max(w, 21);
    if (to > 1000) w = Math.max(w, 19);
    if (to > 10000) w = Math.max(w, 26);
    if (/La Mã|làm tròn/i.test(chu)) w = Math.max(w, 20);
    if (/[\d ]000 đồng/.test(chu)) w = Math.max(w, 30);
    if (/bảng số liệu|bảng thống kê/i.test(chu)) w = Math.max(w, 32);
    if (m.id === "m-time-data" && /khả năng|chắc chắn|không thể/i.test(chu)) w = Math.max(w, 33);
    return w;
  };
  const tu = new Map(Object.values(window.KE_HOACH.mon).flatMap(x => x.bai.map(b => [b[0], b[2]])));
  window.KE_HOACH.tuanChang = id => tu.get(id) || 1;
})();
