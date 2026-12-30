/* Interactive key findings. Every number below is printed in the cited paper
   (tables), except the Social Science Research series, read from Figs. 1 and 2. */
(function () {
  'use strict';
  var G = '#8b0029', O = '#b8860b', INK = '#1d2321', MUT = '#4a524f', GRID = '#e6e3db', OFF = '#d5d2c8';
  var NS = 'http://www.w3.org/2000/svg';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '.kfx{margin:14px 0 4px;background:#fff;border:1px solid #e3dfd6;border-top:3px solid ' + G + ';padding:18px 18px 12px;position:relative;font-family:Inter,system-ui,sans-serif;color:' + INK + ';max-width:660px}' +
    '.kfx *{box-sizing:border-box}.kfx-t{font-size:.98rem;font-weight:600;line-height:1.35}.kfx-s{font-size:.85rem;color:' + MUT + ';margin:2px 0 10px;line-height:1.45}' +
    '.kfx-c{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 8px}.kfx-g{display:flex;flex-wrap:wrap;align-items:center;gap:4px}.kfx-g>span{font-size:.75rem;color:' + MUT + ';margin-right:4px}' +
    '.kfx button{font:500 .8rem Inter,system-ui,sans-serif;color:' + INK + ';background:#fff;border:1px solid #c9c5b9;border-radius:4px;padding:6px 10px;min-height:32px;cursor:pointer;line-height:1.2}' +
    '.kfx button:hover{border-color:' + INK + '}.kfx button[aria-pressed=true]{background:' + INK + ';border-color:' + INK + ';color:#fff}.kfx button:focus-visible,.kfx input:focus-visible,.kfx summary:focus-visible{outline:2px solid ' + G + ';outline-offset:2px}' +
    '.kfx-p{position:relative}.kfx svg{display:block;width:100%;overflow:visible}.kfx svg text{font-family:Inter,system-ui,sans-serif;font-size:12px;fill:' + INK + '}.kfx svg text.m{fill:' + MUT + '}.kfx svg text.b{font-weight:600}' +
    '.kfx-r{font-size:.88rem;line-height:1.5;margin:8px 0 0;padding:8px 0 0;border-top:1px solid #ece9e1;min-height:4.6em}.kfx-n{font-size:.78rem;color:' + MUT + ';margin-top:6px;line-height:1.5}' +
    '.kfx-tip{position:absolute;pointer-events:none;background:#fff;border:1px solid #c9c5b9;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.12);padding:6px 9px;font-size:.78rem;line-height:1.45;opacity:0;z-index:5;max-width:230px}.kfx-tip b{display:block}' +
    '.kfx details{margin-top:6px;font-size:.78rem;color:' + MUT + '}.kfx summary{cursor:pointer}.kfx .kfx-tw{overflow-x:auto}.kfx table{border-collapse:collapse;margin-top:6px}.kfx td,.kfx th{padding:3px 12px 3px 0;text-align:left;border-bottom:1px solid #ece9e1;font-weight:400;white-space:nowrap}.kfx th{font-weight:600}' +
    '.kfx-sl{display:flex;align-items:center;gap:10px;margin:0 0 8px}.kfx-sl input{flex:1;accent-color:' + G + ';height:28px;min-width:0}.kfx-sl output{font-size:.8rem;min-width:5.2em;font-variant-numeric:tabular-nums}' +
    '@media print{.kfx-c,.kfx-sl,.kfx details{display:none}}';

  function h(tag, cls, text, to) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (to) to.appendChild(e); return e; }
  function s(tag, at, to, text) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; if (to) to.appendChild(e); return e; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function wrap(str, max) { var out = [''], w = str.split(' '); w.forEach(function (x) { var l = out.length - 1; if ((out[l] + ' ' + x).trim().length > max && out[l]) out.push(x); else out[l] = (out[l] + ' ' + x).trim(); }); return out; }

  /* ---------- card: title, controls, plot, sentence, source, table ---------- */
  function card(host, o) {
    var fig = h('figure', 'kfx'), st = {}, anim = 0;
    fig.style.margin = '14px 0 4px';
    h('div', 'kfx-t', o.title, fig); var sub = h('div', 'kfx-s', '', fig);
    var bar = h('div', 'kfx-c', null, fig), extra = h('div', null, null, fig);
    var plot = h('div', 'kfx-p', null, fig), svg = s('svg', { role: 'img' }, plot), tip = h('div', 'kfx-tip', null, plot);
    var read = h('p', 'kfx-r', null, fig); read.setAttribute('aria-live', 'polite');
    var cap = h('figcaption', 'kfx-n', null, fig);
    var det = h('details', null, null, fig); h('summary', null, 'Show the numbers', det); var tw = h('div', 'kfx-tw', null, det);
    var c = {
      st: st, svg: svg, extra: extra, prev: null,
      w: function () { return Math.max(260, plot.clientWidth || 600); },
      tip: function (x, y, head, body) {
        tip.textContent = ''; h('b', null, head, tip); [].concat(body).forEach(function (t) { h('div', null, t, tip); });
        var W = c.w(), tw_ = tip.offsetWidth, L = Math.min(Math.max(0, x - tw_ / 2), W - tw_), T = y - tip.offsetHeight - 12;
        tip.style.left = L + 'px'; tip.style.top = (T < -40 ? y + 16 : T) + 'px'; tip.style.opacity = 1;
      },
      hide: function () { tip.style.opacity = 0; },
      hit: function (el, x, y, head, body) {
        el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', head + '. ' + [].concat(body).join('. '));
        el.style.outline = 'none';
        ['pointerenter', 'focus', 'click'].forEach(function (ev) { el.addEventListener(ev, function () { c.tip(x, y, head, body); }); });
        ['pointerleave', 'blur'].forEach(function (ev) { el.addEventListener(ev, c.hide); });
      },
      run: function (ms, f, done) {
        cancelAnimationFrame(anim); if (still || !ms) { f(1); if (done) done(); return; }
        var t0 = null; (function step(now) { if (t0 === null && now) t0 = now; var t = t0 === null ? 0 : Math.min(1, (now - t0) / ms); f(t); if (t < 1) anim = requestAnimationFrame(step); else if (done) done(); })(0);
      },
      stop: function () { cancelAnimationFrame(anim); },
      go: function (ms) {
        c.hide(); var v = o.view(st); sub.textContent = v.sub; read.textContent = v.read; cap.textContent = '';
        cap.appendChild(document.createTextNode(v.note + ' ')); var a = h('a', null, v.src, cap); a.href = v.doi; a.target = '_blank'; a.rel = 'noopener'; a.style.color = 'inherit';
        svg.setAttribute('aria-label', o.title + '. ' + v.read);
        tw.textContent = ''; var tb = h('table', null, null, tw);
        v.table.forEach(function (r, i) { var tr = h('tr', null, null, tb); r.forEach(function (x) { h(i ? 'td' : 'th', null, x, tr); }); });
        Array.prototype.forEach.call(bar.querySelectorAll('.kfx-g'), function (g) { g.style.display = v.hide && v.hide.indexOf(g.dataset.k) > -1 ? 'none' : ''; });
        v.draw(c, ms == null ? 650 : ms);
      }
    };
    o.controls.forEach(function (k) {
      var g = h('div', 'kfx-g', null, bar); g.dataset.k = k.key; g.setAttribute('role', 'group'); g.setAttribute('aria-label', k.label || k.key); if (k.label) h('span', null, k.label, g);
      st[k.key] = k.opts[k.start || 0][0];
      k.opts.forEach(function (op) {
        var b = h('button', null, op[1], g); b.type = 'button'; b.setAttribute('aria-pressed', op[0] === st[k.key]);
        b.addEventListener('click', function () { st[k.key] = op[0]; Array.prototype.forEach.call(g.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b); }); c.go(); });
      });
    });
    host.textContent = ''; host.appendChild(fig);
    c.go(0);
    var lw = c.w(); window.addEventListener('resize', function () { if (c.w() !== lw) { lw = c.w(); c.prev = null; c.go(0); } });
    /* play the first view once, when it scrolls into sight */
    if (!still && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); c.prev = null; if (o.intro) o.intro(c); else c.go(900); } }, { threshold: .45 });
      io.observe(plot);
    }
    return c;
  }

  /* ---------- estimates with 95% intervals ---------- */
  function rows(c, ms, o) {
    var W = c.w(), nar = W < 460, L = nar ? 122 : 150, R = nar ? 14 : 22, rh = 36, T = 26, H = T + rh * o.rows.length + 40;
    var tf = o.log ? Math.log : function (x) { return x; }, d0 = tf(o.dom[0]), d1 = tf(o.dom[1]);
    var X = function (v) { return L + (tf(v) - d0) / (d1 - d0) * (W - L - R); };
    var svg = c.svg; svg.textContent = ''; svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    (nar && o.ticksN || o.ticks).forEach(function (t) { s('line', { x1: X(t), x2: X(t), y1: T - 4, y2: H - 38, stroke: t === o.ref ? MUT : GRID }, svg); s('text', { x: X(t), y: H - 22, 'text-anchor': 'middle', class: 'm' }, svg, o.tick ? o.tick(t) : String(t)); });
    s('text', { x: X(o.ref) - 7, y: 14, 'text-anchor': 'end', class: 'm' }, svg, '← ' + o.left); s('text', { x: X(o.ref) + 7, y: 14, class: 'm' }, svg, o.right + ' →');
    s('text', { x: L + (W - L - R) / 2, y: H - 4, 'text-anchor': 'middle', class: 'm' }, svg, nar && o.axisN || o.axis);
    var same = c.prev && c.prev.id === o.id, from = same ? c.prev.v : o.rows.map(function () { return [o.ref, o.ref, o.ref]; });
    var to = o.rows.map(function (r) { return [r.v, r.lo == null ? r.v : r.lo, r.hi == null ? r.v : r.hi]; });
    var els = o.rows.map(function (r, i) {
      var y = T + rh * i + rh / 2, g = s('g', {}, svg);
      var ls = wrap(r.label, nar ? 16 : 24); ls.forEach(function (t, j) { s('text', { x: L - 12, y: y + 4 + (j - (ls.length - 1) / 2) * 14, 'text-anchor': 'end' }, g, t); });
      var ln = s('line', { y1: y, y2: y, stroke: r.sig ? G : '#8b918e', 'stroke-width': 2 }, g);
      var dt = s('circle', { cy: y, r: 6, fill: r.sig ? G : '#fff', stroke: r.sig ? G : '#6f7673', 'stroke-width': 2 }, g);
      var hit = s('rect', { x: 0, y: y - rh / 2, width: W, height: rh, fill: 'transparent' }, g);
      hit.addEventListener('pointerenter', function () { dt.setAttribute('r', 8); }); hit.addEventListener('pointerleave', function () { dt.setAttribute('r', 6); });
      hit.addEventListener('focus', function () { dt.setAttribute('r', 8); }); hit.addEventListener('blur', function () { dt.setAttribute('r', 6); });
      c.hit(hit, X(r.v), y, r.tip, [r.label].concat(r.more || []));
      return [ln, dt];
    });
    c.prev = { id: o.id, v: to };
    c.run(ms, function (t) { t = ease(t); els.forEach(function (e, i) { var f = from[i] || [o.ref, o.ref, o.ref], q = to[i]; e[1].setAttribute('cx', X(lerp(f[0], q[0], t))); e[0].setAttribute('x1', X(lerp(f[1], q[1], t))); e[0].setAttribute('x2', X(lerp(f[2], q[2], t))); }); });
  }
  function f3(x) { return (x < 0 ? '−' : '+') + Math.abs(x).toFixed(3); }

  /* ---------- 1. homicide spikes and suicide ---------- */
  var PDR = { /* Table 3: [same month b, se, stars, prior month b, se, stars], Table 1 mean monthly rate */
    sex: [['Everyone', .0248, .00337, 3, .0160, .00321, 3, .36], ['Men', .0442, .00591, 3, .0290, .00572, 3, .61], ['Women', .00629, .00261, 1, .00365, .00239, 0, .11]],
    age: [['Ages 10–19', .00977, .00653, 0, .0111, .00648, 0, .31], ['20–29', .0479, .00986, 3, .0351, .00983, 3, .62], ['30–39', .0510, .00941, 3, .0320, .00871, 3, .52], ['40–49', .0228, .00918, 1, .0198, .00901, 1, .46], ['50–59', .0221, .0109, 1, .000794, .00969, 0, .39], ['60–69', .0181, .0135, 0, -.000834, .0125, 0, .37], ['70 and over', .00992, .0159, 0, -.00427, .0163, 0, .42]],
    era: [['Before the drug war', .00557, .00577, 0, .00723, .00619, 0, .29], ['During the drug war', .0286, .00395, 3, .0168, .00388, 3, .39]]
  };
  var PR = {
    sex0: 'In the month when homicides spiked, the suicide rate was higher, mostly because of men. The estimate for women was about one seventh of the size.',
    sex1: 'One month after a spike, the estimate was about a third smaller for everyone and for men, and no longer distinguishable from zero for women.',
    age0: 'The link was strongest at ages 20 to 39. At ages 10 to 19 and 60 and over, it could not be distinguished from zero.',
    age1: 'One month later the link was still clear at ages 20 to 49, and close to zero at ages 50 and over.',
    era0: 'The link appears in the years of the Mexican war on drugs. Before it, the estimate was small and not distinguishable from zero.',
    era1: 'The same holds one month after a spike: a clear link during the war on drugs, none that can be distinguished from zero before it.'
  };
  function spike(host) {
    card(host, {
      title: 'When homicides suddenly spiked, suicide rates rose too, mainly among men and young adults',
      controls: [{ key: 'by', label: 'Compare', opts: [['sex', 'Men and women'], ['age', 'Age groups'], ['era', 'Before and during the drug war']] }, { key: 'lag', label: 'Timing', opts: [[0, 'Month of the spike'], [1, 'One month later']] }],
      view: function (st) {
        var k = st.lag ? 4 : 1;
        var rs = PDR[st.by].map(function (r) { var b = r[k], e = r[k + 1]; return { label: r[0], v: b, lo: b - 1.96 * e, hi: b + 1.96 * e, sig: r[k + 2] > 0, tip: f3(b) + ' per 100,000', more: ['95% CI ' + f3(b - 1.96 * e) + ' to ' + f3(b + 1.96 * e), 'Average monthly rate: ' + r[7]] }; });
        return {
          sub: 'Change in the monthly suicide rate, Mexican municipalities, 2000–2019', read: PR[st.by + st.lag],
          note: 'Municipality fixed-effects models. Filled dots: p < .05. Lines are 95% intervals computed from the published standard errors. A spike is a month when the homicide rate was above the local average of the previous three years. These are area-level associations.',
          src: 'Caudillo & Lee, Population and Development Review 2026, Tables 1 and 3.', doi: 'https://doi.org/10.1111/padr.70080',
          table: [['Group', 'Estimate', '95% CI', 'Average monthly rate']].concat(rs.map(function (r) { return [r.label, f3(r.v), f3(r.lo) + ' to ' + f3(r.hi), r.more[1].split(': ')[1]]; })),
          draw: function (c, ms) { rows(c, ms, { id: st.by, rows: rs, dom: [-.045, .075], ref: 0, ticks: [-.04, -.02, 0, .02, .04, .06], ticksN: [-.04, 0, .04], tick: function (t) { return t === 0 ? '0' : (t < 0 ? '−' : '') + Math.abs(t).toFixed(2); }, left: 'Lower', right: 'Higher', axis: 'Change in suicides per 100,000 people per month', axisN: 'Suicides per 100,000 per month' }); }
        };
      }
    });
  }

  /* ---------- 2. violence and first unions ---------- */
  var UN = {
    dis: { r: [['Less educated women', 1.706, 'p < .001'], ['More educated women', .990, 'not significant']], t: 'Where homicide rates had recently risen, less educated women\'s first unions were about 71% more likely to end at any given time. For more educated women there was no clear difference.', src: 'Caudillo & Lee, Social Forces 2023, Table 3.', doi: 'https://doi.org/10.1093/sf/soac140', s: 'Risk that a first union ends' },
    mar: { r: [['Less educated women', .716, 'p < .05'], ['Moderately educated women', .915, 'not significant'], ['More educated women', 1.012, 'not significant']], t: 'Less educated women were also about 28% less likely to marry as a first union where homicide rates had recently risen. The estimates for other women were close to 1.', s: 'Chance of marrying as a first union' },
    coh: { r: [['Less educated women', .944, 'not significant'], ['Moderately educated women', .935, 'not significant'], ['More educated women', .883, 'not significant']], t: 'Moving in together was different: at no education level was it clearly linked to rising violence.', s: 'Chance of cohabiting as a first union' }
  };
  ['mar', 'coh'].forEach(function (k) { UN[k].src = 'Caudillo & Lee, Journal of Marriage and Family 2023, Table 3.'; UN[k].doi = 'https://doi.org/10.1111/jomf.12890'; });
  function unions(host) {
    card(host, {
      title: 'Rising local violence was linked to family life mainly for less educated women',
      controls: [{ key: 'o', label: 'Outcome', opts: [['dis', 'Breaking up'], ['mar', 'Marrying'], ['coh', 'Moving in together']] }],
      view: function (st) {
        var u = UN[st.o], rs = u.r.map(function (r) { var p = Math.round((r[1] - 1) * 100); return { label: r[0], v: r[1], sig: r[2].charAt(0) === 'p', tip: 'Hazard ratio ' + r[1].toFixed(2), more: [(p < 0 ? '−' + -p : '+' + p) + '%, ' + r[2]] }; });
        return {
          sub: u.s + ' after a recent rise in local homicide, Mexico', read: u.t,
          note: 'Hazard ratios from event-history models, on a log scale; 1 means the same as where homicide was stable or falling. Filled dots: p < .05. The tables print no intervals, so none are drawn.', src: u.src, doi: u.doi,
          table: [['Group', 'Hazard ratio', '']].concat(u.r.map(function (r) { return [r[0], r[1].toFixed(3), r[2]]; })),
          draw: function (c, ms) { rows(c, ms, { id: 'u' + (st.o === 'dis' ? 0 : 1), rows: rs, log: true, dom: [.5, 2.1], ref: 1, ticks: [.5, .75, 1, 1.5, 2], left: 'Less likely', right: 'More likely', axis: 'Hazard ratio (log scale)' }); }
        };
      }
    });
  }

  /* ---------- 3. adolescents ---------- */
  function youth(host) {
    var OR = [['Girls', 1.55, 1.12, 2.16, 1], ['Boys', 1.23, .86, 1.77, 0]];
    card(host, {
      title: 'Korean girls reported suicidal impulses twice as often as boys',
      controls: [{ key: 'v', label: 'Show', opts: [['rate', 'How common'], ['fr', 'Link with friends\' gender']] }],
      view: function (st) {
        var base = { src: 'Bae & Lee, PLoS ONE 2023, Tables 1 and 3.', doi: 'https://doi.org/10.1371/journal.pone.0290072' };
        if (st.v === 'rate') {
          base.sub = 'Out of every 100 students, how many had ever felt a suicidal impulse'; base.read = '37.7% of girls and 18.5% of boys said they had ever felt an impulse to end their life.';
          base.note = 'Korean Children and Youth Well-Being Index Survey, 2018; survey-weighted, 1,388 girls and 1,602 boys. Dots are rounded to whole students.';
          base.table = [['Group', 'Share', 'N'], ['Girls', '37.7%', '1,388'], ['Boys', '18.5%', '1,602']]; base.draw = hundred;
        } else {
          var rs = OR.map(function (r) { return { label: r[0], v: r[1], lo: r[2], hi: r[3], sig: r[4], tip: 'Odds ratio ' + r[1].toFixed(2), more: ['95% CI ' + r[2].toFixed(2) + ' to ' + r[3].toFixed(2)] }; });
          base.sub = 'Odds of a suicidal impulse: friends of another gender, compared with same-gender friends only'; base.read = 'Among girls, having friends of another gender was linked to higher odds. Among boys, the estimate could not be distinguished from no difference.';
          base.note = 'Odds ratios from survey-weighted logistic models with full controls, on a log scale. Filled dot: p < .05. The survey was taken once, so this does not show that friendships cause suicidal impulses.';
          base.table = [['Group', 'Odds ratio', '95% CI']].concat(OR.map(function (r) { return [r[0], r[1].toFixed(2), r[2].toFixed(2) + ' to ' + r[3].toFixed(2)]; }));
          base.draw = function (c, ms) { rows(c, ms, { id: 'or', rows: rs, log: true, dom: [.6, 2.4], ref: 1, ticks: [.75, 1, 1.5, 2], left: 'Lower odds', right: 'Higher odds', axis: 'Odds ratio (log scale)' }); };
        }
        return base;
      }
    });
    function hundred(c, ms) {
      var W = c.w(), gap = 28, gw = Math.min(250, (W - gap) / 2), x0 = (W - 2 * gw - gap) / 2, d = gw / 10, H = gw + 34, svg = c.svg; c.prev = null;
      svg.textContent = ''; svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var all = [];
      [['Girls', '37.7%', 38, G], ['Boys', '18.5%', 19, O]].forEach(function (g, k) {
        var X = x0 + k * (gw + gap), t = s('text', { x: X, y: 16 }, svg); s('tspan', { style: 'font-weight:600;font-size:17px' }, t, g[1]); s('tspan', { dx: 8 }, t, g[0]);
        for (var i = 0; i < 100; i++) { var e = s('circle', { cx: X + (i % 10 + .5) * d, cy: 30 + (Math.floor(i / 10) + .5) * d, r: d * .36, fill: OFF }, svg); if (i < g[2]) all.push([e, i, g[3]]); }
      });
      c.run(ms && ms * 1.6, function (t) { all.forEach(function (a) { a[0].setAttribute('fill', t * 38 >= a[1] * .98 && t > 0 ? a[2] : OFF); }); });
    }
  }

  /* ---------- 4. attitudes, five survey waves ---------- */
  var AGE = [['18–29', [50, 29, 23, 20, 17]], ['30–39', [67, 52, 35, 27, 19]], ['40–49', [73, 63, 55, 40, 28]], ['50–59', [83, 65, 60, 47, 25]], ['60 and over', [92, 79, 63, 57, 30]]];
  var CTY = [['China', [88, 92, 78, 59, 67]], ['South Korea', [67, 53, 45, 37, 24]], ['Taiwan', [65, null, 40, 27, 29]], ['Japan', [42, 30, 24, 21, 10]]];
  var RAMP = ['#e39aa8', '#cf6078', '#b02a4c', '#8b0029', '#4d0017'];
  function attitudes(host) {
    var pos = 4, playing = false, btn, rng, out, YR = ['1996', '2001', '2005', '2010', '2018'], WV = ['1995–98', '2000–01', '2005–07', '2010–13', '2017–19'];
    var c = card(host, {
      title: 'Koreans of every age became less likely to say homosexuality is “never justifiable”',
      controls: [{ key: 'v', label: 'Compare', opts: [['age', 'Age groups in Korea'], ['cty', 'Four East Asian societies']] }],
      intro: function (c) { play(); },
      view: function (st) {
        var a = st.v === 'age', D = a ? AGE : CTY, lab = a ? YR : WV;
        return {
          sub: 'Share of adults who say homosexuality is never justifiable, World Values Survey',
          read: a ? 'In 1996, 50% of adults under 30 and 92% of those 60 and over gave this answer, a gap of 42 points. By 2018 it was 17% and 30%, a gap of 13 points.' : 'South Korea fell from 67% to 24%, ending a little below Taiwan at 29%. Japan was lowest throughout, and China highest.',
          note: a ? 'Different people were interviewed in each survey year, and lines only connect the surveys.' : 'Lines only connect the surveys. Taiwan has no survey in 2000–01.',
          src: 'Lin & Lee, Social Science Research 2024, ' + (a ? 'Fig. 2' : 'Fig. 1') + ' (values read from the figure).', doi: 'https://doi.org/10.1016/j.ssresearch.2023.102972',
          table: [[''].concat(lab)].concat(D.map(function (r) { return [r[0]].concat(r[1].map(function (x) { return x == null ? 'no survey' : x + '%'; })); })),
          draw: function () { paint(); }
        };
      }
    });
    var row = h('div', 'kfx-sl', null, c.extra); btn = h('button', null, 'Play', row); btn.type = 'button';
    rng = h('input', null, null, row); rng.type = 'range'; rng.min = 0; rng.max = 4; rng.step = 1; rng.value = 4; rng.setAttribute('aria-label', 'Survey year');
    out = h('output', null, '', row); paint();
    rng.addEventListener('input', function () { halt(); var from = pos, to = +rng.value; c.run(300, function (t) { pos = lerp(from, to, t); paint(); }); });
    btn.addEventListener('click', function () { if (playing) { halt(); pos = Math.round(pos); paint(); } else play(); });
    function halt() { playing = false; c.stop(); btn.textContent = 'Play'; }
    function play() { playing = true; btn.textContent = 'Pause'; c.run(5200, function (t) { pos = t * 4; paint(); }, function () { playing = false; btn.textContent = 'Play'; paint(); }); }
    function paint() {
      if (!c) return; var a = c.st.v === 'age', D = a ? AGE : CTY, W = c.w(), nar = W < 460, L = 38, R = nar ? (a ? 116 : 120) : 128, T = 10, PH = 250, H = T + PH + 28, svg = c.svg;
      var xs = a ? [1996, 2001, 2005, 2010, 2018].map(function (y) { return L + 8 + (y - 1996) / 22 * (W - L - R - 8); }) : [0, 1, 2, 3, 4].map(function (i) { return L + 8 + i / 4 * (W - L - R - 8); });
      var Y = function (v) { return T + (100 - v) / 100 * PH; }, i0 = Math.min(3, Math.floor(pos)), fr = pos - i0, xp = lerp(xs[i0], xs[i0 + 1], fr);
      svg.textContent = ''; svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      [0, 25, 50, 75, 100].forEach(function (v) { s('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: GRID }, svg); s('text', { x: L - 6, y: Y(v) + 4, 'text-anchor': 'end', class: 'm' }, svg, v + '%'); });
      xs.forEach(function (x, i) { s('text', { x: x, y: H - 6, 'text-anchor': 'middle', class: 'm' }, svg, a ? (nar && i === 2 ? '’05' : nar ? '’' + YR[i].slice(2) : YR[i]) : nar ? '’' + WV[i].slice(2, 4) : WV[i]); });
      var ends = [];
      D.forEach(function (r, k) {
        var v = r[1], hi = !a && r[0] === 'South Korea', col = a ? RAMP[k] : hi ? G : '#8b918e', d = '', on = false;
        v.forEach(function (q, i) { if (q == null) { on = false; return; } if (k === 2 && !a && i === 0) return; if (i <= pos) { d += (on ? 'L' : 'M') + xs[i] + ' ' + Y(q); on = true; } });
        var cur = null, A = v[i0], B = v[i0 + 1];
        if (A != null && B != null) { cur = lerp(A, B, fr); if (fr > 0) d += 'L' + xp + ' ' + Y(cur); } else if (fr < .02 && A != null) cur = A; else if (fr > .98) cur = B;
        if (d) s('path', { d: d, fill: 'none', stroke: col, 'stroke-width': hi ? 3 : 2, 'stroke-linejoin': 'round' }, svg);
        v.forEach(function (q, i) { if (q != null && i <= pos + .001) s('circle', { cx: xs[i], cy: Y(q), r: 4, fill: col, stroke: '#fff', 'stroke-width': 1.5 }, svg); });
        if (cur != null) ends.push({ n: r[0], v: cur, y: Y(cur), hi: hi });
      });
      ends.sort(function (p, q) { return p.y - q.y; }); var j; for (j = 1; j < ends.length; j++) if (ends[j].y - ends[j - 1].y < 15) ends[j].y = ends[j - 1].y + 15;
      var over = ends.length ? ends[ends.length - 1].y - (T + PH) : 0; if (over > 0) for (j = ends.length - 1; j >= 0; j--) { var cap = T + PH - (ends.length - 1 - j) * 15; if (ends[j].y > cap) ends[j].y = cap; }
      ends.forEach(function (e) { var t = s('text', { x: xp + 10, y: e.y + 4 }, svg); s('tspan', { style: 'font-weight:600' }, t, Math.round(e.v) + '%'); s('tspan', { dx: 5, style: e.hi ? 'font-weight:600' : '' }, t, e.n); });
      if (out) { out.textContent = (a ? YR : WV)[Math.round(pos)]; rng.value = Math.round(pos); }
      if (playing) return;
      xs.forEach(function (x, i) {
        if (i > pos + .001) return; var l = i ? (xs[i - 1] + x) / 2 : L, r = i < 4 ? (xs[i + 1] + x) / 2 : W - R + 8;
        var g = s('line', { x1: x, x2: x, y1: T, y2: T + PH, stroke: MUT, opacity: 0 }, svg), q = s('rect', { x: l, y: T, width: r - l, height: PH, fill: 'transparent' }, svg);
        ['pointerenter', 'focus'].forEach(function (ev) { q.addEventListener(ev, function () { g.setAttribute('opacity', .5); }); }); ['pointerleave', 'blur'].forEach(function (ev) { q.addEventListener(ev, function () { g.setAttribute('opacity', 0); }); });
        c.hit(q, x, T + 60, (a ? YR : WV)[i], D.map(function (z) { return (z[1][i] == null ? 'no survey' : z[1][i] + '%') + '  ' + z[0]; }).reverse());
      });
    }
  }

  /* ---------- 5. births and both partners' intentions ---------- */
  var BI = { /* Table 1: simplified; rounded to 100 dots; detailed disagreement rows */
    all: ['All births', [55.1, 18.7, 26.2], [55, 19, 26], [7.7, 3.7, 7.4, 3.6, 3.4]], w: ['White', [61.5, 17.1, 21.4], [62, 17, 21], [6.5, 2.2, 5.8, 3.2, 3.6]],
    h: ['Hispanic', [52.9, 18.3, 28.7], [53, 18, 29], [7.8, 4.0, 9.3, 3.7, 3.4]], b: ['Black', [37.4, 24.6, 38.0], [37, 25, 38], [11.4, 8.4, 10.1, 4.7, 3.0]]
  };
  var WHY = ['Mistimed for one, unwanted by the other', 'He intended it, she did not want it', 'He intended it, mistimed for her', 'She intended it, he did not want it', 'She intended it, mistimed for him'];
  var PILE = ['Both intended it', 'Neither intended it', 'Partners disagreed'], PC = [OFF, '#9aa09d', G];
  var BR = {
    all: 'For about one in four births, the two partners did not share the same intention.', w: 'Among births to White women, partners disagreed in 21.4%, the lowest share of the three groups.',
    h: 'Among births to Hispanic women, partners disagreed in 28.7%.', b: 'Among births to Black women, partners disagreed in 38.0%, about as often as both had intended the birth (37.4%).'
  };
  function births(host) {
    card(host, {
      title: 'Pregnancy intentions belong to two people, and partners often disagreed',
      controls: [{ key: 'g', label: 'Births to', opts: [['all', 'All women'], ['w', 'White'], ['h', 'Hispanic'], ['b', 'Black']] }, { key: 'v', label: 'Show', opts: [['sum', 'Overview'], ['why', 'Kinds of disagreement']] }],
      view: function (st) {
        var b = BI[st.g], sum = st.v === 'sum', mx = Math.max.apply(null, b[3]), top = WHY[b[3].indexOf(mx)];
        return {
          sub: sum ? 'Out of every 100 U.S. live births, by what each partner had wanted' : 'Share of all live births, by kind of disagreement: ' + b[0].toLowerCase().replace('white', 'White women').replace('hispanic', 'Hispanic women').replace('black', 'Black women'),
          read: sum ? BR[st.g] : 'The most common kind was “' + top.charAt(0).toLowerCase() + top.slice(1) + '” (' + mx + '% of births).',
          note: 'National Survey of Family Growth, 2011–2019, ' + (sum ? '21,255 births; dots are rounded to whole births.' : '20,826 births; births where a partner said they did not care are left out.') + ' As reported by the mother. Descriptive shares, without controls.',
          src: 'Caudillo, Kim, Lee & Liu, Population Research and Policy Review 2024, Table 1.', doi: 'https://doi.org/10.1007/s11113-024-09860-z',
          table: [['Births to'].concat(sum ? PILE : WHY)].concat(['all', 'w', 'h', 'b'].map(function (k) { return [BI[k][0]].concat(BI[k][sum ? 1 : 3].map(function (x) { return x.toFixed(1) + '%'; })); })),
          draw: sum ? function (c, ms) { piles(c, ms, b); } : function (c, ms) { bars(c, ms, b[3]); }
        };
      }
    });
    function piles(c, ms, b) {
      var W = c.w(), gap = 16, gw = Math.min(190, (W - 2 * gap) / 3), x0 = (W - 3 * gw - 2 * gap) / 2, n = 7, d = gw / n, base = 9 * d + 8, H = base + 52, svg = c.svg;
      function place() { var p = []; b[2].forEach(function (m, k) { for (var i = 0; i < m; i++) p.push([x0 + k * (gw + gap) + (i % n + .5) * d, base - (Math.floor(i / n) + .5) * d, k]); }); return p; }
      var to = place(), keep = c.prev && c.prev.id === 'p' && c.prev.W === W, from;
      /* keep each dot in its pile where possible; only the difference moves */
      if (keep) { from = c.prev.v; var used = [], pool = [[], [], []]; to.forEach(function (q, i) { pool[q[2]].push(i); }); var m = from.map(function (f) { return pool[f[2]].length ? pool[f[2]].shift() : -1; }), rest = [].concat(pool[0], pool[1], pool[2]); to = m.map(function (q) { return to[q < 0 ? rest.shift() : q]; }); }
      else from = to.map(function (q) { return [q[0], q[1] - 60, q[2]]; });
      svg.textContent = ''; svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      b[1].forEach(function (v, k) {
        var x = x0 + k * (gw + gap); s('line', { x1: x, x2: x + gw, y1: base + 2, y2: base + 2, stroke: '#8b918e' }, svg);
        s('text', { x: x, y: base + 22, style: 'font-weight:600;font-size:16px' }, svg, v.toFixed(1) + '%'); var small = W < 460; wrap(PILE[k], small ? 13 : 30).forEach(function (t, j) { s('text', { x: x, y: base + 37 + j * 13, class: 'm', style: small ? 'font-size:11px' : '' }, svg, t); });
      });
      var els = to.map(function (q) { return s('circle', { r: d * .38, fill: PC[q[2]] }, svg); });
      c.prev = { id: 'p', v: to, W: W };
      c.run(ms, function (t) { t = ease(t); els.forEach(function (e, i) { e.setAttribute('cx', lerp(from[i][0], to[i][0], t)); e.setAttribute('cy', lerp(from[i][1], to[i][1], t) - (keep && from[i][2] !== to[i][2] ? Math.sin(Math.PI * t) * 30 : 0)); if (!keep) e.setAttribute('opacity', t); }); });
    }
    function bars(c, ms, v) {
      var W = c.w(), nar = W < 460, L = nar ? 150 : 240, R = 48, rh = nar ? 42 : 34, H = rh * v.length + 6, svg = c.svg, f = c.prev && c.prev.id === 'b' ? c.prev.v : v.map(function () { return 0; });
      var X = function (q) { return q / 12 * (W - L - R); };
      svg.textContent = ''; svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); s('line', { x1: L, x2: L, y1: 0, y2: H, stroke: '#8b918e' }, svg);
      var els = v.map(function (q, i) { var y = rh * i + rh / 2 + 2; var ls = wrap(WHY[i], nar ? 21 : 44); ls.forEach(function (t, j) { s('text', { x: L - 10, y: y + 4 + (j - (ls.length - 1) / 2) * 14, 'text-anchor': 'end' }, svg, t); }); return [s('path', { fill: G }, svg), s('text', { y: y + 4, class: 'b' }, svg), y]; });
      c.prev = { id: 'b', v: v };
      c.run(ms, function (t) { t = ease(t); els.forEach(function (e, i) { var q = lerp(f[i], v[i], t), w = Math.max(4, X(q)), y = e[2] - 8; e[0].setAttribute('d', 'M' + L + ' ' + y + 'h' + (w - 4) + 'a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-' + (w - 4) + 'z'); e[1].setAttribute('x', L + w + 6); e[1].textContent = q.toFixed(1) + '%'; }); });
    }
  }

  function start() {
    h('style', null, css, document.head); var F = { spike: spike, unions: unions, youth: youth, attitudes: attitudes, births: births };
    Array.prototype.forEach.call(document.querySelectorAll('[data-kf]'), function (e) { var keep = e.innerHTML; try { F[e.dataset.kf](e); } catch (x) { e.innerHTML = keep; if (window.console) console.error(x); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
