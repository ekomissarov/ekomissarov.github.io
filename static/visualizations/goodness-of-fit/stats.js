/* One-sample statistics against a fixed continuous CDF; no parameters are fitted. */
(function(root) {
  'use strict';
  function random(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const uniform = rng => (Math.floor(rng() * 4294967296) + 0.5) / 4294967296;
  const normal = rng => Math.sqrt(-2 * Math.log(uniform(rng))) * Math.cos(2 * Math.PI * uniform(rng));
  // Q(1/2, x²/2) via a convergent gamma series / continued fraction.
  // Evaluate log tails directly, avoiding subtraction of a CDF rounded to one.
  function normalPoint(x) {
    const z = x * x / 2;
    let logTail;
    if (!z) logTail = -Math.LN2;
    else if (z < 1.5) {
      let term = 2, sum = term;
      for (let k = 1; k < 200; k++) { term *= z / (k + 0.5); sum += term; if (term < sum * 1e-16) break; }
      const p = sum * Math.exp(-z + 0.5 * Math.log(z) - 0.5 * Math.log(Math.PI));
      logTail = Math.log1p(-p) - Math.LN2;
    } else {
      let b = z + 0.5, c = 1e300, d = 1 / b, h = d;
      for (let k = 1; k < 500; k++) {
        const an = -k * (k - 0.5); b += 2;
        d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300;
        c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300;
        d = 1 / d; const delta = d * c; h *= delta;
        if (Math.abs(delta - 1) < 1e-15) break;
      }
      logTail = -z + 0.5 * Math.log(z) - 0.5 * Math.log(Math.PI) + Math.log(h) - Math.LN2;
    }
    const logOther = Math.log1p(-Math.exp(logTail));
    return x < 0 ? {u:Math.exp(logTail), logu:logTail, logv:logOther} : {u:-Math.expm1(logTail), logu:logOther, logv:logTail};
  }
  function statistics(points) {
    const n = points.length;
    let ks = 0, cvm = 1 / (12 * n), ad = -n, gap = null;
    points.forEach((p, i) => {
      for (const empirical of [i / n, (i + 1) / n]) {
        const distance = Math.abs(empirical - p.u);
        if (distance > ks) { ks = distance; gap = {index:i, empirical, u:p.u}; }
      }
      cvm += (p.u - (2 * i + 1) / (2 * n)) ** 2;
      ad -= (2 * i + 1) / n * (p.logu + points[n - 1 - i].logv);
    });
    return {ks, cvm, ad, gap};
  }
  function generate(n, type, amount, seed) {
    const rng = random(seed), data = [];
    for (let i = 0; i < n; i++) {
      const z = normal(rng), noise = Array.from({length:10}, () => normal(rng));
      if (type === 'shift') data.push(z + amount);
      else if (type === 'scale') data.push(z * amount);
      else if (type === 'tails') data.push(z * Math.sqrt((amount - 2) / noise.slice(0, amount).reduce((sum, v) => sum + v * v, 0)));
      else data.push(z);
    }
    return data.sort((a,b) => a-b);
  }
  const point = u => ({u, logu:Math.log(u), logv:Math.log1p(-u)});
  function contributions(points, method, bins = 20) {
    const result = new Array(bins).fill(0), n = points.length;
    const edges = [point(0), ...points, point(1)];
    for (let k = 0; k <= n; k++) {
      const a = edges[k], b = edges[k+1], c = k / n;
      const first = Math.min(bins - 1, Math.floor(a.u * bins));
      const last = Math.min(bins - 1, Math.floor(b.u * bins));
      for (let j = first; j <= last; j++) {
        const low = a.u >= j / bins ? a : point(j / bins);
        const high = b.u <= (j+1) / bins ? b : point((j+1) / bins);
        const width = high.u - low.u;
        if (width < 0) continue;
        let value;
        if (method === 'cvm') value = width * ((c - (low.u + high.u) / 2) ** 2 + width ** 2 / 12);
        else value = (c ? c*c*(high.logu-low.logu) : 0) + (c !== 1 ? (1-c)**2*(low.logv-high.logv) : 0) - width;
        result[j] += n * Math.max(0, value);
      }
    }
    return result;
  }
  function calibrate(n, M, seed, progress) {
    const rng = random(seed), values = {ks:[],cvm:[],ad:[]};
    for (let b = 0; b < M; b++) {
      const u = Array.from({length:n}, () => uniform(rng)).sort((a,b) => a-b);
      const s = statistics(u.map(point));
      for (const key of Object.keys(values)) values[key].push(s[key]);
      if (progress && (b+1) % 500 === 0) progress(b+1);
    }
    for (const key of Object.keys(values)) values[key].sort((a,b) => a-b);
    return values;
  }
  function pvalue(sorted, observed) {
    let lo=0, hi=sorted.length;
    while(lo<hi) { const mid=(lo+hi)>>>1; if(sorted[mid]<observed)lo=mid+1; else hi=mid; }
    const k=sorted.length-lo, M=sorted.length, p=(k+1)/(M+1), q=k/M, z=1.959963984540054, z2=z*z;
    const center=(q+z2/(2*M))/(1+z2/M), half=z*Math.sqrt(q*(1-q)/M+z2/(4*M*M))/(1+z2/M);
    return {p,k,M,ci:[Math.max(0,center-half),Math.min(1,center+half)]};
  }
  root.GOFStats={random,normal,normalPoint,statistics,generate,contributions,calibrate,pvalue,point};
  if(typeof module!=='undefined')module.exports=root.GOFStats;
})(typeof globalThis!=='undefined'?globalThis:self);
