/* Bank soal evaluasi. Jawaban benar menggunakan indeks pilihan (mulai dari 0). */
window.SOAL = {
  mudah: [
    { type: 'mcq', question: 'Apa arti kata اِسْمٌ?', options: ['Usia', 'Nama', 'Alamat', 'Keluarga'], answer: 1, explanation: 'اِسْمٌ berarti nama.' },
    { type: 'mcq', question: 'Pilih bahasa Arab untuk “sekolah”.', options: ['مَكْتَبَةٌ', 'جَامِعَةٌ', 'مَدْرَسَةٌ', 'مُسْتَشْفًى'], answer: 2, explanation: 'مَدْرَسَةٌ berarti sekolah.' },
    { type: 'match', question: 'Cocokkan kosakata dengan artinya.', pairs: [{ word: 'طَبِيْبٌ', meaning: 'Dokter' }, { word: 'مَطَارٌ', meaning: 'Bandara' }, { word: 'بِيْئَةٌ', meaning: 'Lingkungan' }, { word: 'مَكْتَبَةٌ', meaning: 'Perpustakaan' }] },
    { type: 'mcq', question: 'مُسْتَقْبَلٌ memiliki arti ....', options: ['Masa depan', 'Masa lalu', 'Pekerjaan', 'Perjalanan'], answer: 0, explanation: 'مُسْتَقْبَلٌ berarti masa depan.' },
    { type: 'mcq', question: 'Apa arti جَوَازُ السَّفَرِ?', options: ['Tiket', 'Hotel', 'Peta', 'Paspor'], answer: 3, explanation: 'جَوَازُ السَّفَرِ berarti paspor.' }
  ],
  sedang: [
    { type: 'listen', question: 'Dengarkan kata berikut, lalu pilih artinya.', audio: 'صِحَّةٌ', options: ['Kesehatan', 'Pencemaran', 'Kebersihan', 'Perjalanan'], answer: 0, explanation: 'صِحَّةٌ berarti kesehatan.' },
    { type: 'order', question: 'Susun kata berikut menjadi kalimat yang benar.', words: ['الْعَرَبِيَّةَ', 'أُحِبُّ', 'اللُّغَةَ'], answer: ['أُحِبُّ', 'اللُّغَةَ', 'الْعَرَبِيَّةَ'], meaning: 'Saya menyukai bahasa Arab.' },
    { type: 'fill', question: 'Lengkapi kalimat: أَنَا طَالِبٌ فِي .... الثَّانِي عَشَرَ.', answer: ['الصَّفِّ'], hint: 'Artinya: Saya siswa di kelas dua belas.', explanation: 'Kata yang tepat adalah الصَّفِّ (kelas).' },
    { type: 'listen', question: 'Dengarkan kalimat berikut, lalu pilih artinya.', audio: 'أُحِبُّ قِرَاءَةَ الْكُتُبِ.', options: ['Saya suka menulis buku.', 'Saya suka membaca buku.', 'Saya membeli banyak buku.', 'Saya menyimpan buku di rumah.'], answer: 1, explanation: 'أُحِبُّ قِرَاءَةَ الْكُتُبِ berarti saya suka membaca buku.' },
    { type: 'order', question: 'Susun kalimat tentang menjaga lingkungan.', words: ['الْبِيْئَةَ', 'نَحْمِيَ', 'يَجِبُ', 'أَنْ'], answer: ['يَجِبُ', 'أَنْ', 'نَحْمِيَ', 'الْبِيْئَةَ'], meaning: 'Kita harus melindungi lingkungan.' }
  ],
  luarBiasa: [
    { type: 'speak', question: 'Rekam suaramu mengucapkan kalimat berikut.', prompt: 'أُرِيْدُ أَنْ أَكُوْنَ طَبِيْبًا فِي الْمُسْتَقْبَلِ.', meaning: 'Saya ingin menjadi dokter pada masa depan.' },
    { type: 'order', question: 'Susun kalimat panjang berikut dengan urutan yang tepat.', words: ['أَسْتَخْدِمُ', 'الْإِنْتَرْنِتَ', 'لِلتَّعَلُّمِ', 'كُلَّ', 'يَوْمٍ'], answer: ['أَسْتَخْدِمُ', 'الْإِنْتَرْنِتَ', 'لِلتَّعَلُّمِ', 'كُلَّ', 'يَوْمٍ'], meaning: 'Saya menggunakan internet untuk belajar setiap hari.' },
    { type: 'timed', question: 'Pilih arti yang tepat sebelum waktu habis: تَلَوُّثٌ', options: ['Penghijauan', 'Pencemaran', 'Energi', 'Cuaca'], answer: 1, seconds: 20, explanation: 'تَلَوُّثٌ berarti pencemaran.' },
    { type: 'timed', question: 'Apa arti مَنْحَةٌ?', options: ['Beasiswa', 'Ujian', 'Tujuan', 'Pengetahuan'], answer: 0, seconds: 20, explanation: 'مَنْحَةٌ berarti beasiswa.' }
  ]
};
