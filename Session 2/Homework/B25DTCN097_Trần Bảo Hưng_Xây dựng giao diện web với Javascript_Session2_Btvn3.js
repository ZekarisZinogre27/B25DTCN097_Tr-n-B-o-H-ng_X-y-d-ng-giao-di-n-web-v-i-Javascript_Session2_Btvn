let bookName = prompt("Nhập tên sách");
let bookType = prompt("Nhập thể loại sách (Khoa học, Lịch sử, Văn học, Truyện)").trim();
let bookStatus = prompt("Nhập tình trạng sách (có sẵn / đã mượn)").trim();
if (bookType === "Khoa học" || bookType === "Lịch sử") {
    if (bookStatus === "có sẵn") {
        console.log("Sách này có sẵn trong thư viện.");
    } else {
        console.log("Sách đã được mượn");
    }
} else if (bookType === "Văn học" || bookType === "Truyện") {
    console.log("Sách này có thể đọc giải trí");
} else {
    console.log("Thể loại sách không hợp lệ");
}