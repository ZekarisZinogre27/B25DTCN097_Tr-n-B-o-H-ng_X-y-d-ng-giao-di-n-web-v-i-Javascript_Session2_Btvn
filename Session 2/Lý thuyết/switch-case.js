let month= prompt("Mời nhập tháng trong năm");//string thêm + để biến thành number
switch (month) {// === *tuyệt đối number*
    case 2:{
        console.log(`tháng ${month} có 28|| 29 ngày`);
        break;
    }
    case 3:{
        console.log(`tháng ${month} có 30 ngày`);
        break;
    }
    case 4:{
        console.log(`tháng ${month} có 31 ngày`);
        break;
    }
    default:
        console.log("nothing");
}