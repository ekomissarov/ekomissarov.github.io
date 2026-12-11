(() => {
  'use strict';
  const S=GOFStats,I=GOFI18n,$=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
  const names={ks:'Kolmogorov–Smirnov',cvm:'Cramér–von Mises',ad:'Anderson–Darling'};
  const cache=new Map();
  let seed=13907,data=[],points=[],observed,calibration=null,worker=null,done=0,failed=false;
  const number=(x,d=3)=>I.number(x,d);
  function el(tag,attrs={},text) {const node=document.createElementNS(NS,tag);for(const [key,value]of Object.entries(attrs))node.setAttribute(key,value);if(text!==undefined)node.textContent=text;return node;}
  function chart(host,label,width=900,height=370) {const svg=el('svg',{viewBox:`0 0 ${width} ${height}`,class:'chart',role:'img','aria-label':label});host.replaceChildren(svg);return svg;}
  function cdfChart() {
    const svg=chart($('cdf'),I.text('CDF and ECDF of the same sample'));
    const lo=Math.min(-4,data[0]-.3), hi=Math.max(4,data.at(-1)+.3), left=62,right=875,top=22,bottom=315;
    const x=v=>left+(v-lo)/(hi-lo)*(right-left),y=v=>bottom-v*(bottom-top);
    for(const [a,b]of [[lo,-1.2815515655446004],[1.2815515655446004,hi]]) svg.append(el('rect',{x:x(a),y:top,width:x(b)-x(a),height:bottom-top,fill:'var(--soft)'}));
    for(let j=0;j<=4;j++){const v=j/4;svg.append(el('line',{x1:left,x2:right,y1:y(v),y2:y(v),stroke:'var(--line)'}),el('text',{x:left-10,y:y(v)+5,'text-anchor':'end'},number(v)));}
    for(let j=0;j<=6;j++){const v=lo+(hi-lo)*j/6;svg.append(el('text',{x:x(v),y:bottom+23,'text-anchor':'middle'},number(v,2)));}
    let reference='';for(let j=0;j<=400;j++){const v=lo+(hi-lo)*j/400;reference+=(j?'L':'M')+x(v)+' '+y(S.normalPoint(v).u)+' ';}
    svg.append(el('path',{d:reference,fill:'none',stroke:'var(--blue)','stroke-width':3}));
    let empirical=`M ${x(lo)} ${y(0)} `;data.forEach((value,i)=>{empirical+=`H ${x(value)} V ${y((i+1)/data.length)} `;});empirical+=`H ${x(hi)}`;
    svg.append(el('path',{d:empirical,fill:'none',stroke:'var(--orange)','stroke-width':2.5}));
    if($('measure').value==='ks') {
      const gap=observed.gap,v=data[gap.index],mid=(y(gap.u)+y(gap.empirical))/2;
      const line=el('line',{x1:x(v),x2:x(v),y1:y(gap.u),y2:y(gap.empirical),stroke:'var(--red)','stroke-width':6,tabindex:0});
      line.append(el('title',{},I.text('Maximum gap')+': '+number(observed.ks,4)));svg.append(line);
      svg.append(el('text',{x:Math.min(right-110,x(v)+10),y:Math.max(top+18,mid),'font-weight':700},'D = '+number(observed.ks,4)));
    }
    svg.append(el('text',{x:460,y:363,'text-anchor':'middle'},'x'),el('text',{transform:'translate(16 175) rotate(-90)','text-anchor':'middle'},I.text('Probability')));
  }
  function contributionChart(method) {
    $('contributionSection').hidden=method==='ks';
    if(method==='ks')return;
    const values=S.contributions(points,method),total=values.reduce((a,b)=>a+b,0),max=Math.max(...values,1e-8);
    const svg=chart($('contributions'),I.text(names[method])+': '+I.text('Contribution'),900,320),left=70,right=875,top=22,bottom=265;
    for(let j=0;j<=4;j++){const v=max*j/4,yy=bottom-(bottom-top)*j/4;svg.append(el('line',{x1:left,x2:right,y1:yy,y2:yy,stroke:'var(--line)'}),el('text',{x:left-9,y:yy+5,'text-anchor':'end'},number(v,4)));}
    values.forEach((v,j)=>{const rect=el('rect',{x:left+j*(right-left)/20+1,y:bottom-v/max*(bottom-top),width:(right-left)/20-2,height:v/max*(bottom-top),fill:j<2||j>=18?'var(--orange)':'var(--blue)',tabindex:0});rect.append(el('title',{},I.msg`u from ${number(j/20)} to ${number((j+1)/20)}: contribution ${number(v,5)}`));svg.append(rect);});
    for(let j=0;j<=10;j++)svg.append(el('text',{x:left+j*(right-left)/10,y:bottom+23,'text-anchor':'middle'},number(j/10,1)));
    svg.append(el('text',{x:470,y:315,'text-anchor':'middle'},I.text('Probability scale u = F₀(x)')),el('text',{transform:'translate(18 150) rotate(-90)','text-anchor':'middle'},I.text('Contribution')));
    const tail=values[0]+values[1]+values[18]+values[19];
    $('tailShare').textContent=I.msg`Tail bins (u < 0.1 or u > 0.9) contribute ${number(100*tail/total,1)}% of the total.`;
  }
  function renderResults() {
    const n=Number($('n').value),M=Number($('M').value),alpha=Number($('alpha').value);
    $('progress').value=done/M;
    $('status').textContent=failed?I.text('Calibration failed. Change n or M to retry.'):calibration?I.msg`Calibration ready: M = ${number(M,0)}, n = ${n}; minimum p-value = ${number(1/(M+1),5)}.`:I.msg`Calibrating null distributions: ${number(done,0)} / ${number(M,0)} samples…`;
    $('results').replaceChildren();
    for(const key of Object.keys(names)) {
      const result=calibration?S.pvalue(calibration[key],observed[key]):null;
      const tr=document.createElement('tr');
      const values=[I.text(names[key]),`${{ks:'D',cvm:'W²',ad:'A²'}[key]} = ${number(observed[key],4)}`,result?number(result.p,5):'—',result?'['+result.ci.map(v=>number(v,5)).join(I.separator())+']':'—',result?I.text(result.p<=alpha?'Reject H₀':'Do not reject'):I.text(failed?'Unavailable':'Calculating…')];
      values.forEach((value,j)=>{const td=document.createElement('td');td.textContent=value;if(j===4&&result?.p<=alpha)td.className='reject';tr.append(td);});$('results').append(tr);
    }
  }
  function render() {
    const type=$('departure').value,amount=Number($('amount').value),method=$('measure').value;
    const generator=type==='null'?I.text('Data: N(0, 1). No departure from H₀.'):type==='shift'?I.msg`Data: N(${number(amount)}, 1). Only location changes; the variance stays 1.`:type==='scale'?I.msg`Data: N(0, σ²), σ = ${number(amount)}. Only spread changes.`:I.msg`Data: √((ν − 2)/ν) × tν, ν = ${amount}. Mean 0 and variance 1, with heavier tails than N(0, 1).`;
    $('generator').textContent=generator+' '+I.msg`Sample seed: ${seed}.`;
    const gap=observed.gap;
    $('explanation').textContent=method==='ks'?I.msg`Largest vertical gap: D = ${number(observed.ks,4)} at x = ${number(data[gap.index])}. Both sides of every ECDF jump are checked.`:I.text(method==='cvm'?'Cramér–von Mises accumulates squared discrepancies across the whole probability scale, with equal weight per unit of u = F₀(x).':'Anderson–Darling divides the squared discrepancy by u(1 − u), giving more relative weight near 0 and 1.');
    $('formula').textContent=method==='ks'?'D = supₓ |Fₙ(x) − F₀(x)|':method==='cvm'?'W² = n ∫₀¹ (Gₙ(u) − u)² du':'A² = n ∫₀¹ (Gₙ(u) − u)² / [u(1 − u)] du';
    cdfChart();contributionChart(method);renderResults();
  }
  function amountOptions(reset) {
    const type=$('departure').value,previous=$('amount').value,options=type==='shift'?[.25,.5,1]:type==='scale'?[.6,1.5,2]:type==='tails'?[3,5,10]:[0];
    $('amountLabel').textContent=I.text({shift:'Shift δ',scale:'Standard deviation σ',tails:'Degrees of freedom ν',null:'No additional parameter'}[type]);
    $('amount').replaceChildren();for(const value of options){const option=document.createElement('option');option.value=value;option.textContent=type==='null'?'—':number(value);$('amount').append(option);}
    $('amount').disabled=type==='null';
    $('amount').value=!reset&&options.includes(Number(previous))?previous:String(type==='shift'?.5:type==='scale'?1.5:options[0]);
  }
  function generate() {data=S.generate(Number($('n').value),$('departure').value,Number($('amount').value),seed);points=data.map(S.normalPoint);observed=S.statistics(points);render();}
  function calibrate() {
    if(worker){worker.terminate();worker=null;}
    const n=Number($('n').value),M=Number($('M').value),key=n+':'+M;failed=false;done=0;calibration=cache.get(key)||null;
    if(calibration){done=M;renderResults();return;}
    renderResults();const active=new Worker('worker.js');worker=active;
    active.onmessage=({data:message})=>{if(worker!==active)return;done=message.done;if(message.values){calibration=message.values;cache.set(key,calibration);active.terminate();worker=null;}renderResults();};
    active.onerror=()=>{if(worker!==active)return;failed=true;active.terminate();worker=null;renderResults();};
    active.postMessage({n,M});
  }
  $('departure').addEventListener('change',()=>{amountOptions(true);generate();});
  $('amount').addEventListener('change',generate);
  $('n').addEventListener('change',()=>{generate();calibrate();});
  $('M').addEventListener('change',calibrate);
  $('newSample').addEventListener('click',()=>{seed++;generate();});
  $('measure').addEventListener('change',render);
  $('alpha').addEventListener('change',renderResults);
  window.addEventListener('gof-language-change',()=>{amountOptions(false);render();});
  amountOptions(true);generate();calibrate();
})();
