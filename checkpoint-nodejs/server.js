
//require http module
const http = require("http")

const PORT = 3000 || 3001
http.createServer((request, response) => {
    response.end("<h1>Hello Node!!!!</h1>")
}).listen(PORT)

console.log(`server is running on http://localhost:${PORT}`)

