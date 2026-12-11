importScripts('../bootstrap-shared/stats.js');
self.onmessage = event => {
  const { distribution, n, B, method, repetitions, seed } = event.data;
  const S = BootstrapStats, target = S.populationMean(distribution);
  let hits = 0, unavailable = 0, unbounded = 0, totalLength = 0;
  for (let r = 0; r < repetitions; r++) {
    // Independent deterministic streams preserve the same original datasets when B or method changes.
    const data = S.sample(distribution, n, S.random(seed + r * 104729));
    const fit = S.bootstrap(data, B, S.random(seed + r * 104729 + 48193));
    const bounds = fit.intervals[method];
    let hit = false;
    if (!bounds) unavailable++;
    else {
      hit = bounds[0] <= target && target <= bounds[1];
      if (hit) hits++;
      if (!bounds.every(Number.isFinite)) unbounded++;
      totalLength += bounds.every(Number.isFinite) ? bounds[1] - bounds[0] : Infinity;
    }
    self.postMessage({ index: r, bounds, hit, target, hits, unavailable, unbounded, totalLength, done: r + 1, total: repetitions });
  }
};
