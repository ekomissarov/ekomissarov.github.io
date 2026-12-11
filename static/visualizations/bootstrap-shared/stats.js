/* Shared statistical calculations for the three bootstrap experiments. */
(function (root) {
  'use strict';
  function random(seed) {
    return function () {
      seed |= 0;
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function normal(rng) {
    return Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
  }
  function sample(distribution, n, rng) {
    return Array.from({ length: n }, () => {
      if (distribution === 'exponential') return -Math.log(1 - rng());
      if (distribution === 'lognormal') return Math.exp(normal(rng));
      return normal(rng);
    });
  }
  function populationMean(distribution) {
    return distribution === 'exponential' ? 1 : distribution === 'lognormal' ? Math.exp(0.5) : 0;
  }
  function moments(values) {
    const n = values.length;
    if (values.every(value => value === values[0])) return { mean: values[0], se: 0 };
    const mean = values.reduce((s, v) => s + v, 0) / n;
    const variance = values.reduce((s, v) => s + (v - mean) ** 2, 0) / (n - 1);
    return { mean, se: Math.sqrt(variance / n) };
  }
  // Linear interpolation between order statistics (Hyndman–Fan type 7).
  // Keep infinite studentized errors rather than silently removing resamples.
  function quantile(sorted, p) {
    if (!sorted.length) return NaN;
    const h = (sorted.length - 1) * p;
    const i = Math.floor(h), fraction = h - i;
    const a = sorted[i], b = sorted[Math.min(i + 1, sorted.length - 1)];
    if (fraction === 0 || a === b) return a;
    if (a === -Infinity && b === Infinity) return NaN;
    if (a === -Infinity || b === Infinity) return a === -Infinity ? -Infinity : Infinity;
    return a + fraction * (b - a);
  }
  function statistic(values, kind) {
    if (kind === 'median') {
      return quantile(values.slice().sort((a, b) => a - b), 0.5);
    }
    return moments(values).mean;
  }
  function resample(values, rng) {
    const indices = Array.from({ length: values.length }, () => Math.floor(rng() * values.length));
    return { indices, values: indices.map(i => values[i]) };
  }
  function bootstrap(values, B, rng) {
    const original = moments(values), estimates = [], studentized = [];
    let zeroSE = 0, undefinedT = 0;
    for (let b = 0; b < B; b++) {
      const replicate = moments(resample(values, rng).values);
      const difference = replicate.mean - original.mean;
      estimates.push(replicate.mean);
      if (replicate.se === 0) {
        zeroSE++;
        if (difference === 0) { undefinedT++; studentized.push(NaN); }
        else studentized.push(difference > 0 ? Infinity : -Infinity);
      } else studentized.push(difference / replicate.se);
    }
    estimates.sort((a, b) => a - b);
    if (!undefinedT) studentized.sort((a, b) => a - b);
    const qlo = quantile(estimates, 0.025), qhi = quantile(estimates, 0.975);
    const tlo = undefinedT ? NaN : quantile(studentized, 0.025);
    const thi = undefinedT ? NaN : quantile(studentized, 0.975);
    const percentile = [qlo, qhi];
    const basic = [2 * original.mean - qhi, 2 * original.mean - qlo];
    let student = [original.mean - thi * original.se, original.mean - tlo * original.se];
    if (!(original.se > 0) || undefinedT || student.some(Number.isNaN) || student[0] === Infinity || student[1] === -Infinity || student[0] > student[1]) student = null;
    return { original, estimates, studentized, qlo, qhi, tlo, thi, zeroSE, undefinedT,
      intervals: { percentile, basic, student } };
  }
  function wilson(hits, total) {
    if (!total) return null;
    const p = hits / total, z = 1.959963984540054, z2 = z * z;
    const center = (p + z2 / (2 * total)) / (1 + z2 / total);
    const half = z * Math.sqrt(p * (1 - p) / total + z2 / (4 * total * total)) / (1 + z2 / total);
    return [Math.max(0, center - half), Math.min(1, center + half)];
  }
  root.BootstrapStats = { random, normal, sample, populationMean, moments, quantile, statistic, resample, bootstrap, wilson };
  if (typeof module !== 'undefined') module.exports = root.BootstrapStats;
})(typeof globalThis !== 'undefined' ? globalThis : self);
