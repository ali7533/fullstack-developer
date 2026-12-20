Promise.reject(new Error("Failed"))
    .catch(error => {
        console.log(error.message);

        return "Recovered";
    })
    .then(result => {
        console.log(result);
    });