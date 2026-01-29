/* 
    Toán tử trong JS
    1.Toán tử số học : +, -, *, /, % (chia lấy dư) ** (mũ);
    2.Toán tử so sánh: >, <, !=, !==, >=, <=, ==, ===;
        == :so sánh tương đối: chỉ so sánh giá trị
        ===:so sánh tuyệt đối : so sánh giá trị và kiểu dữ liệu
    3.Toán tử logic : ||; &&
    4.Toán tử 3 ngôi: dạng viết gọn của if_else
    5.Toán tử phủ định !
    *************

    I _ truthy : không phải falsy
    II_falsy : 0, false, null, undefined, NaN, "",
    || ==> tính từ trái sang phải gặp giá trị truthy thì lấy không thì lấy cuối cùng.
    &&: gặp thì lấy falsy không thì lấy cuối cùng
*/
/* let result = 3**2;
console.log(result);

console.log(5=="5");//True
console.log(5==="5");//False

console.log(5||6||1);

console.log(null || false|| 0);

console.log(false && true);
 */
let age=20;
let goodToGo = age > 18 ? console.log("Đã đủ tuổi để đi xem phim") : console.log("Chưa đủ tuồi để đi xem phim");