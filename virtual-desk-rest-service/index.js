// Express
const express = require("express");
const app = express();
const cors = require('cors');
app.use(cors());

const testAPIService = require("./test/testAPIService.js");
const testAPIRoutes = require("./test/testAPIRoutes.js")(
    express.Router(),
    testAPIService
);

const favoritesService = require("./favorites/favorites.js")();
const favoritesRoutes = require("./favorites/routes.js")(
    express.Router(),
    favoritesService
);

const dashboardService = require("./dashboard/dashboard.js")();
const dashboardRoutes = require("./dashboard/routes.js")(
    express.Router(),
    dashboardService
);

const bodyParser = require("body-parser");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/test", testAPIRoutes);
app.use("/favorites", favoritesRoutes);
app.use("/dashboard", dashboardRoutes);

const port = 3000;
app.listen(port, () => {
    console.log(`listening on port ${port}`);
});