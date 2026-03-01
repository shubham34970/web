function greet(name) {
    console.log("Hello " + name);
}
function processUserInput(callback) {
    let name="abhishek";
    callback(name);
}
processUserInput(greet);