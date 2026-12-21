let latestRequestId = 0;

async function searchProducts(query) {
    const requestId = ++latestRequestId;

    try {
        const response = await fetch(
            `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        // Ignore outdated responses
        if (requestId !== latestRequestId) {
            return;
        }

        console.log(data.products);

    } catch (error) {
        if (requestId === latestRequestId) {
            console.error(error.message);
        }
    }
}