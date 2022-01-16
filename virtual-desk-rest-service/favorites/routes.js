module.exports = (router, favorites) => {
    router.get("/startProgram", favorites.startLocalProgram);

    return router;
};