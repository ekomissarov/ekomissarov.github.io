(() => {
  const I = BootstrapI18n, S = BootstrapStats, C = BootstrapCharts, $ = id => document.getElementById(id);
  const labels = { percentile: 'Percentile', basic: 'Basic', student: 'Bootstrap-t' };
  let seed = 8911, data = [], fit;
  function render() {
    const method = $('method').value, theta = fit.original.mean;
    const row = fit.intervals[method];
    $('theta').textContent = C.format(theta);
    $('se').textContent = C.format(fit.original.se);
    $('chosen').textContent = row ? I.msg`[${row.map(C.format).join(I.separator())}]` : I.text('Unavailable');
    if (method === 'percentile') {
      $('formulaText').textContent = I.msg`[q*₀.₀₂₅, q*₀.₉₇₅] = [${C.format(fit.qlo)}, ${C.format(fit.qhi)}]. Use the quantiles of the bootstrap means directly.`;
    } else if (method === 'basic') {
      $('formulaText').textContent = I.msg`[2θ̂ − q*₀.₉₇₅, 2θ̂ − q*₀.₀₂₅] = [2 × ${C.format(theta)} − ${C.format(fit.qhi)}, 2 × ${C.format(theta)} − ${C.format(fit.qlo)}]. Reflect the bootstrap quantiles around the original estimate, reversing their order.`;
    } else {
      $('formulaText').textContent = I.msg`t* = (θ̂* − θ̂) / (s*/√n). Interval = [θ̂ − t*₀.₉₇₅ × SE, θ̂ − t*₀.₀₂₅ × SE]. The t* quantiles are ${C.format(fit.tlo)} and ${C.format(fit.thi)}; the original SE is ${C.format(fit.original.se)}.`;
    }
    const student = method === 'student';
    const values = student ? (fit.undefinedT ? [] : fit.studentized) : fit.estimates;
    const marks = student ? [{ value: fit.tlo, label: I.text('2.5%') }, { value: fit.thi, label: I.text('97.5%') }] : [{ value: fit.qlo, label: I.text('2.5%') }, { value: fit.qhi, label: I.text('97.5%') }];
    C.histogram($('histogram'), values, student ? I.text('Studentized bootstrap error t*') : I.text('Bootstrap sample mean θ̂*'), marks);
    C.intervals($('intervals'), Object.keys(labels).map(key => ({ label: I.text(labels[key]), bounds: fit.intervals[key], color: key === method ? 'var(--blue)' : 'var(--muted)', selected: key === method })), theta, I.text('Parameter scale; dashed line = original estimate θ̂'));
    $('rows').replaceChildren();
    for (const key of Object.keys(labels)) {
      const tr = document.createElement('tr'); tr.classList.toggle('selected', key === method);
      const interval = fit.intervals[key];
      const values = [I.text(labels[key]), interval ? C.format(interval[0]) : '—', interval ? C.format(interval[1]) : '—', interval ? C.format(interval[1] - interval[0]) : I.text('Unavailable')];
      for (const value of values) { const td = document.createElement('td'); td.textContent = value; tr.append(td); }
      $('rows').append(tr);
    }
    $('source').textContent = data.map(C.format).join(I.separator());
    $('diagnostics').textContent = I.msg`${Number($('B').value).toLocaleString(I.locale())} resamples; ${fit.zeroSE} with zero standard error, including ${fit.undefinedT} with undefined 0/0 studentized errors. Infinite t* values remain in the quantiles. If any t* is undefined, bootstrap-t is unavailable. Unbounded endpoints are shown with arrows. The histogram displays finite values only.`;
  }
  function calculate(newData) {
    if (newData) data = S.sample($('population').value, Number($('n').value), S.random(seed++));
    fit = S.bootstrap(data, Number($('B').value), S.random(seed * 7919));
    render();
  }
  $('population').addEventListener('change', () => calculate(true));
  $('n').addEventListener('change', () => calculate(true));
  $('newSample').addEventListener('click', () => calculate(true));
  $('B').addEventListener('change', () => calculate(false));
  $('method').addEventListener('change', render);
  window.addEventListener('bootstrap-language-change', render);
  calculate(true);
})();
