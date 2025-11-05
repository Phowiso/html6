const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('.'));

io.on('connection', (socket) => {
  console.log('Пользователь подключился');

  socket.on('chatMessage', (msg) => {
    io.emit('chatMessage', msg); // рассылаем всем
  });

  socket.on('disconnect', () => console.log('Пользователь отключился'));
});

// SSE endpoint
app.get('/events', (req, res) => {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });

  const sendEvent = () => {
    const post = { id: Date.now(), title: 'Новый пост ' + new Date().toLocaleTimeString() };
    res.write(`data: ${JSON.stringify(post)}\n\n`);
  };

  const interval = setInterval(sendEvent, 5000);
  req.on('close', () => clearInterval(interval));
});

server.listen(3000, () => console.log('Сервер запущен на http://localhost:3000'));