/* Fitur suara Arab, perekaman mikrofon, dan pemeriksaan pelafalan opsional. */
(function () {
  let speechRate = 1;
  let currentRecorder = null;
  let currentStream = null;
  let chunks = [];

  function arabicVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return voices.find(v => /^ar[-_]?SA/i.test(v.lang)) || voices.find(v => /^ar\b/i.test(v.lang)) || null;
  }

  function speakArabic(text, options = {}) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      return { ok: false, message: 'Browser ini belum mendukung fitur suara. Gunakan Chrome versi terbaru.' };
    }
    if (!text) return { ok: false, message: 'Teks audio belum tersedia.' };
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = arabicVoice();
      utterance.lang = 'ar-SA';
      utterance.rate = options.rate || speechRate;
      utterance.pitch = 1;
      if (voice) utterance.voice = voice;
      if (typeof options.onend === 'function') utterance.onend = options.onend;
      if (typeof options.onerror === 'function') utterance.onerror = options.onerror;
      window.speechSynthesis.speak(utterance);
      return {
        ok: true,
        voiceFound: Boolean(voice),
        message: voice ? 'Audio bahasa Arab sedang diputar.' : 'Suara Arab khusus tidak ditemukan. Browser mencoba suara bawaan ar-SA; pelafalan mungkin kurang akurat. Periksa pengaturan suara perangkat.'
      };
    } catch (error) {
      return { ok: false, message: 'Suara tidak dapat diputar. Periksa dukungan text-to-speech pada perangkatmu.' };
    }
  }

  function setRate(rate) { speechRate = Number(rate) === 0.75 ? 0.75 : 1; }
  function getRate() { return speechRate; }
  function supported() { return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; }

  async function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      throw new Error('Browser ini belum mendukung perekaman suara. Gunakan Chrome terbaru melalui HTTPS.');
    }
    if (!window.isSecureContext && location.hostname !== 'localhost') {
      throw new Error('Mikrofon membutuhkan koneksi aman (HTTPS). Buka situs melalui Vercel atau localhost.');
    }
    if (currentRecorder && currentRecorder.state === 'recording') throw new Error('Perekaman sedang berlangsung.');
    try {
      currentStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        throw new Error('Izin mikrofon belum diberikan. Izinkan akses mikrofon pada pengaturan situs/browser.');
      }
      if (error.name === 'NotFoundError') throw new Error('Mikrofon tidak ditemukan pada perangkat ini.');
      throw new Error('Mikrofon tidak dapat diakses. Periksa koneksi dan izin perangkatmu.');
    }
    chunks = [];
    const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
    const mimeType = preferred.find(type => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(type));
    currentRecorder = mimeType ? new MediaRecorder(currentStream, { mimeType }) : new MediaRecorder(currentStream);
    currentRecorder.ondataavailable = event => { if (event.data && event.data.size) chunks.push(event.data); };
    currentRecorder.start();
    return true;
  }

  function stopRecording() {
    return new Promise((resolve, reject) => {
      if (!currentRecorder || currentRecorder.state !== 'recording') {
        reject(new Error('Belum ada rekaman yang aktif.'));
        return;
      }
      currentRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: currentRecorder.mimeType || 'audio/webm' });
        if (currentStream) currentStream.getTracks().forEach(track => track.stop());
        currentStream = null;
        resolve(blob);
      };
      currentRecorder.onerror = () => reject(new Error('Terjadi kesalahan saat merekam suara.'));
      currentRecorder.stop();
    });
  }

  function cancelRecording() {
    return new Promise(resolve => {
      const recorder = currentRecorder;
      const stopTracks = () => {
        if (currentStream) currentStream.getTracks().forEach(track => track.stop());
        currentStream = null;
        chunks = [];
        resolve();
      };
      if (recorder && recorder.state === 'recording') {
        recorder.onstop = stopTracks;
        recorder.onerror = stopTracks;
        try { recorder.stop(); } catch (_) { stopTracks(); }
      } else stopTracks();
    });
  }

  function isRecording() { return Boolean(currentRecorder && currentRecorder.state === 'recording'); }

  function normalizeArabic(value) {
    return String(value || '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[إأآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/[\u0610-\u061A\u06D6-\u06ED]/g, '')
      .replace(/[.,!?،؛:]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let previous = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const old = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
        previous = old;
      }
    }
    return row[b.length];
  }

  function checkPronunciation(targetText) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return Promise.reject(new Error('Fitur pengenal suara belum didukung browser ini. Kamu tetap bisa membandingkan rekaman secara manual.'));
    return new Promise((resolve, reject) => {
      const recognition = new Recognition();
      recognition.lang = 'ar-SA';
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = event => {
        const transcript = event.results[0][0].transcript || '';
        const target = normalizeArabic(targetText).replace(/ /g, '');
        const heard = normalizeArabic(transcript).replace(/ /g, '');
        if (!heard) return reject(new Error('Suara belum berhasil dikenali. Coba ucapkan lebih jelas.'));
        const distance = levenshtein(target, heard);
        const similarity = Math.max(0, Math.round((1 - distance / Math.max(target.length, heard.length, 1)) * 100));
        resolve({ transcript, similarity });
      };
      recognition.onerror = event => reject(new Error(event.error === 'not-allowed' ? 'Izin mikrofon untuk pengenal suara belum diberikan.' : 'Suara belum dapat dikenali. Silakan coba lagi.'));
      recognition.onnomatch = () => reject(new Error('Belum ada ucapan yang cocok. Coba ulangi dengan lebih jelas.'));
      recognition.onend = () => {};
      try { recognition.start(); } catch (error) { reject(new Error('Pengenal suara sedang digunakan. Tunggu sebentar lalu coba lagi.')); }
    });
  }

  window.ArabicSpeech = { speakArabic, setRate, getRate, supported, arabicVoice };
  window.SpeechRecorder = { start: startRecording, stop: stopRecording, cancel: cancelRecording, isRecording, checkPronunciation };
  if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = () => {};
})();
