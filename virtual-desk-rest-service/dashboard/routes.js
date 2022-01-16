module.exports = (router, dashboard) => {
    router.post("/saveCurrentDashboard", dashboard.saveCurrentDashboard);

    return router;
};