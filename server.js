import { WebSocketServer } from 'ws';
import http from 'http';

// Glitch roda obrigatoriamente um servidor HTTP, então criamos um "dummy"
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('WebSocket Server is running!');
});

// Usa a porta que o Glitch fornece
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`HTTP server listening on ${PORT}`);
});

// WebSocket na mesma porta
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.on('message', (msg) => {
    console.log('[WS] Mensagem recebida:', msg.toString());

    // retransmite para todos menos quem enviou
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === ws.OPEN) {
        client.send(msg.toString());
      }
    });
  });
});
