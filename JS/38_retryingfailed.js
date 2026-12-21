async function sleep(ms){
    return new Promise(resolve=>setTimeout(resolve,ms))
}
async function fetchWithRetry(url,maxAttempt=4){
    for(let attempt=0; attempt<=maxAttempt;attempt++){
        try{
            const request=await fetch(url)

            if(!request.ok){
                if(request.status<=500 && attempt<maxAttempt){
                    throw new Error(request.status)
                }
                throw new Error(request.status)
            }
            return await request.json()
        }
        catch(error){
            if(attempt===maxAttempt)
                throw error
            const delay=1000*(2**attempt)
            console.log(delay)
            await sleep(delay)
        }
    }
}
const products = await fetchWithRetry(
    "https://dummyjson.com/products"
)

console.log(products);