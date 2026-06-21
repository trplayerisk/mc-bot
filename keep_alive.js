const express = require('express');
const app = express();
const port = 2323;

app.get('/', (req, res) => res.send('Bot is alive!'));

function keep_alive() {
  app.listen(port, () => console.log(`Keep-alive server running on port ${port}`));
}

module.exports = { keep_alive };
