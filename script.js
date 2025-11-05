const output = document.getElementById('output');
const loadBtn = document.getElementById('loadBtn');
const dataType = document.getElementById('dataType');

// --- Fetch API ---
loadBtn.addEventListener('click', async () => {
  const type = dataType.value;
  output.textContent = "Загрузка...";
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/${type}`);
    if (!res.ok) throw new Error("Ошибка сети");
    const data = await res.json();
    output.innerHTML = data.slice(0, 5).map(item => (
      `<pre>${JSON.stringify(item, null, 2)}</pre>`
    )).join('');
  } catch (err) {
    output.textContent = "Ошибка: " + err.message;
  }
});

// --- WebSocket (Socket.io) ---
const socket = io();

const msgInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('sendBtn');
const messages = document.getElementById('messages');

sendBtn.onclick = () => {
  const msg = msgInput.value.trim();
  if (msg) {
    socket.emit('chatMessage', msg);
    msgInput.value = '';
  }
};

socket.on('chatMessage', (msg) => {
  const div = document.createElement('div');
  div.textContent = msg;
  messages.appendChild(div);
});

// --- Server-Sent Events ---
const eventsDiv = document.getElementById('events');
const evtSource = new EventSource('/events');

evtSource.onmessage = (e) => {
  const data = JSON.parse(e.data);
  const div = document.createElement('div');
  div.textContent = `Получено: ${data.title}`;
  eventsDiv.appendChild(div);
};

evtSource.onerror = (err) => {
  console.error('Ошибка SSE:', err);
  eventsDiv.textContent = "Ошибка подключения к серверу событий.";
};