// Sempre consulta a rede; nenhum dado financeiro ou versão antiga é armazenado.
self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => { if (event.request.mode === 'navigate') { event.respondWith(fetch(event.request).catch(() => new Response('<!doctype html><html lang="pt-br"><meta name="viewport" content="width=device-width,initial-scale=1"><meta charset="utf-8"><title>Sem conexão</title><body style="font:16px system-ui;padding:32px;color:#123"><h2>Sem conexão</h2><p>Conecte-se à internet e abra o Meu Fluxo novamente.</p></body></html>', {headers:{'Content-Type':'text/html; charset=utf-8'},status:503}))); } });
