const https = require('https');
const fs = require('fs');

const port = 3000;

const options = {
    key: fs.readFileSync('server.key'),
    cert: fs.readFileSync('server.pem'),
    minVersion: 'TLSv1.2'
}

const server = https.createServer(options, (req, res) => {

    if(req.method === 'OPTIONS') {
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Access-Control-Allow-Headers, Access-Control-Allow-Methods, Access-Control-Allow-Origin');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE, PATH');
        res.setHeader('Access-Control-Allow-Origin', "*");
        res.writeHead(204);
        res.end()
        return;
    }

    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Access-Control-Allow-Headers, Access-Control-Allow-Methods, Access-Control-Allow-Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE, PATH');
    res.setHeader('Access-Control-Allow-Origin', "*");

    let body = '';

    req.on('data', chunk => {
        body += chunk.toString();
    })
    req.on('end', () => {
        let data = JSON.parse(body);
        console.log(data);
        res.writeHead(200, {'Content-Type': "application/json"})
        res.end(JSON.stringify(data));
    })

})

server.listen(port, "0.0.0.0", () => console.log("Server poslouchá na " + port));