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


const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded({ extended: true }));
app.use("/test", testAPIRoutes);
app.use("/favorites", favoritesRoutes);

const port = 3000;
app.listen(port, () => {
    console.log(`listening on port ${port}`);
});