let pgPool;

module.exports = (injectedPgPool) => {
    pgPool = injectedPgPool;

    return {
        getDashboards: getDashboards,
        getDashboardById: getDashboardById
    };
};

function getDashboards(cbFunc) {
    const getDashboardsQuery = `SELECT id, title, description FROM dashboard`;

    pgPool.query(getDashboardsQuery, (response) => {
        cbFunc(
            response.results.rows
        );
    });
}

function getDashboardById(dashboard_id, cbFunc) {
    const getDashboardQuery = `SELECT * FROM dashboard WHERE id = '${dashboard_id}'`;

    pgPool.query(getDashboardQuery, (response) => {
        cbFunc(
            response.results.rows
        );
    });
}
