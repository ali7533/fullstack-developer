let btn=document.querySelector("#btn")
let c=0
function aa(){
    let h1=document.querySelector("#h1")
    if(h1.textContent==="hello") {
        h1.textContent="Button clicked!"
    }
    else {
        h1.textContent="hello"
    }
    c++ 
    if(c>2){
        btn.removeEventListener("click",aa)
    }
}

btn.addEventListener("click", aa)