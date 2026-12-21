class user{
    constructor(name, age){
        this.name=name;
        this.age=age;
    }
    greet(){
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`)
    }
}

const user1=new user("Ali", 25)
user1.greet()


class User {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log(`Hello, ${this.name}`);
    }
}

class Admin extends User {
    deleteUser() {
        console.log("User deleted");
    }
}

const admin = new Admin("Ali");

admin.greet();
admin.deleteUser();