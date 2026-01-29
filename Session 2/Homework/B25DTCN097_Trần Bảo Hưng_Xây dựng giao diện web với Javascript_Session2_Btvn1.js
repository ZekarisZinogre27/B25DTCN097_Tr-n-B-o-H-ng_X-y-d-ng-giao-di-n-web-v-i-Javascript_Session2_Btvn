let bookName = prompt("Nhập tên sách");
let bookAuthor = prompt("Nhập tên tác giả");
let year = +prompt("Nhập năm xuất bản");
let currentYear = new Date().getFullYear();
let bookAge = currentYear - year;
if (bookAge === 0) {
    document.write("<p>Đây là sách mới!</p>");
} else if (bookAge <= 5) {
    document.write("<p>Sách khá mới.</p>");
} else {
    document.write("<p>Sách đã cũ.</p>");
}