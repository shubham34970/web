function orderFood(callbacks){
    console.log("order food");
    setTimeout(function(){
        console.log("food is ready");
        callbacks();
    },3000);
}
function earFood(){
    console.log("eat food");
}
orderFood(earFood);
