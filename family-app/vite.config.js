import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Live BP relay for the clinic "Demo" tab.
// The Baymax app (or the device, later) POSTs a reading; every open clinic portal gets it at once over a stream.
// Kept in memory only: restarting the server clears it. Numbers only, no audio or transcripts.
function liveBp() {
  let list = [];
  const subs = new Set();
  const push = () => { const msg = `data: ${JSON.stringify(list)}\n\n`; subs.forEach(res => res.write(msg)); };
  const handle = (req, res, next) => {
    const url = (req.url || '').split('?')[0];
    if (url === '/api/live/bp/stream') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      res.write(`data: ${JSON.stringify(list)}\n\n`);
      subs.add(res);
      const ping = setInterval(() => res.write(': ping\n\n'), 20000);
      req.on('close', () => { clearInterval(ping); subs.delete(res); });
      return;
    }
    if (url !== '/api/live/bp') return next();
    if (req.method === 'GET') { res.setHeader('Content-Type', 'application/json'); return res.end(JSON.stringify(list)); }
    if (req.method === 'DELETE') { list = []; push(); res.statusCode = 204; return res.end(); }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', c => { body += c; if (body.length > 2000) req.destroy(); });
      req.on('end', () => {
        try {
          const r = JSON.parse(body), sys = Math.round(+r.sys), dia = Math.round(+r.dia);
          if (!(sys >= 70 && sys <= 250 && dia >= 40 && dia <= 150)) throw new Error('out of range');
          const item = { id: String(r.id || Date.now()).slice(0, 40), sys, dia, at: +r.at || Date.now(), src: String(r.src || 'Baymax').slice(0, 40) };
          if (!list.some(x => x.id === item.id)) list = list.concat(item).slice(-50);
          push();
          res.statusCode = 201; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(item));
        } catch (e) { res.statusCode = 400; res.end('Send {"sys":128,"dia":82}'); }
      });
      return;
    }
    res.statusCode = 405; res.end();
  };
  return {
    name: 'live-bp',
    configureServer(server) { server.middlewares.use(handle); },
    configurePreviewServer(server) { server.middlewares.use(handle); },
  };
}

export default defineConfig({
  plugins: [react(), liveBp()],
  server: { port: 5173, strictPort: true },
  build: {
    rollupOptions: {
      input: {
        family: resolve(__dirname, 'index.html'),
        clinic: resolve(__dirname, 'clinic.html'),
      },
    },
  },
});
