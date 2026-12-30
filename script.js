/* You do not need to edit this file. All content is in index.html. */

var ICONS = {
  code: '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  course: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  layout: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 4h7"/><path d="M14 9h7"/><path d="M14 15h7"/><path d="M14 20h7"/>',
  chart: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
  blocks: '<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/>',
  bag: '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  workflow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  zap: '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
  mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  calendar: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>'
};

function $(sel, from) { return (from || document).querySelector(sel); }
function $all(sel, from) { return Array.from((from || document).querySelectorAll(sel)); }

/* Icons: fills every <i data-icon="name"> */
$all('[data-icon]').forEach(function (el) {
  var shape = ICONS[el.dataset.icon];
  el.setAttribute('aria-hidden', 'true');
  if (shape) { el.innerHTML = '<svg viewBox="0 0 24 24">' + shape + '</svg>'; }
  else { el.textContent = el.dataset.icon.charAt(0).toUpperCase(); }
});

/* A row of buttons where one is active */
function makeTabs(box, names, onPick) {
  function pick(i) {
    $all('button', box).forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); });
    onPick(i);
  }
  names.forEach(function (name, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.onclick = function () { pick(i); };
    box.appendChild(b);
  });
  if (names.length) pick(0);
}

/* Mobile menu */
(function () {
  var btn = $('.menu-btn');
  function show(open) {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
  }
  btn.onclick = function () { show(!document.body.classList.contains('menu-open')); };
  $all('.menu a').forEach(function (a) { a.addEventListener('click', function () { show(false); }); });
})();

/* Preview at the top */
(function () {
  var slides = $all('.slide');
  makeTabs($('.slider-tabs'), slides.map(function (s) { return s.dataset.tab; }), function (i) {
    slides.forEach(function (s, n) { s.hidden = n !== i; });
  });
})();

/* Moving list: copied once so it loops */
(function () {
  var ul = $('.ticker ul');
  $all('li', ul).forEach(function (li) {
    var copy = li.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    ul.appendChild(copy);
  });
})();

/* Filter buttons, made from data-platform and data-category */
$all('.filters').forEach(function (box) {
  var isWork = box.dataset.for === 'projects';
  var items = isWork ? $all('.project') : $all('.platforms [data-category]');
  function groupOf(el) { return (isWork ? el.dataset.platform : el.dataset.category).trim(); }
  var groups = items.map(groupOf).filter(function (g, i, all) { return g && all.indexOf(g) === i; });
  makeTabs(box, [box.dataset.all].concat(groups), function (i) {
    items.forEach(function (el) { el.hidden = i > 0 && groupOf(el) !== groups[i - 1]; });
    var extra = isWork ? null : $('.platforms .card-dashed');
    if (extra) extra.hidden = i > 0;
  });
  if (isWork) {
    $all('button', box).forEach(function (b, i) {
      var n = i ? items.filter(function (el) { return groupOf(el) === groups[i - 1]; }).length : items.length;
      b.insertAdjacentHTML('beforeend', ' <small>' + n + '</small>');
    });
  }
});

/* Project popups, made from the "details" part of each project */
(function () {
  var projects = $all('.project');
  if (!projects.length) return;
  var box = document.createElement('dialog');
  box.className = 'case';
  document.body.appendChild(box);

  function open(i) {
    var p = projects[i];
    var next = projects[(i + 1) % projects.length];
    box.innerHTML =
      '<div class="case-top"><span class="eyebrow">Case study</span><b></b>' +
      '<button type="button" class="case-close" aria-label="Close"><svg viewBox="0 0 24 24">' + ICONS.close + '</svg></button></div>' +
      '<div class="case-body"><div class="case-left"></div></div>' +
      '<div class="case-bottom"></div>';
    $('b', box).textContent = p.dataset.name;
    var left = $('.case-left', box);
    var frame = document.createElement('div');
    frame.className = 'case-image';
    frame.appendChild($('.browser', p).cloneNode(true));
    left.appendChild(frame);
    var tags = $('.tags', p);
    if (tags) {
      left.insertAdjacentHTML('beforeend', '<h3 class="eyebrow">Built with</h3>');
      var tools = tags.cloneNode(true);
      tools.className = 'tools';
      left.appendChild(tools);
    }
    var list = $('.details-list', p);
    if (list) left.appendChild(list.cloneNode(true));
    var text = $('.details-text', p);
    if (text) $('.case-body', box).appendChild(text.cloneNode(true));
    if (projects.length > 1) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-line';
      b.textContent = 'Next: ' + next.dataset.name;
      b.onclick = function () { open((i + 1) % projects.length); };
      $('.case-bottom', box).appendChild(b);
    }
    $('.case-close', box).onclick = function () { box.close(); };
    if (!box.open) box.showModal();
    box.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  box.addEventListener('close', function () { document.body.style.overflow = ''; });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  projects.forEach(function (p, i) {
    $all('.open-case, .browser', p).forEach(function (el) { el.addEventListener('click', function () { open(i); }); });
  });
  $all('[data-open]').forEach(function (b) {
    b.onclick = function () {
      var i = projects.findIndex(function (p) { return p.id === b.dataset.open; });
      if (i > -1) open(i);
    };
  });
})();

