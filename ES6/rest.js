let arr=[1,2,3,4,5];
let arr2=[...arr];
arr2[0]=100;
console.log(arr);
console.log(arr2);
//deep copy

let emp={id: 1, name: "Abhishek"};
let emp2={...emp,role:"Trainer"};
emp2.id=100;
console.log(emp);
console.log(emp2);