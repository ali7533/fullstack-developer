const promises = [
    Promise.resolve("Profile"),
    Promise.reject(new Error("Decks failed")),
    Promise.resolve("Statistics")
];

Promise.allSettled(promises)
    .then(results => console.log(results));