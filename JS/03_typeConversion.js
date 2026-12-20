console.log(parseInt("10"));
console.log(parseFloat("10.5"));
console.log(Number("10"));
console.log(String(100));
console.log(Boolean(1));


let search = "";

if (search) {
    console.log("Search submitted");
} else {
    console.log("Enter something");
}

search = "   ";
if (search.trim()) {
    console.log("Search submitted");
}

console.log(typeof null);
console.log(typeof undefined);
