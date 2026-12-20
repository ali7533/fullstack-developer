Promise.resolve(10).then(value=>{
    throw new Error('dfasd')
})
.then(value=>{
    console.log(value)
})
.catch(error=>error.message)