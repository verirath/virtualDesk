module.exports = (router, dashboard) => {
    router.post("/saveCurrentDashboard", dashboard.saveCurrentDashboard);
    router.get("/getBackground/:path", dashboard.getBackground);
    router.get("/saveBackground/:path", dashboard.saveCurrentBackground);

    return router;
};