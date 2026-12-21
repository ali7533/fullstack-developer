function debounce(callback, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

const search=debounce(async(query)=>{
    try{
        const response=await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`)
        if(!response.ok){
           throw new Error(`Request failed ${response.status}`)   
        }
        const responseData=await response.json()
        console.log(responseData.products)

    }
    catch(error){
        console.error(error)
    }

},500)

search('laptop')
search('phone')
search('keyboard')
