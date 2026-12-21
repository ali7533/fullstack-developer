function throttle(callback,delay){
    let lastExecution=0;
    return function(...args){
        const now=Date.now()
        if(now-lastExecution>=delay){
            lastExecution=now
            callback.apply(this,args)
        }
    }
}
let handleScroll=throttle(()=>{console.log('scrolling')},1000)
addEventListener('scroll',handleScroll)