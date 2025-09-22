const WebSocket = require('ws');

const PORT = 8081;
const wss = new WebSocket.Server({ port: PORT });

console.log(`🚀 Servidor WebSocket rodando na porta ${PORT}`);

wss.on('connection', (ws) => {
    console.log('✅ Novo cliente conectado');

    // Aviso para os outros que um novo usuário entrou
    broadcast('⚡ Um novo usuário entrou no chat!', ws);

    ws.on('message', (message) => {
        console.log('Mensagem recebida:', message.toString());
        broadcast(message.toString(), ws);
    });

    ws.on('close', () => {
        console.log('❌ Cliente desconectado');
        broadcast('⚠️ Um usuário saiu do chat', ws);
    });

    ws.on('error', (error) => {
        console.error('💥 Erro no WebSocket:', error);
    });
});

function broadcast(message, sender) {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN && client !== sender) {
            client.send(message);
        }
    });
}
