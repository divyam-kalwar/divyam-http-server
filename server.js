const http = require("http");
const crypto = require("crypto");

const server = http.createServer((req, res) => {
    if(req.url === "/html") {
        res.setHeader("Content-Type", "text/html");

        res.end(`
            <!DOCTYPE html>
            <html>
                <head>
                </head>
                <body>
                    <h1>Any fool can write code that a computer can understand. Good programmers write code that humans can understand.</h1>
                    <p> - Martin Fowler</p>

                </body>
            </html>  
        `);
    } else if(req.url === "/json") {
        res.setHeader("Content-Type", "application/json");

        res.end(`
            {
                "slideshow": {
                  "author": "Yours Truly",
                  "date": "date of publication",
                  "slides": [
                    {
                      "title": "Wake up to WonderWidgets!",
                      "type": "all"
                    },
                    {
                      "items": [
                        "Why <em>WonderWidgets</em> are great",
                        "Who <em>buys</em> WonderWidgets"
                      ],
                      "title": "Overview",
                      "type": "all"
                    }
                  ],
                  "title": "Sample Slide Show"
                }
              }
        `);
    } else if(req.url === "/uuid"){
        res.setHeader("Content-Type", "application/json");
        
        const uuid = crypto.randomUUID();
        res.end(JSON.stringify({ uuid }));
    } else if(req.url.match(/^\/status\/(\d+)$/)) {
        const match = req.url.match(/^\/status\/(\d+)$/);
        const statusCode = Number(match[1]);
        
        res.statusCode = statusCode;
        res.setHeader("Content-Type", "text/plain");
        res.end(`Status code: ${statusCode}`);
    } else if(req.url.match(/^\/delay\/(\d+)$/)) {
        const match = req.url.match(/^\/delay\/(\d+)$/);
        const delay = Number(match[1]);
        res.setHeader("Content-Type", "text/plain");        
        setTimeout(() => {
            res.statusCode = 200;
            res.end(`Status code:${res.statusCode}`);
        },delay*1000);
    } else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("404 Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
})