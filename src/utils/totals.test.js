import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotals } from './totals.js';

const items = [{ quantity: '2', price: '500' }];

test('partial payment subtracts from the total including tax', () => {
  assert.deepEqual(calculateTotals(items, true, 18, '400'), {
    subtotal: 1000, tax: 180, total: 1180, paid: 400, balance: 780, credit: 0,
  });
});

test('unpaid, fully paid, and overpaid invoices', () => {
  assert.equal(calculateTotals(items, false, 18).balance, 1000);
  assert.equal(calculateTotals(items, false, 18, '1000').balance, 0);
  const overpaid = calculateTotals(items, false, 18, '1100');
  assert.equal(overpaid.balance, 0);
  assert.equal(overpaid.credit, 100);
});

test('currency rounding does not leave a fractional-cent balance', () => {
  const result = calculateTotals([{ quantity: '3', price: '0.10' }], true, 18, '0.35');
  assert.equal(result.total, 0.35);
  assert.equal(result.balance, 0);
});

test('empty, invalid, and negative payment values count as zero', () => {
  for (const payment of ['', undefined, 'invalid', -100, Infinity]) {
    assert.equal(calculateTotals(items, false, 0, payment).paid, 0);
  }
  assert.equal(calculateTotals([], true, 18).total, 0);
});
