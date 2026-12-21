async function getProducts() {
    try {
        const response = await fetch(
            "https://dummyjson.com/products",
            {
                signal: AbortSignal.timeout(5000)
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        if (error.name === "TimeoutError") {
            console.log("The request took too long");
        } else {
            console.error(error);
        }
    }
}