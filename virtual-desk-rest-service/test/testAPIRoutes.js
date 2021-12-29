module.exports = (router, testAPIService) => {
    router.get("/hello", testAPIService.helloWorld);

    return router;
};