module.exports = () => {

    return {
        saveCurrentDashboard: saveCurrentDashboard
    };
};
const fs = require('fs');
const fileName = '../virtualdesk/src/utils/currentDashboard.json';

function saveCurrentDashboard(req, res) {
    let newConfig = req.body;
    fs.writeFile(fileName, JSON.stringify(newConfig), err => {
        if (err) {
            console.error(err)
            res.send("")
        } else {
            res.send("")
        }
    })
}