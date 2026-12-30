// The gap model uses six other tracks and four tracks tagged T.
(function (root) {
  'use strict';
  function mix(input) {
    const copy = input.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function sampleGaps() {
    return mix([0, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((a, b) => a - b);
  }

  function weave(other, chosen, tracks) {
    const out = [];
    for (let i = 0; i <= other.length; i++) {
      const j = chosen.indexOf(i);
      if (j >= 0) out.push(tracks[j]);
      if (i < other.length) out.push(other[i]);
    }
    return out;
  }

  function pairs(ids) {
    return ids.flatMap((id, i) =>
      id[0] === 'T' && ids[i + 1]?.[0] === 'T' ? [i] : []);
  }

  function count(n, r) {
    if (n < 0 || r > n || r < 0) return 0;
    let result = 1;
    for (let i = 1; i <= r; i++) result = result * (n + 1 - i) / i;
    return result;
  }

  const api = { mix, sampleGaps, weave, pairs, count };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ShuffleUI = api;
})(globalThis);
