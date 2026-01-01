// PINWISE_CANARY_FX03_bd057d8ded7bada0
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-03'));
