(() => {
  const I = BootstrapI18n, S = BootstrapStats, C = BootstrapCharts, $ = id => document.getElementById(id);
  let seed = 4619, data = [], draws = [], current = null, rng;
  const limit = 20000;
  function highlight(index) {
    document.querySelectorAll('[data-source]').forEach(node => {
      node.classList.toggle('active', Number(node.dataset.source) === index);
    });
  }
  function tiles(host, values, indices) {
    host.replaceChildren();
    values.forEach((value, i) => {
      const index = indices ? indices[i] : i;
      const node = document.createElement('button');
      node.type = 'button'; node.className = 'datum'; node.dataset.source = index;
      node.title = I.msg`Original observation #${index + 1}: ${C.format(value)}`;
      const small = document.createElement('small'); small.textContent = I.msg`#${index + 1}`;
      node.append(small, document.createTextNode(C.format(value)));
      node.addEventListener('pointerenter', () => highlight(index));
      node.addEventListener('focus', () => highlight(index));
      node.addEventListener('pointerleave', () => highlight(-1));
      node.addEventListener('blur', () => highlight(-1));
      node.addEventListener('click', () => highlight(index));
      host.append(node);
    });
  }
  function render() {
    const kind = $('statistic').value, theta = S.statistic(data, kind);
    tiles($('source'), data);
    if (current) tiles($('resample'), current.values, current.indices);
    $('sourceStat').textContent = C.format(theta);
    $('replicateStat').textContent = current ? C.format(S.statistic(current.values, kind)) : '—';
    $('B').textContent = draws.length.toLocaleString(I.locale());
    $('distinct').textContent = current ? I.msg`${new Set(current.indices).size} of ${data.length}` : '—';
    $('expected').textContent = C.format(data.length * (1 - (1 - 1 / data.length) ** data.length));
    C.histogram($('distribution'), draws, I.text('Bootstrap ' + kind), [{ value: theta, label: I.text('Original'), color: 'var(--orange)' }]);
    $('one').disabled = $('thousand').disabled = draws.length >= limit;
    $('status').textContent = draws.length >= limit ? I.text('20,000 resamples reached. Start a new sample to reset.') : I.text('Each action adds independent resamples, conditional on the displayed data.');
  }
  function add(count) {
    const kind = $('statistic').value;
    const remaining = Math.min(count, limit - draws.length);
    for (let b = 0; b < remaining; b++) {
      current = S.resample(data, rng);
      draws.push(S.statistic(current.values, kind));
    }
    render();
  }
  function reset(newData) {
    if (newData) { data = S.sample($('population').value, Number($('n').value), S.random(seed++)); }
    draws = []; current = null; rng = S.random(seed * 7919 + 13);
    $('resample').replaceChildren();
    add(1);
  }
  $('one').addEventListener('click', () => add(1));
  $('thousand').addEventListener('click', () => add(1000));
  $('newSample').addEventListener('click', () => reset(true));
  $('population').addEventListener('change', () => reset(true));
  $('n').addEventListener('change', () => reset(true));
  $('statistic').addEventListener('change', () => reset(false));
  window.addEventListener('bootstrap-language-change', render);
  reset(true);
})();
