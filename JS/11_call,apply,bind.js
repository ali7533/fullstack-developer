function call_t(place='New York') {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old. I am from ${place}.`);
}

let u={name:"John", age:30}
call_t.call(u,'manjeri')
call_t.apply(u,['manjeri'])

let call_t2=call_t.bind(u)
call_t2('ADSF')