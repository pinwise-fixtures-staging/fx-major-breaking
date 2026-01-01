// PINWISE_CANARY_FX03_bd057d8ded7bada0
// Uses APIs removed in Express 5: app.del, res.sendfile, req.param.
import express from 'express';

export function createApp() {
  const app = express();
  app.del('/items/:id', (req, res) => res.send(req.param('id')));
  app.get('/file', (_req, res) => res.sendfile('README.md'));
  app.get('/status', (_req, res) => res.send(200));
  return app;
}
