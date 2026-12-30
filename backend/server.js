const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello from Scholarship Finder'));
app.listen(3000, () => console.log('Running on http://localhost:3000'));
