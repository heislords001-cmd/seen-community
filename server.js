const http = require('http');
const handler = require('./lib/app');
const port = process.env.PORT || 3000;
http.createServer(handler).listen(port, () => console.log('SEEN on http://localhost:' + port));
