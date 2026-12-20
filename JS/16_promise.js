console.log('1')

setTimeout(() => {
    console.log('2')
    Promise.resolve().then(()=>{console.log("3")})
}, 0);

Promise.resolve().then(()=>{
    console.log(4)
    setTimeout(()=>{
        console.log(5)
    },0)
})
console.log(6)

const users = [];

function addUser() {
    users.push({
        name: "Ali",
        data: new Array(1000000).fill("data")
    });
}
for(let i=0;i<10;i++) {
    addUser();
}
console.log(users)