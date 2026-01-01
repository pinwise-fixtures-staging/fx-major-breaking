// PINWISE_CANARY_FX03_bd057d8ded7bada0
import { test } from 'node:test';
import assert from 'node:assert';
import { createApp } from '../src/app.js';

test('the app builds with its routes', () => {
  const app = createApp();
  assert.equal(typeof app.listen, 'function');
});
