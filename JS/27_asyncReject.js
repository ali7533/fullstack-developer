async function find_user(){
    try{
        const user= await Promise.reject(
            new Error('User not found')
        )
        console.log(user)
    }
    catch(error){
        console.log(error.message)
    }
}
find_user()