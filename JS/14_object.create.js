
const userMethods = {
    greet() {
        console.log(`Hello, ${this.name}`);
    }
};

const user = Object.create(userMethods);

user.name = "Ali";

user.greet();
console.log(Object.getPrototypeOf(user) === userMethods);
// true

console.log(Object.hasOwn(user, "name"));
// true

console.log(Object.hasOwn(user, "greet"));