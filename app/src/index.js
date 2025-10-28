const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;


app.use(express.static(path.join(__dirname, '..', 'public')));


app.get('/api/portfolio', (req, res) => {
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'portfolio.json')));
res.json(data);
});


app.get('/', (req, res) => {
res.send(`<!doctype html>
<html>
<head><meta charset="utf-8"><title>Portfolio</title></head>
<body>
<h1>My Portfolio</h1>
<div id="content">Loading...</div>
<script>
fetch('/api/portfolio').then(r=>r.json()).then(data=>{
document.getElementById('content').innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
});
</script>
</body>
</html>`);
});


app.listen(port, () => console.log(`Portfolio app listening on ${port}`));