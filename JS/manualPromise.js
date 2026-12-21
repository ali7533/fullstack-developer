const promise=new Promise((resolve,reject)=>{
    const success=true
    if(success){
        resolve("Operation successful")
    }else{
        reject("Operation failed")
    }
})
promise.then(result=>console.log(result)).catch(err=>console.log(err))

