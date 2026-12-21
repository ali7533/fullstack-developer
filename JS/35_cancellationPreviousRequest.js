let controller;

async function searchProducts(query) {
    controller?.abort();

    controller = new AbortController();

    try {
        const response = await fetch(
            `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
            { signal: controller.signal }
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        console.log(data.products);

    } catch (error) {
        if (error.name === "AbortError") {
            console.log("Previous request cancelled");
            return;
        }

        console.error(error);
    }
}