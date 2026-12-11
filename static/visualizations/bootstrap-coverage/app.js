(() => {
  const S = BootstrapStats, C = BootstrapCharts, $ = id => document.getElementById(id);
  const names = { normal: 'Normal(0, 1)', exponential: 'Exponential(rate 1)', lognormal: 'Lognormal(log-mean 0, log-SD 1)' };
  const methods = { percentile: 'Percentile', basic: 'Basic', student: 'Bootstrap-t' };
  let worker = null, rows = [], latest = null, running = false, frame = 0;
  function settings() {
    return { distribution: $('population').value, n: Number($('n').value), B: Number($('B').value), method: $('method').value, repetitions: Number($('repetitions').value), seed: Number($('seed').value) };
  }
  function render() {
    frame = 0;
    if (!latest) return;
    const r = latest, ci = S.wilson(r.hits, r.done);
    $('progress').value = r.done / r.total;
    $('coverage').textContent = `${(100 * r.hits / r.done).toFixed(1)}%`;
    $('uncertainty').textContent = `[${(100 * ci[0]).toFixed(1)}%, ${(100 * ci[1]).toFixed(1)}%]`;
    $('length').textContent = r.unavailable === r.done ? 'Unavailable' : C.format(r.totalLength / (r.done - r.unavailable));
    $('diagnostics').textContent = `${r.hits} of ${r.done} procedures covered the true mean. Unavailable intervals: ${r.unavailable} (counted as noncoverage); unbounded intervals: ${r.unbounded}. Average length uses available intervals and is infinite if any is unbounded.`;
    $('status').textContent = running ? `Running ${r.done} / ${r.total} original samples…` : r.done === r.total ? `Completed ${r.total} independent original samples.` : `Stopped after ${r.done} original samples.`;
    C.intervals($('intervals'), rows.slice(0, 100), r.target, 'Parameter scale; dashed line = true population mean');
    $('shown').textContent = `Showing the first ${Math.min(r.done, 100)} intervals; the estimate uses all ${r.done}. Hover or focus a line for its bounds and coverage.`;
  }
  function stop() {
    if (worker) { worker.terminate(); worker = null; }
    running = false;
    $('run').disabled = false; $('stop').disabled = true;
    render();
  }
  function reset() {
    stop(); rows = []; latest = null;
    $('coverage').textContent = $('uncertainty').textContent = $('length').textContent = '—';
    $('intervals').replaceChildren(); $('diagnostics').textContent = $('shown').textContent = '';
    $('progress').value = 0;
    $('status').textContent = 'Settings changed. Run a new experiment to calculate coverage.';
  }
  function run() {
    reset();
    const config = settings();
    $('runLabel').textContent = `${names[config.distribution]}; true mean ${C.format(S.populationMean(config.distribution))}; n = ${config.n}, B = ${config.B}; ${methods[config.method]}; seed ${config.seed}.`;
    running = true; $('run').disabled = true; $('stop').disabled = false;
    $('status').textContent = 'Starting simulation…';
    const active = new Worker('worker.js'); worker = active;
    active.onmessage = event => {
      if (worker !== active) return;
      latest = event.data;
      rows.push({ label: `Sample ${latest.index + 1}`, bounds: latest.bounds, hit: latest.hit });
      if (latest.done === latest.total) { stop(); return; }
      if (!frame) frame = requestAnimationFrame(render);
    };
    active.onerror = () => {
      stop(); $('status').textContent = 'The simulation could not finish. Reload the page and try a smaller experiment.';
    };
    active.postMessage(config);
  }
  for (const id of ['population', 'n', 'B', 'method', 'repetitions', 'seed']) $(id).addEventListener('change', reset);
  $('run').addEventListener('click', run); $('stop').addEventListener('click', stop);
  run();
})();
