async function loadData() {
    const userPromise = fetch("/api/user");
    const decksPromise = fetch("/api/decks");
    const statsPromise = fetch("/api/stats");

    const [user, decks, stats] = await Promise.all([
        userPromise,
        decksPromise,
        statsPromise
    ]);

    return { user, decks, stats };
}
loadData()