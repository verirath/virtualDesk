// Database imports
const pgPool = require("./db/pgWrapper");
const dashboardDB = require("./db/dashboardDB")(pgPool);

// Express
const express = require("express");
const app = express();

const testAPIService = require("./test/testAPIService.js");
const testAPIRoutes = require("./test/testAPIRoutes.js")(
    express.Router(),
    testAPIService
);

const dashboardService = require("./dashboard/dashboard.js")(dashboardDB);
const dashboardRoutes = require("./dashboard/routes.js")(
    express.Router(),
    dashboardService
);


const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded({ extended: true }));
app.use("/test", testAPIRoutes);
app.use("/dashboard/rest", dashboardRoutes);

const port = 3000;
app.listen(port, () => {
    console.log(`listening on port ${port}`);
});