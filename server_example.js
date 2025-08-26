// Exemplo opcional de backend em Node.js + Express (não obrigatório)
// Uso:
// 1) npm init -y
// 2) npm install express
// 3) node server_example.js
//
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static('public'));
app.get('/api/specs', (req, res) => {
  res.json(require('../data/specs.json'));
});
app.listen(port, ()=> console.log('Server running on', port));
