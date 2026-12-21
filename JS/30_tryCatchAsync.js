

async function getUser(userId){
    try{
        const response=await fetch( `https://dummyjson.com/users/${userId}`)

        if(!response.ok){
            throw new Error(`request failed: ${response.status}`)
        }
        await response.json()

        return response
    }
    catch(error){
        console.log("Unable to get user "+error.message)
        throw error
    }
}
getUser(1).then(res=>console.log(res)).catch(error=>error.message)