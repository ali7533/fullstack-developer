function cake(){
    return function(){
        console.log("cake is ready");
    }

}
let innerFunction=cake()
innerFunction()
