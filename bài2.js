// Hỏi số lượt trả sách trong ngày
let n;
do {
  n = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách? (số nguyên dương)"));
} while (isNaN(n) || n <= 0);

// Biến thống kê
let tongLuotTra = 0;
let soLuotTraMuon = 0; // số lượt trả muộn (>= 15 ngày)

// Vòng lặp nhập thông tin từng lượt trả
for (let i = 1; i <= n; i++) {
  console.log(`\n--- Lượt trả thứ ${i} ---`);
  let tenNguoi = prompt("Tên người trả: ");
  let tenSach = prompt("Tên sách: ");

  // Nhập số ngày đã mượn, kiểm tra hợp lệ
  let soNgay;
  do {
    soNgay = parseInt(prompt("Số ngày đã mượn (>=1): "));
  } while (isNaN(soNgay) || soNgay < 1);

  // Kiểm tra tình trạng trả sách
  if (soNgay <= 14) {
    console.log("Trả đúng hạn");
  } else if (soNgay >= 15 && soNgay <= 21) {
    console.log("Trả muộn nhẹ");
    console.log("Phạt nhắc nhở");
    soLuotTraMuon++;
  } else {
    console.log("Quá hạn nghiêm trọng");
    console.log("Cần ghi biên bản phạt");
    soLuotTraMuon++;
  }

  tongLuotTra++;
}

// In thống kê cuối ngày
console.log("\n===== Thống kê =====");
console.log("Tổng số lượt trả sách:", tongLuotTra);
console.log("Số lượt trả muộn (>=15 ngày):", soLuotTraMuon);
