module.exports = (router, dashboard) => {
    router.get("/dashboard_templates", dashboard.getDashboards);
    router.get("/dashboard", dashboard.getDashboards);

    return router;
};