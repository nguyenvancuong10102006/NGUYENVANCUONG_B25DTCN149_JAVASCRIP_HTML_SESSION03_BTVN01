let luotMuon = prompt("Hôm nay có bao nhiêu lượt mượn sách");
let tongLuotMuon = 0;
for (i = 1; i <= 5; i++) {
  console.log(`Lượt mượn thứ ${i}`);
  let nguoiMuon = prompt("Tên người mượn");
  console.log(`Người mượn sách ${nguoiMuon}`);
  let tenSach = prompt("Tên sách");
  console.log(`Tên sách đang mượn ${tenSach}`);
  let soNgayMuon = +prompt("Số ngày mượn");
  console.log(`Số ngày mượn ${soNgayMuon}`);

  if (soNgayMuon > 14) {
    console.log("Thời gian vượt quá quy định");
  } else {
    console.log("Mượn thành công");
  }
  tongLuotMuon++;
}
console.log("=========Thống kê=========");
console.log("-----Tổng lượt mượn ", tongLuotMuon, "-----");
