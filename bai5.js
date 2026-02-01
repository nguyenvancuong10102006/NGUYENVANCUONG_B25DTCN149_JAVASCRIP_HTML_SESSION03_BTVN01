// Import thư viện nhập dữ liệu
const prompt = require("prompt-sync")();

// Biến thống kê
let tongYeuCau = 0;
let datThanhCong = 0;
let biTuChoi = 0;
let choXetDuyet = 0;

while (true) {
  // Vòng lặp chính: hỏi có yêu cầu mới không
  let tiepTuc = prompt(
    "Có yêu cầu đặt mượn trước mới không? (có/không): ",
  ).toLowerCase();

  if (tiepTuc === "không") {
    // Kết thúc ca làm việc
    console.log("\n===== BÁO CÁO CUỐI CA =====");
    console.log("Tổng số yêu cầu đã xử lý:", tongYeuCau);
    console.log("Số yêu cầu đặt trước thành công:", datThanhCong);
    console.log("Số yêu cầu bị từ chối:", biTuChoi);
    console.log("Số yêu cầu chờ xét duyệt:", choXetDuyet);
    break;
  } else if (tiepTuc === "có") {
    // Nhập thông tin yêu cầu
    let tenNguoi = prompt("Tên bạn đọc: ");
    let maSach;
    do {
      maSach = prompt("Mã sách muốn đặt trước (không để trống): ");
    } while (!maSach || maSach.trim() === "");

    let tenSach = prompt("Tên sách (tham khảo): ");

    let soNgayCho;
    do {
      soNgayCho = parseInt(prompt("Số ngày dự kiến chờ (>=1): "));
    } while (isNaN(soNgayCho) || soNgayCho < 1);

    let uuTien;
    do {
      uuTien = parseInt(prompt("Ưu tiên (1=SV, 2=GV/NC, 3=Đặc cách): "));
    } while (![1, 2, 3].includes(uuTien));

    tongYeuCau++;

    // Xử lý theo quy tắc
    if (soNgayCho > 45) {
      console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
      biTuChoi++;
    } else if (uuTien === 3) {
      console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
      datThanhCong++;
    } else if (uuTien === 2 && soNgayCho <= 30) {
      console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
      datThanhCong++;
    } else if (uuTien === 1 && soNgayCho <= 21) {
      console.log("Đặt trước thành công");
      datThanhCong++;
    } else {
      console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
      choXetDuyet++;
    }
  } else {
    console.log("Lựa chọn không hợp lệ, vui lòng nhập 'có' hoặc 'không'.");
  }
}
