// var là cục bộ
var countervar = 5;
console.log(countervar);
//let có hoisting nhưng bị giới hạn trong block scope và "temporal dead zone", an toàn hơn. 
let counterlet = 5;
console.log(counterlet);
// const giống let nhưng nó yêu cầu khởi tạo ngay và giá trị không thể thay đổi
const counterconst = 5;
console.log(counterconst);