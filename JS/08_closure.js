function closure(){
    let count=0
    return function(){
        count++
        console.log(count)
    }
}
const closure1=closure()
closure1()
closure1()