console.log(this)
let u={name:"John", age:30,
    display(){console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);},
    display2(){console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);}
}
u.display()
u.display2()