const assert = require('node:assert/strict');
const { mix, sampleGaps, weave, pairs, count } = require('../src/shuffle.js');
const other = ['J1','B1','W1','J2','B2','J3'];
const tracks = ['T1','T2','T3','T4'];
const original = other.concat(tracks);
assert.deepEqual(pairs(['T1','T2','T3']), [0,1]);
let total = 0, hits = 0;
for (let n = 0; n < 1024; n++) {
  const ids = n.toString(2).padStart(10, '0').split('');
  if (ids.filter(id => id === '1').length !== 4) continue;
  total++;
  if (pairs(ids.map(id => id === '1' ? 'T' : 'J')).length) hits++;
}
assert.equal(total, 210);
assert.equal(hits, 175);
assert.equal(count(10,4), total);
assert.equal(count(7,4), total - hits);
for (let i = 0; i < 100; i++) {
  const gaps = sampleGaps();
  const order = weave(mix(other), gaps, mix(tracks));
  assert.deepEqual(pairs(order), []);
  assert.deepEqual(order.sort(), original.slice().sort());
  assert.deepEqual(mix(original).sort(), original.slice().sort());
}
assert.deepEqual(original, other.concat(tracks));
console.log('Passed: 210 patterns, 175 hits, 35 separated patterns.');
