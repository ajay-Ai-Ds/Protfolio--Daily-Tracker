const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.static('.'));
app.use(express.json());

const dataFile = 'data.json';

app.post('/api/save', (req, res) => {
  fs.writeFileSync(dataFile, JSON.stringify(req.body, null, 2));
  res.json({ ok: true });
});

app.get('/api/load', (req, res) => {
  const data = fs.existsSync(dataFile) ? JSON.parse(fs.readFileSync(dataFile)) : {};
  res.json(data);
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));