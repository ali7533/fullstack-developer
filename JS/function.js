function ali_call(){
    console.log("Hello Ali Hafiz");
}
ali_call()

setTimeout(()=>{console.log("ali")},1000)
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");