import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDatabase } from './database.js';

const portText = process.env.PORT ?? '3001';
if (!/^\d+$/.test(portText) || Number(portText) > 65535) {
  throw new Error('PORT must be an integer between 0 and 65535.');
}
const port = Number(portText);
const host = process.env.HOST || '127.0.0.1';
const database = openDatabase();
const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
const app = createApp({ database, publicDir, onError: (error) => console.error('Request failed:', error) });
const server = app.listen(port, host, () => {
  const address = server.address();
  const boundPort = typeof address === 'object' && address ? address.port : port;
  console.log(`FlowDesk listening on http://${host}:${boundPort}`);
});

server.on('error', (error) => {
  console.error('Unable to start FlowDesk:', error.message);
  database.close();
  process.exitCode = 1;
});

let closing = false;
function shutdown(): void {
  if (closing) return;
  closing = true;
  server.close((error) => {
    database.close();
    if (error) process.exitCode = 1;
  });
}
process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
