const promises = [
    Promise.reject("Server 1 failed"),
    Promise.resolve("Server 2 succeeded"),
    Promise.resolve("Server 3 succeeded")
];

Promise.any(promises)
    .then(result => console.log(result));