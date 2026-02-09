// class person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
    // let p1=new person("abhishek",20);
    // console.log(p1);
    // let p2=new person;
let person = {
    name: "John",
    age: 30,
    isEmployed: true,

    greet: function () {  
        console.log("Hello, my name is " + this.name);
        console.log(this);

       
        let innerGreet = () => {
            console.log("Hello from innerGreet, my name is " + this.name);
            console.log(this);
        };

        innerGreet.call(this);
    }
};

person.greet();
 let arr=[1,2,3];
//  let a=arr[0];
//  let b=arr[1];
let[a, , , b]=arr;
console.log(a,b);