// Import thư viện nhập dữ liệu
const prompt = require("prompt-sync")();

// ==================== Chức năng Đăng nhập ====================
let attempts = 0;
let isLoggedIn = false;

while (attempts < 3) {
  let password = prompt("Nhập mật khẩu: ");
  if (password === "admin123") {
    console.log("Đăng nhập thành công!");
    isLoggedIn = true;
    break;
  } else {
    console.log("Sai mật khẩu!");
    attempts++;
  }
}

if (!isLoggedIn) {
  console.log("Hệ thống bị khóa");
  process.exit(); // kết thúc chương trình
}

// ==================== Menu chính ====================
while (true) {
  console.log("\n===== MENU =====");
  console.log("1. Nhập lô sách mới");
  console.log("2. Vẽ sơ đồ kệ sách");
  console.log("3. Thoát");
  let choice = parseInt(prompt("Chọn chức năng (1-3): "));

  switch (choice) {
    // ---------------- Chức năng 1 ----------------
    case 1:
      let n = parseInt(prompt("Bạn muốn nhập bao nhiêu cuốn sách? "));
      let tongGiaTri = 0;

      for (let i = 1; i <= n; i++) {
        let gia = parseFloat(prompt(`Nhập giá tiền cho cuốn sách thứ ${i}: `));
        if (gia <= 0) {
          console.log("Giá tiền không hợp lệ, bỏ qua cuốn này.");
          continue; // bỏ qua không cộng vào tổng
        }
        tongGiaTri += gia;
      }

      console.log("Tổng giá trị nhập kho đợt này là:", tongGiaTri);
      break;

    // ---------------- Chức năng 2 ----------------
    case 2:
      for (let khu = 1; khu <= 3; khu++) {
        for (let ke = 1; ke <= 5; ke++) {
          if (khu === 2 && ke === 3) {
            console.log(`Khu vực ${khu} - Kệ ${ke} (Đang sửa chữa)`);
            continue;
          }
          console.log(`Khu vực ${khu} - Kệ ${ke}`);
        }
      }
      break;

    // ---------------- Chức năng 3 ----------------
    case 3:
      console.log("Hẹn gặp lại!");
      break;

    default:
      console.log("Lựa chọn không hợp lệ, vui lòng chọn lại!");
  }

  if (choice === 3) {
    break; // thoát khỏi vòng lặp vô hạn
  }
}
