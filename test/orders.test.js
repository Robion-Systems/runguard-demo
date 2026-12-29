import assert from 'node:assert/strict';
import { test } from 'node:test';
import { orderLine } from '../src/orders.js';

test('shows the note to the baker', () => {
  const order = { bread: 'rye', amount: 2, note: ' sliced, please ' };
  assert.equal(orderLine(order), '2 x Dark rye (sliced, please)');
});

test('takes an order without a note', () => {
  assert.equal(orderLine({ bread: 'rye', amount: 2 }), '2 x Dark rye');
});
