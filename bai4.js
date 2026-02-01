// Import thư viện nhập dữ liệu
const prompt = require("prompt-sync")();

// Biến thống kê
let tongSach = 0;
let sachMat = 0;
let sachHet = 0;
let sachTonNhieu = 0;
let sachTonBinhThuong = 0;

while (true) {
  // Vòng lặp chính: hỏi có tiếp tục kiểm kê không
  let tiepTuc = prompt(
    "Tiếp tục kiểm kê sách tiếp theo? (có/không): ",
  ).toLowerCase();

  if (tiepTuc === "không") {
    // Kết thúc phiên kiểm kê
    console.log("\n===== BÁO CÁO KIỂM KÊ =====");
    console.log("Tổng số sách đã kiểm kê:", tongSach);
    console.log("Số sách mất:", sachMat);
    console.log("Số sách hết hàng:", sachHet);
    console.log("Số sách tồn kho nhiều:", sachTonNhieu);
    console.log("Số sách tồn kho bình thường:", sachTonBinhThuong);
    break;
  } else if (tiepTuc === "có") {
    // Nhập thông tin sách
    let maSach;
    do {
      maSach = prompt("Mã sách (không được để trống): ");
    } while (!maSach || maSach.trim() === "");

    let tenSach = prompt("Tên sách: ");

    let soLuong;
    do {
      soLuong = parseInt(prompt("Số lượng thực tế trong kho (>=0): "));
    } while (isNaN(soLuong) || soLuong < 0);

    let tinhTrang;
    do {
      tinhTrang = parseInt(
        prompt("Tình trạng sách (1 - Bình thường, 2 - Mất): "),
      );
    } while (tinhTrang !== 1 && tinhTrang !== 2);

    // Xử lý logic nghiệp vụ
    tongSach++;

    if (tinhTrang === 2) {
      console.log("→ Sách mất");
      sachMat++;
    } else if (tinhTrang === 1 && soLuong === 0) {
      console.log("→ Sách hết hàng");
      sachHet++;
    } else if (tinhTrang === 1 && soLuong >= 10) {
      console.log("→ Sách tồn kho nhiều");
      sachTonNhieu++;
    } else if (tinhTrang === 1 && soLuong >= 1 && soLuong <= 9) {
      console.log("→ Sách tồn kho bình thường");
      sachTonBinhThuong++;
    }
  } else {
    console.log("Lựa chọn không hợp lệ, vui lòng nhập 'có' hoặc 'không'.");
  }
}
