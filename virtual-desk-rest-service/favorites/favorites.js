module.exports = () => {

    return {
        startLocalProgram: startLocalProgram
    };
};

const {PythonShell} =require('python-shell');

function startLocalProgram(req, res) {
    let options = {
        mode: 'text',
        scriptPath: './favorites/pythonStartScripts',
        pythonOptions: ['-u'], // get print results in real-time
        args: [req.headers.path]
    };

    PythonShell.run('startLocalProgram.py', options, function (err){
        if (err) console.log(err);
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.send("")
    });
}
