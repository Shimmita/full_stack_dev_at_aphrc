const express = require('express');
const cors = require('cors');
const fs = require('fs');
const { WebSocketServer } = require('ws');
const http = require('http');

const app = express();
app.use(cors());

const messages = JSON.parse(fs.readFileSync('./template_messages/messages.json'));

// __define-ocg__: Route to fetch recent messages
app.get('/api/messages', (req, res) => {
  res.json(messages.slice(-5));
});

// creating http server and passing the instance to the websocket
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// track if user pressing their keys or not
let typing = false;

wss.on('connection', (ws) => {
  console.log('Client connected');

  const simulate = setInterval(() => {
    const varOcg = messages[Math.floor(Math.random() * messages.length)]; // required variable
    typing = !typing;

    if (typing) {
      ws.send(JSON.stringify({ type: 'typing', user: varOcg.user }));
    } else {
      ws.send(JSON.stringify({ type: 'message', data: varOcg }));
    }
  }, 4000);

  ws.on('close', () => {
    clearInterval(simulate);
  });
});

const PORT = 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