/* Workflow demo */
(function () {
  var demo = $('.demo');
  if (!demo) return;
  var flows = $all('.flow', demo), run = $('.demo-run', demo);
  var info = $('.step-panel', demo), log = $('.log-panel', demo);
  var steps = [], timer, seen = false;

  function text(sel, from) { var el = $(sel, from); return el ? el.textContent.trim() : ''; }
  function add(parent, tag, words, cls) {
    var el = document.createElement(tag);
    el.textContent = words;
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  }
  function select(i) {
    var s = steps[i];
    steps.forEach(function (x) { x.setAttribute('aria-pressed', x === s); });
    info.innerHTML = '';
    var top = add(info, 'p', '', 'panel-top');
    add(top, 'span', 'Step ' + (i + 1) + ' / ' + steps.length);
    add(top, 'b', text('small', s));
    add(info, 'h4', text('b', s));
    add(info, 'p', text('.step-note', s));
    var dl = add(info, 'dl', '');
    text('.step-info', s).split('|').forEach(function (part) {
      var at = part.indexOf(' = ');
      if (at < 0) return;
      var row = add(dl, 'div', '');
      add(row, 'dt', part.slice(0, at).trim());
      add(row, 'dd', part.slice(at + 3).trim());
    });
  }
  function clearLog(state) {
    log.innerHTML = '';
    var top = add(log, 'p', '', 'panel-top');
    add(top, 'span', 'Run log');
    add(top, 'span', state, 'log-state');
  }
  function stop() {
    clearTimeout(timer);
    run.disabled = false;
    $('span', run).textContent = 'Run demo';
    steps.forEach(function (s) { s.classList.remove('done', 'running'); });
  }
  function start() {
    stop();
    run.disabled = true;
    $('span', run).textContent = 'Running…';
    clearLog('running…');
    (function go(i) {
      if (i > 0) {
        steps[i - 1].classList.replace('running', 'done');
        var line = add(log, 'p', '', 'log-line');
        add(line, 'span', new Date().toLocaleTimeString('en-GB'));
        add(line, 'b', text('.step-app', steps[i - 1]) + ': ' + text('b', steps[i - 1]));
      }
      if (i === steps.length) {
        $('.log-state', log).textContent = 'completed';
        add(log, 'p', 'Demo finished. No real data was sent.', 'log-end');
        run.disabled = false;
        $('span', run).textContent = 'Run demo';
        return;
      }
      steps[i].classList.add('running');
      if (i > 0) moveDot(i - 1);
      select(i);
      timer = setTimeout(function () { go(i + 1); }, 1200);
    })(0);
  }
  function moveDot(i) {
    var svg = $('svg.lines', demo), path = svg && $all('path', svg)[i];
    if (!path) return;
    var dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    var began = performance.now(), length = path.getTotalLength();
    dot.setAttribute('r', 4.5);
    svg.appendChild(dot);
    (function frame(now) {
      var t = Math.min(1, Math.max(0, (now - began) / 550));
      var at = path.getPointAtLength(length * t);
      dot.setAttribute('cx', at.x);
      dot.setAttribute('cy', at.y);
      if (t < 1) requestAnimationFrame(frame); else dot.remove();
    })(began);
  }
  /* Lines between the steps (large screens) */
  function lines() {
    var flow = flows.find(function (f) { return !f.hidden; });
    var old = $('svg.lines', demo);
    if (old) old.remove();
    if (!flow || innerWidth < 1024) return;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'lines');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = steps.slice(0, -1).map(function (a, i) {
      var b = steps[i + 1];
      var x1 = a.offsetLeft + a.offsetWidth, y1 = a.offsetTop + a.offsetHeight / 2;
      var x2 = b.offsetLeft, y2 = b.offsetTop + b.offsetHeight / 2, c = (x2 - x1) * 0.6;
      return '<path d="M' + x1 + ' ' + y1 + ' C' + (x1 + c) + ' ' + y1 + ' ' + (x2 - c) + ' ' + y2 + ' ' + x2 + ' ' + y2 + '"/>';
    }).join('');
    flow.appendChild(svg);
  }
  makeTabs($('.demo-tabs', demo), flows.map(function (f) { return f.dataset.name; }), function (i) {
    stop();
    flows.forEach(function (f, n) { f.hidden = n !== i; });
    steps = $all('.step', flows[i]);
    $('.demo-name', demo).textContent = flows[i].dataset.name;
    $('.demo-note', demo).textContent = flows[i].dataset.note;
    steps.forEach(function (s, n) { s.onclick = function () { select(n); }; });
    select(0);
    clearLog('idle');
    add(log, 'p', 'Press “Run demo” to see each step.', 'log-hint');
    lines();
    if (seen) timer = setTimeout(start, 650);
  });
  run.onclick = start;
  /* Starts by itself the first time it is on screen */
  {
    let watch = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      watch.disconnect();
      seen = true;
      if (!run.disabled) timer = setTimeout(start, 650);
    }, { threshold: 0.3 });
    watch.observe(demo);
  }
  addEventListener('resize', lines);
  addEventListener('load', lines);
})();

/* Sections fade in on scroll */
{
  let fade = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('show');
      fade.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  $all('.section-head, .filters, .project, .next-project, .steps article, .about figure, .about-text, .contact-card').forEach(function (el) {
    el.classList.add('reveal');
    fade.observe(el);
  });
}

/* Underlines the menu link of the section on screen */
(function () {
  var links = $all('.menu a');
  var watch = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      links.forEach(function (a) {
        if (a.getAttribute('href') === '#' + e.target.id) a.classList.toggle('current', e.isIntersecting);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $all('main section[id]').forEach(function (s) { watch.observe(s); });
})();

/* India time in the footer */
(function () {
  var el = $('.clock');
  if (!el) return;
  function tick() {
    el.textContent = '· ' + new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(new Date()) + ' IST';
  }
  tick();
  setInterval(tick, 30000);
})();
