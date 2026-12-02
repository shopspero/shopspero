const { test } = require('node:test');
const assert = require('node:assert/strict');
const load = require('./load-typescript.cjs');

function dropRecords(find) {
  return load('src/lib/dropRecords.ts', {
    './mongodb': { getDb: async () => ({ collection: () => ({ find: () => ({ toArray: find }) }) }) },
    './discordLogger': { logger: { error() {} } },
  });
}

test('getDropRecords maps Mongo docs to DropRecords and stringifies the id', async () => {
  const doc = { _id: { toString: () => 'abc123' }, drop: 'Heirs', revenue: 100, who: 'Jane' };
  const { getDropRecords } = dropRecords(async () => [doc]);
  assert.deepEqual(await getDropRecords(), [
    { id: 'abc123', drop: 'Heirs', date: undefined, item: undefined, size: undefined, revenue: 100,
      shipping: undefined, cost: undefined, who: 'Jane', fulfilled: undefined, paidTo: undefined,
      fulfilledBy: undefined, inBank: undefined, notes: undefined },
  ]);
});

test('getDropRecords returns an empty list instead of throwing when Mongo fails', async () => {
  const { getDropRecords } = dropRecords(async () => { throw new Error('connection refused'); });
  assert.deepEqual(await getDropRecords(), []);
});
