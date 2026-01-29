/* 
    Câu điều kiện 
    1.if_else
    2.if_else lồng
*/

let age=20;
//điều kiện thỏa mãn truthy là hợp lệ
//let nana="khánh";
/* if(age>=18){
    console.log("Đã đủ tuổi đi xem phim");
} else {
    console.log("Không đủ tuổi");
} */
let day = prompt("Mời nhập ngày trong tuần");
if (day == 2){
    console.log("Thứ 2");
} else if (day == 3){
    console.log("Thứ 3");
} else if (day == 4){
    console.log("Thứ 4");
} else {
    console.log("Thứ 5");

}
let number=15
if(number>11){
    if(number%4==0){
        console.log(`${number} chia hết cho 4`);
        if(number%8==0){
            
        }

    }else{
        console.log(`${number} không chia hết cho 4`);
        // viết logic
        if(number>20){

        }
    }
}