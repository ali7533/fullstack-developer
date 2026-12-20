const promises = [
    Promise.resolve("Profile"),
    Promise.resolve("Decks"),
    Promise.resolve("Statistics")
];

Promise.all(promises)
    .then(results => {
        console.log(results);
    });