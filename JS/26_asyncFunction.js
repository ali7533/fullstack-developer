async function calculate(){
    console.log(111)
    const result=await Promise.resolve(10)
    console.log(1,result)
}
calculate()