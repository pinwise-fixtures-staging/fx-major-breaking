// PINWISE_CANARY_FX03_bd057d8ded7bada0
// Updated for Express 5: app.delete, res.sendFile (absolute path), req.params, res.sendStatus.
import path from 'node:path';
import express from 'express';

export function createApp() {
  const app = express();
  app.delete('/items/:id', (req, res) => res.send(req.params.id));
  app.get('/file', (_req, res) => res.sendFile(path.resolve('README.md')));
  app.get('/status', (_req, res) => res.sendStatus(200));
  return app;
}
