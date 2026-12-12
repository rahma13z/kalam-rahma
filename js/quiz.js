/* Mesin evaluasi tiga level. Bank soal berada di data/soal.js. */
(function () {
  const STORE_KEY = 'kalamuna-progress-v1';
  const DEFAULT_STATE = {
    completedThemes: [], viewedWords: [], listenCount: 0, recordCount: 0,
    passed: { mudah: false, sedang: false, luarBiasa: false }, scores: {}, muted: false
  };
  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {};
      return {
        ...DEFAULT_STATE,
        ...saved,
        completedThemes: Array.isArray(saved.completedThemes) ? saved.completedThemes : [],
        viewedWords: Array.isArray(saved.viewedWords) ? saved.viewedWords : [],
        passed: { ...DEFAULT_STATE.passed, ...(saved.passed || {}) },
        scores: { ...(saved.scores || {}) },
        listenCount: Number(saved.listenCount || 0),
        recordCount: Number(saved.recordCount || 0),
        muted: Boolean(saved.muted)
      };
    } catch (_) {
      return { ...DEFAULT_STATE, completedThemes: [], viewedWords: [], passed: { ...DEFAULT_STATE.passed }, scores: {} };
    }
  }
  function saveState(state) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) { /* private mode */ }
    window.dispatchEvent(new CustomEvent('kalam:statechange', { detail: state }));
  }
  window.KalamStore = { key: STORE_KEY, get: readState, save: saveState, update(fn) { const state = readState(); fn(state); saveState(state); return state; } };

  const levelNames = { mudah: 'Mudah', sedang: 'Sedang', luarBiasa: 'Luar Biasa' };
  const levelBadges = { mudah: 'Bintang Pemula', sedang: 'Pendengar Cermat', luarBiasa: 'Jagoan Kalam' };
  let activeLevel = null, questions = [], index = 0, correctCount = 0, selected = null;
  let orderSelected = [], matched = new Set(), matchLeft = null, matchRight = null;
  let speakRecorded = false, speakBlob = null, speakUrl = null, timer = null, timeLeft = 0, locked = false;
  let onChange = () => {};

  const $ = id => document.getElementById(id);
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = array => array.map(value => ({ value, sort: Math.random() })).sort((a,b) => a.sort-b.sort).map(item => item.value);

  function canStart(level) {
    const state = window.KalamStore.get();
    if (state.completedThemes.length < 8) return false;
    if (level === 'sedang' && !state.passed.mudah) return false;
    if (level === 'luarBiasa' && !state.passed.sedang) return false;
    return true;
  }

  function start(level) {
    if (!window.SOAL || !window.SOAL[level]) return;
    if (!canStart(level)) { window.KalamApp?.toast('Selesaikan seluruh tema dan level sebelumnya terlebih dahulu.', '🔒'); return; }
    clearTimer();
    window.SpeechRecorder?.cancel?.();
    activeLevel = level;
    questions = window.SOAL[level].map(item => JSON.parse(JSON.stringify(item)));
    index = 0; correctCount = 0; locked = false;
    $('quiz-panel').hidden = false;
    $('result-panel').hidden = true;
    $('quiz-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    renderQuestion();
  }

  function clearTimer() { if (timer) window.clearInterval(timer); timer = null; }
  function currentQuestion() { return questions[index]; }
  function setSubmitEnabled(enabled) { $('quiz-submit').disabled = !enabled; }

  function renderQuestion() {
    clearTimer();
    locked = false; selected = null; orderSelected = []; matched = new Set(); matchLeft = null; matchRight = null;
    speakRecorded = false; speakBlob = null;
    if (speakUrl) { URL.revokeObjectURL(speakUrl); speakUrl = null; }
    const q = currentQuestion();
    $('quiz-level-label').textContent = `LEVEL ${levelNames[activeLevel].toUpperCase()}`;
    $('quiz-title').textContent = levelNames[activeLevel] === 'Luar Biasa' ? 'Tantangan hebat menantimu!' : 'Pilih jawaban terbaikmu!';
    $('quiz-counter').textContent = `${index + 1} / ${questions.length}`;
    $('quiz-progress-fill').style.width = `${(index / questions.length) * 100}%`;
    $('timer-wrap').hidden = q.type !== 'timed';
    $('timer-wrap').style.background = '';
    setSubmitEnabled(false);
    let html = `<p class="question-text">${escapeHtml(q.question)}</p>`;

    if (q.type === 'mcq' || q.type === 'listen' || q.type === 'timed') {
      if (q.type === 'listen') html += `<div class="question-arabic" lang="ar" dir="rtl">${escapeHtml(q.audio)}</div><div class="quiz-speak-controls"><button class="btn btn-soft" id="quiz-audio">▶ Putar audio</button></div>`;
      html += `<div class="quiz-options">${q.options.map((option,i) => `<button class="quiz-option" data-quiz-option="${i}">${escapeHtml(option)}</button>`).join('')}</div>`;
    } else if (q.type === 'match') {
      const meanings = shuffle(q.pairs.map(pair => pair.meaning));
      html += `<div class="match-board"><div class="match-col" id="match-left">${q.pairs.map((pair,i) => `<button class="match-item arabic" data-match-left="${i}" lang="ar" dir="rtl">${escapeHtml(pair.word)}</button>`).join('')}</div><div class="match-col" id="match-right">${meanings.map((meaning,i) => `<button class="match-item" data-match-right="${escapeHtml(meaning)}">${escapeHtml(meaning)}</button>`).join('')}</div></div><p class="quiz-feedback" id="match-progress">Pasangkan setiap kata dengan arti yang sesuai.</p>`;
    } else if (q.type === 'order') {
      html += `<div class="order-answer" id="order-answer"></div><div class="word-bank" id="word-bank">${shuffle(q.words).map((word,i) => `<button class="word-token" data-word="${i}" data-value="${escapeHtml(word)}" lang="ar" dir="rtl">${escapeHtml(word)}</button>`).join('')}</div>`;
      html += `<p class="muted" style="font-size:10px;margin-top:12px">Ketuk kata sesuai urutan. Ketuk kembali kata di area jawaban untuk membatalkan.</p>`;
    } else if (q.type === 'fill') {
      html += `<p class="muted" style="font-size:11px">${escapeHtml(q.hint || '')}</p><input class="fill-answer" id="fill-answer" type="text" placeholder="Ketik kata yang tepat..." autocomplete="off" lang="ar" dir="rtl">`;
    } else if (q.type === 'speak') {
      html += `<div class="question-arabic" lang="ar" dir="rtl">${escapeHtml(q.prompt)}</div><p class="muted" style="text-align:center;font-size:11px">${escapeHtml(q.meaning)}</p><div class="quiz-speak-controls"><button class="btn btn-soft" id="quiz-example">🔊 Dengarkan contoh</button><button class="btn btn-primary" id="quiz-record">● Rekam jawaban</button><button class="btn btn-danger" id="quiz-stop" disabled>■ Berhenti</button></div><div class="quiz-feedback" id="speak-status">Rekam pengucapanmu. Rekaman hanya tersimpan sementara di perangkat ini.</div>`;
    }
    $('quiz-stage').innerHTML = html;
    $('quiz-submit').textContent = index === questions.length - 1 ? 'Selesaikan evaluasi ✓' : 'Periksa jawaban →';
    bindQuestionEvents(q);
    if (q.type === 'timed') startTimer(q.seconds || 20);
  }

  function bindQuestionEvents(q) {
    $('quiz-stage').querySelectorAll('[data-quiz-option]').forEach(button => button.addEventListener('click', () => {
      if (locked) return;
      selected = Number(button.dataset.quizOption);
      $('quiz-stage').querySelectorAll('[data-quiz-option]').forEach(el => el.classList.toggle('selected', el === button));
      setSubmitEnabled(true);
    }));

    const audioButton = $('quiz-audio');
    if (audioButton) audioButton.addEventListener('click', () => {
      const result = window.ArabicSpeech.speakArabic(q.audio);
      window.KalamApp?.toast(result.message, result.ok ? '🎧' : '⚠️');
    });

    $('quiz-stage').querySelectorAll('[data-match-left]').forEach(button => button.addEventListener('click', () => {
      if (locked || button.classList.contains('matched')) return;
      matchLeft = Number(button.dataset.matchLeft);
      $('quiz-stage').querySelectorAll('[data-match-left]').forEach(el => el.classList.toggle('selected', el === button));
      checkMatchPair(q);
    }));
    $('quiz-stage').querySelectorAll('[data-match-right]').forEach(button => button.addEventListener('click', () => {
      if (locked || button.classList.contains('matched')) return;
      matchRight = button.dataset.matchRight;
      $('quiz-stage').querySelectorAll('[data-match-right]').forEach(el => el.classList.toggle('selected', el === button));
      checkMatchPair(q);
    }));

    $('quiz-stage').querySelectorAll('[data-word]').forEach(button => button.addEventListener('click', () => {
      if (locked || button.classList.contains('used')) return;
      orderSelected.push({ value: button.dataset.value, key: button.dataset.word });
      button.classList.add('used');
      renderOrderAnswer();
      setSubmitEnabled(orderSelected.length > 0);
    }));
    const fill = $('fill-answer');
    if (fill) fill.addEventListener('input', () => setSubmitEnabled(Boolean(fill.value.trim())));

    const example = $('quiz-example');
    if (example) example.addEventListener('click', () => {
      const result = window.ArabicSpeech.speakArabic(q.prompt);
      window.KalamApp?.toast(result.message, result.ok ? '🔊' : '⚠️');
    });
    const record = $('quiz-record');
    const stop = $('quiz-stop');
    if (record) record.addEventListener('click', async () => {
      try {
        await window.SpeechRecorder.start();
        record.disabled = true; stop.disabled = false;
        $('speak-status').textContent = 'Sedang merekam... ucapkan kalimat dengan jelas.';
      } catch (error) { $('speak-status').textContent = error.message; }
    });
    if (stop) stop.addEventListener('click', async () => {
      try {
        speakBlob = await window.SpeechRecorder.stop();
        speakRecorded = speakBlob.size > 0;
        record.disabled = false; stop.disabled = true;
        $('speak-status').textContent = speakRecorded ? 'Rekaman tersimpan sementara. Kamu bisa memeriksa hasil evaluasi.' : 'Rekaman belum berhasil. Coba lagi.';
        setSubmitEnabled(speakRecorded);
      } catch (error) { $('speak-status').textContent = error.message; }
    });
  }

  function checkMatchPair(q) {
    if (matchLeft === null || matchRight === null) return;
    const correctMeaning = q.pairs[matchLeft].meaning;
    if (correctMeaning === matchRight) {
      matched.add(matchLeft);
      const left = $(`match-left`).querySelector(`[data-match-left="${matchLeft}"]`);
      const right = $(`match-right`).querySelector(`[data-match-right="${CSS.escape(matchRight)}"]`);
      left.classList.remove('selected'); right.classList.remove('selected'); left.classList.add('matched'); right.classList.add('matched');
      $('match-progress').textContent = `Pasangan benar: ${matched.size} dari ${q.pairs.length}.`;
      if (matched.size === q.pairs.length) { setSubmitEnabled(true); $('match-progress').textContent = 'Semua pasangan sudah tepat. Tekan periksa jawaban!'; }
    } else {
      $('match-progress').textContent = 'Belum cocok. Coba pasangkan kembali, ya!';
      const left = $(`match-left`).querySelector(`[data-match-left="${matchLeft}"]`);
      const right = $(`match-right`).querySelector(`[data-match-right="${CSS.escape(matchRight)}"]`);
      left.classList.add('wrong'); right.classList.add('wrong');
      window.setTimeout(() => { left.classList.remove('wrong','selected'); right.classList.remove('wrong','selected'); }, 500);
    }
    matchLeft = null; matchRight = null;
  }

  function renderOrderAnswer() {
    const container = $('order-answer');
    if (!container) return;
    container.innerHTML = orderSelected.map((item,i) => `<button class="word-token" data-remove-word="${i}" lang="ar" dir="rtl">${escapeHtml(item.value)} ×</button>`).join('');
    container.querySelectorAll('[data-remove-word]').forEach(button => button.addEventListener('click', () => {
      const [removed] = orderSelected.splice(Number(button.dataset.removeWord),1);
      const token = $('word-bank').querySelector(`[data-word="${removed.key}"]`);
      if (token) token.classList.remove('used');
      renderOrderAnswer(); setSubmitEnabled(orderSelected.length > 0);
    }));
  }

  function startTimer(seconds) {
    timeLeft = seconds;
    $('timer-wrap').style.background = '';
    $('quiz-timer').textContent = timeLeft;
    timer = window.setInterval(() => {
      timeLeft -= 1; $('quiz-timer').textContent = timeLeft;
      if (timeLeft <= 5) $('timer-wrap').style.background = '#ffe3e9';
      if (timeLeft <= 0) { clearTimer(); submitAnswer(true); }
    }, 1000);
  }

  function gradeQuestion(q) {
    if (q.type === 'mcq' || q.type === 'listen' || q.type === 'timed') return selected === q.answer;
    if (q.type === 'match') return matched.size === q.pairs.length;
    if (q.type === 'order') return JSON.stringify(orderSelected.map(item => item.value)) === JSON.stringify(q.answer);
    if (q.type === 'fill') {
      const value = ($('fill-answer')?.value || '').trim().replace(/[ًٌٍَُِّْٰ]/g,'');
      return q.answer.some(answer => answer.replace(/[ًٌٍَُِّْٰ]/g,'') === value);
    }
    if (q.type === 'speak') return speakRecorded;
    return false;
  }

  function submitAnswer(fromTimer = false) {
    if (locked) return;
    const q = currentQuestion();
    const isCorrect = !fromTimer && gradeQuestion(q);
    if (isCorrect) correctCount += 1;
    locked = true; clearTimer();
    if (q.type === 'mcq' || q.type === 'listen' || q.type === 'timed') {
      $('quiz-stage').querySelectorAll('[data-quiz-option]').forEach((button,i) => {
        button.disabled = true;
        if (i === q.answer) button.classList.add('correct');
        else if (i === selected) button.classList.add('wrong');
      });
    }
    const feedback = document.createElement('div');
    feedback.className = 'quiz-feedback';
    const detail = q.explanation || q.meaning || (q.type === 'speak' ? 'Bagus! Kamu sudah menyelesaikan latihan berbicara.' : 'Perhatikan kembali susunan dan makna kalimat.');
    feedback.textContent = `${fromTimer ? 'Waktu habis. ' : (isCorrect ? 'Tepat sekali! ' : 'Belum tepat. ')}${detail}`;
    $('quiz-stage').appendChild(feedback);
    if (q.type === 'speak' && speakBlob) {
      const audio = document.createElement('audio'); audio.controls = true;
      speakUrl = URL.createObjectURL(speakBlob); audio.src = speakUrl;
      audio.style.display = 'block'; audio.style.margin = '12px auto 0'; $('quiz-stage').appendChild(audio);
    }
    $('quiz-submit').disabled = false;
    $('quiz-submit').textContent = index === questions.length - 1 ? 'Lihat hasil akhir →' : 'Soal berikutnya →';
    $('quiz-submit').dataset.next = 'true';
    window.KalamApp?.react(isCorrect ? 'correct' : 'wrong');
  }

  function nextOrFinish() {
    if (!locked) { submitAnswer(false); return; }
    $('quiz-submit').dataset.next = '';
    if (index < questions.length - 1) { index += 1; renderQuestion(); }
    else finish();
  }

  function finish() {
    clearTimer();
    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= 70;
    window.KalamStore.update(state => {
      state.scores[activeLevel] = Math.max(Number(state.scores[activeLevel] || 0), score);
      state.passed[activeLevel] = Boolean(state.passed[activeLevel] || passed);
    });
    $('quiz-panel').hidden = true;
    const stars = score >= 90 ? '★★★' : score >= 70 ? '★★☆' : score >= 50 ? '★☆☆' : '☆☆☆';
    const badge = passed ? levelBadges[activeLevel] : 'Terus Berlatih';
    $('result-panel').innerHTML = `<div class="result-character" id="result-character"></div><span class="section-kicker">HASIL EVALUASI ${levelNames[activeLevel].toUpperCase()}</span><div class="result-score">${score}</div><div class="result-stars">${stars}</div><h2>${passed ? 'Masya Allah, hebat!' : 'Jangan menyerah, ya!'}</h2><p>Kamu menjawab benar ${correctCount} dari ${questions.length} soal. ${passed ? 'Level berhasil diselesaikan dan level berikutnya terbuka.' : 'Nilai minimal untuk lulus adalah 70. Kamu bisa mencoba kembali.'}</p><div class="result-badge">🏅 ${badge}</div><div style="margin-top:20px;display:flex;justify-content:center;gap:9px;flex-wrap:wrap"><button class="btn btn-primary" id="result-retry">${passed ? 'Ulangi level' : 'Coba lagi'}</button><button class="btn btn-outline" id="result-back">Kembali ke level</button></div>`;
    $('result-panel').hidden = false;
    $('result-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
    const char = $('result-character');
    if (char) window.KalamApp?.mountMascot(char, passed ? 'mang' : 'shooky', 'Maskot hasil evaluasi', 'dancing');
    $('result-retry').addEventListener('click', () => start(activeLevel));
    $('result-back').addEventListener('click', () => { $('result-panel').hidden = true; $('quiz-panel').hidden = true; onChange(); $('level-grid').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    // Hasil tampil sebagai popup; maskot menari dan konfeti turun untuk semua hasil.
    window.KalamApp?.react(passed ? 'level' : 'wrong');
    window.KalamApp?.confetti();
    window.KalamApp?.toast(passed ? 'Lencana baru berhasil diraih!' : 'Tetap semangat. Coba sekali lagi!', passed ? '🏅' : '💜');
    onChange();
  }

  function init(options = {}) {
    onChange = options.onChange || (() => {});
    $('quiz-submit').addEventListener('click', () => {
      if ($('quiz-submit').dataset.next === 'true') nextOrFinish();
      else submitAnswer(false);
    });
    $('quiz-exit').addEventListener('click', () => {
      clearTimer();
      window.SpeechRecorder?.cancel?.();
      if (speakUrl) { URL.revokeObjectURL(speakUrl); speakUrl = null; }
      $('quiz-panel').hidden = true; $('result-panel').hidden = true; onChange();
    });
  }

  window.QuizEngine = { init, start, canStart, levelNames, levelBadges };
})();
