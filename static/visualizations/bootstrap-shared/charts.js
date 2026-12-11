(function () {
  const I = BootstrapI18n;
  const NS = 'http://www.w3.org/2000/svg';
  function element(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs || {})) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  const format = x => Number.isNaN(x) ? I.text('unavailable') : !Number.isFinite(x) ? (x < 0 ? '−∞' : '∞') : x.toLocaleString(I.locale(), { maximumFractionDigits: 3 });
  function histogram(host, values, label, marks) {
    const data = values.filter(Number.isFinite);
    host.replaceChildren();
    const svg = element('svg', { viewBox: '0 0 560 300', class: 'chart', role: 'img', 'aria-label': label });
    const W = 560, left = 50, right = 20, top = 36, bottom = 246;
    if (!data.length) { svg.append(element('text', { x: 50, y: 90 }, I.text('Generate resamples to build the distribution.'))); host.append(svg); return; }
    let lo = Math.min(...data), hi = Math.max(...data);
    for (const mark of marks || []) if (Number.isFinite(mark.value)) { lo = Math.min(lo, mark.value); hi = Math.max(hi, mark.value); }
    const pad = (hi - lo) * 0.08 || Math.max(0.5, Math.abs(lo) * 0.05);
    lo -= pad; hi += pad;
    const bins = new Array(24).fill(0), width = (hi - lo) / bins.length;
    for (const v of data) bins[Math.min(bins.length - 1, Math.floor((v - lo) / width))]++;
    const max = Math.max(...bins, 1), x = v => left + (v - lo) / (hi - lo) * (W - left - right);
    for (let j = 0; j <= 4; j++) {
      const count = max * j / 4, y = bottom - (bottom - top) * j / 4;
      svg.append(element('line', { x1: left, x2: W - right, y1: y, y2: y, stroke: 'var(--line)' }), element('text', { x: left - 6, y: y + 4, 'text-anchor': 'end' }, String(Math.round(count))));
    }
    bins.forEach((count, i) => {
      const rect = element('rect', { x: x(lo + i * width) + 1, y: bottom - count / max * (bottom - top), width: x(lo + width) - x(lo) - 2, height: count / max * (bottom - top), fill: 'var(--blue)', opacity: 0.65, tabindex: 0 });
      rect.append(element('title', {}, I.msg`${format(lo + i * width)} to ${format(lo + (i + 1) * width)}: ${count} resamples`));
      svg.append(rect);
    });
    for (let j = 0; j <= 4; j++) { const value = lo + (hi - lo) * j / 4; svg.append(element('text', { x: x(value), y: bottom + 20, 'text-anchor': 'middle' }, format(value))); }
    (marks || []).forEach((mark, i) => {
      if (!Number.isFinite(mark.value)) return;
      const line = element('line', { x1: x(mark.value), x2: x(mark.value), y1: top, y2: bottom, stroke: mark.color || 'var(--orange)', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      line.append(element('title', {}, I.msg`${mark.label}: ${format(mark.value)}`));
      svg.append(line, element('text', { x: left + i * 155, y: 17, fill: mark.color || 'var(--orange)' }, I.msg`${mark.label} ${format(mark.value)}`));
    });
    svg.append(element('text', { x: W / 2, y: 292, 'text-anchor': 'middle' }, label), element('text', { transform: 'translate(14 150) rotate(-90)', 'text-anchor': 'middle' }, I.text('Resample count')));
    host.append(svg);
  }
  function intervals(host, rows, target, xlabel) {
    host.replaceChildren();
    const finite = [target];
    rows.forEach(row => { if (row.bounds) row.bounds.forEach(v => { if (Number.isFinite(v)) finite.push(v); }); });
    let lo = Math.min(...finite), hi = Math.max(...finite);
    const pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
    const left = I.locale() === 'ru-RU' ? 116 : 74, right = 540, top = 30, rowH = rows.length > 12 ? 8 : 60;
    const base = top + Math.max(1, rows.length) * rowH, height = base + 54;
    const x = v => left + (v - lo) / (hi - lo) * (right - left);
    const svg = element('svg', { viewBox: I.msg`0 0 560 ${height}`, class: 'chart', role: 'img', 'aria-label': xlabel });
    for (let j = 0; j <= 4; j++) { const v = lo + (hi - lo) * j / 4; svg.append(element('line', { x1: x(v), x2: x(v), y1: top, y2: base, stroke: 'var(--line)' }), element('text', { x: x(v), y: base + 21, 'text-anchor': 'middle' }, format(v))); }
    svg.append(element('line', { x1: x(target), x2: x(target), y1: 12, y2: base, stroke: 'var(--ink)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }), element('text', { x: left, y: 12 }, I.msg`Reference ${format(target)}`));
    rows.forEach((row, i) => {
      const y = top + (i + 0.5) * rowH;
      if (rows.length <= 12) svg.append(element('text', { x: left - 8, y: y + 4, 'text-anchor': 'end' }, row.label));
      if (!row.bounds) { svg.append(element('text', { x: left + 6, y: y + 4 }, rows.length <= 12 ? I.text('Unavailable') : '×')); return; }
      const color = row.color || (row.hit ? 'var(--green)' : 'var(--red)');
      const a = row.bounds[0], b = row.bounds[1];
      const line = element('line', { x1: Number.isFinite(a) ? x(a) : left, x2: Number.isFinite(b) ? x(b) : right, y1: y, y2: y, stroke: color, 'stroke-width': row.selected ? 5 : 2.5, tabindex: 0 });
      line.append(element('title', {}, I.msg`${row.label}: [${format(a)}${I.separator()}${format(b)}]${row.hit === undefined ? '' : row.hit ? I.text(', covers target') : I.text(', misses target')}`));
      svg.append(line);
      for (const [v, edge, sign] of [[a, left, 1], [b, right, -1]]) {
        if (Number.isFinite(v)) svg.append(element('line', { x1: x(v), x2: x(v), y1: y - 3, y2: y + 3, stroke: color }));
        else svg.append(element('path', { d: I.msg`M ${edge + sign * 5} ${y - 3} L ${edge} ${y} L ${edge + sign * 5} ${y + 3}`, fill: 'none', stroke: color }));
      }
    });
    svg.append(element('text', { x: 300, y: height - 5, 'text-anchor': 'middle' }, xlabel));
    host.append(svg);
  }
  window.BootstrapCharts = { histogram, intervals, format };
})();
