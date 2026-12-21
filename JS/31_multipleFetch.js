async function getUser(){
    try{
        const [userResponse,productResponse,postsResponse]=await Promise.all(
            fetch("https://dummyjson.com/users"),
            fetch("https://dummyjson.com/products"),
            fetch("https://dummyjson.com/posts")
        )

        const [userJson,productJson,postsJson]=await Promise.all(
            userResponse.json(),
            productResponse.json(),
            postsResponse.json()
        )
        return {userJson,productJson,postsJson}
    }
    catch(error){
        console.log(error.message)
        throw error
    }

}
getUser().then((response)=>console.log(response)).catch(error=>error.message)