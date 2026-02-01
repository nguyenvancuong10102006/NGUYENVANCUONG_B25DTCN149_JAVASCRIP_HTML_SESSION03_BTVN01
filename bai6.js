// Import thư viện nhập dữ liệu
const prompt = require("prompt-sync")();

// Biến thống kê
let tongPhanHoi = 0;
let khieuNaiNghiemTrong = 0;
let khieuNaiTrungBinh = 0;
let khieuNaiNhe = 0;
let deXuatCaiThien = 0;
let phanHoiTichCuc = 0;

while (true) {
  // Vòng lặp chính: hỏi có phản hồi mới không
  let tiepTuc = prompt(
    "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không): ",
  ).toLowerCase();

  if (tiepTuc === "không") {
    // Kết thúc ca làm việc
    console.log("\n===== BÁO CÁO CUỐI CA =====");
    console.log("Tổng số phản hồi/khiếu nại đã xử lý:", tongPhanHoi);
    console.log("Số khiếu nại nghiêm trọng (mức 3):", khieuNaiNghiemTrong);
    console.log("Số khiếu nại trung bình (mức 2):", khieuNaiTrungBinh);
    console.log("Số khiếu nại nhẹ (mức 1):", khieuNaiNhe);
    console.log("Số đề xuất cải thiện:", deXuatCaiThien);
    console.log("Số phản hồi tích cực:", phanHoiTichCuc);
    break;
  } else if (tiepTuc === "có") {
    // Nhập thông tin phản hồi/khiếu nại
    let tenNguoi;
    do {
      tenNguoi = prompt("Tên bạn đọc (không được để trống): ");
    } while (!tenNguoi || tenNguoi.trim() === "");

    let maThe = prompt("Mã thẻ bạn đọc (có thể để trống): ");

    let loaiPhanHoi;
    do {
      loaiPhanHoi = parseInt(
        prompt("Loại phản hồi (1=Khiếu nại, 2=Đề xuất, 3=Phản hồi tích cực): "),
      );
    } while (![1, 2, 3].includes(loaiPhanHoi));

    let mucDo = null;
    if (loaiPhanHoi === 1) {
      do {
        mucDo = parseInt(
          prompt("Mức độ nghiêm trọng (1=Nhẹ, 2=Trung bình, 3=Nghiêm trọng): "),
        );
      } while (![1, 2, 3].includes(mucDo));
    }

    let noiDung = prompt("Nội dung ngắn gọn (tham khảo): ");

    tongPhanHoi++;

    // Xử lý theo quy tắc
    if (loaiPhanHoi === 1 && mucDo === 3) {
      console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
      khieuNaiNghiemTrong++;
    } else if (loaiPhanHoi === 1 && mucDo === 2) {
      console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
      khieuNaiTrungBinh++;
    } else if (loaiPhanHoi === 1 && mucDo === 1) {
      console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
      khieuNaiNhe++;
    } else if (loaiPhanHoi === 2) {
      console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
      deXuatCaiThien++;
    } else if (loaiPhanHoi === 3) {
      console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
      phanHoiTichCuc++;
    }
  } else {
    console.log("Lựa chọn không hợp lệ, vui lòng nhập 'có' hoặc 'không'.");
  }
}
