console.log("start");
function processUserInput(callback){
    callback();  
}
 function greet(){
    console.log("Hello");
    console.log("welcome");
 }
 processUserInput(greet);
 console.log("end");