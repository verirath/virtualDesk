let dashboardDB;

module.exports = (injectedDashboardDB) => {
    dashboardDB = injectedDashboardDB;

    return {
        getDashboards: getDashboards,
        getDashboardByID: getDashboardByID
    };
};

function getDashboards(req, res) {
    dashboardDB.getDashboards((response) => {
            sendResponse(
                res,
                response,
                response.error
            );
        }
    );
}

function getDashboardByID(req, res) {
    dashboardDB.getDashboardById(req.params.id, (response) => {
            sendResponse(
                res,
                response,
                response.error
            );
        }
    );
}


function sendResponse(res, message, error) {
    res.status(error !== undefined ? 400 : 200).json({
        message: message,
        error: error,
    });
}