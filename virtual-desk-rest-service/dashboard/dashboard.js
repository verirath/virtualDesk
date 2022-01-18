module.exports = () => {

    return {
        saveCurrentDashboard: saveCurrentDashboard,
        getBackground: getBackground,
        saveCurrentBackground: saveCurrentBackground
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

function getBackground(req, res) {
    let bgName = req.params.path;
    res.sendFile( bgName, { root: '../virtualdesk/src/assets/backgrounds/' });
}

function saveCurrentBackground(req, res) {
    let newBackgroundPath = req.params.path;
    const fileName = '../virtualdesk/src/utils/currentDashboard.json';

    fs.readFile(fileName, 'utf8' , (err, data) => {
        if (err) {
            console.error(err)
            return
        }
        let currentDashboard = JSON.parse(data);
        currentDashboard.background = newBackgroundPath;
        fs.writeFile("../virtualdesk/src/utils/currentDashboard.json", JSON.stringify(currentDashboard), err => {
            if (err) {
                console.error(err)
                res.send("")
            } else {
                res.send("")
            }
        })
    })
}