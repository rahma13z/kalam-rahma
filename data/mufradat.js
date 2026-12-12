/* Data mufradat: silakan tambah objek baru dengan struktur yang sama. */
window.MUF_THEMES = [
  { id: 'perkenalan', name: 'Perkenalan diri', icon: '👋', description: 'Mengenalkan identitas, keluarga, dan diri sendiri.' },
  { id: 'hobi', name: 'Hobi dan kegiatan', icon: '🎨', description: 'Menceritakan kesukaan dan kegiatan sehari-hari.' },
  { id: 'pendidikan', name: 'Pendidikan dan cita-cita', icon: '🎓', description: 'Membahas sekolah, pembelajaran, dan masa depan.' },
  { id: 'profesi', name: 'Pekerjaan dan profesi', icon: '🧑‍💼', description: 'Mengenal berbagai profesi dan dunia kerja.' },
  { id: 'teknologi', name: 'Teknologi dan media sosial', icon: '📱', description: 'Menggunakan teknologi secara cerdas dan bertanggung jawab.' },
  { id: 'kesehatan', name: 'Kesehatan', icon: '🌿', description: 'Menjaga tubuh, kebersihan, dan pola hidup sehat.' },
  { id: 'lingkungan', name: 'Lingkungan', icon: '🌎', description: 'Menjaga alam dan membicarakan isu lingkungan.' },
  { id: 'wisata', name: 'Perjalanan dan wisata', icon: '🧳', description: 'Menceritakan perjalanan, tempat, dan pengalaman wisata.' }
];

