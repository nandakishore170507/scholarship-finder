const express = require('express');
const app = express();
const scholarships = require('./data');

app.get('/', (req, res) => res.send('Hello from Scholarship Finder'));
app.get('/api/scholarships', (req, res) => {
  res.json(scholarships);
});
app.listen(3000, () => console.log('Running on http://localhost:3000'));
