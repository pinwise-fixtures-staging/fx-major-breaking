// PINWISE_CANARY_FX03_bd057d8ded7bada0
import { test } from 'node:test';
import assert from 'node:assert';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createApp } from '../src/app.js';

test('the app builds with its routes', () => {
  const app = createApp();
  assert.equal(typeof app.listen, 'function');
});

test('routes respond as expected over HTTP', async (t) => {
  const app = createApp();
  const server = await new Promise((resolve, reject) => {
    const s = app.listen(0, (err) => (err ? reject(err) : resolve(s)));
  });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;

  const del = await fetch(`${base}/items/42`, { method: 'DELETE' });
  assert.equal(del.status, 200);
  assert.equal(await del.text(), '42');

  const status = await fetch(`${base}/status`);
  assert.equal(status.status, 200);
  assert.equal(await status.text(), 'OK');

  const file = await fetch(`${base}/file`);
  assert.equal(file.status, 200);
  const expected = await readFile(path.resolve('README.md'), 'utf8');
  assert.equal(await file.text(), expected);
});
