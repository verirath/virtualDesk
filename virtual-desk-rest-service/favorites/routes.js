module.exports = (router, favorites) => {
    router.get("/startProgram", favorites.startLocalProgram);
    router.post("/savePaths", favorites.savePaths);

    return router;
};