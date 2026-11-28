/* Amer Karim — Quiz App
   Vanilla JS: question bank, random draw, scoring, review. */
(function () {
  'use strict';

  var BANK = [
    { cat: 'HTML', q: 'Which element holds the page metadata?', o: ['<body>', '<head>', '<main>', '<footer>'], a: 1 },
    { cat: 'HTML', q: 'What does the alt attribute on an image describe?', o: ['The image size', 'The image colour', 'Text that replaces the image when it cannot load', 'The download name'], a: 2 },
    { cat: 'HTML', q: 'Which tag marks a table row?', o: ['<td>', '<tr>', '<th>', '<row>'], a: 1 },
    { cat: 'HTML', q: 'Which input type shows a date picker in modern browsers?', o: ['type="calendar"', 'type="date"', 'type="day"', 'type="time"'], a: 1 },
    { cat: 'HTML', q: 'Which attribute makes a form field required?', o: ['validate', 'needed', 'required', 'must'], a: 2 },
    { cat: 'HTML', q: 'What is the correct doctype for a modern page?', o: ['<!DOCTYPE html>', '<!DOCTYPE HTML5>', '<doctype web>', '<!DOCTYPE page>'], a: 0 },

    { cat: 'CSS', q: 'Which property changes the space inside an element border?', o: ['margin', 'padding', 'gap', 'inset'], a: 1 },
    { cat: 'CSS', q: 'What does display: flex do to the children of an element?', o: ['Stacks them vertically always', 'Lays them out along a single axis', 'Hides them', 'Turns them into table cells'], a: 1 },
    { cat: 'CSS', q: 'Which unit is relative to the root font size?', o: ['px', 'em', 'rem', 'vh'], a: 2 },
    { cat: 'CSS', q: 'Which selector targets an element by id?', o: ['.name', '#name', '*name', 'name()'], a: 1 },
    { cat: 'CSS', q: 'What does z-index control?', o: ['Text size', 'Stacking order', 'Opacity', 'Scroll speed'], a: 1 },
    { cat: 'CSS', q: 'Which at-rule applies styles only at certain screen widths?', o: ['@font-face', '@media', '@keyframes', '@supports'], a: 1 },

    { cat: 'JavaScript', q: 'Which keyword declares a block-scoped variable?', o: ['var', 'let', 'def', 'dim'], a: 1 },
    { cat: 'JavaScript', q: 'What does JSON.parse do?', o: ['Turns an object into text', 'Turns text into a value', 'Copies an array', 'Sorts keys'], a: 1 },
    { cat: 'JavaScript', q: 'Which method adds an item to the end of an array?', o: ['push', 'pop', 'shift', 'slice'], a: 0 },
    { cat: 'JavaScript', q: 'What is the result of 2 + "2"?', o: ['4', '"22"', 'NaN', 'undefined'], a: 1 },
    { cat: 'JavaScript', q: 'Which event fires when a form is submitted?', o: ['onsubmit', 'onclick', 'onload', 'onchange'], a: 0 },
    { cat: 'JavaScript', q: 'What does addEventListener return?', o: ['The handler', 'undefined', 'A boolean', 'The element'], a: 1 },

    { cat: 'General', q: 'How many bits are in one byte?', o: ['4', '8', '16', '32'], a: 1 },
    { cat: 'General', q: 'What does URL stand for?', o: ['Uniform Resource Locator', 'Universal Reading Link', 'Unified Route Layer', 'User Registered Location'], a: 0 },
    { cat: 'General', q: 'Which of these is a version control system?', o: ['Git', 'Figma', 'Nginx', 'Docker'], a: 0 },
    { cat: 'General', q: 'What does HTTP status 404 mean?', o: ['Server error', 'Forbidden', 'Not found', 'Moved'], a: 2 },
    { cat: 'General', q: 'Which file usually holds a site styles?', o: ['index.js', '.css', 'README', 'package.json'], a: 1 },
    { cat: 'General', q: 'What is a domain name?', o: ['A file extension', 'The human-readable address of a site', 'A server password', 'A browser brand'], a: 1 }
  ];

  var CATS = ['All', 'HTML', 'CSS', 'JavaScript', 'General'];

  var el = {
    categories: document.getElementById('categories'),
    count: document.getElementById('count'),
    bankNote: document.getElementById('bankNote'),
    startBtn: document.getElementById('startBtn'),
    qMeta: document.getElementById('qMeta'),
    timer: document.getElementById('timer'),
    progressBar: document.getElementById('progressBar'),
    progressFill: document.getElementById('progressFill'),
    qText: document.getElementById('qText'),
    options: document.getElementById('options'),
    nextBtn: document.getElementById('nextBtn'),
    quitBtn: document.getElementById('quitBtn'),
    feedback: document.getElementById('feedback'),
    scoreRing: document.getElementById('scoreRing'),
    scorePct: document.getElementById('scorePct'),
    scoreLine: document.getElementById('scoreLine'),
    review: document.getElementById('review'),
    againBtn: document.getElementById('againBtn'),
    homeBtn: document.getElementById('homeBtn'),
    themeBtn: document.getElementById('themeBtn')
  };

  var state = {
    category: 'All',
    questions: [],
    index: 0,
    answers: [],
    locked: false,
    startedAt: 0,
    ticker: null
  };

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function poolFor(cat) {
    return cat === 'All' ? BANK.slice() : BANK.filter(function (item) { return item.cat === cat; });
  }

  /* category chips */
  CATS.forEach(function (cat) {
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = cat;
    chip.setAttribute('role', 'radio');
    chip.setAttribute('aria-checked', String(cat === state.category));
    chip.addEventListener('click', function () {
      state.category = cat;
      Array.prototype.forEach.call(el.categories.children, function (node) {
        node.setAttribute('aria-checked', String(node === chip));
      });
      updateBankNote();
    });
    el.categories.appendChild(chip);
  });

  function updateBankNote() {
    var total = poolFor(state.category).length;
    el.bankNote.textContent = total + ' question' + (total === 1 ? '' : 's') + ' available in ' + state.category + '.';
  }
  updateBankNote();

  function show(screen) {
    ['screenStart', 'screenQuiz', 'screenResult'].forEach(function (id) {
      document.getElementById(id).classList.toggle('is-active', id === screen);
    });
  }

  function fmt(ms) {
    var total = Math.floor(ms / 1000);
    var m = Math.floor(total / 60);
    var s = total % 60;
    return m + ':' + (s < 10 ? '0' + s : s);
  }

  function startTimer() {
    state.startedAt = Date.now();
    el.timer.textContent = '0:00';
    clearInterval(state.ticker);
    state.ticker = setInterval(function () {
      el.timer.textContent = fmt(Date.now() - state.startedAt);
    }, 500);
  }

  function start() {
    var pool = shuffle(poolFor(state.category));
    var want = parseInt(el.count.value, 10) || 10;
    state.questions = pool.slice(0, want);
    state.index = 0;
    state.answers = [];
    state.locked = false;
    show('screenQuiz');
    startTimer();
    renderQuestion();
  }

  function renderQuestion() {
    var item = state.questions[state.index];
    var total = state.questions.length;
    state.locked = false;
    el.qMeta.textContent = 'Question ' + (state.index + 1) + ' of ' + total;
    el.feedback.textContent = '';
    el.nextBtn.disabled = true;
    el.nextBtn.textContent = state.index === total - 1 ? 'Finish' : 'Next question';
    var pct = Math.round((state.index / total) * 100);
    el.progressFill.style.width = pct + '%';
    el.progressBar.setAttribute('aria-valuenow', String(pct));

    el.qText.textContent = item.q;
    el.options.innerHTML = '';
    item.o.forEach(function (text, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt';
      btn.innerHTML = '<span class="key">' + 'ABCD'[i] + '</span><span class="label"></span>';
      btn.querySelector('.label').textContent = text;
      btn.addEventListener('click', function () { answer(i, btn); });
      el.options.appendChild(btn);
    });
  }

  function answer(pick, btn) {
    if (state.locked) return;
    state.locked = true;
    var item = state.questions[state.index];
    var correct = pick === item.a;
    var nodes = Array.prototype.slice.call(el.options.children);
    nodes.forEach(function (node, i) {
      node.disabled = true;
      if (i === item.a) node.classList.add('is-correct');
    });
    if (!correct) btn.classList.add('is-wrong');
    state.answers.push({ item: item, pick: pick, correct: correct });
    el.feedback.textContent = correct
      ? 'Correct.'
      : 'Not this one. The answer is ' + 'ABCD'[item.a] + ': ' + item.o[item.a];
    el.nextBtn.disabled = false;
    el.nextBtn.focus();
  }

  function next() {
    if (state.index < state.questions.length - 1) {
      state.index += 1;
      renderQuestion();
      return;
    }
    finish();
  }

  function finish() {
    clearInterval(state.ticker);
    var total = state.questions.length;
    var right = state.answers.filter(function (a) { return a.correct; }).length;
    var pct = total ? Math.round((right / total) * 100) : 0;

    el.scorePct.textContent = pct + '%';
    el.scoreRing.style.setProperty('--p', String(pct));
    el.scoreLine.textContent = right + ' of ' + total + ' correct in ' + fmt(Date.now() - state.startedAt) + '. ' +
      (pct === 100 ? 'Clean run.' : pct >= 70 ? 'Solid result.' : pct >= 40 ? 'Worth another pass.' : 'Start with the basics and try again.');

    el.review.innerHTML = '';
    state.answers.forEach(function (entry) {
      var row = document.createElement('div');
      row.className = 'rev-item ' + (entry.correct ? 'ok' : 'no');
      var q = document.createElement('strong');
      q.textContent = entry.item.q;
      var a = document.createElement('span');
      a.className = 'ans';
      a.textContent = entry.correct
        ? 'Your answer: ' + entry.item.o[entry.pick]
        : 'You picked ' + entry.item.o[entry.pick] + ' · correct: ' + entry.item.o[entry.item.a];
      row.appendChild(q);
      row.appendChild(a);
      el.review.appendChild(row);
    });

    show('screenResult');
  }

  function reset() {
    clearInterval(state.ticker);
    state.questions = [];
    state.answers = [];
    state.index = 0;
    show('screenStart');
  }

  el.startBtn.addEventListener('click', start);
  el.nextBtn.addEventListener('click', next);
  el.quitBtn.addEventListener('click', function () {
    if (window.confirm('Leave the quiz? Your answers so far will be dropped.')) reset();
  });
  el.againBtn.addEventListener('click', start);
  el.homeBtn.addEventListener('click', reset);

  /* keyboard: 1-4 picks, Enter moves on */
  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('screenQuiz').classList.contains('is-active')) return;
    if (e.key >= '1' && e.key <= '4') {
      var node = el.options.children[parseInt(e.key, 10) - 1];
      if (node && !node.disabled) node.click();
    }
    if (e.key === 'Enter' && !el.nextBtn.disabled) {
      e.preventDefault();
      next();
    }
  });

  /* theme */
  var saved = null;
  try { saved = window.localStorage.getItem('ak-quiz-theme'); } catch (err) { saved = null; }
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  el.themeBtn.addEventListener('click', function () {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (dark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    try { window.localStorage.setItem('ak-quiz-theme', dark ? 'light' : 'dark'); } catch (err) { /* storage off */ }
  });
})();
