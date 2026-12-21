const controller =new AbortController()

async function searchProducts(){
    try{
        const response=await fetch(
            "https://dummyjson.com/products/search?q=phone",
            {
                signal:controller.signal
            }
        )
        if(!response.ok){
            throw new Error(`request failed:${response.status}`)
        }
        const result=await response.json()
        console.log(result)
    }
    catch(error){ 
        if(error==="AbortError")
            console.log('resquest cancelled')
        else
            console.error(error)
    }
}
searchProducts()
controller.abort()