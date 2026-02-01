// Import thư viện nhập dữ liệu
const prompt = require("prompt-sync")();

// Biến thống kê
let thanhCong = 0;
let thatBai = 0;

while (true) {
  // Hỏi thủ thư có yêu cầu gia hạn mới không
  let yeuCau = prompt(
    "Có yêu cầu gia hạn mới không? (có/không): ",
  ).toLowerCase();

  if (yeuCau === "không") {
    // Kết thúc chương trình
    console.log("\n===== Thống kê ca làm việc =====");
    console.log("Số lần gia hạn thành công:", thanhCong);
    console.log("Số lần gia hạn không thành công:", thatBai);
    break;
  } else if (yeuCau === "có") {
    // Nhập thông tin yêu cầu gia hạn
    let tenNguoi = prompt("Tên bạn đọc: ");
    let tenSach = prompt("Tên sách: ");

    // Kiểm tra dữ liệu đầu vào nghiêm ngặt
    let soNgayHienTai;
    do {
      soNgayHienTai = parseInt(prompt("Số ngày đã mượn hiện tại (>=1): "));
    } while (isNaN(soNgayHienTai) || soNgayHienTai < 1);

    let soNgayGiaHan;
    do {
      soNgayGiaHan = parseInt(prompt("Số ngày muốn gia hạn thêm (>=1): "));
    } while (isNaN(soNgayGiaHan) || soNgayGiaHan < 1);

    // Xử lý logic nghiệp vụ
    let tongNgay = soNgayHienTai + soNgayGiaHan;

    if (tongNgay > 60) {
      console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
      thatBai++;
    } else if (soNgayHienTai > 45) {
      console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
      thatBai++;
    } else if (tongNgay <= 30) {
      console.log("Gia hạn thành công");
      thanhCong++;
    } else {
      // Trường hợp còn lại: tổng ngày <= 60 nhưng >30 và không quá hạn lâu
      console.log(
        "Không được gia hạn: Tổng thời gian vượt quá 30 ngày cho phép",
      );
      thatBai++;
    }
  } else {
    console.log("Lựa chọn không hợp lệ, vui lòng nhập 'có' hoặc 'không'.");
  }
}
