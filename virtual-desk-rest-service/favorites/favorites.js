module.exports = () => {

    return {
        startLocalProgram: startLocalProgram,
        savePaths: savePaths
    };
};

const {PythonShell} =require('python-shell');

function startLocalProgram(req, res) {
    let options = {
        mode: 'text',
        scriptPath: './virtual-desk-rest-service/favorites/pythonStartScripts',
        pythonOptions: ['-u'], // get print results in real-time
        args: [req.headers.path]
    };

    PythonShell.run('startLocalProgram.py', options, function (err){
        if (err) console.log(err);
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.send("")
    });
}


function savePaths(req, res) {
    const fs = require('fs');
    const fileName = '../virtualdesk/src/utils/favoritesProgramPaths.json';
    let newPaths = req.body;
    fs.writeFile(fileName, JSON.stringify(newPaths), err => {
        if (err) {
            console.error(err)
            res.send("")
        } else {
            res.send("")
        }
    })
}