window.MUFRADAT = [
  // 1. Perkenalan diri
  { id: 1, theme: 'perkenalan', arabic: 'اِسْمٌ', latin: 'ismun', meaning: 'nama', example: 'اِسْمِيْ أَحْمَدُ.', exampleMeaning: 'Nama saya Ahmad.' },
  { id: 2, theme: 'perkenalan', arabic: 'عُمْرٌ', latin: '‘umrun', meaning: 'usia', example: 'عُمْرِيْ سَبْعَ عَشْرَةَ سَنَةً.', exampleMeaning: 'Usia saya tujuh belas tahun.' },
  { id: 3, theme: 'perkenalan', arabic: 'مَوْطِنٌ', latin: 'mawṭinun', meaning: 'tempat asal', example: 'مَوْطِنِيْ فِيْ بَانْدُونْجَ.', exampleMeaning: 'Tempat asal saya di Bandung.' },
  { id: 4, theme: 'perkenalan', arabic: 'جِنْسِيَّةٌ', latin: 'jinsiyyatun', meaning: 'kewarganegaraan', example: 'جِنْسِيَّتِيْ إِنْدُونِيْسِيَّةٌ.', exampleMeaning: 'Kewarganegaraan saya Indonesia.' },
  { id: 5, theme: 'perkenalan', arabic: 'طَالِبٌ', latin: 'ṭālibun', meaning: 'siswa laki-laki', example: 'أَنَا طَالِبٌ فِي الصَّفِّ الثَّانِي عَشَرَ.', exampleMeaning: 'Saya siswa kelas dua belas.' },
  { id: 6, theme: 'perkenalan', arabic: 'مَدْرَسَةٌ', latin: 'madrasatun', meaning: 'sekolah', example: 'مَدْرَسَتِيْ قَرِيْبَةٌ مِنَ الْبَيْتِ.', exampleMeaning: 'Sekolah saya dekat dari rumah.' },
  { id: 7, theme: 'perkenalan', arabic: 'أُسْرَةٌ', latin: 'usratun', meaning: 'keluarga', example: 'أُسْرَتِيْ مُحِبَّةٌ وَسَعِيْدَةٌ.', exampleMeaning: 'Keluarga saya penuh kasih dan bahagia.' },
  { id: 8, theme: 'perkenalan', arabic: 'هِوَايَةٌ', latin: 'hiwāyatun', meaning: 'hobi', example: 'هِوَايَتِيْ قِرَاءَةُ الْكُتُبِ.', exampleMeaning: 'Hobi saya membaca buku.' },
  { id: 9, theme: 'perkenalan', arabic: 'عُنْوَانٌ', latin: '‘unwānun', meaning: 'alamat', example: 'عُنْوَانِيْ فِي شَارِعِ النُّوْرِ.', exampleMeaning: 'Alamat saya di Jalan Nur.' },
  { id: 10, theme: 'perkenalan', arabic: 'تَعَارُفٌ', latin: 'ta‘ārufun', meaning: 'perkenalan', example: 'التَّعَارُفُ بَيْنَنَا جَمِيْلٌ.', exampleMeaning: 'Perkenalan di antara kita menyenangkan.' },

  // 2. Hobi dan kegiatan
  { id: 11, theme: 'hobi', arabic: 'قِرَاءَةٌ', latin: 'qirā’atun', meaning: 'membaca', example: 'أُحِبُّ قِرَاءَةَ الرِّوَايَاتِ.', exampleMeaning: 'Saya suka membaca novel.' },
  { id: 12, theme: 'hobi', arabic: 'كِتَابَةٌ', latin: 'kitābatun', meaning: 'menulis', example: 'كِتَابَةُ الْيَوْمِيَّاتِ هِوَايَتِيْ.', exampleMeaning: 'Menulis buku harian adalah hobi saya.' },
  { id: 13, theme: 'hobi', arabic: 'رِيَاضَةٌ', latin: 'riyāḍatun', meaning: 'olahraga', example: 'أُمَارِسُ الرِّيَاضَةَ كُلَّ صَبَاحٍ.', exampleMeaning: 'Saya berolahraga setiap pagi.' },
  { id: 14, theme: 'hobi', arabic: 'سِبَاحَةٌ', latin: 'sibāḥatun', meaning: 'berenang', example: 'السِّبَاحَةُ تُقَوِّي الْجِسْمَ.', exampleMeaning: 'Berenang menguatkan tubuh.' },
  { id: 15, theme: 'hobi', arabic: 'رَسْمٌ', latin: 'rasmun', meaning: 'menggambar', example: 'أَتَعَلَّمُ الرَّسْمَ فِي الْبَيْتِ.', exampleMeaning: 'Saya belajar menggambar di rumah.' },
  { id: 16, theme: 'hobi', arabic: 'طَبْخٌ', latin: 'ṭabkhun', meaning: 'memasak', example: 'أُمِّيْ تُحِبُّ الطَّبْخَ.', exampleMeaning: 'Ibu saya suka memasak.' },
  { id: 17, theme: 'hobi', arabic: 'سَفَرٌ', latin: 'safarun', meaning: 'bepergian', example: 'السَّفَرُ يُضِيْفُ خِبْرَةً جَدِيْدَةً.', exampleMeaning: 'Bepergian menambah pengalaman baru.' },
  { id: 18, theme: 'hobi', arabic: 'تَصْوِيْرٌ', latin: 'taṣwīrun', meaning: 'fotografi', example: 'أُحِبُّ تَصْوِيْرَ الطَّبِيْعَةِ.', exampleMeaning: 'Saya suka memotret alam.' },
  { id: 19, theme: 'hobi', arabic: 'مُوْسِيْقَى', latin: 'mūsīqā', meaning: 'musik', example: 'أَسْمَعُ الْمُوْسِيْقَى فِي وَقْتِ الْفَرَاغِ.', exampleMeaning: 'Saya mendengarkan musik pada waktu luang.' },
  { id: 20, theme: 'hobi', arabic: 'تَطَوُّعٌ', latin: 'taṭawwu‘un', meaning: 'kerelawanan', example: 'أُشَارِكُ فِي الْعَمَلِ التَّطَوُّعِيِّ.', exampleMeaning: 'Saya ikut dalam kegiatan sukarela.' },

  // 3. Pendidikan dan cita-cita
  { id: 21, theme: 'pendidikan', arabic: 'تَعْلِيْمٌ', latin: 'ta‘līmun', meaning: 'pendidikan', example: 'التَّعْلِيْمُ أَسَاسُ الْمُسْتَقْبَلِ.', exampleMeaning: 'Pendidikan adalah dasar masa depan.' },
  { id: 22, theme: 'pendidikan', arabic: 'جَامِعَةٌ', latin: 'jāmi‘atun', meaning: 'universitas', example: 'أُرِيْدُ أَنْ أَدْرُسَ فِي الْجَامِعَةِ.', exampleMeaning: 'Saya ingin kuliah di universitas.' },
  { id: 23, theme: 'pendidikan', arabic: 'تَخَصُّصٌ', latin: 'takhaṣṣuṣun', meaning: 'jurusan', example: 'تَخَصُّصِيْ هُوَ الطِّبُّ.', exampleMeaning: 'Jurusan saya adalah kedokteran.' },
  { id: 24, theme: 'pendidikan', arabic: 'مَنْحَةٌ', latin: 'manḥatun', meaning: 'beasiswa', example: 'أَحْلَمُ بِالْحُصُوْلِ عَلَى مَنْحَةٍ.', exampleMeaning: 'Saya bermimpi mendapatkan beasiswa.' },
  { id: 25, theme: 'pendidikan', arabic: 'اِمْتِحَانٌ', latin: 'imtiḥānun', meaning: 'ujian', example: 'أَسْتَعِدُّ لِلِامْتِحَانِ جَيِّدًا.', exampleMeaning: 'Saya mempersiapkan ujian dengan baik.' },
  { id: 26, theme: 'pendidikan', arabic: 'نَجَاحٌ', latin: 'najāḥun', meaning: 'keberhasilan', example: 'النَّجَاحُ يَحْتَاجُ إِلَى الْجُهْدِ.', exampleMeaning: 'Keberhasilan membutuhkan usaha.' },
  { id: 27, theme: 'pendidikan', arabic: 'مَكْتَبَةٌ', latin: 'maktabatun', meaning: 'perpustakaan', example: 'أَقْرَأُ الْكُتُبَ فِي الْمَكْتَبَةِ.', exampleMeaning: 'Saya membaca buku di perpustakaan.' },
  { id: 28, theme: 'pendidikan', arabic: 'مَعْرِفَةٌ', latin: 'ma‘rifatun', meaning: 'pengetahuan', example: 'الْقِرَاءَةُ تَزِيْدُ الْمَعْرِفَةَ.', exampleMeaning: 'Membaca menambah pengetahuan.' },
  { id: 29, theme: 'pendidikan', arabic: 'هَدَفٌ', latin: 'hadafun', meaning: 'tujuan', example: 'هَدَفِيْ أَنْ أَكُوْنَ مُعَلِّمًا.', exampleMeaning: 'Tujuan saya adalah menjadi guru.' },
  { id: 30, theme: 'pendidikan', arabic: 'مُسْتَقْبَلٌ', latin: 'mustaqbalun', meaning: 'masa depan', example: 'أُخَطِّطُ لِمُسْتَقْبَلِيْ.', exampleMeaning: 'Saya merencanakan masa depan saya.' },

  // 4. Pekerjaan dan profesi
  { id: 31, theme: 'profesi', arabic: 'طَبِيْبٌ', latin: 'ṭabībun', meaning: 'dokter', example: 'الطَّبِيْبُ يُعَالِجُ الْمَرْضَى.', exampleMeaning: 'Dokter mengobati orang sakit.' },
  { id: 32, theme: 'profesi', arabic: 'مُهَنْدِسٌ', latin: 'muhandisun', meaning: 'insinyur', example: 'الْمُهَنْدِسُ يَبْنِي الْجُسُوْرَ.', exampleMeaning: 'Insinyur membangun jembatan.' },
  { id: 33, theme: 'profesi', arabic: 'مُعَلِّمٌ', latin: 'mu‘allimun', meaning: 'guru laki-laki', example: 'الْمُعَلِّمُ يُعَلِّمُ الطُّلَّابَ.', exampleMeaning: 'Guru mengajar para siswa.' },
  { id: 34, theme: 'profesi', arabic: 'مُحَامٍ', latin: 'muḥāmin', meaning: 'pengacara', example: 'الْمُحَامِيْ يَدْفَعُ عَنِ الْحَقِّ.', exampleMeaning: 'Pengacara membela kebenaran.' },
  { id: 35, theme: 'profesi', arabic: 'مُبَرْمِجٌ', latin: 'mubarmijun', meaning: 'programmer', example: 'الْمُبَرْمِجُ يَكْتُبُ الشِّفْرَةَ.', exampleMeaning: 'Programmer menulis kode.' },
  { id: 36, theme: 'profesi', arabic: 'مُصَمِّمٌ', latin: 'muṣammimun', meaning: 'desainer', example: 'الْمُصَمِّمُ يُصَمِّمُ شِعَارًا جَمِيْلًا.', exampleMeaning: 'Desainer merancang logo yang indah.' },
  { id: 37, theme: 'profesi', arabic: 'مُزَارِعٌ', latin: 'muzāri‘un', meaning: 'petani', example: 'الْمُزَارِعُ يَزْرَعُ الْأَرُزَّ.', exampleMeaning: 'Petani menanam padi.' },
  { id: 38, theme: 'profesi', arabic: 'صَحَفِيٌّ', latin: 'ṣaḥafiyyun', meaning: 'wartawan', example: 'الصَّحَفِيُّ يَكْتُبُ الْأَخْبَارَ.', exampleMeaning: 'Wartawan menulis berita.' },
  { id: 39, theme: 'profesi', arabic: 'مُدِيْرٌ', latin: 'mudīrun', meaning: 'manajer', example: 'الْمُدِيْرُ يُنَظِّمُ الْعَمَلَ.', exampleMeaning: 'Manajer mengatur pekerjaan.' },
  { id: 40, theme: 'profesi', arabic: 'مُمَرِّضٌ', latin: 'mumarriḍun', meaning: 'perawat laki-laki', example: 'الْمُمَرِّضُ يُسَاعِدُ الْمَرْضَى.', exampleMeaning: 'Perawat membantu pasien.' },

  // 5. Teknologi dan media sosial
  { id: 41, theme: 'teknologi', arabic: 'تِكْنُوْلُوْجِيَا', latin: 'tiknūlūjiyā', meaning: 'teknologi', example: 'التِّكْنُوْلُوْجِيَا تُسَهِّلُ التَّعَلُّمَ.', exampleMeaning: 'Teknologi memudahkan pembelajaran.' },
  { id: 42, theme: 'teknologi', arabic: 'هَاتِفٌ ذَكِيٌّ', latin: 'hātifun zakiyyun', meaning: 'telepon pintar', example: 'أَسْتَخْدِمُ الْهَاتِفَ الذَّكِيَّ لِلدِّرَاسَةِ.', exampleMeaning: 'Saya menggunakan telepon pintar untuk belajar.' },
  { id: 43, theme: 'teknologi', arabic: 'حَاسُوْبٌ', latin: 'ḥāsūbun', meaning: 'komputer', example: 'أَكْتُبُ الْوَاجِبَ بِالْحَاسُوْبِ.', exampleMeaning: 'Saya menulis tugas dengan komputer.' },
  { id: 44, theme: 'teknologi', arabic: 'إِنْتَرْنِتْ', latin: 'internet', meaning: 'internet', example: 'أَبْحَثُ عَنِ الْمَعْلُوْمَاتِ فِي الْإِنْتَرْنِتِ.', exampleMeaning: 'Saya mencari informasi di internet.' },
  { id: 45, theme: 'teknologi', arabic: 'مَنْصَّةٌ', latin: 'manṣṣatun', meaning: 'platform', example: 'هٰذِهِ مَنْصَّةٌ لِلتَّعَلُّمِ.', exampleMeaning: 'Ini adalah platform untuk belajar.' },
  { id: 46, theme: 'teknologi', arabic: 'تَطْبِيْقٌ', latin: 'taṭbīqun', meaning: 'aplikasi', example: 'أَفْتَحُ تَطْبِيْقَ الْقَامُوْسِ.', exampleMeaning: 'Saya membuka aplikasi kamus.' },
  { id: 47, theme: 'teknologi', arabic: 'حِسَابٌ', latin: 'ḥisābun', meaning: 'akun', example: 'لَدَيَّ حِسَابٌ فِي وَسَائِلِ التَّوَاصُلِ.', exampleMeaning: 'Saya memiliki akun di media sosial.' },
  { id: 48, theme: 'teknologi', arabic: 'كَلِمَةُ الْمُرُوْرِ', latin: 'kalimatul murūri', meaning: 'kata sandi', example: 'لَا تُشَارِكْ كَلِمَةَ الْمُرُوْرِ.', exampleMeaning: 'Jangan membagikan kata sandi.' },
  { id: 49, theme: 'teknologi', arabic: 'خُصُوْصِيَّةٌ', latin: 'khuṣūṣiyyatun', meaning: 'privasi', example: 'يَجِبُ أَنْ نَحْمِيَ خُصُوْصِيَّتَنَا.', exampleMeaning: 'Kita harus melindungi privasi kita.' },
  { id: 50, theme: 'teknologi', arabic: 'مَعْلُوْمَاتٌ', latin: 'ma‘lūmātun', meaning: 'informasi', example: 'تَأَكَّدْ مِنْ صِحَّةِ الْمَعْلُوْمَاتِ.', exampleMeaning: 'Pastikan kebenaran informasi.' },

  // 6. Kesehatan
  { id: 51, theme: 'kesehatan', arabic: 'صِحَّةٌ', latin: 'ṣiḥḥatun', meaning: 'kesehatan', example: 'الصِّحَّةُ نِعْمَةٌ كَبِيْرَةٌ.', exampleMeaning: 'Kesehatan adalah nikmat yang besar.' },
  { id: 52, theme: 'kesehatan', arabic: 'مَرَضٌ', latin: 'maraḍun', meaning: 'penyakit', example: 'الْوِقَايَةُ خَيْرٌ مِنَ الْمَرَضِ.', exampleMeaning: 'Pencegahan lebih baik daripada penyakit.' },
  { id: 53, theme: 'kesehatan', arabic: 'دَوَاءٌ', latin: 'dawā’un', meaning: 'obat', example: 'يَأْخُذُ الْمَرِيْضُ الدَّوَاءَ.', exampleMeaning: 'Orang sakit meminum obat.' },
  { id: 54, theme: 'kesehatan', arabic: 'مُسْتَشْفًى', latin: 'mustashfan', meaning: 'rumah sakit', example: 'يَعْمَلُ أَبِيْ فِي الْمُسْتَشْفَى.', exampleMeaning: 'Ayah saya bekerja di rumah sakit.' },
  { id: 55, theme: 'kesehatan', arabic: 'عِيَادَةٌ', latin: '‘iyādatun', meaning: 'klinik', example: 'ذَهَبْتُ إِلَى الْعِيَادَةِ.', exampleMeaning: 'Saya pergi ke klinik.' },
  { id: 56, theme: 'kesehatan', arabic: 'تَغْذِيَةٌ', latin: 'taghdhiyatun', meaning: 'gizi', example: 'التَّغْذِيَةُ السَّلِيْمَةُ مُهِمَّةٌ.', exampleMeaning: 'Gizi yang baik itu penting.' },
  { id: 57, theme: 'kesehatan', arabic: 'تَمَارِيْنُ', latin: 'tamārīnu', meaning: 'latihan / olahraga', example: 'أَقُوْمُ بِالتَّمَارِيْنِ كُلَّ يَوْمٍ.', exampleMeaning: 'Saya melakukan latihan setiap hari.' },
  { id: 58, theme: 'kesehatan', arabic: 'نَوْمٌ', latin: 'nawmun', meaning: 'tidur', example: 'النَّوْمُ الْكَافِيْ يُفِيْدُ الْجِسْمَ.', exampleMeaning: 'Tidur yang cukup bermanfaat bagi tubuh.' },
  { id: 59, theme: 'kesehatan', arabic: 'نَظَافَةٌ', latin: 'naẓāfatun', meaning: 'kebersihan', example: 'النَّظَافَةُ مِنَ الْإِيْمَانِ.', exampleMeaning: 'Kebersihan adalah bagian dari iman.' },
  { id: 60, theme: 'kesehatan', arabic: 'أَلَمٌ', latin: 'alamun', meaning: 'rasa sakit', example: 'أَشْعُرُ بِأَلَمٍ فِي رَأْسِيْ.', exampleMeaning: 'Saya merasa sakit di kepala.' },

  // 7. Lingkungan
  { id: 61, theme: 'lingkungan', arabic: 'بِيْئَةٌ', latin: 'bī’atun', meaning: 'lingkungan', example: 'يَجِبُ أَنْ نَحْمِيَ الْبِيْئَةَ.', exampleMeaning: 'Kita harus melindungi lingkungan.' },
  { id: 62, theme: 'lingkungan', arabic: 'تَلَوُّثٌ', latin: 'talawwuthun', meaning: 'pencemaran', example: 'تَلَوُّثُ الْهَوَاءِ خَطِيْرٌ.', exampleMeaning: 'Pencemaran udara berbahaya.' },
  { id: 63, theme: 'lingkungan', arabic: 'نُفَايَاتٌ', latin: 'nufāyātun', meaning: 'sampah / limbah', example: 'لَا تَرْمِ النُّفَايَاتِ فِي النَّهْرِ.', exampleMeaning: 'Jangan membuang sampah ke sungai.' },
  { id: 64, theme: 'lingkungan', arabic: 'إِعَادَةُ التَّدْوِيْرِ', latin: 'i‘ādatut tadwīri', meaning: 'daur ulang', example: 'إِعَادَةُ التَّدْوِيْرِ تُقَلِّلُ النُّفَايَاتِ.', exampleMeaning: 'Daur ulang mengurangi sampah.' },
  { id: 65, theme: 'lingkungan', arabic: 'طَاقَةٌ', latin: 'ṭāqatun', meaning: 'energi', example: 'نَحْتَاجُ إِلَى طَاقَةٍ نَظِيْفَةٍ.', exampleMeaning: 'Kita membutuhkan energi bersih.' },
  { id: 66, theme: 'lingkungan', arabic: 'مَاءٌ', latin: 'mā’un', meaning: 'air', example: 'الْمَاءُ ضَرُوْرِيٌّ لِلْحَيَاةِ.', exampleMeaning: 'Air penting bagi kehidupan.' },
  { id: 67, theme: 'lingkungan', arabic: 'هَوَاءٌ', latin: 'hawā’un', meaning: 'udara', example: 'نَحْتَاجُ إِلَى هَوَاءٍ نَقِيٍّ.', exampleMeaning: 'Kita membutuhkan udara bersih.' },
  { id: 68, theme: 'lingkungan', arabic: 'غَابَةٌ', latin: 'ghābatun', meaning: 'hutan', example: 'الْغَابَةُ مَوْطِنُ الْحَيَوَانَاتِ.', exampleMeaning: 'Hutan adalah tempat tinggal hewan.' },
  { id: 69, theme: 'lingkungan', arabic: 'مَحْمِيَّةٌ', latin: 'maḥmiyyatun', meaning: 'kawasan lindung', example: 'هٰذِهِ مَحْمِيَّةٌ طَبِيْعِيَّةٌ.', exampleMeaning: 'Ini adalah kawasan lindung alam.' },
  { id: 70, theme: 'lingkungan', arabic: 'مُنَاخٌ', latin: 'munākhun', meaning: 'iklim', example: 'يَتَغَيَّرُ الْمُنَاخُ فِي الْعَالَمِ.', exampleMeaning: 'Iklim di dunia sedang berubah.' },

  // 8. Perjalanan dan wisata
  { id: 71, theme: 'wisata', arabic: 'رِحْلَةٌ', latin: 'riḥlatun', meaning: 'perjalanan', example: 'قُمْنَا بِرِحْلَةٍ إِلَى الْجَبَلِ.', exampleMeaning: 'Kami melakukan perjalanan ke gunung.' },
  { id: 72, theme: 'wisata', arabic: 'سِيَاحَةٌ', latin: 'siyāḥatun', meaning: 'pariwisata', example: 'السِّيَاحَةُ تُنْعِشُ الِاقْتِصَادَ.', exampleMeaning: 'Pariwisata menggerakkan perekonomian.' },
  { id: 73, theme: 'wisata', arabic: 'مَطَارٌ', latin: 'maṭārun', meaning: 'bandara', example: 'نَصِلُ إِلَى الْمَطَارِ مُبَكِّرًا.', exampleMeaning: 'Kami tiba di bandara lebih awal.' },
  { id: 74, theme: 'wisata', arabic: 'تَذْكِرَةٌ', latin: 'tadhkiratun', meaning: 'tiket', example: 'اِشْتَرَيْتُ تَذْكِرَةَ الطَّائِرَةِ.', exampleMeaning: 'Saya membeli tiket pesawat.' },
  { id: 75, theme: 'wisata', arabic: 'جَوَازُ السَّفَرِ', latin: 'jawāzus safari', meaning: 'paspor', example: 'جَوَازُ السَّفَرِ وَثِيْقَةٌ مُهِمَّةٌ.', exampleMeaning: 'Paspor adalah dokumen penting.' },
  { id: 76, theme: 'wisata', arabic: 'فُنْدُقٌ', latin: 'funduqun', meaning: 'hotel', example: 'حَجَزْنَا غُرْفَةً فِي الْفُنْدُقِ.', exampleMeaning: 'Kami memesan kamar di hotel.' },
  { id: 77, theme: 'wisata', arabic: 'مَتْحَفٌ', latin: 'matḥafun', meaning: 'museum', example: 'زُرْنَا الْمَتْحَفَ التَّارِيْخِيَّ.', exampleMeaning: 'Kami mengunjungi museum sejarah.' },
  { id: 78, theme: 'wisata', arabic: 'شَاطِئٌ', latin: 'syāṭi’un', meaning: 'pantai', example: 'الْبَحْرُ جَمِيْلٌ عَلَى الشَّاطِئِ.', exampleMeaning: 'Laut terlihat indah di pantai.' },
  { id: 79, theme: 'wisata', arabic: 'خَرِيْطَةٌ', latin: 'kharīṭatun', meaning: 'peta', example: 'أَسْتَخْدِمُ الْخَرِيْطَةَ لِمَعْرِفَةِ الطَّرِيْقِ.', exampleMeaning: 'Saya menggunakan peta untuk mengetahui jalan.' },
  { id: 80, theme: 'wisata', arabic: 'مَعْلَمٌ سِيَاحِيٌّ', latin: 'ma‘lamun siyāḥiyyun', meaning: 'objek wisata', example: 'هٰذَا مَعْلَمٌ سِيَاحِيٌّ مَشْهُوْرٌ.', exampleMeaning: 'Ini adalah objek wisata yang terkenal.' }
];
