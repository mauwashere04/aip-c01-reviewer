(function () {
  'use strict';

  var DATA = window.AIP_C01_DATA;
  var STORE_KEY = 'aip-c01-reviewer-progress';

  var systems = DATA.systems;
  var terms = DATA.terms;
  var comparisons = DATA.comparisons || [];
  var systemQuizzes = DATA.systemQuizzes || [];

  var termById = {};
  terms.forEach(function (t) { termById[t.id] = t; });
  var systemById = {};
  systems.forEach(function (s) { systemById[s.id] = s; });

  // ---------- helpers ----------
  function h(tag, props) {
    var el = document.createElement(tag);
    var k;
    props = props || {};
    for (k in props) {
      if (!Object.prototype.hasOwnProperty.call(props, k)) continue;
      var v = props[k];
      if (v === false || v === null || v === undefined) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') Object.assign(el.style, v);
      else if (k.indexOf('on') === 0) el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (x) { append(el, x); }); return; }
    if (typeof kid === 'string' || typeof kid === 'number') el.appendChild(document.createTextNode(String(kid)));
    else el.appendChild(kid);
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function termName(id) { return termById[id] ? termById[id].term : id; }
  function badge(systemId) {
    var s = systemById[systemId];
    if (!s) return null;
    return h('span', { class: 'badge', style: { background: s.color }, title: s.name }, s.shortName);
  }

  // ---------- progress storage ----------
  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === 'object' ? obj : {};
    } catch (e) { return {}; }
  }
  // Per-term change timestamps, only used so cloud sync can resolve Know it / Shaky conflicts.
  var PAT_KEY = 'aip-c01-reviewer-progress-at';
  var applyingRemote = false;
  function loadJSON(key) {
    try {
      var raw = localStorage.getItem(key);
      var o = raw ? JSON.parse(raw) : {};
      return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
    } catch (e) { return {}; }
  }
  function copyObj(o) {
    var c = {};
    Object.keys(o).forEach(function (k) { c[k] = o[k]; });
    return c;
  }
  function saveProgress() {
    if (!applyingRemote) {
      var now = Date.now();
      var ids = {};
      Object.keys(progress).concat(Object.keys(progressSnap)).forEach(function (id) { ids[id] = true; });
      Object.keys(ids).forEach(function (id) { if (progress[id] !== progressSnap[id]) progressAt[id] = now; });
    }
    progressSnap = copyObj(progress);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(progress));
      localStorage.setItem(PAT_KEY, JSON.stringify(progressAt));
    } catch (e) { /* ignore */ }
    if (!applyingRemote) schedulePush();
  }
  var progress = loadProgress();
  var progressAt = loadJSON(PAT_KEY);
  var progressSnap = copyObj(progress);

  // ---------- mistake log storage ----------
  var MISS_KEY = 'aip-c01-reviewer-mistakes';
  var MAX_EVENTS = 500;
  var MODE_NAMES = { flash: 'Flashcards', mcdef: 'MC: Definition', mctool: 'MC: Match the Tool', map: 'Tool \u2192 System', compare: 'Compare quiz', sysquiz: 'System quiz' };
  var cmpById = {};
  comparisons.forEach(function (c) { cmpById[c.id] = c; });
  var sqById = {};
  systemQuizzes.forEach(function (q) { sqById[q.id] = q; });

  function emptyMistakes() { return { byItem: {}, events: [] }; }
  function normalizeMistakes(obj) {
    var out = emptyMistakes();
    if (!obj || typeof obj !== 'object') return out;
    if (obj.byItem && typeof obj.byItem === 'object') out.byItem = obj.byItem;
    if (Array.isArray(obj.events)) out.events = obj.events.slice(-MAX_EVENTS);
    return out;
  }
  function loadMistakes() {
    try {
      var raw = localStorage.getItem(MISS_KEY);
      return normalizeMistakes(raw ? JSON.parse(raw) : null);
    } catch (e) { return emptyMistakes(); }
  }
  function saveMistakes() {
    if (mistakes.events.length > MAX_EVENTS) mistakes.events = mistakes.events.slice(-MAX_EVENTS);
    try { localStorage.setItem(MISS_KEY, JSON.stringify(mistakes)); } catch (e) { /* ignore */ }
    if (!applyingRemote) schedulePush();
  }
  var mistakes = loadMistakes();

  function shorten(text, n) {
    text = String(text || '');
    return text.length > n ? text.slice(0, n - 1) + '\u2026' : text;
  }
  function itemInfo(kind, id) {
    if (kind === 'term' && termById[id]) return { label: termById[id].term, system: termById[id].systemId };
    if (kind === 'comparison' && cmpById[id]) {
      var c = cmpById[id];
      var lt = termById[c.leftTerm];
      return { label: c.title, system: lt ? lt.systemId : '' };
    }
    if (kind === 'sysquiz' && sqById[id]) return { label: sqById[id].prompt, system: sqById[id].systemId || '' };
    return { label: id, system: '' };
  }
  function logResult(kind, id, mode, correct, picked, expected) {
    var info = itemInfo(kind, id);
    var rec = mistakes.byItem[id];
    if (!rec || typeof rec !== 'object') {
      rec = mistakes.byItem[id] = { kind: kind, label: info.label, system: info.system, misses: 0, hits: 0, lastMissed: null,
        modes: { flash: 0, mcdef: 0, mctool: 0, map: 0, compare: 0, sysquiz: 0 } };
    }
    rec.kind = kind;
    rec.label = info.label;
    rec.system = info.system;
    if (!rec.modes) rec.modes = {};
    var ts = new Date().toISOString();
    if (correct) {
      rec.hits = (rec.hits || 0) + 1;
    } else {
      rec.misses = (rec.misses || 0) + 1;
      rec.lastMissed = ts;
      rec.modes[mode] = (rec.modes[mode] || 0) + 1;
    }
    var ev = { ts: ts, id: id, kind: kind, label: info.label, mode: mode, correct: !!correct };
    if (picked !== undefined && picked !== null) ev.picked = picked;
    if (expected !== undefined && expected !== null) ev.expected = expected;
    mistakes.events.push(ev);
    if (state.mode === 'qa') qaProgress(kind, id, correct);
    saveMistakes();
  }
  function trailingCorrect(id) {
    var n = 0;
    for (var i = mistakes.events.length - 1; i >= 0; i--) {
      var ev = mistakes.events[i];
      if (!ev || ev.id !== id) continue;
      if (ev.correct) n++; else break;
    }
    return n;
  }
  // Endless Q&A: a wrong answer marks the term Shaky; 2+ answers right in a row mark it Know it.
  function qaProgress(kind, id, correct) {
    if (kind !== 'term') return;
    var want = correct ? (trailingCorrect(id) >= 2 ? 'know' : progress[id]) : 'shaky';
    if (want && want !== progress[id]) { progress[id] = want; saveProgress(); }
  }
  function missCount(id) {
    var r = mistakes.byItem[id];
    return r && r.misses ? r.misses : 0;
  }
  function byMissRank(a, b) {
    var ra = mistakes.byItem[a] || {}, rb = mistakes.byItem[b] || {};
    var d = (rb.misses || 0) - (ra.misses || 0);
    if (d) return d;
    var la = ra.lastMissed || '', lb = rb.lastMissed || '';
    return la < lb ? 1 : la > lb ? -1 : 0;
  }
  function missedIds() {
    return Object.keys(mistakes.byItem).filter(function (id) { return missCount(id) > 0; }).sort(byMissRank);
  }
  function accuracy(rec) {
    var n = (rec.misses || 0) + (rec.hits || 0);
    return n ? Math.round(100 * (rec.hits || 0) / n) : 0;
  }
  function systemLabel(sys) {
    if (!sys) return 'Other';
    return systemById[sys] ? systemById[sys].name : sys;
  }
  function fmtTime(ts) {
    if (!ts) return '-';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return ts;
    return d.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  function missBadge(id) {
    var n = missCount(id);
    return n ? h('span', { class: 'chip miss', title: 'Logged misses' }, 'Missed ' + n + '\u00d7') : null;
  }

  // ---------- state ----------
  var state = {
    mode: 'qa',
    qa: { last: null, n: 0 },
    mapSub: 'tool',
    compareQuiz: false,
    filter: { system: 'all', mock: false, shaky: false, missed: false },
    mist: { box: null, showRecent: false },
    shuffle: true,
    streak: 0,
    correct: 0,
    total: 0,
    q: {},      // per-mode queues
    cur: {},    // per-mode current question
    toolAlt: 0,
    flash: { deck: [], idx: 0, flipped: false, hint: false }
  };

  var MODES = [
    { id: 'qa', label: 'Endless Q&A', desc: 'Mixed questions forever, weighted toward what you miss.' },
    { id: 'home', label: 'Home' },
    { id: 'flash', label: 'Flashcards', desc: 'Flip cards, mark Know it or Shaky.' },
    { id: 'mcdef', label: 'MC: Definition', desc: 'See a term, pick the right definition.' },
    { id: 'mctool', label: 'MC: Match the Tool', desc: 'See a definition or exam trigger, pick the term.' },
    { id: 'map', label: 'Where Does It Belong?', desc: 'Pick the system for a tool, or pick all tools of a system.' },
    { id: 'compare', label: 'Compare (X vs Y)', desc: 'Side-by-side lookalike terms, with a quiz.' },
    { id: 'mistakes', label: 'Mistakes', desc: 'Every term you keep missing, ranked. Drill them, copy the log, back up and sync.' }
  ];

  function filterApplies() {
    return state.mode === 'flash' || state.mode === 'mcdef' || state.mode === 'mctool';
  }
  function getPool() {
    var f = state.filter;
    var pool = terms.filter(function (t) {
      if (f.system !== 'all' && t.systemId !== f.system) return false;
      if (f.mock && !t.inMock) return false;
      if (f.shaky && progress[t.id] !== 'shaky') return false;
      if (f.missed && !missCount(t.id)) return false;
      return true;
    });
    if (f.missed) pool.sort(function (a, b) { return byMissRank(a.id, b.id); });
    return pool;
  }
  function missedOrder() { return state.filter.missed; }

  // Take the next item from a per-mode queue; never the same id twice in a row.
  function nextItem(key, items, idOf) {
    if (!items.length) return null;
    var s = state.q[key];
    if (!s) { s = state.q[key] = { queue: [], last: null }; }
    if (!s.queue.length) {
      var ordered = (key === 'mcdef' || key === 'mctool') && missedOrder();
      var arr = (state.shuffle && !ordered) ? shuffle(items) : items.slice();
      if (arr.length > 1 && idOf(arr[0]) === s.last) {
        var j = (state.shuffle && !ordered) ? 1 + Math.floor(Math.random() * (arr.length - 1)) : arr.length - 1;
        var tmp = arr[0]; arr[0] = arr[j]; arr[j] = tmp;
      }
      s.queue = arr;
    }
    var it = s.queue.shift();
    s.last = idOf(it);
    return it;
  }
  function resetQueues() {
    Object.keys(state.q).forEach(function (k) { state.q[k].queue = []; });
    state.cur = {};
  }

  function recordAnswer(ok) {
    state.total++;
    if (ok) { state.correct++; state.streak++; } else { state.streak = 0; }
  }

  // ---------- distractors ----------
  function pickDistractors(term, textOf, n) {
    var seen = {};
    seen[textOf(term)] = true;
    var out = [];
    function take(list) {
      shuffle(list).forEach(function (c) {
        if (out.length >= n || !c || c.id === term.id) return;
        var tx = textOf(c);
        if (seen[tx]) return;
        seen[tx] = true;
        out.push(c);
      });
    }
    take((term.confusedWith || []).map(function (c) { return termById[c.termId]; }).filter(Boolean));
    take(terms.filter(function (t) { return t.systemId === term.systemId; }));
    take(terms);
    return out;
  }
  function buildChoices(term, textOf) {
    var list = [{ text: textOf(term), correct: true }];
    pickDistractors(term, textOf, 3).forEach(function (d) { list.push({ text: textOf(d), correct: false }); });
    return shuffle(list);
  }

  // ---------- top-level render ----------
  var elTabs = document.getElementById('tabs');
  var elProgress = document.getElementById('progress');
  var elFilters = document.getElementById('filters');
  var elView = document.getElementById('view');
  var elFooter = document.getElementById('footer');

  function render() {
    renderSyncPill();
    renderTabs();
    renderProgress();
    renderFilters();
    renderView();
    renderFooter();
  }

  function setMode(m) {
    state.mode = m;
    state.cur = {};
    if (m === 'flash') buildDeck();
    render();
    window.scrollTo(0, 0);
  }

  function renderTabs() {
    clear(elTabs);
    MODES.forEach(function (m) {
      elTabs.appendChild(h('button', {
        class: state.mode === m.id ? 'active' : '',
        onclick: function (e) { e.currentTarget.blur(); setMode(m.id); }
      }, m.id === 'mistakes' ? 'Mistakes (' + missedIds().length + ')' : m.label));
    });
  }

  function renderProgress() {
    var pool = filterApplies() ? getPool() : terms;
    var mastered = pool.filter(function (t) { return progress[t.id] === 'know'; }).length;
    clear(elProgress);
    elProgress.appendChild(h('span', { class: 'stat' }, 'Mastered ', h('b', {}, mastered + ' / ' + pool.length)));
    elProgress.appendChild(h('span', { class: 'stat' }, 'Streak ', h('b', {}, state.streak)));
    elProgress.appendChild(h('span', { class: 'stat' }, 'Quiz score ', h('b', {}, state.correct + ' / ' + state.total)));
  }

  function renderFilters() {
    clear(elFilters);
    if (state.mode === 'home' || state.mode === 'qa') return;
    if (filterApplies()) {
      var sel = h('select', {
        id: 'f-system',
        onchange: function (e) { state.filter.system = e.target.value; e.target.blur(); onFilterChange(); }
      }, h('option', { value: 'all' }, 'All'),
        systems.map(function (s) { return h('option', { value: s.id }, s.name); }));
      sel.value = state.filter.system;
      elFilters.appendChild(h('label', {}, 'System ', sel));
      elFilters.appendChild(h('label', {},
        h('input', { type: 'checkbox', checked: state.filter.mock, onchange: function (e) { state.filter.mock = e.target.checked; e.target.blur(); onFilterChange(); } }),
        'In My Mock Only'));
      elFilters.appendChild(h('label', {},
        h('input', { type: 'checkbox', checked: state.filter.shaky, onchange: function (e) { state.filter.shaky = e.target.checked; e.target.blur(); onFilterChange(); } }),
        'Shaky Only'));
      elFilters.appendChild(h('label', { class: state.filter.missed ? 'on-miss' : '' },
        h('input', { type: 'checkbox', checked: state.filter.missed, onchange: function (e) { state.filter.missed = e.target.checked; e.target.blur(); onFilterChange(); } }),
        'Missed Only (most missed first)'));
    }
    if (state.mode !== 'mistakes' && !(state.mode === 'compare' && !state.compareQuiz)) {
      elFilters.appendChild(h('label', {},
        h('input', { type: 'checkbox', checked: state.shuffle, onchange: function (e) { state.shuffle = e.target.checked; e.target.blur(); onFilterChange(); } }),
        'Shuffle'));
    }
  }
  function onFilterChange() {
    resetQueues();
    if (state.mode === 'flash') buildDeck();
    render();
  }

  function renderFooter() {
    clear(elFooter);
    elFooter.appendChild(h('div', { class: 'legend' },
      h('span', {}, h('kbd', {}, 'Space'), ' flip'),
      h('span', {}, h('kbd', {}, '1'), '-', h('kbd', {}, '4'), ' answer'),
      h('span', {}, h('kbd', {}, '\u2192'), ' next'),
      h('span', {}, h('kbd', {}, '\u2190'), ' previous'),
      h('span', {}, h('kbd', {}, 'Enter'), ' next / submit')));
    elFooter.appendChild(h('button', {
      class: 'danger',
      onclick: function (e) {
        e.currentTarget.blur();
        if (window.confirm('Reset all saved progress (Know it / Shaky)?')) {
          try { localStorage.removeItem(STORE_KEY); } catch (err) { /* ignore */ }
          progress = {};
          saveProgress();
          state.streak = 0;
          resetQueues();
          if (state.mode === 'flash') buildDeck();
          render();
        }
      }
    }, 'Reset progress'));
  }

  function renderView() {
    clear(elView);
    switch (state.mode) {
      case 'qa': return viewQa();
      case 'home': return viewHome();
      case 'flash': return viewFlash();
      case 'mcdef': return viewChoice('mcdef', makeMcDef, 'Select the definition');
      case 'mctool': return viewChoice('mctool', makeMcTool, 'Match the tool');
      case 'map': return viewMap();
      case 'compare': return viewCompare();
      case 'mistakes': return viewMistakes();
    }
  }

  function emptyMsg(text) { return h('div', { class: 'empty' }, text); }

  // ---------- home ----------
  function viewHome() {
    elView.appendChild(h('div', { class: 'home' },
      h('h2', {}, 'Pick a mode'),
      h('p', {}, terms.length + ' terms across ' + systems.length + ' systems. Everything runs offline in this page.'),
      h('div', { class: 'home-grid' },
        MODES.filter(function (m) { return m.id !== 'home'; }).map(function (m) {
          return h('button', { onclick: function () { setMode(m.id); } }, h('strong', {}, m.label), h('span', {}, m.desc));
        }))));
  }

  // ---------- flashcards ----------
  function buildDeck() {
    var pool = getPool();
    state.flash.deck = (state.shuffle && !missedOrder()) ? shuffle(pool) : pool.slice();
    state.flash.idx = 0;
    state.flash.flipped = false;
    state.flash.hint = false;
  }
  function flashCurrent() { return state.flash.deck[state.flash.idx]; }
  function flashGo(delta) {
    var f = state.flash;
    var n = f.deck.length;
    if (!n) return;
    var prevId = f.deck[f.idx].id;
    var next = f.idx + delta;
    if (next >= n) {
      next = 0;
      if (state.shuffle && !missedOrder() && n > 1) {
        f.deck = shuffle(f.deck);
        if (f.deck[0].id === prevId) { var t = f.deck[0]; f.deck[0] = f.deck[1]; f.deck[1] = t; }
      }
    } else if (next < 0) {
      next = n - 1;
    }
    f.idx = next;
    f.flipped = false;
    f.hint = false;
    render();
  }
  function flashFlip() {
    if (!state.flash.deck.length) return;
    state.flash.flipped = !state.flash.flipped;
    renderView();
  }
  function flashMark(kind) {
    var t = flashCurrent();
    if (!t) return;
    progress[t.id] = kind;
    saveProgress();
    logResult('term', t.id, 'flash', kind === 'know', kind === 'know' ? 'Know it' : 'Shaky', null);
    if (kind === 'know') state.streak++; else state.streak = 0;
    flashGo(1);
  }

  function viewFlash() {
    var f = state.flash;
    if (!f.deck.length) {
      elView.appendChild(emptyMsg(state.filter.missed ? 'No missed terms match the current filter. Nice work!' : 'No terms match the current filter.'));
      return;
    }
    var t = flashCurrent();
    var mark = progress[t.id];
    var chip = mark ? h('span', { class: 'chip ' + mark }, mark === 'know' ? 'Know it' : 'Shaky') : null;
    var card;
    if (!f.flipped) {
      card = h('div', { class: 'flashcard', tabindex: '0', role: 'button', 'aria-label': 'Flashcard front, click to flip', onclick: flashFlip },
        h('div', { class: 'row' }, badge(t.systemId), chip, missBadge(t.id)),
        h('div', { class: 'term' }, t.term),
        h('div', {}, h('button', {
          onclick: function (e) { e.stopPropagation(); f.hint = !f.hint; renderView(); }
        }, f.hint ? 'Hide hint' : 'Hint')),
        f.hint ? h('div', { class: 'hint' }, 'Hint: ' + ((t.tags && t.tags[0]) || 'no tag')) : null,
        h('div', { class: 'tap' }, 'Tap, click or press Space to flip'));
    } else {
      var conf = t.confusedWith || [];
      card = h('div', { class: 'flashcard', tabindex: '0', role: 'button', 'aria-label': 'Flashcard back, click to flip', onclick: flashFlip },
        h('div', { class: 'row' }, badge(t.systemId), h('span', {}, t.systemName), chip, missBadge(t.id)),
        h('div', { class: 'def' }, t.shortDef),
        h('h4', {}, 'How it works'), h('p', {}, t.howItWorks),
        h('h4', {}, 'Exam trigger'), h('p', {}, t.examTrigger),
        conf.length ? h('h4', {}, 'Confused with') : null,
        conf.length ? h('ul', {}, conf.map(function (c) {
          return h('li', {}, h('b', {}, 'vs ' + (c.term || termName(c.termId)) + ': '), c.difference);
        })) : null);
    }
    elView.appendChild(card);
    elView.appendChild(h('div', { class: 'actions' },
      h('button', { onclick: function () { flashGo(-1); } }, '\u2190 Prev'),
      h('button', { class: 'btn-know', onclick: function () { flashMark('know'); } }, 'Know it'),
      h('button', { class: 'btn-shaky', onclick: function () { flashMark('shaky'); } }, 'Shaky'),
      h('button', { onclick: function () { flashGo(1); } }, 'Next \u2192'),
      h('span', { class: 'spacer' }),
      h('span', { class: 'counter' }, (f.idx + 1) + ' / ' + f.deck.length)));
  }

  // ---------- multiple choice (definition / tool / system / compare) ----------
  function curKey() {
    if (state.mode === 'mcdef') return 'mcdef';
    if (state.mode === 'mctool') return 'mctool';
    if (state.mode === 'map') return state.mapSub === 'tool' ? 'mapA' : 'mapB';
    if (state.mode === 'compare') return 'cmp';
    return null;
  }

  function makeMcDef() {
    var t = nextItem('mcdef', getPool(), function (x) { return x.id; });
    if (!t) return null;
    return { term: t, choices: buildChoices(t, function (x) { return x.shortDef; }), picked: null };
  }
  function makeMcTool() {
    var t = nextItem('mctool', getPool(), function (x) { return x.id; });
    if (!t) return null;
    var kind = (state.toolAlt++ % 2 === 0) ? 'shortDef' : 'examTrigger';
    return { term: t, kind: kind, choices: buildChoices(t, function (x) { return x.term; }), picked: null };
  }
  function makeMapA() {
    var t = nextItem('mapA', terms, function (x) { return x.id; });
    if (!t) return null;
    return {
      term: t,
      choices: systems.map(function (s) { return { text: s.name, systemId: s.id, correct: s.id === t.systemId }; }),
      picked: null
    };
  }
  function makeCmp() {
    var c = nextItem('cmp', comparisons, function (x) { return x.id; });
    if (!c) return null;
    return {
      cmp: c,
      choices: [
        { text: termName(c.leftTerm), correct: c.correctSide === 'left' },
        { text: termName(c.rightTerm), correct: c.correctSide === 'right' }
      ],
      picked: null
    };
  }

  function answerChoice(key, i) {
    var q = state.cur[key];
    if (!q || q.picked !== null && q.picked !== undefined) return;
    if (!q.choices[i]) return;
    q.picked = i;
    recordAnswer(q.choices[i].correct);
    logChoice(key === 'qa' ? q.type : key, q, i);
    render();
  }
  function logChoice(type, q, i) {
    var ok = !!q.choices[i].correct;
    var exp = null;
    q.choices.forEach(function (c) { if (c.correct) exp = c.text; });
    var picked = q.choices[i].text;
    if (type === 'mcdef' || type === 'mctool') logResult('term', q.term.id, type, ok, picked, exp);
    else if (type === 'mapA') logResult('term', q.term.id, 'map', ok, picked, exp);
    else if (type === 'cmp') logResult('comparison', q.cmp.id, 'compare', ok, picked, exp);
  }
  function nextQuestion() {
    var key = curKey();
    if (!key) return;
    delete state.cur[key];
    render();
  }

  function choiceList(key, q) {
    var answered = q.picked !== null && q.picked !== undefined;
    return h('div', { class: 'choices' }, q.choices.map(function (c, i) {
      var cls = 'choice';
      if (answered) {
        if (c.correct) cls += ' correct';
        else if (i === q.picked) cls += ' wrong';
        else cls += ' dim';
      }
      return h('button', { class: cls, disabled: answered, onclick: function () { answerChoice(key, i); } },
        h('span', { class: 'num' }, i + 1), h('span', {}, c.text));
    }));
  }
  function verdict(q) {
    var ok = q.choices[q.picked].correct;
    return h('div', { class: 'verdict ' + (ok ? 'good' : 'bad') }, ok ? 'Correct' : 'Wrong');
  }
  function nextBtn() {
    return h('div', { class: 'actions' }, h('button', { class: 'btn-primary', onclick: nextQuestion }, 'Next \u2192'));
  }
  function fbField(label, text) {
    return h('p', {}, h('span', { class: 'label' }, label), h('br'), text);
  }

  function viewChoice(key, maker, title) {
    var q = state.cur[key];
    if (!q) q = state.cur[key] = maker();
    if (!q) { elView.appendChild(emptyMsg(state.filter.missed ? 'No missed terms match the current filter. Nice work!' : 'No terms match the current filter.')); return; }
    var answered = q.picked !== null && q.picked !== undefined;
    var t = q.term;
    var prompt, label;
    if (key === 'mcdef') {
      label = title;
      prompt = h('div', { class: 'q-prompt' }, t.term);
    } else {
      label = title + ' (' + (q.kind === 'shortDef' ? 'definition' : 'exam trigger') + ')';
      prompt = h('div', { class: 'q-prompt' }, q.kind === 'shortDef' ? t.shortDef : t.examTrigger);
    }
    var card = h('div', { class: 'card' },
      h('div', { class: 'q-label' }, label),
      prompt,
      choiceList(key, q));
    if (answered) {
      card.appendChild(h('div', { class: 'feedback' },
        verdict(q),
        h('p', {}, badge(t.systemId), ' ', h('b', {}, t.term), ' ', missBadge(t.id)),
        fbField('Definition', t.shortDef),
        fbField('Exam trigger', t.examTrigger)));
      card.appendChild(nextBtn());
    }
    elView.appendChild(card);
  }

  // ---------- where does it belong ----------
  function viewMap() {
    elView.appendChild(h('div', { class: 'subtabs' },
      h('button', { class: state.mapSub === 'tool' ? 'active' : '', onclick: function (e) { e.currentTarget.blur(); state.mapSub = 'tool'; render(); } }, 'Tool \u2192 System'),
      h('button', { class: state.mapSub === 'system' ? 'active' : '', onclick: function (e) { e.currentTarget.blur(); state.mapSub = 'system'; render(); } }, 'System \u2192 Tools')));
    if (state.mapSub === 'tool') viewMapA(); else viewMapB();
  }

  function viewMapA() {
    var q = state.cur.mapA;
    if (!q) q = state.cur.mapA = makeMapA();
    if (!q) { elView.appendChild(emptyMsg('No terms available.')); return; }
    var t = q.term;
    var answered = q.picked !== null && q.picked !== undefined;
    var card = h('div', { class: 'card' },
      h('div', { class: 'q-label' }, 'Which system does this tool belong to?'),
      h('div', { class: 'q-prompt' }, t.term),
      choiceList('mapA', q));
    if (answered) {
      var sys = systemById[t.systemId];
      card.appendChild(h('div', { class: 'feedback' },
        verdict(q),
        h('p', {}, h('b', {}, t.term), ' belongs to ', badge(t.systemId), ' ', sys ? sys.name : t.systemName),
        fbField('Definition', t.shortDef),
        sys ? fbField('System', sys.summary) : null));
      card.appendChild(nextBtn());
    }
    elView.appendChild(card);
  }

  function makeMapB() {
    var quiz = nextItem('mapB', systemQuizzes, function (x) { return x.id; });
    if (!quiz) return null;
    return {
      quiz: quiz,
      ids: shuffle(quiz.correctTerms.concat(quiz.distractorTerms)),
      checked: {},
      submitted: false,
      ok: null
    };
  }
  function toggleB(id) {
    var q = state.cur.mapB;
    if (!q || q.submitted) return;
    q.checked[id] = !q.checked[id];
    renderView();
  }
  function submitB() {
    var q = state.cur.mapB;
    if (!q || q.submitted) return;
    var correctSet = {};
    q.quiz.correctTerms.forEach(function (id) { correctSet[id] = true; });
    q.ok = q.ids.every(function (id) { return !!q.checked[id] === !!correctSet[id]; });
    q.submitted = true;
    recordAnswer(q.ok);
    var pickedNames = q.ids.filter(function (id) { return q.checked[id]; }).map(termName);
    var missedNames = q.quiz.correctTerms.filter(function (id) { return !q.checked[id]; }).map(termName);
    var extraNames = q.ids.filter(function (id) { return q.checked[id] && !correctSet[id]; }).map(termName);
    var pickedText = (pickedNames.length ? pickedNames.join(', ') : '(none)');
    if (!q.ok) pickedText += ' | left out: ' + (missedNames.join(', ') || 'none') + ' | wrongly picked: ' + (extraNames.join(', ') || 'none');
    logResult('sysquiz', q.quiz.id, 'sysquiz', q.ok, pickedText, q.quiz.correctTerms.map(termName).join(', '));
    render();
  }

  function viewMapB() {
    var q = state.cur.mapB;
    if (!q) q = state.cur.mapB = makeMapB();
    if (!q) { elView.appendChild(emptyMsg('No system quizzes available.')); return; }
    var correctSet = {};
    q.quiz.correctTerms.forEach(function (id) { correctSet[id] = true; });
    var items = q.ids.map(function (id, i) {
      var cls = 'check-item';
      var tag = null;
      if (q.submitted) {
        var isC = !!correctSet[id], isK = !!q.checked[id];
        if (isC && isK) { cls += ' ok'; tag = 'Correct'; }
        else if (isC && !isK) { cls += ' missed'; tag = 'Missed'; }
        else if (!isC && isK) { cls += ' extra'; tag = 'Wrongly picked'; }
        else { tag = 'Correctly left out'; }
      }
      return h('label', { class: cls },
        h('input', { type: 'checkbox', checked: !!q.checked[id], disabled: q.submitted, onchange: function () { toggleB(id); } }),
        h('span', { class: 'num' }, i + 1),
        h('span', {}, termName(id)),
        tag ? h('span', { class: 'tag' }, tag) : null);
    });
    var card = h('div', { class: 'card' },
      h('div', { class: 'q-label' }, 'Select all that apply'),
      h('div', { class: 'q-prompt' }, q.quiz.prompt),
      h('div', { class: 'choices' }, items));
    if (!q.submitted) {
      card.appendChild(h('div', { class: 'actions' }, h('button', { class: 'btn-primary', onclick: submitB }, 'Submit')));
    } else {
      card.appendChild(h('div', { class: 'feedback' },
        h('div', { class: 'verdict ' + (q.ok ? 'good' : 'bad') }, q.ok ? 'Correct' : 'Not quite'),
        fbField('Explanation', q.quiz.explanation)));
      card.appendChild(nextBtn());
    }
    elView.appendChild(card);
  }

  // ---------- compare ----------
  function compareCard(c) {
    return h('div', { class: 'compare' },
      h('h3', {}, c.title),
      h('div', { class: 'cols' },
        h('div', { class: 'col' },
          h('h4', {}, termName(c.leftTerm)),
          h('p', {}, c.leftSummary),
          h('p', { class: 'when' }, h('b', {}, 'Pick left when: '), c.whenLeft)),
        h('div', { class: 'col' },
          h('h4', {}, termName(c.rightTerm)),
          h('p', {}, c.rightSummary),
          h('p', { class: 'when' }, h('b', {}, 'Pick right when: '), c.whenRight))),
      h('div', { class: 'keydiff' }, h('b', {}, 'Key difference: '), c.keyDifference));
  }

  function viewCompare() {
    elView.appendChild(h('div', { class: 'subtabs' },
      h('button', { class: state.compareQuiz ? 'active' : '', onclick: function (e) {
        e.currentTarget.blur();
        state.compareQuiz = !state.compareQuiz;
        state.cur = {};
        render();
      } }, state.compareQuiz ? 'Quiz me: ON' : 'Quiz me: OFF')));
    if (!comparisons.length) { elView.appendChild(emptyMsg('No comparisons available.')); return; }
    if (!state.compareQuiz) {
      elView.appendChild(h('div', { class: 'compare-list' }, comparisons.map(compareCard)));
      return;
    }
    var q = state.cur.cmp;
    if (!q) q = state.cur.cmp = makeCmp();
    var answered = q.picked !== null && q.picked !== undefined;
    var card = h('div', { class: 'card' },
      h('div', { class: 'q-label' }, 'Which one?'),
      h('div', { class: 'q-prompt' }, q.cmp.quizPrompt),
      choiceList('cmp', q));
    if (answered) {
      card.appendChild(h('div', { class: 'feedback' }, verdict(q)));
      card.appendChild(h('div', { class: 'compare-list', style: { marginTop: '14px' } }, compareCard(q.cmp)));
      card.appendChild(nextBtn());
    }
    elView.appendChild(card);
  }

  // ---------- mistakes ----------
  function weakestSystem(ids) {
    var tally = {};
    ids.forEach(function (id) {
      var r = mistakes.byItem[id];
      var key = r.system || '';
      tally[key] = (tally[key] || 0) + (r.misses || 0);
    });
    var best = null;
    Object.keys(tally).forEach(function (k) { if (best === null || tally[k] > tally[best]) best = k; });
    return best === null ? null : { system: best, misses: tally[best] };
  }
  function kindLabel(kind) {
    return kind === 'comparison' ? 'Comparison' : kind === 'sysquiz' ? 'System quiz' : 'Term';
  }
  function modesMissed(rec) {
    var m = rec.modes || {};
    return Object.keys(m).filter(function (k) { return m[k] > 0; }).map(function (k) {
      return (MODE_NAMES[k] || k) + ' ' + m[k];
    }).join(', ');
  }
  function recentWrong(id, n) {
    var out = [];
    for (var i = mistakes.events.length - 1; i >= 0 && out.length < n; i--) {
      var ev = mistakes.events[i];
      if (ev && !ev.correct && ev.id === id && ev.mode !== 'flash') out.push(ev);
    }
    return out;
  }
  function mdCell(text) { return String(text === undefined || text === null ? '' : text).replace(/\|/g, '\\|').replace(/\s+/g, ' '); }

  function buildMistakeMarkdown() {
    var ids = missedIds();
    var total = 0;
    ids.forEach(function (id) { total += mistakes.byItem[id].misses || 0; });
    var weak = weakestSystem(ids);
    var lines = [];
    lines.push('# AIP-C01 Mistake Log');
    lines.push('Exported ' + new Date().toLocaleString() + ' from the AIP-C01 Term Reviewer.');
    lines.push('');
    lines.push('- Missed items: ' + ids.length);
    lines.push('- Total misses logged: ' + total);
    if (weak) lines.push('- Weakest system: ' + systemLabel(weak.system) + ' (' + weak.misses + ' misses)');
    lines.push('');
    if (!ids.length) { lines.push('No misses logged yet.'); return lines.join('\n'); }
    lines.push('| # | Item | Type | System | Missed | Hit | Accuracy | Modes missed | Last missed |');
    lines.push('|---|---|---|---|---|---|---|---|---|');
    ids.forEach(function (id, i) {
      var r = mistakes.byItem[id];
      lines.push('| ' + (i + 1) + ' | ' + mdCell(r.label) + ' | ' + kindLabel(r.kind) + ' | ' + mdCell(systemLabel(r.system)) + ' | ' +
        (r.misses || 0) + ' | ' + (r.hits || 0) + ' | ' + accuracy(r) + '% | ' + mdCell(modesMissed(r)) + ' | ' + mdCell(fmtTime(r.lastMissed)) + ' |');
    });
    var withPicks = ids.filter(function (id) { return recentWrong(id, 1).length; });
    if (withPicks.length) {
      lines.push('');
      lines.push('## Recent wrong picks per item');
      withPicks.forEach(function (id) {
        var r = mistakes.byItem[id];
        lines.push('- **' + r.label + '** (missed ' + r.misses + '\u00d7)');
        recentWrong(id, 3).forEach(function (ev) {
          lines.push('  - ' + (MODE_NAMES[ev.mode] || ev.mode) + ', ' + fmtTime(ev.ts) + ': picked "' + shorten(ev.picked, 160) + '"; correct "' + shorten(ev.expected, 160) + '"');
        });
      });
    }
    return lines.join('\n');
  }

  function buildBackup() {
    return JSON.stringify({ app: 'aip-c01-reviewer', version: 1, exportedAt: new Date().toISOString(), progress: progress, mistakes: mistakes });
  }
  function importBackup(text) {
    var obj;
    try { obj = JSON.parse(String(text || '').trim()); } catch (e) { return 'That is not valid backup JSON.'; }
    if (!obj || typeof obj !== 'object' || (!obj.progress && !obj.mistakes)) return 'No progress or mistakes found in that backup.';
    var p = obj.progress && typeof obj.progress === 'object' ? obj.progress : {};
    Object.keys(p).forEach(function (id) { if (p[id] === 'know' || p[id] === 'shaky') progress[id] = p[id]; });
    saveProgress();
    mergeMistakes(normalizeMistakes(obj.mistakes));
    resetQueues();
    return null;
  }
  function mergeMistakes(inc) {
    Object.keys(inc.byItem).forEach(function (id) {
      var a = mistakes.byItem[id], b = inc.byItem[id];
      if (!b || typeof b !== 'object') return;
      var wa = a ? (a.misses || 0) + (a.hits || 0) : -1;
      var wb = (b.misses || 0) + (b.hits || 0);
      if (wb > wa || (wb === wa && (b.lastMissed || '') > ((a && a.lastMissed) || ''))) mistakes.byItem[id] = b;
    });
    var seen = {};
    var all = mistakes.events.concat(inc.events).filter(function (ev) {
      if (!ev || !ev.ts) return false;
      var k = ev.ts + '|' + ev.id + '|' + ev.mode + '|' + ev.correct;
      if (seen[k]) return false;
      seen[k] = true;
      return true;
    });
    all.sort(function (x, y) { return x.ts < y.ts ? -1 : x.ts > y.ts ? 1 : 0; });
    mistakes.events = all.slice(-MAX_EVENTS);
    saveMistakes();
  }

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { ta.setSelectionRange(0, text.length); } catch (e) { /* ignore */ }
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }
  function showBox(title, text, kind, note) {
    state.mist.box = { title: title, text: text, kind: kind, note: note || '' };
    renderView();
  }

  function viewMistakes() {
    var ids = missedIds();
    var total = 0;
    ids.forEach(function (id) { total += mistakes.byItem[id].misses || 0; });
    var weak = weakestSystem(ids);
    var missedTermCount = ids.filter(function (id) { return mistakes.byItem[id].kind === 'term' && termById[id]; }).length;

    elView.appendChild(h('div', { class: 'mist-summary' },
      h('div', { class: 'mstat' }, h('b', {}, ids.length), h('span', {}, 'missed items')),
      h('div', { class: 'mstat' }, h('b', {}, total), h('span', {}, 'misses logged')),
      h('div', { class: 'mstat wide' }, h('b', {}, weak ? systemLabel(weak.system) : '-'), h('span', {}, weak ? 'weakest system (' + weak.misses + ' misses)' : 'weakest system'))));

    function drill(mode) {
      return function () {
        state.filter.missed = true;
        state.filter.shaky = false;
        state.filter.system = 'all';
        resetQueues();
        setMode(mode);
      };
    }
    elView.appendChild(h('div', { class: 'actions mist-actions' },
      h('button', { class: 'btn-primary', disabled: !missedTermCount, onclick: drill('flash') }, 'Drill Missed Terms'),
      h('button', { class: 'btn-primary', disabled: !missedTermCount, onclick: drill('mcdef') }, 'Quiz Missed Terms'),
      h('button', { onclick: function () {
        var md = buildMistakeMarkdown();
        copyText(md, function (ok) {
          showBox('Mistake log (Markdown)', md, 'copy', ok ? 'Copied. Paste it into Chief or Study Coach.' : 'Select all and copy the text below.');
        });
      } }, 'Copy Mistake Log'),
      h('button', { onclick: function () {
        var data = buildBackup();
        copyText(data, function (ok) {
          showBox('Backup (progress + mistakes)', data, 'copy', ok ? 'Copied. On your other device open Mistakes, tap Import Backup and paste.' : 'Select all and copy the text below, then paste it into Import Backup on your other device.');
        });
      } }, 'Export Backup'),
      h('button', { onclick: function () { showBox('Import backup', '', 'import', 'Paste a backup from your other device. It merges: Know it / Shaky from the backup win, and each item keeps whichever record has more answers.'); } }, 'Import Backup'),
      h('button', { class: 'danger', disabled: !Object.keys(mistakes.byItem).length && !mistakes.events.length, onclick: function () {
        if (window.confirm('Clear the whole mistake log? Know it / Shaky progress stays.')) {
          mistakes = emptyMistakes();
          saveMistakes();
          state.mist.box = null;
          if (state.filter.missed) resetQueues();
          render();
        }
      } }, 'Clear Mistake Log')));

    var box = state.mist.box;
    if (box) {
      var ta = h('textarea', { class: 'mist-text', rows: box.kind === 'import' ? '6' : '10', readonly: box.kind !== 'import', placeholder: box.kind === 'import' ? 'Paste backup JSON here' : null,
        onfocus: function (e) { if (box.kind !== 'import') e.target.select(); } });
      ta.value = box.text;
      var msg = h('div', { class: 'mist-note' }, box.note);
      var row = h('div', { class: 'actions' });
      if (box.kind === 'import') {
        row.appendChild(h('button', { class: 'btn-primary', onclick: function () {
          var err = importBackup(ta.value);
          if (err) { msg.textContent = err; msg.className = 'mist-note bad'; return; }
          state.mist.box = { title: 'Import backup', text: '', kind: 'done', note: 'Imported and merged. ' + missedIds().length + ' missed items now logged.' };
          if (state.mode === 'flash') buildDeck();
          render();
        } }, 'Import'));
      } else if (box.kind === 'copy') {
        row.appendChild(h('button', { onclick: function () {
          copyText(box.text, function (ok) { msg.textContent = ok ? 'Copied.' : 'Copy blocked. Select the text and copy it manually.'; });
        } }, 'Copy again'));
      }
      row.appendChild(h('button', { onclick: function () { state.mist.box = null; renderView(); } }, 'Close'));
      elView.appendChild(h('div', { class: 'card mist-box' },
        h('div', { class: 'q-label' }, box.title), msg, box.kind === 'done' ? null : ta, row));
    }

    if (!ids.length) {
      elView.appendChild(emptyMsg('No misses logged yet. Wrong answers and Shaky taps in every mode show up here automatically.'));
    } else {
      elView.appendChild(h('div', { class: 'mist-list' }, ids.map(function (id, i) {
        var r = mistakes.byItem[id];
        var isTerm = r.kind === 'term' && termById[id];
        var last = recentWrong(id, 1)[0];
        return h('div', { class: 'mist-row' },
          h('div', { class: 'mist-head' },
            h('span', { class: 'rank' }, '#' + (i + 1)),
            h('span', { class: 'mist-name' }, shorten(r.label, 140)),
            badge(r.system),
            r.kind !== 'term' ? h('span', { class: 'chip' }, kindLabel(r.kind)) : null,
            isTerm && progress[id] ? h('span', { class: 'chip ' + progress[id] }, progress[id] === 'know' ? 'Know it' : 'Shaky') : null),
          h('div', { class: 'mist-stats' },
            h('span', { class: 'chip miss' }, 'Missed ' + (r.misses || 0) + '\u00d7'),
            h('span', { class: 'chip know' }, 'Hit ' + (r.hits || 0) + '\u00d7'),
            h('span', {}, accuracy(r) + '% accuracy'),
            h('span', { class: 'muted' }, 'Last missed ' + fmtTime(r.lastMissed))),
          modesMissed(r) ? h('div', { class: 'muted small' }, 'Missed in: ' + modesMissed(r)) : null,
          last ? h('div', { class: 'small' }, h('span', { class: 'bad-text' }, 'Picked: '), shorten(last.picked, 200), h('br'), h('span', { class: 'good-text' }, 'Correct: '), shorten(last.expected, 200)) : null,
          h('div', { class: 'actions' },
            isTerm ? h('button', { class: 'btn-know', onclick: function () {
              progress[id] = 'know';
              saveProgress();
              delete mistakes.byItem[id];
              saveMistakes();
              resetQueues();
              render();
            } }, 'Mark Known') : null,
            h('button', { onclick: function () {
              if (!window.confirm('Reset misses for "' + shorten(r.label, 60) + '"?')) return;
              delete mistakes.byItem[id];
              saveMistakes();
              resetQueues();
              render();
            } }, 'Reset Misses')));
      })));
    }

    var wrong = [];
    for (var k = mistakes.events.length - 1; k >= 0 && wrong.length < 20; k--) {
      if (mistakes.events[k] && !mistakes.events[k].correct) wrong.push(mistakes.events[k]);
    }
    var det = h('details', { class: 'card mist-recent' },
      h('summary', {}, 'Recent wrong answers (' + wrong.length + ')'),
      wrong.length ? h('ol', {}, wrong.map(function (ev) {
        return h('li', {},
          h('b', {}, shorten(ev.label, 120)), ' ', h('span', { class: 'muted small' }, (MODE_NAMES[ev.mode] || ev.mode) + ', ' + fmtTime(ev.ts)),
          ev.mode !== 'flash' ? h('div', { class: 'small' }, h('span', { class: 'bad-text' }, 'Picked: '), shorten(ev.picked, 200)) : h('div', { class: 'small muted' }, 'Marked Shaky'),
          ev.mode !== 'flash' ? h('div', { class: 'small' }, h('span', { class: 'good-text' }, 'Correct: '), shorten(ev.expected, 200)) : null);
      })) : h('p', { class: 'muted' }, 'Nothing yet.'));
    if (state.mist.showRecent) det.setAttribute('open', '');
    det.addEventListener('toggle', function () { state.mist.showRecent = det.open; });
    elView.appendChild(det);
  }


  // ---------- endless Q&A ----------
  var qaUnitList = null;
  function qaUnits() {
    if (qaUnitList) return qaUnitList;
    qaUnitList = [];
    terms.forEach(function (t) { qaUnitList.push({ kind: 'term', id: t.id }); });
    comparisons.forEach(function (c) { qaUnitList.push({ kind: 'comparison', id: c.id }); });
    systemQuizzes.forEach(function (s) { qaUnitList.push({ kind: 'sysquiz', id: s.id }); });
    return qaUnitList;
  }
  // Shaky or missed (and not yet answered right twice in a row) items weigh 3x; 3+ misses weigh 4x.
  function qaWeight(kind, id) {
    var misses = missCount(id);
    var mastered = kind === 'term' && progress[id] === 'know';
    var flagged = (kind === 'term' && progress[id] === 'shaky') || (misses > 0 && !mastered && trailingCorrect(id) < 2);
    return flagged ? (misses >= 3 ? 4 : 3) : 1;
  }
  function makeQa() {
    var units = qaUnits();
    if (!units.length) return null;
    var last = state.qa.last;
    var weights = units.map(function (u) { return (u.kind + ':' + u.id) === last ? 0 : qaWeight(u.kind, u.id); });
    var total = weights.reduce(function (a, b) { return a + b; }, 0);
    var pick = null, lastPositive = null, r = Math.random() * total;
    for (var i = 0; i < units.length; i++) {
      if (weights[i] <= 0) continue;
      lastPositive = units[i];
      r -= weights[i];
      if (r < 0) { pick = units[i]; break; }
    }
    pick = pick || lastPositive || units[0];
    state.qa.last = pick.kind + ':' + pick.id;
    state.qa.n++;
    var q;
    if (pick.kind === 'term') {
      var t = termById[pick.id];
      var type = ['mcdef', 'mctool', 'mapA'][Math.floor(Math.random() * 3)];
      if (type === 'mcdef') {
        q = { type: type, term: t, choices: buildChoices(t, function (x) { return x.shortDef; }) };
      } else if (type === 'mctool') {
        q = { type: type, term: t, src: Math.random() < 0.5 ? 'shortDef' : 'examTrigger', choices: buildChoices(t, function (x) { return x.term; }) };
      } else {
        q = { type: type, term: t, choices: systems.map(function (s) { return { text: s.name, correct: s.id === t.systemId }; }) };
      }
    } else if (pick.kind === 'comparison') {
      var c = cmpById[pick.id];
      q = {
        type: 'cmp', cmp: c,
        choices: shuffle([
          { text: termName(c.leftTerm), correct: c.correctSide === 'left' },
          { text: termName(c.rightTerm), correct: c.correctSide === 'right' }
        ])
      };
    } else {
      var quiz = sqById[pick.id];
      q = { type: 'mapB', quiz: quiz, ids: shuffle(quiz.correctTerms.concat(quiz.distractorTerms)), checked: {}, submitted: false, ok: null };
      state.cur.mapB = q;
    }
    q.n = state.qa.n;
    q.picked = null;
    return q;
  }
  function nextQa() {
    delete state.cur.qa;
    delete state.cur.mapB;
    render();
    window.scrollTo(0, 0);
  }
  function qaDone(q) { return q.type === 'mapB' ? q.submitted : (q.picked !== null && q.picked !== undefined); }
  function qaNote(q) {
    var t = q.term;
    if (q.type === 'mcdef') return t.examTrigger;
    if (q.type === 'mctool') return t.term + ': ' + (q.src === 'shortDef' ? t.examTrigger : t.shortDef);
    if (q.type === 'mapA') return t.term + ' is in ' + systemLabel(t.systemId) + '.';
    if (q.type === 'cmp') return q.cmp.keyDifference;
    return q.quiz.explanation;
  }
  function qaToggleList(q) {
    var correctSet = {};
    q.quiz.correctTerms.forEach(function (id) { correctSet[id] = true; });
    return h('div', { class: 'choices' }, q.ids.map(function (id) {
      var on = !!q.checked[id];
      var cls = 'choice' + (on && !q.submitted ? ' sel' : '');
      var tag = null;
      if (q.submitted) {
        if (correctSet[id] && on) { cls += ' correct'; tag = 'Correct'; }
        else if (correctSet[id]) { cls += ' missed'; tag = 'Missed'; }
        else if (on) { cls += ' wrong'; tag = 'Wrongly picked'; }
        else cls += ' dim';
      }
      return h('button', { class: cls, disabled: q.submitted, 'aria-pressed': on ? 'true' : 'false', onclick: function () { toggleB(id); } },
        h('span', { class: 'num' }, on ? '\u2611' : '\u2610'), h('span', { class: 'grow' }, termName(id)),
        tag ? h('span', { class: 'tag' }, tag) : null);
    }));
  }
  function viewQa() {
    var q = state.cur.qa;
    if (!q) q = state.cur.qa = makeQa();
    if (!q) { elView.appendChild(emptyMsg('No questions available.')); return; }
    var label = { mcdef: 'Pick the definition', mctool: 'Match the tool', mapA: 'Which system?', cmp: q.cmp ? q.cmp.title : '', mapB: 'Select all that apply' }[q.type];
    var prompt = q.type === 'mcdef' || q.type === 'mapA' ? q.term.term
      : q.type === 'mctool' ? q.term[q.src]
      : q.type === 'cmp' ? q.cmp.quizPrompt : q.quiz.prompt;
    var done = qaDone(q);
    var card = h('div', { class: 'card qa-card' },
      h('div', { class: 'q-label' }, 'Question ' + q.n + ' \u00b7 ' + label),
      h('div', { class: 'q-prompt' }, prompt),
      q.type === 'mapB' ? qaToggleList(q) : choiceList('qa', q));
    if (q.type === 'mapB' && !done) {
      card.appendChild(h('button', { class: 'btn-primary qa-next', onclick: submitB }, 'Submit'));
    }
    if (done) {
      var ok = q.type === 'mapB' ? q.ok : q.choices[q.picked].correct;
      card.appendChild(h('div', { class: 'feedback qa-fb' },
        h('span', { class: 'verdict ' + (ok ? 'good' : 'bad') }, ok ? 'Correct. ' : 'Wrong. '),
        h('span', {}, qaNote(q))));
      card.appendChild(h('button', { class: 'btn-primary qa-next', onclick: nextQa }, 'Next \u2192'));
    }
    elView.appendChild(card);
  }

  // ---------- cloud sync (private GitHub Gist, optional) ----------
  var SYNC_KEY = 'aip-c01-reviewer-sync';
  var GIST_FILE = 'aip-c01-reviewer-sync.json';
  var elSync = document.getElementById('sync');
  var elSyncPanel = document.getElementById('syncpanel');
  var syncCfg = loadSyncCfg();
  var sync = { status: syncCfg ? 'idle' : 'off', busy: false, again: false, force: false, timer: null, open: false, msg: '' };

  function loadSyncCfg() {
    var o = loadJSON(SYNC_KEY);
    return (o.token && o.gistId) ? { token: String(o.token), gistId: String(o.gistId), lastSync: o.lastSync || null } : null;
  }
  function saveSyncCfg() {
    try {
      if (syncCfg) localStorage.setItem(SYNC_KEY, JSON.stringify(syncCfg));
      else localStorage.removeItem(SYNC_KEY);
    } catch (e) { /* ignore */ }
  }
  function stable(v) {
    if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
    if (v && typeof v === 'object') {
      return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + stable(v[k]); }).join(',') + '}';
    }
    return JSON.stringify(v);
  }
  function localSnapshot() { return { progress: progress, progressAt: progressAt, mistakes: mistakes }; }
  function payloadText() {
    return JSON.stringify({ progress: progress, progressAt: progressAt, mistakes: mistakes, updatedAt: new Date().toISOString() });
  }
  function gistFiles() {
    var files = {};
    files[GIST_FILE] = { content: payloadText() };
    return files;
  }
  function gistApi(token, method, path, body) {
    var headers = { 'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json' };
    if (body) headers['Content-Type'] = 'application/json';
    return Promise.resolve().then(function () {
      return fetch('https://api.github.com' + path, { method: method, headers: headers, body: body ? JSON.stringify(body) : undefined });
    }).then(function (r) {
        if (!r.ok) { var e = new Error('HTTP ' + r.status); e.status = r.status; throw e; }
        return r.json();
      });
  }
  function errText(err) {
    var s = err && err.status;
    if (s === 401) return 'GitHub rejected the token (401).';
    if (s === 403) return 'GitHub refused the request (403). Check the gist scope or rate limit.';
    if (s === 404) return 'Gist not found (404). Check the Gist ID and token.';
    if (s) return 'GitHub error ' + s + '.';
    return 'Network error. Working locally.';
  }

  // Merge remote data into local. Mistakes use the same merge as Import Backup.
  // Know it / Shaky: the newer per-term change wins (progressAt), deletions included.
  function mergeRemote(remote) {
    var before = stable(localSnapshot());
    applyingRemote = true;
    try {
      var rp = remote && remote.progress && typeof remote.progress === 'object' ? remote.progress : {};
      var ra = remote && remote.progressAt && typeof remote.progressAt === 'object' ? remote.progressAt : {};
      var ids = {};
      [progress, progressAt, rp, ra].forEach(function (o) { Object.keys(o).forEach(function (id) { ids[id] = true; }); });
      Object.keys(ids).forEach(function (id) {
        var ta = progressAt[id] || 0, tb = Number(ra[id]) || 0;
        var rv = (rp[id] === 'know' || rp[id] === 'shaky') ? rp[id] : undefined;
        if (tb > ta || (tb === ta && progress[id] === undefined && rv !== undefined)) {
          if (rv === undefined) delete progress[id]; else progress[id] = rv;
          if (tb) progressAt[id] = tb;
        }
      });
      saveProgress();
      mergeMistakes(normalizeMistakes(remote && remote.mistakes));
    } finally {
      applyingRemote = false;
    }
    return stable(localSnapshot()) !== before;
  }

  function syncNow(force) {
    if (!syncCfg || navigator.onLine === false) return Promise.resolve();
    if (sync.busy) { sync.again = true; sync.force = sync.force || !!force; return Promise.resolve(); }
    sync.busy = true;
    sync.status = 'syncing';
    renderSyncPill();
    var cfg = syncCfg;
    return gistApi(cfg.token, 'GET', '/gists/' + encodeURIComponent(cfg.gistId)).then(function (g) {
      var f = g && g.files && g.files[GIST_FILE];
      var remote = null;
      if (f && typeof f.content === 'string') { try { remote = JSON.parse(f.content); } catch (e) { remote = null; } }
      var changed = mergeRemote(remote || {});
      var same = !!remote && stable({ progress: remote.progress || {}, progressAt: remote.progressAt || {}, mistakes: normalizeMistakes(remote.mistakes) }) === stable(localSnapshot());
      if (!force && same) return changed;
      return gistApi(cfg.token, 'PATCH', '/gists/' + encodeURIComponent(cfg.gistId), { files: gistFiles() }).then(function () { return changed; });
    }).then(function (changed) {
      if (syncCfg === cfg) { cfg.lastSync = Date.now(); saveSyncCfg(); }
      sync.status = 'ok';
      sync.msg = '';
      if (changed) render();
    }, function (err) {
      sync.status = 'error';
      sync.msg = errText(err);
    }).then(function () {
      sync.busy = false;
      renderSyncPill();
      if (sync.again) {
        var f2 = sync.force;
        sync.again = false;
        sync.force = false;
        syncNow(f2);
      }
    });
  }
  // Debounced: 2 seconds after the last change, merge with the Gist and PATCH it.
  function schedulePush() {
    if (!syncCfg) return;
    if (sync.timer) clearTimeout(sync.timer);
    sync.timer = setTimeout(function () { sync.timer = null; syncNow(true); }, 2000);
  }

  function agoText(ts) {
    var s = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (s < 60) return 'just now';
    if (s < 3600) return Math.floor(s / 60) + 'm ago';
    if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    return Math.floor(s / 86400) + 'd ago';
  }
  function renderSyncPill() {
    if (!elSync) return;
    var txt, cls;
    if (!syncCfg) { txt = 'Sync: Off'; cls = 'off'; }
    else if (sync.status === 'syncing') { txt = 'Syncing...'; cls = 'busy'; }
    else if (sync.status === 'error') { txt = 'Sync error'; cls = 'err'; }
    else if (syncCfg.lastSync) { txt = 'Synced ' + agoText(syncCfg.lastSync); cls = 'ok'; }
    else { txt = 'Sync: On'; cls = 'ok'; }
    clear(elSync);
    elSync.appendChild(h('button', {
      class: 'sync-pill ' + cls,
      title: sync.msg || '',
      'aria-expanded': sync.open ? 'true' : 'false',
      onclick: function (e) { e.currentTarget.blur(); sync.open = !sync.open; renderSyncPanel(); renderSyncPill(); }
    }, txt));
    var m = document.getElementById('sync-msg');
    if (m) m.textContent = sync.msg;
  }

  function pairingLink() {
    var base = window.location.protocol === 'file:' ? window.location.href.split('#')[0] : window.location.origin + window.location.pathname;
    return base + '#pair=' + encodeURIComponent(btoa(JSON.stringify({ t: syncCfg.token, g: syncCfg.gistId })));
  }
  function setSyncMsg(text) {
    sync.msg = text;
    var m = document.getElementById('sync-msg');
    if (m) m.textContent = text;
  }
  function saveAndSync(tokenIn, gistIn) {
    var token = (tokenIn || '').trim() || (syncCfg ? syncCfg.token : '');
    var gistId = (gistIn || '').trim();
    if (!token) { setSyncMsg('Enter a GitHub token with the gist scope.'); return; }
    function connect(id) {
      var same = syncCfg && syncCfg.gistId === id;
      syncCfg = { token: token, gistId: id, lastSync: same ? syncCfg.lastSync : null };
      saveSyncCfg();
      sync.status = 'idle';
      sync.msg = '';
      renderSyncPanel();
      renderSyncPill();
      return syncNow(true).then(function () {
        if (sync.status === 'ok') setSyncMsg('Connected. Use Copy Pairing Link to set up your phone.');
        renderSyncPanel();
      });
    }
    if (gistId) { connect(gistId); return; }
    if (navigator.onLine === false) { setSyncMsg('Offline. Try again when connected.'); return; }
    sync.status = 'syncing';
    renderSyncPill();
    gistApi(token, 'POST', '/gists', { description: 'AIP-C01 Term Reviewer sync', public: false, files: gistFiles() })
      .then(function (g) { return connect(String(g.id)); })
      .catch(function (err) { sync.status = 'error'; renderSyncPill(); setSyncMsg(errText(err)); });
  }

  function renderSyncPanel() {
    if (!elSyncPanel) return;
    clear(elSyncPanel);
    elSyncPanel.hidden = !sync.open;
    if (!sync.open) return;
    var tokenInput = h('input', { type: 'password', autocomplete: 'off', 'aria-label': 'GitHub token',
      placeholder: syncCfg ? 'Token saved (leave blank to keep)' : 'GitHub token (gist scope)' });
    var gistInput = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Gist ID',
      placeholder: 'Gist ID (blank = create a private Gist)' });
    gistInput.value = syncCfg ? syncCfg.gistId : '';
    elSyncPanel.appendChild(h('div', { class: 'sync-inner' },
      h('div', { class: 'sync-title' }, 'Cloud sync (private GitHub Gist)'),
      h('label', {}, h('span', {}, 'Token ', h('a', { href: 'https://github.com/settings/tokens/new?scopes=gist&description=AIP-C01-Reviewer-Sync', target: '_blank', rel: 'noopener noreferrer', style: { color: '#58a6ff', marginLeft: '6px', textDecoration: 'underline' } }, 'Create GitHub token (gist) \u2197')), tokenInput),
      h('label', {}, h('span', {}, 'Gist ID'), gistInput),
      h('div', { class: 'actions' },
        h('button', { class: 'btn-primary', onclick: function () { saveAndSync(tokenInput.value, gistInput.value); } }, 'Save & Sync Now'),
        h('button', { disabled: !syncCfg, onclick: function () {
          copyText(pairingLink(), function (ok) {
            setSyncMsg(ok ? 'Pairing link copied. Open it once on your phone.' : 'Copy blocked on this browser.');
          });
        } }, 'Copy Pairing Link'),
        h('button', { class: 'danger', disabled: !syncCfg, onclick: function () {
          if (sync.timer) { clearTimeout(sync.timer); sync.timer = null; }
          syncCfg = null;
          saveSyncCfg();
          sync.status = 'off';
          sync.msg = 'Disconnected on this device. Local data is kept.';
          renderSyncPanel();
          renderSyncPill();
        } }, 'Disconnect Sync')),
      h('div', { class: 'sync-msg', id: 'sync-msg' }, sync.msg),
      h('div', { class: 'sync-note' }, 'The token stays in this browser only. The pairing link contains it, so only share it with your own devices.')));
  }

  // Opening <page>#pair=... once saves the token + gist id, hides the hash, then pulls.
  function handlePairing() {
    var m = /[#&]pair=([^&]+)/.exec(window.location.hash || '');
    if (!m) return;
    try {
      var o = JSON.parse(atob(decodeURIComponent(m[1])));
      if (o && o.t && o.g) {
        syncCfg = { token: String(o.t), gistId: String(o.g), lastSync: null };
        saveSyncCfg();
        sync.status = 'idle';
      }
    } catch (e) { /* ignore a bad link */ }
    try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) { /* ignore */ }
  }

  // ---------- keyboard ----------
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    var tag = t && t.tagName;
    if (tag === 'SELECT' || tag === 'TEXTAREA' || (tag === 'INPUT' && t.type !== 'checkbox')) return;
    var key = e.key;
    var m = state.mode;
    if (m === 'home' || m === 'mistakes') return;

    if (m === 'qa') {
      var qq = state.cur.qa;
      if (!qq) return;
      var done = qaDone(qq);
      var isNum = /^[1-9]$/.test(key);
      if (key === ' ' || key === 'Spacebar') {
        e.preventDefault();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        if (done) nextQa(); else if (qq.type === 'mapB') submitB();
      } else if (isNum) {
        var n0 = parseInt(key, 10) - 1;
        if (qq.type === 'mapB') { if (qq.ids[n0]) toggleB(qq.ids[n0]); }
        else if (!done) answerChoice('qa', n0);
      } else if (key === 'Enter' && tag !== 'BUTTON') {
        e.preventDefault();
        if (done) nextQa(); else if (qq.type === 'mapB') submitB();
      } else if (key === 'ArrowRight' && done) {
        e.preventDefault();
        nextQa();
      }
      return;
    }

    if (m === 'flash') {
      if (key === ' ' || key === 'Spacebar') {
        e.preventDefault();
        if (document.activeElement && document.activeElement !== document.body && document.activeElement.blur) {
          if (document.activeElement.tagName === 'BUTTON' || document.activeElement.tagName === 'INPUT') document.activeElement.blur();
        }
        flashFlip();
      } else if (key === 'ArrowRight') { e.preventDefault(); flashGo(1); }
      else if (key === 'ArrowLeft') { e.preventDefault(); flashGo(-1); }
      return;
    }

    var ck = curKey();
    if (!ck) return;
    if (m === 'compare' && !state.compareQuiz) return;

    if (key === 'Enter' && tag === 'BUTTON') return; // let the focused button handle it
    if (/^[1-9]$/.test(key)) {
      var n = parseInt(key, 10) - 1;
      if (ck === 'mapB') {
        var qb = state.cur.mapB;
        if (qb && qb.ids[n]) toggleB(qb.ids[n]);
      } else {
        answerChoice(ck, n);
      }
      return;
    }
    if (key === 'Enter') {
      e.preventDefault();
      if (ck === 'mapB' && state.cur.mapB && !state.cur.mapB.submitted) submitB();
      else nextQuestion();
    } else if (key === 'ArrowRight') {
      e.preventDefault();
      nextQuestion();
    }
  });

  handlePairing();
  render();
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') syncNow(false);
  });
  window.setInterval(renderSyncPill, 30000);
  syncNow(false);
})();
