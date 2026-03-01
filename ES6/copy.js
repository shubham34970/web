let arr1=[1,2,{name:"Abhishek"}];
let arr2=[...arr1];
console.log(arr2);
arr2[1]=100;
console.log(arr1);
console.log(arr2);

arr2[2].name="Shubham";//sallow copy
console.log(arr1);
console.log(arr2);
