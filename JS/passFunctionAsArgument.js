function greet(name) {
    console.log(`Hello, ${name}`);
}

function handleGreeting(callback) {
    const name = "Alice";
    callback(name);
}

handleGreeting(greet);