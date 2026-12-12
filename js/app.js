/* Aplikasi utama: navigasi, mufradat, istima', kalam, progres, dan interaksi maskot. */
(function () {
  const $ = id => document.getElementById(id);
  // Setiap maskot memiliki peran pembelajaran yang berbeda.
  const characters = {
    van: { emoji: '🐱', label: 'VAN', role: 'Penjaga semangat dan progres belajar' },
    tata: { emoji: '❤️', label: 'TATA', role: 'Merayakan jawaban yang benar' },
    cooky: { emoji: '🐰', label: 'COOKY', role: 'Teman latihan mufradat' },
    chimmy: { emoji: '🐶', label: 'CHIMMY', role: 'Pemandu kegiatan belajar' },
    koya: { emoji: '🐨', label: 'KOYA', role: 'Pengingat untuk beristirahat sejenak' },
    rj: { emoji: '🐑', label: 'RJ', role: 'Teman yang menenangkan dan memberi tips' },
    mang: { emoji: '🐴', label: 'MANG', role: 'Pemandu tantangan dan evaluasi' },
    shooky: { emoji: '🍪', label: 'SHOOKY', role: 'Penyemangat saat jawaban belum tepat' }
  };
  const mascotRoles = ['chimmy', 'tata', 'cooky', 'koya', 'rj', 'mang', 'shooky', 'van'];
  const speakingPrompts = [
    { arabic: 'أُحِبُّ تَعَلُّمَ اللُّغَةِ الْعَرَبِيَّةِ.', meaning: 'Saya suka belajar bahasa Arab.' },
    { arabic: 'هِوَايَتِيْ قِرَاءَةُ الْكُتُبِ وَمُمَارَسَةُ الرِّيَاضَةِ.', meaning: 'Hobi saya membaca buku dan berolahraga.' },
    { arabic: 'أُرِيْدُ أَنْ أَدْرُسَ فِي الْجَامِعَةِ بَعْدَ التَّخَرُّجِ.', meaning: 'Saya ingin kuliah di universitas setelah lulus.' },
    { arabic: 'يَجِبُ عَلَيْنَا أَنْ نُحَافِظَ عَلَى نَظَافَةِ الْبِيْئَةِ.', meaning: 'Kita harus menjaga kebersihan lingkungan.' },
    { arabic: 'أَسْتَخْدِمُ الْإِنْتَرْنِتَ لِلْبَحْثِ عَنِ الْمَعْلُوْمَاتِ.', meaning: 'Saya menggunakan internet untuk mencari informasi.' },
    { arabic: 'أَحْلَمُ أَنْ أَكُوْنَ مُعَلِّمًا نَافِعًا لِلْمُجْتَمَعِ.', meaning: 'Saya bercita-cita menjadi guru yang bermanfaat bagi masyarakat.' }
  ];
  const makhrajItems = [
    { letter: 'ع', name: '‘Ain', desc: 'Keluar dari bagian tengah tenggorokan. Suaranya harus jelas dan tidak berubah menjadi hamzah.', example: 'عِلْمٌ' },
    { letter: 'غ', name: 'Ghain', desc: 'Keluar dari bagian atas/dekat mulut pada tenggorokan. Berbunyi tebal dan bergetar ringan.', example: 'غُرْفَةٌ' },
    { letter: 'ح', name: 'Ḥa', desc: 'Keluar dari tengah tenggorokan. Hembuskan napas tanpa suara berat.', example: 'حَيَاةٌ' },
    { letter: 'خ', name: 'Kha', desc: 'Keluar dari bagian atas tenggorokan. Bunyi gesekan harus terdengar jelas.', example: 'خَيْرٌ' },
    { letter: 'ق', name: 'Qaf', desc: 'Pangkal lidah menyentuh langit-langit lunak bagian belakang. Ucapkan tebal.', example: 'قَلْبٌ' },
    { letter: 'ص', name: 'Shad', desc: 'Ujung lidah dekat pangkal gigi seri bawah. Bunyi “s” tebal.', example: 'صَبْرٌ' },
    { letter: 'ض', name: 'Dhad', desc: 'Sisi lidah menyentuh geraham atas. Latih perlahan agar tidak berubah menjadi د.', example: 'ضَوْءٌ' },
    { letter: 'ط', name: 'Tha', desc: 'Ujung lidah menyentuh pangkal gigi seri atas. Bunyi “t” tebal.', example: 'طَالِبٌ' },
    { letter: 'ظ', name: 'Zha', desc: 'Ujung lidah sedikit menyentuh ujung gigi seri atas. Bunyi “z” tebal.', example: 'ظِلٌّ' },
    { letter: 'ث', name: 'Tsa', desc: 'Ujung lidah sedikit keluar di antara gigi. Hembuskan bunyi seperti “th”.', example: 'ثَلَاثَةٌ' },
    { letter: 'ذ', name: 'Dzal', desc: 'Ujung lidah sedikit keluar di antara gigi. Suarakan seperti “dh”.', example: 'ذَهَبٌ' }
  ];
  let toastTimer = null, reactionTimer = null, lastListenWord = null, listenAnswered = false;
  let recordingBlob = null, recordingUrl = null;
  let audioContext = null;

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }

  function mountMascot(target, name, alt = '', extraClass = '') {
    if (!target) return;
    const info = characters[name] || characters.chimmy;
    target.classList.add('mascot');
    if (extraClass) target.classList.add(extraClass);
    target.title = `${info.label}: ${info.role}`;
    target.setAttribute('aria-label', `${info.label}. ${info.role}`);
    target.innerHTML = `<img src="assets/characters/${name}.png" alt="${escapeHtml(alt || info.label)}" loading="lazy"><span class="mascot-fallback" aria-hidden="true">${info.emoji}</span>`;
    const img = target.querySelector('img');
    const fallback = target.querySelector('.mascot-fallback');
    fallback.hidden = true;
    img.addEventListener('error', () => { img.hidden = true; fallback.hidden = false; }, { once: true });
  }

  function initMascots() {
    const stage = $('hero-mascots');
    mascotRoles.forEach((name, index) => {
      const node = document.createElement('div');
      node.className = 'hero-mascot';
      node.dataset.character = name;
      mountMascot(node, name, `${characters[name].label} — ${characters[name].role}`);
      stage.appendChild(node);
      node.addEventListener('click', () => {
        node.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18) rotate(8deg)' }, { transform: 'scale(1)' }], { duration: 420 });
        // Tiap karakter punya sapaan/reaksi khusus saat disentuh siswa.
        const reactionByCharacter = { chimmy: 'guide', tata: 'cheer', cooky: 'happy', koya: 'rest', rj: 'calm', mang: 'challenge', shooky: 'encourage', van: 'welcome' };
        react(reactionByCharacter[name] || 'happy');
      });
    });
    mountMascot($('daily-character'), 'shooky', 'Shooky penyemangat');
    mountMascot($('progress-runner'), 'cooky', 'Cooky penunjuk progres');
    mountMascot($('vocab-mascot'), 'cooky', 'Cooky maskot kosakata');
    mountMascot($('listen-mascot'), 'koya', 'Koya maskot istima');
    mountMascot($('listen-side-mascot'), 'rj', 'RJ memberi tips');
    mountMascot($('speak-mascot'), 'tata', 'Tata maskot kalam');
    mountMascot($('speak-side-mascot'), 'chimmy', 'Chimmy pemandu kalam');
    mountMascot($('test-mascot'), 'mang', 'Mang maskot evaluasi');
  }

  function toast(message, icon = '✨') {
    $('toast-icon').textContent = icon;
    $('toast-message').textContent = message;
    $('toast').classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => $('toast').classList.remove('show'), 3000);
  }

  function react(type) {
    const reactions = {
      correct: { name: 'tata', tag: 'YEAH! ✨', title: 'Jawaban benar!', text: 'Hebat! TATA ikut merayakan keberhasilanmu. Pertahankan semangat belajarmu!' },
      wrong: { name: 'shooky', tag: 'YOU CAN DO IT!', title: 'Jangan menyerah!', text: 'Tidak apa-apa jika belum tepat. SHOOKY menyemangatimu untuk mencoba sekali lagi.' },
      happy: { name: 'cooky', tag: 'LET’S GO!', title: 'Yay, semangat!', text: 'COOKY ikut senang menemani petualangan belajarmu. Terus bergerak maju!' },
      theme: { name: 'chimmy', tag: 'MISSION CLEAR!', title: 'Tema selesai!', text: 'CHIMMY bangga padamu! Satu tema berhasil kamu tuntaskan. Lanjutkan petualanganmu!' },
      level: { name: 'mang', tag: 'LEVEL UP!', title: 'Level berhasil dibuka!', text: 'MANG merayakan pencapaianmu! Kamu berhasil melewati tantangan dan membuka level berikutnya.' },
      rest: { name: 'koya', tag: 'TAKE A BREAK', title: 'Saatnya istirahat sejenak', text: 'KOYA mengingatkanmu untuk meregangkan badan, minum air, dan mengistirahatkan mata.' },
      calm: { name: 'rj', tag: 'YOU ARE DOING GREAT', title: 'Tarik napas, tetap tenang', text: 'RJ mengingatkanmu untuk belajar dengan santai. Tidak perlu terburu-buru, nikmati prosesnya.' },
      welcome: { name: 'van', tag: 'WELCOME, FRIEND!', title: 'Selamat datang kembali!', text: 'VAN siap menemanimu menjaga semangat dan menyelesaikan perjalanan bahasa Arabmu.' },
      cheer: { name: 'tata', tag: 'SEND LOVE! ❤️', title: 'Semangat belajar!', text: 'TATA mengirimkan energi positif untukmu. Setiap kata baru adalah satu langkah menuju kefasihan.' },
      guide: { name: 'chimmy', tag: 'FOLLOW ME! 🐾', title: 'CHIMMY siap memandu!', text: 'Ikuti petunjuk, dengarkan contoh, lalu berani berbicara. Kita belajar bersama!' },
      challenge: { name: 'mang', tag: 'READY FOR A CHALLENGE?', title: 'Ayo tantang dirimu!', text: 'MANG mengajakmu mencoba latihan baru. Berani mencoba adalah awal dari keberhasilan.' },
      encourage: { name: 'shooky', tag: 'KEEP TRYING! 🍪', title: 'Kamu pasti bisa!', text: 'SHOOKY mengingatkanmu bahwa salah bukan akhir. Tarik napas dan coba lagi dengan percaya diri.' }
    };
    const item = reactions[type] || reactions.happy;
    const character = $('reaction-character');
    character.classList.remove('dancing', 'comfort', 'pop-in');
    const animationClass = type === 'wrong' ? 'comfort' : (type === 'level' || type === 'theme' || type === 'correct') ? 'dancing' : 'pop-in';
    mountMascot(character, item.name, characters[item.name].label, animationClass);
    $('reaction-title').textContent = item.title;
    $('reaction-text').textContent = item.text;
    $('reaction-name').textContent = `${characters[item.name].label} · ${characters[item.name].role}`;
    $('reaction-tag').textContent = item.tag;
    const layer = $('reaction-layer');
    layer.dataset.reaction = type;
    layer.classList.remove('show');
    // Paksa browser mengulang animasi saat popup muncul berurutan.
    void layer.offsetWidth;
    layer.classList.add('show');
    window.clearTimeout(reactionTimer);
    reactionTimer = window.setTimeout(() => layer.classList.remove('show'), 2900);
    if (['correct', 'happy', 'theme', 'level', 'rest', 'calm', 'welcome', 'cheer', 'guide', 'challenge', 'encourage'].includes(type)) playTone('good');
    else if (type === 'wrong') playTone('bad');
  }

  function playTone(kind) {
    const state = window.KalamStore.get();
    if (state.muted) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioContext = audioContext || new AudioCtx();
      if (audioContext.state === 'suspended') audioContext.resume();
      const notes = kind === 'good' ? [660, 880] : kind === 'finish' ? [523, 659, 784] : [260, 190];
      notes.forEach((frequency, i) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = 'sine'; oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(.0001, audioContext.currentTime + i * .12);
        gain.gain.exponentialRampToValueAtTime(.08, audioContext.currentTime + i * .12 + .02);
        gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + i * .12 + .17);
        oscillator.connect(gain); gain.connect(audioContext.destination);
        oscillator.start(audioContext.currentTime + i * .12); oscillator.stop(audioContext.currentTime + i * .12 + .19);
      });
    } catch (_) { /* efek suara bukan fitur wajib */ }
  }

  function confetti() {
    const layer = $('confetti-layer');
    const symbols = ['✦', '♡', '★', '●'];
    const colors = ['#a78bfa', '#f9a8d4', '#60a5fa', '#facc15', '#8bd7b8'];
    for (let i = 0; i < 46; i++) {
      const piece = document.createElement('span');
      const kind = symbols[Math.floor(Math.random() * symbols.length)];
      piece.className = `confetti-piece ${kind === '♡' ? 'heart' : kind === '✦' || kind === '★' ? 'star' : ''}`;
      piece.textContent = kind;
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.color = colors[Math.floor(Math.random() * colors.length)];
      piece.style.background = kind === '●' ? colors[Math.floor(Math.random() * colors.length)] : 'transparent';
      piece.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
      piece.style.animationDelay = `${Math.random() * .7}s`;
      layer.appendChild(piece);
      window.setTimeout(() => piece.remove(), 3800);
    }
    playTone('finish');
  }

  function showPage(name) {
    document.querySelectorAll('.page').forEach(page => page.classList.toggle('active', page.id === `page-${name}`));
    document.querySelectorAll('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.page === name));
    $('main-nav').classList.remove('open'); $('menu-toggle').setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'evaluasi') renderLevels();
  }

  function initNavigation() {
    document.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
    document.querySelectorAll('[data-page-link]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); showPage(link.dataset.pageLink); }));
    document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.go)));
    $('menu-toggle').addEventListener('click', () => {
      const open = $('main-nav').classList.toggle('open'); $('menu-toggle').setAttribute('aria-expanded', String(open));
    });
    $('reaction-close').addEventListener('click', () => $('reaction-layer').classList.remove('show'));
    $('reaction-layer').addEventListener('click', event => { if (event.target === $('reaction-layer')) $('reaction-layer').classList.remove('show'); });
  }

  function renderThemes() {
    const select = $('theme-filter');
    select.innerHTML = '<option value="all">Semua tema</option>' + window.MUF_THEMES.map(theme => `<option value="${theme.id}">${theme.name}</option>`).join('');
    $('theme-chips').innerHTML = `<button class="theme-chip active" data-theme="all">✨ Semua tema</button>` + window.MUF_THEMES.map(theme => `<button class="theme-chip" data-theme="${theme.id}">${theme.icon} ${theme.name}</button>`).join('');
    $('theme-chips').querySelectorAll('[data-theme]').forEach(button => button.addEventListener('click', () => setThemeFilter(button.dataset.theme)));
    select.addEventListener('change', () => setThemeFilter(select.value));
  }

  function setThemeFilter(theme) {
    $('theme-filter').value = theme;
    $('theme-chips').querySelectorAll('[data-theme]').forEach(button => button.classList.toggle('active', button.dataset.theme === theme));
    renderVocab();
  }

  function themeName(id) { return window.MUF_THEMES.find(theme => theme.id === id)?.name || 'Mufradat'; }

  function renderVocab() {
    const query = $('vocab-search').value.trim().toLowerCase();
    const theme = $('theme-filter').value;
    const words = window.MUFRADAT.filter(word => (theme === 'all' || word.theme === theme) && [word.arabic, word.latin, word.meaning, word.example, word.exampleMeaning].join(' ').toLowerCase().includes(query));
    $('vocab-count').textContent = `${words.length} kosakata ditemukan`;
    $('vocab-grid').innerHTML = words.length ? words.map(word => `
      <article class="vocab-card" data-word-card="${word.id}" tabindex="0" aria-label="Kartu kosakata ${escapeHtml(word.meaning)}">
        <div class="vocab-inner">
          <div class="vocab-face vocab-front">
            <span class="vocab-theme">${escapeHtml(themeName(word.theme))}</span>
            <div class="vocab-arabic" lang="ar" dir="rtl">${escapeHtml(word.arabic)}</div>
            <div class="vocab-latin">${escapeHtml(word.latin)}</div>
            <div class="vocab-meaning">${escapeHtml(word.meaning)}</div>
            <span class="flip-hint">↻ Ketuk untuk melihat contoh</span>
            <div class="vocab-actions"><button class="mini-btn" data-speak-word="${word.id}">🔊 Dengar kata</button></div>
          </div>
          <div class="vocab-face vocab-back">
            <span class="back-title">CONTOH KALIMAT</span>
            <div class="back-arabic" lang="ar" dir="rtl">${escapeHtml(word.example)}</div>
            <div class="back-meaning">${escapeHtml(word.exampleMeaning)}</div>
            <div class="vocab-actions"><button class="mini-btn" data-speak-example="${word.id}">🔊 Dengar kalimat</button><button class="mini-btn" data-unflip="${word.id}">Balik ↻</button></div>
          </div>
        </div>
      </article>`).join('') : '<div class="empty-state">Tidak ada kosakata yang cocok. Coba kata kunci lain, ya! 🌷</div>';
    $('vocab-grid').querySelectorAll('[data-word-card]').forEach(card => {
      const flip = () => {
        if (card.classList.contains('flipped')) return;
        card.classList.add('flipped');
        const id = Number(card.dataset.wordCard);
        window.KalamStore.update(state => { if (!state.viewedWords.includes(id)) state.viewedWords.push(id); });
      };
      card.addEventListener('click', event => { if (!event.target.closest('button')) flip(); });
      card.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('button')) { event.preventDefault(); flip(); } });
    });
    $('vocab-grid').querySelectorAll('[data-speak-word]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); speakWord(Number(button.dataset.speakWord), false); }));
    $('vocab-grid').querySelectorAll('[data-speak-example]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); speakWord(Number(button.dataset.speakExample), true); }));
    $('vocab-grid').querySelectorAll('[data-unflip]').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); button.closest('.vocab-card').classList.remove('flipped'); }));
    updateCompleteButton();
  }

  function speakWord(id, example) {
    const word = window.MUFRADAT.find(item => item.id === id);
    if (!word) return;
    const result = window.ArabicSpeech.speakArabic(example ? word.example : word.arabic);
    toast(result.message, result.ok ? '🔊' : '⚠️');
  }

  function updateCompleteButton() {
    const theme = $('theme-filter').value;
    const panel = $('complete-theme-panel');
    const button = $('complete-theme');
    if (theme === 'all') {
      panel.querySelector('b').textContent = 'Pilih satu tema untuk ditandai selesai';
      panel.querySelector('small').textContent = 'Gunakan filter tema, pelajari semua kartu, lalu tandai tema tersebut selesai.';
      button.disabled = true; button.textContent = 'Pilih tema dahulu'; return;
    }
    const state = window.KalamStore.get();
    const themeWords = window.MUFRADAT.filter(word => word.theme === theme);
    const viewedCount = themeWords.filter(word => state.viewedWords.includes(word.id)).length;
    const done = state.completedThemes.includes(theme);
    panel.querySelector('b').textContent = done ? `Tema “${themeName(theme)}” sudah selesai!` : `Progres tema: ${viewedCount}/${themeWords.length} kartu dipelajari`;
    panel.querySelector('small').textContent = done ? 'Kamu bisa mengulang kartu kapan saja.' : 'Balik setiap kartu untuk melihat contoh kalimat sebelum menandai tema selesai.';
    button.disabled = done || viewedCount < themeWords.length;
    button.textContent = done ? '✓ Tema selesai' : viewedCount < themeWords.length ? `Pelajari ${themeWords.length - viewedCount} kartu lagi` : 'Tandai tema selesai ✓';
  }

  function initVocab() {
    renderThemes(); renderVocab();
    $('vocab-search').addEventListener('input', renderVocab);
    $('complete-theme').addEventListener('click', () => {
      const theme = $('theme-filter').value;
      if (theme === 'all') return toast('Pilih tema terlebih dahulu.', '📚');
      const state = window.KalamStore.get();
      const required = window.MUFRADAT.filter(word => word.theme === theme).map(word => word.id);
      if (!required.every(id => state.viewedWords.includes(id))) return toast('Balik semua kartu kosakata pada tema ini terlebih dahulu.', '💜');
      window.KalamStore.update(data => { if (!data.completedThemes.includes(theme)) data.completedThemes.push(theme); });
      react('theme'); toast(`Tema ${themeName(theme)} berhasil diselesaikan!`, '🎉');
    });
  }

  function startListeningQuestion() {
    const pool = window.MUFRADAT;
    let word = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && lastListenWord && word.id === lastListenWord.id) word = pool[(pool.indexOf(word) + 1) % pool.length];
    lastListenWord = word; listenAnswered = false;
    const wrong = pool.filter(item => item.id !== word.id).sort(() => Math.random() - .5).slice(0,3);
    const options = [word, ...wrong].sort(() => Math.random() - .5);
    $('listen-status').textContent = 'Dengarkan audio, lalu pilih arti yang tepat.';
    $('listen-options').innerHTML = options.map(option => `<button class="answer-option" data-listen-answer="${option.id}">${escapeHtml(option.meaning)}</button>`).join('');
    $('listen-next').disabled = true;
    $('listen-play').disabled = false;
    $('sound-visual').classList.remove('playing');
    $('listen-play').onclick = () => {
      const result = window.ArabicSpeech.speakArabic(word.arabic, { onend: () => $('sound-visual').classList.remove('playing') });
      if (result.ok) { $('sound-visual').classList.add('playing'); $('listen-status').textContent = result.message; }
      else $('listen-status').textContent = result.message;
    };
    $('listen-options').querySelectorAll('[data-listen-answer]').forEach(button => button.addEventListener('click', () => {
      if (listenAnswered) return;
      listenAnswered = true;
      const chosen = Number(button.dataset.listenAnswer);
      const correct = chosen === word.id;
      $('listen-options').querySelectorAll('button').forEach(option => {
        option.disabled = true;
        if (Number(option.dataset.listenAnswer) === word.id) option.classList.add('correct');
        else if (option === button) option.classList.add('wrong');
      });
      $('listen-status').textContent = correct ? `Tepat! ${word.arabic} berarti “${word.meaning}”.` : `Belum tepat. Jawaban yang benar: ${word.meaning} (${word.arabic}).`;
      $('listen-next').disabled = false;
      window.KalamStore.update(state => { state.listenCount += 1; });
      react(correct ? 'correct' : 'wrong');
    }));
  }

  function initListening() {
    $('speech-speed').addEventListener('change', () => window.ArabicSpeech.setRate($('speech-speed').value));
    $('listen-next').addEventListener('click', startListeningQuestion);
    startListeningQuestion();
  }

  function initSpeaking() {
    $('speaking-prompt').innerHTML = speakingPrompts.map((prompt,index) => `<option value="${index}">Latihan ${index + 1} — ${escapeHtml(prompt.meaning)}</option>`).join('');
    function updatePrompt() {
      const prompt = speakingPrompts[Number($('speaking-prompt').value) || 0];
      $('arabic-prompt').textContent = prompt.arabic; $('prompt-meaning').textContent = prompt.meaning;
    }
    $('speaking-prompt').addEventListener('change', updatePrompt);
    updatePrompt();
    $('speak-example').addEventListener('click', () => {
      const result = window.ArabicSpeech.speakArabic($('arabic-prompt').textContent);
      toast(result.message, result.ok ? '🔊' : '⚠️');
    });
    $('record-start').addEventListener('click', async () => {
      try {
        await window.SpeechRecorder.start();
        $('record-start').disabled = true; $('record-stop').disabled = false; $('record-play').disabled = true; $('record-reset').disabled = true;
        $('record-status').textContent = 'Sedang merekam... ucapkan kalimatmu.';
        $('record-pulse').classList.add('recording'); $('waveform').classList.add('active'); $('record-result').textContent = '';
      } catch (error) { $('record-status').textContent = error.message; toast(error.message, '🎙️'); }
    });
    $('record-stop').addEventListener('click', async () => {
      try {
        recordingBlob = await window.SpeechRecorder.stop();
        if (recordingUrl) URL.revokeObjectURL(recordingUrl);
        recordingUrl = URL.createObjectURL(recordingBlob);
        $('recorded-audio').src = recordingUrl;
        $('recorded-audio').hidden = false;
        $('record-start').disabled = false; $('record-stop').disabled = true; $('record-play').disabled = false; $('record-reset').disabled = false;
        $('record-status').textContent = 'Rekaman selesai. Dengarkan kembali suaramu.';
        $('record-pulse').classList.remove('recording'); $('waveform').classList.remove('active');
        $('record-result').textContent = 'Bagus! Bandingkan rekamanmu dengan contoh audio di atas.';
        window.KalamStore.update(state => { state.recordCount += 1; });
        playTone('good');
      } catch (error) { $('record-status').textContent = error.message; toast(error.message, '⚠️'); }
    });
    $('record-play').addEventListener('click', () => { if (recordingUrl) $('recorded-audio').play(); });
    $('record-reset').addEventListener('click', () => {
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      recordingUrl = null; recordingBlob = null; $('recorded-audio').removeAttribute('src'); $('recorded-audio').hidden = true;
      $('record-start').disabled = false; $('record-stop').disabled = true; $('record-play').disabled = true; $('record-reset').disabled = true;
      $('record-status').textContent = 'Mikrofon siap digunakan'; $('record-result').textContent = '';
    });
    $('check-pronunciation').addEventListener('click', async () => {
      $('recognition-note').textContent = 'Mendengarkan ucapanmu...';
      try {
        const result = await window.SpeechRecorder.checkPronunciation($('arabic-prompt').textContent);
        $('recognition-note').textContent = `Terdengar: “${result.transcript}” • perkiraan kecocokan ${result.similarity}%.`;
        toast('Pemeriksaan otomatis selesai. Nilai ini hanya perkiraan.', '🗣️');
      } catch (error) { $('recognition-note').textContent = error.message; }
    });
    $('makhraj-grid').innerHTML = makhrajItems.map(item => `<article class="makhraj-card"><div class="makhraj-letter" lang="ar">${escapeHtml(item.letter)}</div><div class="makhraj-name">${escapeHtml(item.name)}</div><div class="makhraj-desc">${escapeHtml(item.desc)}</div><div class="makhraj-example" lang="ar" dir="rtl">${escapeHtml(item.example)}</div><button class="mini-btn" type="button" data-makhraj-speak="${escapeHtml(item.example)}">🔊 Dengarkan contoh</button></article>`).join('');
    $('makhraj-grid').querySelectorAll('[data-makhraj-speak]').forEach(button => button.addEventListener('click', () => {
      const result = window.ArabicSpeech.speakArabic(button.dataset.makhrajSpeak);
      toast(result.message, result.ok ? '🔊' : '⚠️');
    }));
  }

  function renderLevels() {
    const state = window.KalamStore.get();
    const themesDone = state.completedThemes.length;
    $('unlock-notice').innerHTML = themesDone < 8
      ? `🔒 Evaluasi akhir terbuka setelah seluruh tema mufradat selesai. Progres saat ini: <b>${themesDone}/8 tema</b>. <button class="text-button" data-open-vocab="true">Lanjutkan mufradat →</button>`
      : '🎉 Semua tema selesai! Kamu sudah bisa mengikuti evaluasi akhir. Raih nilai minimal 70 untuk membuka level berikutnya.';
    const levels = [
      { id: 'mudah', title: 'Mudah', emoji: '🌱', desc: 'Pilihan ganda dan mencocokkan kosakata dengan artinya.', detail: '5 soal • Dasar', className: 'level-easy' },
      { id: 'sedang', title: 'Sedang', emoji: '🌟', desc: 'Menyimak audio, menyusun kalimat, dan melengkapi kalimat.', detail: '5 soal • Menengah', className: 'level-medium' },
      { id: 'luarBiasa', title: 'Luar Biasa', emoji: '🏆', desc: 'Rekam suara, susun kalimat panjang, dan jawab soal berbatas waktu.', detail: '4 soal • Tantangan', className: 'level-hard' }
    ];
    $('level-grid').innerHTML = levels.map((level,index) => {
      const allowed = window.QuizEngine.canStart(level.id);
      const passed = Boolean(state.passed[level.id]);
      const score = state.scores[level.id];
      return `<article class="level-card ${level.className} ${allowed ? '' : 'locked'}"><div class="level-emoji">${level.emoji}</div><h3>${level.title}</h3><p>${level.desc}</p><div class="level-meta"><span>${level.detail}</span><span>${passed ? '✓ Lulus' : allowed ? 'Terbuka' : '🔒 Terkunci'}</span></div><button class="btn ${allowed ? 'btn-primary' : 'btn-outline'}" data-start-level="${level.id}" ${allowed ? '' : 'disabled'}>${passed ? 'Ulangi level' : allowed ? 'Mulai tantangan' : 'Belum terbuka'}</button>${score !== undefined ? `<div class="level-score">Nilai terbaik: ${score}/100 ${passed ? '🏅' : ''}</div>` : ''}</article>`;
    }).join('');
    $('level-grid').querySelectorAll('[data-start-level]').forEach(button => button.addEventListener('click', () => window.QuizEngine.start(button.dataset.startLevel)));
    const openVocab = $('unlock-notice').querySelector('[data-open-vocab]');
    if (openVocab) openVocab.addEventListener('click', () => showPage('mufradat'));
  }

  function updateDashboard() {
    const state = window.KalamStore.get();
    const viewed = state.viewedWords.length;
    const themes = state.completedThemes.length;
    const percent = Math.round((viewed / window.MUFRADAT.length) * 60 + (themes / window.MUF_THEMES.length) * 40);
    const badgeCount = Object.values(state.passed || {}).filter(Boolean).length;
    $('stat-words').textContent = `${viewed}/${window.MUFRADAT.length}`;
    $('stat-listen').textContent = state.listenCount || 0;
    $('stat-record').textContent = state.recordCount || 0;
    $('stat-badges').textContent = `${badgeCount}/3`;
    $('progress-percent').textContent = `${percent}%`;
    $('progress-caption').textContent = percent >= 100 ? 'Luar biasa! Semua target tercapai.' : percent >= 50 ? 'Kamu sudah membuat kemajuan!' : 'Ayo mulai langkah pertamamu!';
    $('overall-progress').style.width = `${percent}%`;
    $('progress-runner').style.left = `${Math.min(98, Math.max(2, percent))}%`;
    $('theme-progress').textContent = `${themes} dari 8 tema`;
    if ($('complete-theme-panel')) updateCompleteButton();
    if ($('level-grid')) renderLevels();
  }

  function initSoundToggle() {
    const state = window.KalamStore.get();
    $('sound-toggle').classList.toggle('muted', Boolean(state.muted));
    $('sound-label').textContent = state.muted ? 'Suara mati' : 'Suara aktif';
    $('sound-toggle').setAttribute('aria-label', state.muted ? 'Aktifkan efek suara' : 'Matikan efek suara');
    $('sound-toggle').addEventListener('click', () => {
      const next = !window.KalamStore.get().muted;
      window.KalamStore.update(data => { data.muted = next; });
      $('sound-label').textContent = next ? 'Suara mati' : 'Suara aktif';
      $('sound-toggle').setAttribute('aria-label', next ? 'Aktifkan efek suara' : 'Matikan efek suara');
      toast(next ? 'Efek suara dimatikan.' : 'Efek suara diaktifkan.', next ? '🔇' : '♫');
      if (!next) playTone('good');
    });
  }

  function init() {
    initMascots(); initNavigation(); initVocab(); initListening(); initSpeaking(); initSoundToggle();
    $('today-label').textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    window.QuizEngine.init({ onChange: renderLevels });
    window.addEventListener('kalam:statechange', updateDashboard);
    window.addEventListener('beforeunload', () => {
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      window.SpeechRecorder?.cancel?.();
    });
    updateDashboard(); renderLevels();
  }

  window.KalamApp = { toast, react, confetti, mountMascot, showPage };
  document.addEventListener('DOMContentLoaded', init);
})();
