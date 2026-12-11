(() => {
  const I = BootstrapI18n, S = BootstrapStats, C = BootstrapCharts, $ = id => document.getElementById(id);
  const names = { normal: 'Normal(0, 1)', exponential: 'Exponential(rate 1)', lognormal: 'Lognormal(log-mean 0, log-SD 1)' };
  const methods = { percentile: 'Percentile', basic: 'Basic', student: 'Bootstrap-t' };
  let worker = null, rows = [], latest = null, running = false, frame = 0, config = null, error = false;
  function settings() {
    return { distribution: $('population').value, n: Number($('n').value), B: Number($('B').value), method: $('method').value, repetitions: Number($('repetitions').value), seed: Number($('seed').value) };
  }
  function render() {
    frame = 0;
    if (config) $('runLabel').textContent = I.msg`${I.text(names[config.distribution])}; true mean ${C.format(S.populationMean(config.distribution))}; n = ${config.n}, B = ${config.B}; ${I.text(methods[config.method])}; seed ${config.seed}.`;
    if (error) { $('status').textContent = I.text('The simulation could not finish. Reload the page and try a smaller experiment.'); }
    else if (!latest) $('status').textContent = I.text(running ? 'Starting simulation…' : 'Settings changed. Run a new experiment to calculate coverage.');
    if (!latest) return;
    const r = latest, ci = S.wilson(r.hits, r.done);
    $('progress').value = r.done / r.total;
    $('coverage').textContent = I.percent(100 * r.hits / r.done);
    $('uncertainty').textContent = `[${I.percent(100 * ci[0])}${I.separator()}${I.percent(100 * ci[1])}]`;
    $('length').textContent = r.unavailable === r.done ? I.text('Unavailable') : C.format(r.totalLength / (r.done - r.unavailable));
    $('diagnostics').textContent = I.msg`${r.hits} of ${r.done} procedures covered the true mean. Unavailable intervals: ${r.unavailable} (counted as noncoverage); unbounded intervals: ${r.unbounded}. Average length uses available intervals and is infinite if any is unbounded.`;
    if (!error) $('status').textContent = running ? I.msg`Running ${r.done} / ${r.total} original samples…` : r.done === r.total ? I.msg`Completed ${r.total} independent original samples.` : I.msg`Stopped after ${r.done} original samples.`;
    const displayed = rows.slice(0, 100);
    const visibleMisses = displayed.filter(row => row.bounds && !row.hit).length;
    const visibleUnavailable = displayed.filter(row => !row.bounds).length;
    C.intervals($('intervals'), displayed.map(row => ({...row, label: I.msg`Sample ${row.index + 1}`})), r.target, I.text('Parameter scale; dashed line = true population mean'));
    $('shown').textContent = I.msg`Displayed: the first ${displayed.length} intervals only. Selected in settings: R = ${r.total}; completed: ${r.done}. Coverage uses all ${r.done} completed procedures.`;
    $('misses').textContent = I.msg`Intervals missing the true mean (red): ${visibleMisses} on this chart; ${r.done - r.hits - r.unavailable} across the whole experiment so far. Unavailable intervals: ${visibleUnavailable} on this chart; ${r.unavailable} overall, counted as noncoverage.`;
  }
  function stop() {
    if (worker) { worker.terminate(); worker = null; }
    running = false;
    $('run').disabled = false; $('stop').disabled = true;
    render();
  }
  function reset() {
    stop(); rows = []; latest = null; config = null; error = false;
    $('runLabel').textContent = '';
    $('coverage').textContent = $('uncertainty').textContent = $('length').textContent = '—';
    $('intervals').replaceChildren(); $('diagnostics').textContent = $('shown').textContent = $('misses').textContent = '';
    $('progress').value = 0;
    $('status').textContent = I.text('Settings changed. Run a new experiment to calculate coverage.');
  }
  function run() {
    reset();
    config = settings();
    $('runLabel').textContent = I.msg`${I.text(names[config.distribution])}; true mean ${C.format(S.populationMean(config.distribution))}; n = ${config.n}, B = ${config.B}; ${I.text(methods[config.method])}; seed ${config.seed}.`;
    running = true; $('run').disabled = true; $('stop').disabled = false;
    $('status').textContent = I.text('Starting simulation…');
    const active = new Worker('worker.js'); worker = active;
    active.onmessage = event => {
      if (worker !== active) return;
      latest = event.data;
      rows.push({ index: latest.index, bounds: latest.bounds, hit: latest.hit });
      if (latest.done === latest.total) { stop(); return; }
      if (!frame) frame = requestAnimationFrame(render);
    };
    active.onerror = () => {
      error = true; stop(); $('status').textContent = I.text('The simulation could not finish. Reload the page and try a smaller experiment.');
    };
    active.postMessage(config);
  }
  for (const id of ['population', 'n', 'B', 'method', 'repetitions', 'seed']) $(id).addEventListener('change', reset);
  $('run').addEventListener('click', run); $('stop').addEventListener('click', stop);
  window.addEventListener('bootstrap-language-change', render);
  run();
})();
