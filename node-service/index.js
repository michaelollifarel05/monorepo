const express = require('express');
const app = express();
const port = 8081;

app.get('/', (req, res) => {
  res.send('Hello from Node.js service!');
});

app.listen(port, () => {
  console.log(`Node.js service running on :${port}`);
});
