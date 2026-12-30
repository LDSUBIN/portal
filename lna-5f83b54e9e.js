/* L&D Portal · modul LNA (PERF-11) */

/* ===================== LNA — bank pertanyaan (LNA-03) =====================
 * Setiap pilihan = { k: kunci, id: teks Indonesia (layar), en: teks Inggris (layar EN + PDF) }.
 * Sumber: LNA Conversation Form 2025, Leadership at Hilton (e-book + LD155 Trait Definitions), 2026 Performance Rating Guidelines,
 * Mager & Pipe (1997) dan Gilbert BEM (1978) untuk diagnosis "apakah ini masalah training?". Lihat review/lna/LNA-Analisis-dan-Desain-2026-12-23.md
 */
var LNA_BANK = {
  values: [
    { k: "hospitality", id: "Hospitality", en: "Hospitality", dId: "Kami bersemangat memberikan pengalaman Tamu yang luar biasa", dEn: "We are passionate about delivering exceptional Guest experiences", ic: "🛎" },
    { k: "integrity", id: "Integrity", en: "Integrity", dId: "Kami melakukan hal yang benar, setiap saat", dEn: "We do the right thing, all the time", lock: true },
    { k: "leadership", id: "Leadership", en: "Leadership", dId: "Kami pemimpin di industri dan komunitas yang bermimpi besar, menginspirasi, dan mewujudkannya", dEn: "We are leaders in our industry and in our communities who dream big, inspire others, and make it happen" },
    { k: "teamwork", id: "Teamwork", en: "Teamwork", dId: "Kami pemain tim dalam segala hal", dEn: "We are team players in everything we do" },
    { k: "ownership", id: "Ownership", en: "Ownership", dId: "Kami pemilik atas tindakan dan keputusan kami", dEn: "We are owners of our actions and decisions" },
    { k: "now", id: "Now", en: "Now", dId: "Kami bekerja dengan rasa urgensi dan disiplin", dEn: "We operate with a sense of urgency and discipline" }
  ],
  focus: {
    hospitality: [
      { k: "H1", t: "S", g: "Kehangatan & layanan personal", gEn: "Warmth & personalised service", id: "Mengantisipasi kebutuhan tamu & layanan personal", en: "Anticipating guest needs and personalised service" },
      { k: "H8", t: "S", g: "Kehangatan & layanan personal", gEn: "Warmth & personalised service", id: "CARE: kehangatan DoubleTree (cookie moment, sapaan)", en: "DoubleTree CARE culture (warm welcome, cookie moment)" },
      { k: "H10", t: "T", g: "Kehangatan & layanan personal", gEn: "Warmth & personalised service", id: "Personalisasi dari data tamu (preferensi, riwayat menginap, catatan di OnQ)", en: "Personalisation from guest data (preferences, stay history, OnQ notes)" },
      { k: "H15", t: "S", g: "Kehangatan & layanan personal", gEn: "Warmth & personalised service", id: "Menciptakan momen berkesan bagi tamu (surprise & delight)", en: "Creating memorable moments for guests (surprise and delight)" },
      { k: "H9", t: "S", g: "Kehangatan & layanan personal", gEn: "Warmth & personalised service", id: "Melayani tamu dari beragam budaya, bahasa, & kebutuhan khusus (termasuk disabilitas)", en: "Serving guests of diverse cultures, languages and special needs (including disability)" },
      { k: "H5", t: "S", g: "Komunikasi & penanganan keluhan", gEn: "Communication & complaint handling", id: "Komunikasi dengan tamu & etiket telepon", en: "Guest communication and telephone etiquette" },
      { k: "H2", t: "S", g: "Komunikasi & penanganan keluhan", gEn: "Communication & complaint handling", id: "Service recovery dengan HEART (Make It Right)", en: "Service recovery using HEART (Make It Right)" },
      { k: "H11", t: "S", g: "Komunikasi & penanganan keluhan", gEn: "Communication & complaint handling", id: "Menghadapi tamu sulit atau emosional dengan tenang & empati", en: "Handling difficult or emotional guests calmly and with empathy" },
      { k: "H16", t: "T", g: "Komunikasi & penanganan keluhan", gEn: "Communication & complaint handling", id: "Layanan digital tamu (Hilton Honors app, Digital Key, chat, respons review online)", en: "Digital guest service (Hilton Honors app, Digital Key, chat, online review responses)" },
      { k: "H4", t: "T", g: "Standar brand, produk & penjualan", gEn: "Brand standards, product & sales", id: "Standar brand DoubleTree & kesiapan QA Audit", en: "DoubleTree brand standards and QA audit readiness" },
      { k: "H7", t: "T", g: "Standar brand, produk & penjualan", gEn: "Brand standards, product & sales", id: "Kecepatan & konsistensi layanan sesuai standar", en: "Speed and consistency of service to standard" },
      { k: "H14", t: "T", g: "Standar brand, produk & penjualan", gEn: "Brand standards, product & sales", id: "Kualitas & kebersihan produk (kamar, makanan & minuman, area publik)", en: "Product quality and cleanliness (rooms, food and beverage, public areas)" },
      { k: "H12", t: "T", g: "Standar brand, produk & penjualan", gEn: "Brand standards, product & sales", id: "Grooming, penampilan, & bahasa tubuh sesuai standar brand", en: "Grooming, appearance and body language to brand standard" },
      { k: "H3", t: "T", g: "Standar brand, produk & penjualan", gEn: "Brand standards, product & sales", id: "Hilton Honors: sambutan \"Reliable & Friendly\" & enrolment", en: "Hilton Honors \"Reliable & Friendly\" welcome and enrolment" },
      { k: "H6", t: "T", g: "Standar brand, produk & penjualan", gEn: "Brand standards, product & sales", id: "Pengetahuan produk/menu & upselling", en: "Product / menu knowledge and upselling" }
    ],
    leadership: [
      { k: "L1", t: "S", g: "Dream Big", gEn: "Dream Big", id: "Rasa ingin tahu & mendengar aktif (Intellectually curious)", en: "Intellectual curiosity and active listening (Dream Big)" },
      { k: "L2", t: "S", g: "Dream Big", gEn: "Dream Big", id: "Menetapkan visi & tujuan tim yang jelas (Driven by purpose)", en: "Setting a clear team vision and goals (Dream Big – Driven by purpose)" },
      { k: "L3", t: "S", g: "Dream Big", gEn: "Dream Big", id: "Pola pikir positif & melihat gambaran besar hotel (Optimistic, enterprise lens)", en: "Optimism and an enterprise-wide perspective (Dream Big)" },
      { k: "L4", t: "S", g: "Inspire Others", gEn: "Inspire Others", id: "Delegasi & memberdayakan tim (Empowering)", en: "Delegation and empowering team members (Inspire Others)" },
      { k: "L5", t: "S", g: "Inspire Others", gEn: "Inspire Others", id: "Coaching & mentoring anggota tim", en: "Coaching and mentoring team members (Inspire Others)" },
      { k: "L6", t: "S", g: "Inspire Others", gEn: "Inspire Others", id: "Komunikasi efektif sebagai pemimpin & storytelling (briefing yang menggerakkan)", en: "Effective communication as a leader and storytelling (Inspire Others)" },
      { k: "L7", t: "S", g: "Inspire Others", gEn: "Inspire Others", id: "Memberi feedback jujur & menghargai pencapaian (Authentic, celebrates wins)", en: "Giving honest feedback and recognising wins (Inspire Others – Authentic)" },
      { k: "L8", t: "S", g: "Inspire Others", gEn: "Inspire Others", id: "Kepemimpinan inklusif & executive presence", en: "Inclusive leadership and executive presence (Inspire Others)" },
      { k: "L9", t: "S", g: "Make It Happen", gEn: "Make It Happen", id: "Memprioritaskan & merencanakan kerja (Ruthless prioritization)", en: "Ruthless prioritisation and work planning (Make It Happen)" },
      { k: "L10", t: "S", g: "Make It Happen", gEn: "Make It Happen", id: "Tetap tenang & tangguh di bawah tekanan (Resilient)", en: "Resilience and staying calm under pressure (Make It Happen)" },
      { k: "L11", t: "S", g: "Make It Happen", gEn: "Make It Happen", id: "Memecahkan masalah secara kreatif (Innovative)", en: "Creative problem solving and innovation (Make It Happen)" },
      { k: "L12", t: "T", g: "Make It Happen", gEn: "Make It Happen", id: "Mengelola kinerja: penjadwalan, target, & percakapan kinerja", en: "Performance management: scheduling, targets and performance conversations" }
    ],
    teamwork: [
      { k: "T2", t: "S", g: "Komunikasi & koordinasi", gEn: "Communication & coordination", id: "Handover, briefing, & komunikasi antar shift", en: "Handover, briefing and shift-to-shift communication" },
      { k: "T1", t: "S", g: "Komunikasi & koordinasi", gEn: "Communication & coordination", id: "Kolaborasi lintas departemen", en: "Cross-departmental collaboration" },
      { k: "T11", t: "T", g: "Komunikasi & koordinasi", gEn: "Communication & coordination", id: "Koordinasi untuk event & grup (BEO, rooming list, function sheet)", en: "Coordination for events and groups (BEO, rooming list, function sheet)" },
      { k: "T6", t: "S", g: "Komunikasi & koordinasi", gEn: "Communication & coordination", id: "Komunikasi yang jelas & sopan antar rekan (lintas bahasa & generasi)", en: "Clear and respectful communication between colleagues (across languages and generations)" },
      { k: "T12", t: "S", g: "Komunikasi & koordinasi", gEn: "Communication & coordination", id: "Kejelasan peran: siapa mengerjakan apa di dalam tim", en: "Role clarity: who does what in the team" },
      { k: "T3", t: "S", g: "Hubungan & budaya tim", gEn: "Relationships & team culture", id: "Menghargai perbedaan pendapat & menyelesaikan konflik", en: "Valuing different opinions and resolving conflict" },
      { k: "T8", t: "S", g: "Hubungan & budaya tim", gEn: "Relationships & team culture", id: "Memberi & menerima masukan antar rekan secara konstruktif", en: "Giving and receiving constructive feedback between peers" },
      { k: "T9", t: "S", g: "Hubungan & budaya tim", gEn: "Relationships & team culture", id: "Saling menghormati & lingkungan kerja yang inklusif", en: "Mutual respect and an inclusive workplace" },
      { k: "T10", t: "S", g: "Hubungan & budaya tim", gEn: "Relationships & team culture", id: "Mengapresiasi rekan (Catch Me at My Best)", en: "Recognising colleagues (Catch Me at My Best)" },
      { k: "T5", t: "S", g: "Saling mendukung & berbagi keterampilan", gEn: "Supporting each other & sharing skills", id: "Saling membantu saat jam sibuk / occupancy tinggi", en: "Supporting each other during peak periods" },
      { k: "T4", t: "T", g: "Saling mendukung & berbagi keterampilan", gEn: "Supporting each other & sharing skills", id: "Cross-training / multiskilling di dalam tim", en: "Cross-training and multiskilling within the team" },
      { k: "T7", t: "S", g: "Saling mendukung & berbagi keterampilan", gEn: "Supporting each other & sharing skills", id: "Menyambut & membimbing Team Member baru (buddy)", en: "Welcoming and guiding new team members (buddy)" }
    ],
    ownership: [
      { k: "O1", t: "S", g: "Akuntabilitas & hasil", gEn: "Accountability & results", id: "Akuntabilitas terhadap standar & hasil kerja", en: "Accountability for standards and results" },
      { k: "O12", t: "S", g: "Akuntabilitas & hasil", gEn: "Accountability & results", id: "Menindaklanjuti sampai tuntas & menepati janji kepada tamu/rekan", en: "Following through and keeping promises to guests and colleagues" },
      { k: "O9", t: "S", g: "Akuntabilitas & hasil", gEn: "Accountability & results", id: "Mencari akar masalah & tindakan perbaikan, bukan saling menyalahkan", en: "Finding root causes and corrective actions instead of blaming" },
      { k: "O11", t: "T", g: "Akuntabilitas & hasil", gEn: "Accountability & results", id: "Ketelitian administrasi & pelaporan (log book, inventaris, closing)", en: "Accuracy of administration and reporting (log book, inventory, closing)" },
      { k: "O2", t: "T", g: "Bisnis, aset & lingkungan", gEn: "Business, assets & environment", id: "Kontrol biaya & produktivitas (sadar dampak kerja terhadap laba hotel)", en: "Cost control and productivity (awareness of how work affects hotel profit)" },
      { k: "O6", t: "T", g: "Bisnis, aset & lingkungan", gEn: "Business, assets & environment", id: "Merawat aset & peralatan (pemakaian benar, melapor kerusakan)", en: "Caring for assets and equipment (correct use, reporting faults)" },
      { k: "O7", t: "T", g: "Bisnis, aset & lingkungan", gEn: "Business, assets & environment", id: "Kepedulian lingkungan & keberlanjutan (LightStay, hemat energi/air, sampah makanan)", en: "Environmental care and sustainability (LightStay, energy/water saving, food waste)" },
      { k: "O3", t: "T", g: "Keselamatan & kepatuhan", gEn: "Safety & compliance", id: "Tanggung jawab keselamatan, keamanan, & K3", en: "Ownership of safety, security and OHS" },
      { k: "O5", t: "T", g: "Keselamatan & kepatuhan", gEn: "Safety & compliance", id: "Ketuntasan training wajib & Job Skill Checklist tim", en: "Completion of mandatory training and Job Skills Checklists" },
      { k: "O4", t: "S", g: "Inisiatif & pengembangan diri", gEn: "Initiative & self-development", id: "Inisiatif memperbaiki masalah tanpa menunggu diminta", en: "Taking initiative to fix problems" },
      { k: "O8", t: "S", g: "Inisiatif & pengembangan diri", gEn: "Initiative & self-development", id: "Mengambil keputusan dalam batas wewenang (empowerment)", en: "Making decisions within one's authority (empowerment)" },
      { k: "O10", t: "S", g: "Inisiatif & pengembangan diri", gEn: "Initiative & self-development", id: "Bertanggung jawab atas pengembangan diri (rencana belajar pribadi)", en: "Owning one's own development (personal learning plan)" }
    ],
    now: [
      { k: "N3", t: "S", g: "Kecepatan & respons", gEn: "Speed & responsiveness", id: "Rasa urgensi dalam merespons permintaan tamu", en: "Sense of urgency in responding to guest requests" },
      { k: "N7", t: "T", g: "Kecepatan & respons", gEn: "Speed & responsiveness", id: "Memenuhi standar waktu layanan (response time, room turnaround, waktu tiket)", en: "Meeting service time standards (response time, room turnaround, ticket times)" },
      { k: "N8", t: "S", g: "Kecepatan & respons", gEn: "Speed & responsiveness", id: "Bekerja efisien: mengurangi langkah & waktu yang terbuang", en: "Working efficiently: reducing wasted steps and time" },
      { k: "N1", t: "S", g: "Disiplin & kesiapan", gEn: "Discipline & readiness", id: "Manajemen waktu & tepat tenggat", en: "Time management and meeting deadlines" },
      { k: "N6", t: "S", g: "Disiplin & kesiapan", gEn: "Discipline & readiness", id: "Disiplin kerja: tepat waktu, kehadiran, & siap saat shift dimulai", en: "Work discipline: punctuality, attendance and being ready at shift start" },
      { k: "N11", t: "T", g: "Disiplin & kesiapan", gEn: "Discipline & readiness", id: "Persiapan sebelum operasional (mise en place, setup, pengecekan)", en: "Preparation before service (mise en place, set-up, checks)" },
      { k: "N2", t: "S", g: "Adaptasi & prioritas", gEn: "Adaptability & priorities", id: "Adaptasi terhadap perubahan (SOP, sistem, struktur)", en: "Adapting to change (SOPs, systems, structure)" },
      { k: "N4", t: "S", g: "Adaptasi & prioritas", gEn: "Adaptability & priorities", id: "Mengatur ulang prioritas saat situasi berubah", en: "Reprioritising when situations change" },
      { k: "N9", t: "S", g: "Adaptasi & prioritas", gEn: "Adaptability & priorities", id: "Tetap tenang & efektif saat tekanan tinggi (jam sibuk, situasi darurat)", en: "Staying calm and effective under pressure (peak times, emergencies)" },
      { k: "N10", t: "S", g: "Adaptasi & prioritas", gEn: "Adaptability & priorities", id: "Cepat mempelajari & menerapkan hal baru", en: "Learning and applying new things quickly" },
      { k: "N5", t: "T", g: "Adaptasi & prioritas", gEn: "Adaptability & priorities", id: "Penguasaan sistem & alat digital (OnQ, LightStay, aplikasi)", en: "Use of systems and digital tools (OnQ, LightStay, apps)" }
    ],
    others: [
      { k: "X5", t: "T", g: "Keterampilan teknis per departemen", gEn: "Department technical skills", id: "Keterampilan teknis jabatan (Job Skills)", en: "Position-specific technical job skills" },
      { k: "X1", t: "T", g: "Keterampilan teknis per departemen", gEn: "Department technical skills", id: "Sistem hotel (OnQ PM/R&I, Delphi, POS)", en: "Hotel systems (OnQ PM/R&I, Delphi, POS)" },
      { k: "X10", t: "T", g: "Keterampilan teknis per departemen", gEn: "Department technical skills", id: "Teknik kuliner, pastry, & penyajian makanan", en: "Culinary, pastry and food presentation techniques" },
      { k: "X11", t: "T", g: "Keterampilan teknis per departemen", gEn: "Department technical skills", id: "Minuman: barista, mixology, & pengetahuan wine", en: "Beverage: barista, mixology and wine knowledge" },
      { k: "X12", t: "T", g: "Keterampilan teknis per departemen", gEn: "Department technical skills", id: "Teknik housekeeping & penanganan bahan kimia", en: "Housekeeping techniques and chemical handling" },
      { k: "X13", t: "T", g: "Keterampilan teknis per departemen", gEn: "Department technical skills", id: "Teknik engineering (MEP, HVAC, kelistrikan, plumbing)", en: "Engineering techniques (MEP, HVAC, electrical, plumbing)" },
      { k: "X2", t: "T", g: "Bahasa, komunikasi & melatih", gEn: "Language, communication & training others", id: "Bahasa Inggris / bahasa asing untuk layanan", en: "English / foreign language for service" },
      { k: "X17", t: "S", g: "Bahasa, komunikasi & melatih", gEn: "Language, communication & training others", id: "Presentasi & berbicara di depan umum", en: "Presentation and public speaking" },
      { k: "X18", t: "T", g: "Bahasa, komunikasi & melatih", gEn: "Language, communication & training others", id: "Train-the-Trainer: keterampilan melatih rekan kerja", en: "Train-the-Trainer: skills to train colleagues" },
      { k: "X3", t: "T", g: "Bisnis, data & digital", gEn: "Business, data & digital", id: "Microsoft Office & penulisan laporan", en: "Microsoft Office and report writing" },
      { k: "X16", t: "T", g: "Bisnis, data & digital", gEn: "Business, data & digital", id: "Analisis data & laporan KPI (Excel lanjutan, dashboard)", en: "Data analysis and KPI reporting (advanced Excel, dashboards)" },
      { k: "X7", t: "T", g: "Bisnis, data & digital", gEn: "Business, data & digital", id: "Penjualan & negosiasi", en: "Sales and negotiation" },
      { k: "X14", t: "T", g: "Bisnis, data & digital", gEn: "Business, data & digital", id: "Revenue management & distribusi", en: "Revenue management and distribution" },
      { k: "X15", t: "T", g: "Bisnis, data & digital", gEn: "Business, data & digital", id: "Pemasaran digital & media sosial", en: "Digital marketing and social media" },
      { k: "X8", t: "T", g: "Bisnis, data & digital", gEn: "Business, data & digital", id: "Literasi keuangan untuk pemimpin (P&L)", en: "Financial literacy for leaders (P&L)" },
      { k: "X20", t: "T", g: "Bisnis, data & digital", gEn: "Business, data & digital", id: "Keamanan siber & perlindungan data (phishing, PCI)", en: "Cyber security and data protection (phishing, PCI)" },
      { k: "X4", t: "T", g: "Sertifikasi, keselamatan & kesejahteraan", gEn: "Certification, safety & wellbeing", id: "Keamanan pangan, higiene, & HACCP", en: "Food safety, hygiene and HACCP" },
      { k: "X9", t: "T", g: "Sertifikasi, keselamatan & kesejahteraan", gEn: "Certification, safety & wellbeing", id: "Pertolongan pertama & tanggap darurat (P3K, CPR, evakuasi, fire safety)", en: "First aid and emergency response (first aid, CPR, evacuation, fire safety)" },
      { k: "X6", t: "T", g: "Sertifikasi, keselamatan & kesejahteraan", gEn: "Certification, safety & wellbeing", id: "Sertifikasi & lisensi profesi (mis. Gada Pratama, teknisi bersertifikat)", en: "Professional certificates and licences (e.g. security guard, certified technician)" },
      { k: "X19", t: "S", g: "Sertifikasi, keselamatan & kesejahteraan", gEn: "Certification, safety & wellbeing", id: "Kesehatan mental & kesejahteraan kerja (Thrive at Hilton)", en: "Mental health and wellbeing at work (Thrive at Hilton)" }
    ]
  },
  /* Pertanyaan lanjutan untuk setiap focused area (Mager & Pipe + Gilbert BEM) */
  fu: [
    { k: "who", multi: true, qId: "Siapa yang paling membutuhkan?", qEn: "Who needs it most?", opts: [
      { k: "all", id: "Semua Team Member", en: "All team members" }, { k: "new", id: "Team Member baru (< 6 bulan)", en: "New team members (< 6 months)" },
      { k: "spv", id: "Supervisor & Team Leader", en: "Supervisors and team leaders" }, { k: "mgr", id: "Manager / Assistant Manager", en: "Managers / assistant managers" },
      { k: "intern", id: "Intern", en: "Interns" }, { k: "pos", id: "Posisi tertentu", en: "Specific positions" }] },
    { k: "ev", multi: true, qId: "Bukti apa yang Anda lihat?", qEn: "What evidence do you see?", opts: [
      { k: "guest", id: "Keluhan / komentar tamu (review)", en: "Guest complaints / comments (reviews)" }, { k: "qa", id: "Temuan QA Brand Audit", en: "QA brand audit findings" },
      { k: "obs", id: "Observasi saya langsung", en: "My direct observation" }, { k: "kpi", id: "KPI tidak tercapai (revenue, upsell, biaya)", en: "KPIs not met (revenue, upsell, cost)" },
      { k: "inc", id: "Insiden keselamatan / keamanan", en: "Safety / security incidents" }, { k: "gtms", id: "Masukan tim / GTMS", en: "Team feedback / GTMS" },
      { k: "pr", id: "Hasil performance review (Partially Meets)", en: "Performance review results (Partially Meets)" }, { k: "new", id: "Kebutuhan baru (SOP, sistem, atau standar baru)", en: "New requirement (new SOP, system or standard)" }] },
    { k: "can", multi: false, qId: "Seandainya benar-benar harus (misalnya diawasi GM), bisakah tim melakukannya dengan benar?", qEn: "If they really had to (e.g. observed by the GM), could the team do it correctly?", hint: "Mager & Pipe: membedakan kekurangan keterampilan dari hambatan lain.", hEn: "Mager & Pipe: separates a skill deficiency from other barriers.", opts: [
      { k: "yes", id: "Ya, bisa — hanya tidak konsisten", en: "Yes, they can, but not consistently" }, { k: "some", id: "Sebagian bisa, sebagian belum", en: "Some can, some cannot" },
      { k: "no", id: "Tidak, belum punya keterampilannya", en: "No, they do not have the skill yet" }] },
    { k: "why", multi: true, show: function (a) { return a.can === "yes" || a.can === "some"; }, qId: "Apa yang menghambat mereka melakukannya secara konsisten?", qEn: "What prevents them from doing it consistently?", hint: "Gilbert BEM: faktor lingkungan kerja sering lebih menentukan daripada pengetahuan.", hEn: "Gilbert BEM: workplace factors often matter more than knowledge.", opts: [
      { k: "prac", sc: "ld", id: "Jarang dipraktikkan / kurang kesempatan berlatih", en: "Rarely practised / too few chances to practise" },
      { k: "sop", sc: "mix", id: "Standar / SOP belum jelas atau belum dikomunikasikan", en: "Standards / SOPs are unclear or not communicated" },
      { k: "fb", sc: "mix", id: "Tidak ada feedback atau monitoring rutin", en: "No regular feedback or monitoring" },
      { k: "ldr", sc: "mix", id: "Leader belum memberi contoh atau mengingatkan", en: "Leaders do not role-model or reinforce it" },
      { k: "mot", sc: "mix", id: "Motivasi / engagement rendah", en: "Low motivation / engagement" },
      { k: "tool", sc: "out", id: "Alat, peralatan, atau sistem kurang memadai", en: "Insufficient tools, equipment or systems" },
      { k: "staff", sc: "out", id: "Beban kerja / staffing tidak memadai", en: "Workload / staffing constraints" },
      { k: "inc", sc: "out", id: "Tidak ada apresiasi atau konsekuensi", en: "No recognition or consequences" },
      { k: "proc", sc: "out", id: "Proses antar departemen menghambat", en: "Cross-department processes get in the way" }] },
    { k: "pernah", multi: false, show: function (a) { return a.can === "no" || a.can === "some"; }, qId: "Apakah dulu mereka pernah bisa melakukannya?", qEn: "Have they ever been able to do it?", opts: [
      { k: "prev", id: "Pernah — perlu penyegaran & latihan", en: "Yes, previously — needs refresher and practice" }, { k: "never", id: "Belum pernah — perlu dipelajari dari awal", en: "Never — needs to be learned from scratch" }] },
    { k: "pri", multi: false, qId: "Seberapa mendesak?", qEn: "Priority", opts: [
      { k: "IM", sh: "Immediate", id: "Immediate — penting untuk keberhasilan tim sekarang", en: "Immediate — critical to support the team's success now" },
      { k: "IN", sh: "Intermediate", id: "Intermediate — membantu tim tumbuh di peran saat ini", en: "Intermediate — important to help the team grow in their current roles" },
      { k: "TR", sh: "Transitional", id: "Transitional — menyiapkan tim ke level berikutnya", en: "Transitional — important for the team to move to the next level" }] },
    { k: "out", multi: true, qId: "Perilaku atau hasil apa yang ingin Anda lihat?", qEn: "What ideal behaviours / outcomes do you wish to see?", byValue: true },
    { k: "int", multi: true, show: function (a) { var s = lnaWhyScope(a); return a.can !== "yes" || s.ld + s.mix > 0 || !(a.why || []).length; }, qId: "Bentuk belajar yang paling cocok untuk tim Anda?", qEn: "Preferred learning approach", hint: "70-20-10: sebagian besar belajar terjadi di tempat kerja.", hEn: "70-20-10: most learning happens on the job.", opts: [
      { k: "pre", id: "Pre-shift / briefing singkat", en: "Pre-shift briefings" }, { k: "ojt", id: "On-the-job coaching & Job Skill Checklist", en: "On-the-job coaching and Job Skills Checklist" },
      { k: "kelas", id: "Kelas internal (Departmental Trainer / L&D)", en: "Internal classroom (Departmental Trainer / L&D)" }, { k: "hu", id: "eLearning Hilton University", en: "Hilton University eLearning" },
      { k: "mentor", id: "Mentoring / shadowing", en: "Mentoring / shadowing" }, { k: "aid", id: "Job aid / SOP visual", en: "Job aids / visual SOPs" },
      { k: "ext", id: "Workshop / sertifikasi eksternal", en: "External workshop / certification" }] },
    /* LNA-12: penghambat di luar ranah L&D -> siapa yang menindaklanjuti (bukan program training) */
    { k: "own", multi: true, show: function (a) { return lnaWhyScope(a).out > 0; }, qId: "Siapa yang perlu menindaklanjuti penghambat di luar ranah L&D ini?", qEn: "Who needs to act on the barriers outside L&D's scope?",
      hint: "L&D akan meneruskan catatan ini ke pihak terkait. Bagian ini tidak menjadi program training.", hEn: "L&D will pass this note to the people concerned. This part does not become a training programme.", opts: [
      { k: "hod", id: "HoD / pimpinan departemen ini", en: "This department's HoD / leaders" }, { k: "eng", id: "Engineering (perbaikan alat & fasilitas)", en: "Engineering (equipment and facility repairs)" },
      { k: "pur", id: "Purchasing / Finance (pengadaan & anggaran)", en: "Purchasing / Finance (procurement and budget)" }, { k: "it", id: "IT / Systems", en: "IT / Systems" },
      { k: "hr", id: "HR (staffing, jadwal, apresiasi)", en: "HR (staffing, scheduling, recognition)" }, { k: "oth", id: "Departemen lain (proses lintas departemen)", en: "Other departments (cross-department processes)" },
      { k: "exc", id: "EXCOM / GM", en: "EXCOM / GM" }] }
  ],
  /* Deskriptor "Exceeds / Exceptional" dari 2026 Performance Rating Guidelines (People Leader & Individual Contributor) */
  out: {
    hospitality: [
      { k: "o1", id: "Mengutamakan pengalaman tamu, mengantisipasi & menyelesaikan masalah dengan cepat, jujur, dan rendah hati", en: "Prioritises the guest experience, anticipates problems and resolves them promptly with honesty and humility" },
      { k: "o2", id: "Menciptakan lingkungan layanan luar biasa dengan semangat & antusiasme", en: "Creates an environment for extraordinary service, delivered with passion and enthusiasm" },
      { k: "o3", id: "Membangun proses layanan yang andal", en: "Establishes reliable service processes" }],
    leadership: [
      { k: "o1", id: "Memotivasi tim dengan pola pikir optimis, memberdayakan, dan inovatif", en: "Motivates the team with an optimistic, empowering and innovative mindset" },
      { k: "o2", id: "Menginspirasi tim dengan cara yang autentik, tangguh, dan berorientasi tujuan", en: "Inspires others with an authentic, resilient and purpose-driven approach" },
      { k: "o3", id: "Mendorong kinerja tinggi sambil tetap peduli pada tim", en: "Inspires high performance while balancing care for the team" },
      { k: "o4", id: "Menunjukkan rasa ingin tahu & solusi inovatif", en: "Demonstrates intellectual curiosity and innovative solutions" }],
    teamwork: [
      { k: "o1", id: "Menjadi penggerak kolaborasi di dalam & lintas tim", en: "Champions collaboration within and across teams" },
      { k: "o2", id: "Mencapai hasil lewat komunikasi & kolaborasi yang kuat", en: "Drives results through strong communication and collaboration" },
      { k: "o3", id: "Berkolaborasi & menghargai pendapat berbeda", en: "Collaborates with others and values different opinions" }],
    ownership: [
      { k: "o1", id: "Menuntut diri & tim akuntabel pada standar kinerja tinggi", en: "Holds self and team accountable for high standards of performance" },
      { k: "o2", id: "Menginspirasi tim untuk mengambil kepemilikan atas hasil", en: "Inspires others to take ownership for results" },
      { k: "o3", id: "Konsisten memberikan hasil berstandar tinggi", en: "Consistently delivers results of a high standard" }],
    now: [
      { k: "o1", id: "Cepat beradaptasi & mengatur ulang prioritas saat ada tantangan", en: "Adapts and reprioritises quickly in response to challenges" },
      { k: "o2", id: "Segera bertindak & tetap tenang di bawah tekanan", en: "Takes immediate action and remains calm under pressure" },
      { k: "o3", id: "Konsisten menyelesaikan pekerjaan sebelum tenggat", en: "Consistently delivers before deadlines" }],
    others: [{ k: "o1", id: "Menjalankan tugas dengan benar & konsisten sesuai standar", en: "Performs the task correctly and consistently to standard" }],
    measure: [
      { k: "m1", id: "Skor kepuasan tamu (review) naik", en: "Higher guest satisfaction (reviews)" }, { k: "m2", id: "Skor QA Brand Audit naik", en: "Higher QA brand audit score" },
      { k: "m3", id: "Keluhan tamu turun", en: "Fewer guest complaints" }, { k: "m4", id: "Revenue / upselling naik", en: "Higher revenue / upselling" },
      { k: "m5", id: "Insiden keselamatan turun", en: "Fewer safety incidents" }, { k: "m6", id: "Engagement tim (GTMS) naik", en: "Higher team engagement (GTMS)" },
      { k: "m7", id: "Produktivitas & tenggat tercapai", en: "Productivity and deadlines met" }, { k: "m8", id: "Waktu TM baru mencapai kompetensi lebih singkat", en: "Shorter time-to-competence for new hires" }]
  },
  starters: {
    baik: { qId: "Saluran belajar mana yang sudah berjalan baik untuk tim Anda tahun ini?", qEn: "Looking back on this year, which learning channels worked well for your team?",
      hId: "Pilih semua yang berjalan baik: platform digital, pelatihan tatap muka oleh leader/trainer, maupun program hotel.", opts: [
      { k: "hu", g: "Platform digital", gEn: "Digital platform", id: "eLearning wajib Hilton University tuntas tepat waktu", en: "Mandatory Hilton University eLearning completed on time" },
      { k: "hudev", g: "Platform digital", gEn: "Digital platform", id: "Tim mengambil kursus pengembangan di Hilton University (di luar yang wajib)", en: "Team took optional development courses on Hilton University" },
      { k: "pre", g: "Pelatihan oleh leader & trainer", gEn: "Delivered by leaders & trainers", id: "Pre-shift / briefing harian oleh leader", en: "Daily pre-shift briefings by leaders" },
      { k: "dt", g: "Pelatihan oleh leader & trainer", gEn: "Delivered by leaders & trainers", id: "Kelas oleh Departmental Trainer sesuai Training Plan", en: "Departmental Trainer classes delivered to the Training Plan" },
      { k: "ojt", g: "Pelatihan oleh leader & trainer", gEn: "Delivered by leaders & trainers", id: "OJT & Job Skill Checklist", en: "On-the-job training and Job Skills Checklists" },
      { k: "buddy", g: "Pelatihan oleh leader & trainer", gEn: "Delivered by leaders & trainers", id: "Buddy / mentor untuk karyawan baru", en: "Buddy / mentor for new hires" },
      { k: "coach", g: "Pelatihan oleh leader & trainer", gEn: "Delivered by leaders & trainers", id: "Leader melatih langsung saat bekerja (coaching on the spot)", en: "Leaders coaching on the spot during work" },
      { k: "orient", g: "Program & kegiatan hotel", gEn: "Hotel programmes & activities", id: "Orientasi karyawan baru", en: "New hire orientation" },
      { k: "ld", g: "Program & kegiatan hotel", gEn: "Hotel programmes & activities", id: "Kelas L&D hotel-wide (mis. bahasa Inggris, service, soft skills)", en: "Hotel-wide L&D classes (e.g. English, service, soft skills)" },
      { k: "lead", g: "Program & kegiatan hotel", gEn: "Hotel programmes & activities", id: "Program kepemimpinan & Top Talent", en: "Leadership and Top Talent programmes" },
      { k: "cross", g: "Program & kegiatan hotel", gEn: "Hotel programmes & activities", id: "Cross-training / rotasi antar posisi atau departemen", en: "Cross-training / rotation between positions or departments" },
      { k: "task", g: "Program & kegiatan hotel", gEn: "Hotel programmes & activities", id: "Task force / belajar di hotel Hilton lain", en: "Task force / learning at another Hilton hotel" },
      { k: "ext", g: "Program & kegiatan hotel", gEn: "Hotel programmes & activities", id: "Training eksternal / sertifikasi (K3, food safety, dll.)", en: "External training / certification (OHS, food safety, etc.)" },
      { k: "comp", g: "Program & kegiatan hotel", gEn: "Hotel programmes & activities", id: "Kompetisi, lomba, role-play, atau mystery guest", en: "Competitions, role-plays or mystery guest exercises" },
      { k: "none", ex: true, id: "Belum ada yang menonjol", en: "Nothing stood out" }] },
    gap: { qId: "Apa yang belum berjalan baik atau menghambat pembelajaran tim Anda?", qEn: "What did not work, or held back your team's learning?",
      hId: "Pilih semua yang Anda alami.", opts: [
      { k: "time", g: "Operasional", gEn: "Operations", id: "Jadwal training bentrok dengan operasional / jam sibuk", en: "Training schedules clash with operations / peak hours" },
      { k: "staff", g: "Operasional", gEn: "Operations", id: "Kekurangan staf, tim tidak bisa dilepas untuk training", en: "Short-staffed, team cannot be released for training" },
      { k: "shift", g: "Operasional", gEn: "Operations", id: "Pola shift (malam, split) menyulitkan ikut training", en: "Shift patterns (night, split) make attendance difficult" },
      { k: "turn", g: "Operasional", gEn: "Operations", id: "Turnover tinggi — harus melatih ulang terus", en: "High turnover — constant retraining" },
      { k: "fu", g: "Leader & tindak lanjut", gEn: "Leaders & follow-up", id: "Tidak ada evaluasi / tindak lanjut setelah training", en: "No evaluation or follow-up after training" },
      { k: "ldsup", g: "Leader & tindak lanjut", gEn: "Leaders & follow-up", id: "Leader kurang mendukung atau tidak memberi contoh", en: "Leaders do not support or role-model the learning" },
      { k: "nocoach", g: "Leader & tindak lanjut", gEn: "Leaders & follow-up", id: "Leader jarang melatih atau coaching langsung", en: "Leaders rarely train or coach on the job" },
      { k: "norec", g: "Leader & tindak lanjut", gEn: "Leaders & follow-up", id: "Tidak ada apresiasi bagi yang aktif belajar", en: "No recognition for those who learn actively" },
      { k: "dt", g: "Materi, trainer & metode", gEn: "Content, trainers & methods", id: "Trainer kurang atau tidak aktif", en: "Too few or inactive trainers" },
      { k: "tskill", g: "Materi, trainer & metode", gEn: "Content, trainers & methods", id: "Trainer belum terampil menyampaikan materi", en: "Trainers lack delivery skills" },
      { k: "rel", g: "Materi, trainer & metode", gEn: "Content, trainers & methods", id: "Materi kurang relevan dengan pekerjaan", en: "Content not relevant enough to the job" },
      { k: "meth", g: "Materi, trainer & metode", gEn: "Content, trainers & methods", id: "Metode monoton / terlalu teori, kurang praktik", en: "Monotonous or theory-heavy, too little practice" },
      { k: "plan", g: "Materi, trainer & metode", gEn: "Content, trainers & methods", id: "Training Plan tidak berjalan sesuai jadwal", en: "Training Plan not delivered as scheduled" },
      { k: "acc", g: "Akses & teknologi", gEn: "Access & technology", id: "Akses eLearning terbatas (perangkat, akun Hilton University)", en: "Limited eLearning access (devices, Hilton University accounts)" },
      { k: "wifi", g: "Akses & teknologi", gEn: "Access & technology", id: "Koneksi internet / wifi di area kerja lemah", en: "Weak internet / wifi in work areas" },
      { k: "hulong", g: "Akses & teknologi", gEn: "Access & technology", id: "Kursus Hilton University terlalu panjang atau sulit dipahami", en: "Hilton University courses too long or hard to follow" },
      { k: "lang", g: "Akses & teknologi", gEn: "Access & technology", id: "Kendala bahasa (materi berbahasa Inggris)", en: "Language barriers (English-language content)" },
      { k: "none", ex: true, id: "Semua berjalan cukup baik", en: "Everything worked reasonably well" }] },
    target: { qId: "Tahun depan, target departemen apa yang paling ingin Anda capai? (maks. 3)", qEn: "Looking forward, which departmental objectives matter most next year? (max. 3)", max: 3, opts: [
      { k: "gsat", id: "Kepuasan tamu (review)", en: "Guest satisfaction (reviews)" }, { k: "qa", id: "Skor QA Brand Audit", en: "QA brand audit score" },
      { k: "rev", id: "Revenue & upselling", en: "Revenue and upselling" }, { k: "cost", id: "Biaya & produktivitas", en: "Cost and productivity" },
      { k: "gtms", id: "Engagement Team Member (GTMS)", en: "Team member engagement (GTMS)" }, { k: "safe", id: "Keselamatan & kepatuhan", en: "Safety and compliance" },
      { k: "speed", id: "Kecepatan layanan", en: "Speed of service" }, { k: "succ", id: "Suksesi & promosi internal", en: "Succession and internal promotion" }, { k: "mand", id: "Ketuntasan training wajib", en: "Mandatory training completion" }] }
  },
  talent: {
    roles: ["Team Leader", "Supervisor", "Assistant Manager", "Manager", "Assistant Head of Department", "Head of Department"],
    time: [{ k: "now", id: "Siap ≤ 6 bulan", en: "Within 6 months" }, { k: "12", id: "6–12 bulan", en: "6–12 months" }, { k: "24", id: "1–2 tahun", en: "1–2 years" }, { k: "24+", id: "> 2 tahun", en: "More than 2 years" }],
    dev: [
      { k: "d1", g: "Dream Big", gEn: "Dream Big", id: "Berpikir strategis & visi (Driven by purpose)", en: "Strategic thinking and vision (Dream Big)" },
      { k: "d2", g: "Dream Big", gEn: "Dream Big", id: "Rasa ingin tahu & perspektif enterprise", en: "Curiosity and enterprise perspective (Dream Big)" },
      { k: "d3", g: "Inspire Others", gEn: "Inspire Others", id: "Memimpin & memotivasi tim (Influential)", en: "Leading and motivating a team (Inspire Others – Influential)" },
      { k: "d4", g: "Inspire Others", gEn: "Inspire Others", id: "Coaching, mentoring, & komunikasi (Interpersonal)", en: "Coaching, mentoring and communication (Inspire Others – Interpersonal)" },
      { k: "d5", g: "Inspire Others", gEn: "Inspire Others", id: "Kepercayaan diri & executive presence (Authentic)", en: "Confidence and executive presence (Inspire Others – Authentic)" },
      { k: "d6", g: "Make It Happen", gEn: "Make It Happen", id: "Prioritas, delegasi, & eksekusi (Results driven)", en: "Prioritisation, delegation and execution (Make It Happen)" },
      { k: "d7", g: "Make It Happen", gEn: "Make It Happen", id: "Ketangguhan di bawah tekanan (Resilient)", en: "Resilience under pressure (Make It Happen)" },
      { k: "d8", g: "Make It Happen", gEn: "Make It Happen", id: "Inovasi & pemecahan masalah", en: "Innovation and problem solving (Make It Happen)" },
      { k: "f1", g: "Fungsional", gEn: "Functional", id: "Dasar people management (jadwal, kinerja, disiplin)", en: "People management basics (rostering, performance, discipline)" },
      { k: "f2", g: "Fungsional", gEn: "Functional", id: "Literasi keuangan (P&L, biaya)", en: "Financial acumen (P&L, cost control)" },
      { k: "f3", g: "Fungsional", gEn: "Functional", id: "Kemampuan melatih (Train-the-Trainer)", en: "Training skills (Train-the-Trainer)" },
      { k: "f4", g: "Fungsional", gEn: "Functional", id: "Sistem, laporan, & administrasi", en: "Systems, reporting and administration" },
      { k: "f5", g: "Fungsional", gEn: "Functional", id: "Bahasa & komunikasi tertulis", en: "Language and written communication" },
      { k: "f6", g: "Fungsional", gEn: "Functional", id: "Paparan lintas departemen", en: "Cross-departmental exposure" }],
    inPlace: [
      { k: "ment", id: "Mentoring / buddy", en: "Mentoring / buddy system" }, { k: "cross", id: "Cross-training / rotasi", en: "Cross-training / job rotation" },
      { k: "acting", id: "Acting / relief role", en: "Acting or relief assignments" }, { k: "proj", id: "Penugasan proyek", en: "Project assignments" },
      { k: "hu", id: "Kurikulum Hilton University (mis. People Leader Essentials)", en: "Hilton University curriculum (e.g. People Leader Essentials)" },
      { k: "tt", id: "Program Top Talent portal", en: "Top Talent programme" }, { k: "none", ex: true, id: "Belum ada", en: "Nothing in place yet" }],
    partner: [
      { k: "idp", id: "Individual Development Plan bersama L&D", en: "Individual Development Plans with L&D" }, { k: "ws", id: "Workshop kepemimpinan", en: "Leadership workshops" },
      { k: "coach", id: "Sesi coaching rutin", en: "Regular coaching sessions" }, { k: "ttt", id: "Sertifikasi Departmental Trainer (TTT)", en: "Departmental Trainer certification (TTT)" },
      { k: "tr", id: "Talent review bersama L&D", en: "Talent review with L&D" }, { k: "exp", id: "Paparan / magang di departemen lain", en: "Exposure / secondment to other departments" }]
  },
  trainer: {
    rating: [{ k: "Good", id: "Good", en: "Good" }, { k: "Average", id: "Average", en: "Average" }, { k: "Poor", id: "Poor", en: "Poor" }],
    pos: [
      { k: "rutin", id: "Melatih rutin sesuai Training Plan", en: "Trains regularly according to the Training Plan" }, { k: "rel", id: "Materi relevan & praktis", en: "Relevant and practical content" },
      { k: "antusias", id: "Peserta antusias", en: "Engaging delivery" }, { k: "hasil", id: "Hasilnya terlihat di operasional", en: "Visible impact on operations" }, { k: "role", id: "Menjadi role model", en: "A role model for the team" }],
    imp: [
      { k: "jarang", id: "Jarang melatih / sesi sering batal", en: "Trains rarely / sessions often cancelled" }, { k: "fas", id: "Perlu meningkatkan teknik fasilitasi", en: "Needs to improve facilitation skills" },
      { k: "materi", id: "Materi perlu diperbarui", en: "Content needs updating" }, { k: "waktu", id: "Perlu waktu khusus dari operasional", en: "Needs protected time from operations" }, { k: "ttt", id: "Perlu sertifikasi ulang TTT", en: "Needs TTT re-certification" }]
  }
};

/** LNA-12: hitung penghambat menurut ranah: ld = dibantu L&D, mix = L&D bersama leader, out = di luar ranah L&D. */
function lnaWhyScope(a) {
  var o = { ld: 0, mix: 0, out: 0 }, W = LNA_BANK.fu[3].opts;
  ((a && a.why) || []).forEach(function (k) { var x = W.filter(function (w) { return w.k === k; })[0]; if (x) o[x.sc || "ld"]++; });
  return o;
}

/* ===================== LNA-06 Pengenal kata kunci (di browser, tanpa AI eksternal) =====================
 * Kunci = '<grup>:<kunci pilihan>'. Kata pendek (<= 3 huruf) harus kata utuh; yang lain cocok di awal kata
 * ('komplain' cocok dengan 'komplainnya'). Teks dinormalisasi dulu: huruf kecil, singkatan umum diperluas (tdk -> tidak).
 */
var LNA_KW = {
  /* bukti */
  "ev:guest": ["komplain", "keluhan", "mengeluh", "complain", "review", "ulasan", "hiys", "tripadvisor", "medallia", "rating tamu", "skor tamu"],
  "ev:qa": ["qa", "audit", "temuan audit", "brand standard"],
  "ev:obs": ["saya lihat", "saya perhatikan", "saya amati", "terlihat", "observasi", "pengamatan saya"],
  "ev:kpi": ["kpi", "tidak tercapai", "revenue", "pendapatan", "penjualan turun", "angka penjualan"],
  "ev:inc": ["insiden", "kecelakaan", "cedera", "kehilangan barang", "incident"],
  "ev:gtms": ["gtms", "survei karyawan", "survey karyawan", "masukan tim", "masukan dari tim"],
  "ev:pr": ["performance review", "penilaian kinerja", "appraisal", "partially meets", "evaluasi kinerja"],
  "ev:new": ["sop baru", "sistem baru", "standar baru", "aturan baru", "baru diterapkan", "baru berlaku"],
  /* siapa */
  "who:all": ["semua karyawan", "seluruh tim", "semua tim", "semua staf", "seluruh karyawan", "semua team member"],
  "who:new": ["karyawan baru", "staf baru", "staff baru", "orang baru", "anak baru", "new hire", "baru masuk", "baru bergabung"],
  "who:spv": ["supervisor", "spv", "team leader", "leader"],
  "who:mgr": ["manager", "manajer", "asisten manajer", "assistant manager"],
  "who:intern": ["intern", "magang", "trainee", "casual", "daily worker"],
  "who:pos": ["posisi tertentu", "receptionist", "resepsionis", "waiter", "waitress", "bartender", "cook", "attendant", "concierge", "operator", "security", "teknisi"],
  /* kemampuan (Mager & Pipe) */
  "can:no": ["belum bisa", "tidak bisa", "belum paham", "tidak paham", "kurang paham", "tidak tahu cara", "belum tahu cara", "belum menguasai", "tidak menguasai", "belum pernah diajari", "tidak mengerti", "belum mengerti"],
  "can:yes": ["sebenarnya bisa", "sudah tahu", "tahu caranya", "bisa tapi", "tidak konsisten", "kadang lupa", "sering lupa", "malas"],
  "can:some": ["sebagian bisa", "beberapa orang", "hanya beberapa", "tidak semua", "sebagian sudah"],
  /* penghambat (Gilbert BEM) */
  "why:sop": ["sop", "standar tidak jelas", "belum ada standar", "prosedur", "tidak ada panduan"],
  "why:fb": ["tidak ada feedback", "tanpa feedback", "tidak dimonitor", "tidak dicek", "tidak diawasi", "kurang pengawasan", "tidak ada evaluasi"],
  "why:tool": ["alat", "peralatan", "rusak", "perlengkapan", "equipment", "sistem lambat", "stok habis", "kurang stok"],
  "why:staff": ["kurang orang", "kekurangan staf", "kekurangan orang", "staffing", "beban kerja", "overload", "double job", "manpower", "kurang personel"],
  "why:inc": ["tidak ada apresiasi", "tidak dihargai", "insentif", "reward", "konsekuensi", "sanksi"],
  "why:mot": ["motivasi", "malas", "tidak semangat", "kurang semangat", "bosan", "jenuh", "engagement rendah"],
  "why:proc": ["departemen lain", "proses antar", "birokrasi", "menunggu dari", "alur kerja"],
  /* prioritas */
  "pri:IM": ["segera", "mendesak", "urgent", "secepatnya", "bulan ini", "q1", "krusial", "sekarang juga"],
  "pri:TR": ["promosi", "naik jabatan", "level berikutnya", "persiapan menjadi", "disiapkan menjadi"],
  /* bentuk belajar */
  "int:pre": ["pre shift", "preshift", "briefing"],
  "int:ojt": ["ojt", "on the job", "praktik langsung", "praktek langsung", "job skill"],
  "int:kelas": ["kelas", "classroom", "training di ruangan"],
  "int:hu": ["hilton university", "elearning", "e learning", "kursus online"],
  "int:mentor": ["mentor", "shadow", "didampingi", "pendampingan", "buddy"],
  "int:aid": ["job aid", "poster", "panduan visual", "sop visual", "video singkat", "cheat sheet"],
  "int:ext": ["eksternal", "vendor", "pelatihan luar", "sertifikasi"],
  /* ukuran keberhasilan */
  "mes:m1": ["kepuasan tamu", "hiys", "skor tamu", "rating"],
  "mes:m2": ["skor qa", "nilai audit", "qa"],
  "mes:m3": ["komplain berkurang", "keluhan turun", "keluhan berkurang", "komplain turun", "zero complain"],
  "mes:m4": ["revenue", "pendapatan", "upsell", "penjualan"],
  "mes:m5": ["insiden turun", "zero accident", "kecelakaan turun"],
  "mes:m6": ["gtms", "engagement"],
  "mes:m7": ["produktivitas", "tepat waktu", "deadline"],
  "mes:m8": ["lebih cepat mahir", "cepat mandiri", "time to competence"],
  /* focused area */
  "fa:H1": ["antisipasi", "personalisasi", "preferensi tamu", "kebutuhan tamu", "nama tamu", "anticipat"],
  "fa:H2": ["komplain", "keluhan", "service recovery", "heart", "make it right", "tamu marah", "complain"],
  "fa:H3": ["honors", "enrol", "enroll", "membership", "member baru", "loyalty"],
  "fa:H4": ["standar brand", "brand standard", "qa", "audit", "standar doubletree"],
  "fa:H5": ["telepon", "telpon", "phone", "menyapa", "sapaan", "greeting", "etiket", "etiquette", "bahasa tubuh"],
  "fa:H6": ["menu", "produk", "upsell", "up sell", "menawarkan", "product knowledge", "cross sell"],
  "fa:H7": ["terlalu lama", "lambat", "lamban", "kecepatan", "waktu tunggu", "menunggu lama", "antri", "antre", "tidak konsisten"],
  "fa:H8": ["cookie", "kehangatan", "ramah", "senyum", "hangat"],
  "fa:L1": ["mendengarkan", "mendengar", "ingin tahu", "curious", "listening"],
  "fa:L2": ["visi", "tujuan tim", "arah tim", "goal tim"],
  "fa:L3": ["optimis", "pola pikir positif", "gambaran besar", "big picture"],
  "fa:L4": ["delegasi", "mendelegasikan", "delegat", "memberdayakan", "empower", "dikerjakan sendiri"],
  "fa:L5": ["coaching", "coach", "membimbing", "mentoring", "bimbingan"],
  "fa:L6": ["briefing", "menyampaikan", "presentasi", "berbicara di depan", "storytelling", "komunikasi ke tim"],
  "fa:L7": ["feedback", "umpan balik", "apresiasi", "menghargai", "pujian", "teguran", "recognition"],
  "fa:L8": ["percaya diri", "kepercayaan diri", "wibawa", "presence", "inklusif"],
  "fa:L9": ["prioritas", "perencanaan", "rencana kerja", "planning", "mengatur pekerjaan"],
  "fa:L10": ["tekanan", "stres", "stress", "emosi", "panik", "pressure"],
  "fa:L11": ["problem solving", "memecahkan masalah", "solusi", "kreatif", "inovasi", "ide baru"],
  "fa:L12": ["jadwal", "roster", "kinerja", "performance", "disiplin", "target individu"],
  "fa:T1": ["antar departemen", "lintas departemen", "departemen lain", "koordinasi", "kerja sama", "kerjasama"],
  "fa:T2": ["handover", "serah terima", "operan", "antar shift", "pergantian shift", "logbook", "log book"],
  "fa:T3": ["konflik", "beda pendapat", "salah paham", "gesekan", "bertengkar"],
  "fa:T4": ["cross training", "multiskill", "multi skill", "rotasi", "rangkap"],
  "fa:T5": ["saling bantu", "saling membantu", "jam sibuk", "occupancy tinggi", "full house", "peak"],
  "fa:O1": ["tanggung jawab", "akuntabilitas", "accountab", "hasil kerja", "standar kerja"],
  "fa:O2": ["biaya", "cost", "boros", "pemborosan", "hemat", "efisien", "produktivitas", "ebitda", "waste", "laba", "profit", "keuntungan", "lembur"],
  "fa:O3": ["keselamatan", "keamanan", "k3", "safety", "kecelakaan", "apd", "ppe", "cedera"],
  "fa:O4": ["inisiatif", "proaktif", "menunggu disuruh", "tanpa disuruh", "harus disuruh"],
  "fa:O5": ["training wajib", "mandatory", "job skill", "checklist"],
  "fa:N1": ["manajemen waktu", "terlambat", "telat", "deadline", "tenggat"],
  "fa:N2": ["perubahan", "sistem baru", "sop baru", "adaptasi", "berubah"],
  "fa:N3": ["urgensi", "respons", "merespons", "merespon", "permintaan tamu", "request tamu"],
  "fa:N4": ["mendadak", "situasi berubah", "last minute", "prioritas berubah"],
  "fa:N5": ["onq", "lightstay", "aplikasi", "digital", "komputer", "opera"],
  "fa:X1": ["onq", "delphi", "pos", "micros", "opera", "sistem hotel"],
  "fa:X2": ["bahasa inggris", "english", "bahasa asing", "mandarin", "grammar"],
  "fa:X3": ["excel", "powerpoint", "microsoft", "laporan", "report"],
  "fa:X4": ["food safety", "higiene", "hygiene", "haccp", "keamanan pangan", "sanitasi"],
  "fa:X5": ["skill teknis", "keterampilan teknis", "teknis"],
  "fa:X6": ["sertifikasi", "lisensi", "sertifikat", "regulasi"],
  "fa:X7": ["penjualan", "sales", "negosiasi", "closing"],
  "fa:H9": ["budaya", "bahasa tamu", "disabilitas", "kursi roda", "tamu asing", "difabel", "kebutuhan khusus"],
  "fa:H10": ["data tamu", "riwayat menginap", "repeat guest", "tamu langganan", "guest history"],
  "fa:H11": ["tamu sulit", "tamu marah", "emosi tamu", "tamu kasar", "difficult guest"],
  "fa:H12": ["grooming", "penampilan", "seragam", "uniform", "rambut"],
  "fa:H14": ["kebersihan kamar", "kamar kotor", "kualitas makanan", "rasa makanan", "area publik", "public area", "debu"],
  "fa:H15": ["wow", "surprise", "berkesan", "memorable", "kejutan"],
  "fa:H16": ["digital key", "aplikasi honors", "chat tamu", "whatsapp tamu", "balas review", "respons review"],
  "fa:T6": ["sopan", "nada bicara", "salah komunikasi", "miskomunikasi"],
  "fa:T7": ["buddy", "karyawan baru", "membimbing rekan", "onboarding"],
  "fa:T8": ["masukan rekan", "saling menegur", "kritik"],
  "fa:T9": ["menghormati", "respek", "respect", "perundungan", "bully", "inklusif", "diskriminasi"],
  "fa:T10": ["catch me", "apresiasi rekan", "saling menghargai"],
  "fa:T11": ["beo", "rooming list", "function sheet", "event", "banquet", "grup"],
  "fa:T12": ["pembagian tugas", "siapa mengerjakan", "tugas tidak jelas", "job desk", "jobdesk"],
  "fa:O6": ["aset", "merawat", "kerusakan alat", "lapor kerusakan", "maintenance"],
  "fa:O7": ["lingkungan", "sampah", "food waste", "listrik", "air", "energi", "lightstay", "sustainab"],
  "fa:O8": ["wewenang", "keputusan sendiri", "empowerment", "menunggu atasan"],
  "fa:O9": ["akar masalah", "root cause", "menyalahkan", "saling lempar"],
  "fa:O10": ["pengembangan diri", "belajar sendiri", "rencana belajar", "idp"],
  "fa:O11": ["administrasi", "inventaris", "log book", "logbook", "closing", "laporan harian"],
  "fa:O12": ["janji", "follow up", "tindak lanjut", "tuntas", "lupa menindaklanjuti"],
  "fa:N6": ["terlambat datang", "absen", "kehadiran", "disiplin", "datang telat"],
  "fa:N7": ["response time", "waktu respons", "turnaround", "ticket time", "waktu tunggu"],
  "fa:N8": ["efisien", "bolak balik", "membuang waktu", "lama mengerjakan"],
  "fa:N9": ["panik", "tekanan", "jam sibuk", "darurat", "emergency"],
  "fa:N10": ["cepat belajar", "lambat belajar", "hal baru"],
  "fa:N11": ["mise en place", "persiapan", "setup", "set up", "briefing awal"],
  "fa:X9": ["p3k", "first aid", "cpr", "evakuasi", "kebakaran", "fire", "apar"],
  "fa:X10": ["masak", "kuliner", "pastry", "plating", "resep"],
  "fa:X11": ["barista", "kopi", "mixology", "cocktail", "wine", "bartender"],
  "fa:X12": ["chemical", "bahan kimia", "teknik membersihkan", "linen"],
  "fa:X13": ["listrik", "hvac", "ac", "plumbing", "mesin", "genset", "boiler"],
  "fa:X14": ["revenue management", "pricing", "harga kamar", "distribusi", "ota"],
  "fa:X15": ["media sosial", "instagram", "tiktok", "konten", "digital marketing"],
  "fa:X16": ["dashboard", "analisis data", "pivot", "data kpi"],
  "fa:X17": ["presentasi", "public speaking", "berbicara di depan"],
  "fa:X18": ["train the trainer", "ttt", "cara melatih", "mengajar rekan"],
  "fa:X19": ["stres", "kesehatan mental", "burnout", "kelelahan", "wellbeing"],
  "fa:X20": ["phishing", "siber", "cyber", "password", "data kartu", "pci"],
  "why:prac": ["jarang dipraktikkan", "jarang dipakai", "tidak pernah latihan", "kurang latihan", "lupa caranya"],
  "why:ldr": ["atasan tidak memberi contoh", "leader tidak memberi contoh", "tidak diingatkan"],
  "fa:X8": ["keuangan", "p&l", "anggaran", "budget", "financial"],
  /* pembuka */
  "baik:pre": ["pre shift", "preshift", "briefing"], "baik:dt": ["trainer"], "baik:ojt": ["ojt", "on the job", "job skill"],
  "baik:hu": ["hilton university", "elearning", "e learning"], "baik:cross": ["cross training", "rotasi"], "baik:ld": ["l&d", "dari hr", "program hr", "kelas bahasa"],
  "baik:buddy": ["buddy", "mentor", "didampingi"], "baik:coach": ["coaching", "dilatih langsung", "on the spot"], "baik:orient": ["orientasi", "welcome to hilton"],
  "baik:lead": ["leadership", "kepemimpinan", "top talent"], "baik:task": ["task force", "hotel lain"], "baik:ext": ["eksternal", "sertifikasi", "vendor"], "baik:comp": ["lomba", "kompetisi", "role play", "mystery guest"],
  "gap:time": ["jadwal bentrok", "tidak sempat", "tidak ada waktu", "operasional padat", "sibuk"], "gap:dt": ["trainer tidak aktif", "kurang trainer", "tidak ada trainer", "trainer jarang"],
  "gap:rel": ["tidak relevan", "kurang relevan", "membosankan", "teori"], "gap:fu": ["tindak lanjut", "follow up", "tidak ada evaluasi"],
  "gap:acc": ["akses", "perangkat", "akun", "komputer terbatas"], "gap:turn": ["turnover", "resign", "keluar masuk", "sering ganti"], "gap:lang": ["bahasa", "english"],
  "gap:staff": ["kurang orang", "kekurangan staf", "manpower", "tidak bisa dilepas"], "gap:shift": ["shift malam", "night shift", "split shift", "pola shift"],
  "gap:ldsup": ["leader tidak mendukung", "kurang mendukung", "tidak memberi contoh", "atasan tidak"], "gap:nocoach": ["jarang coaching", "jarang melatih", "tidak pernah dilatih"],
  "gap:norec": ["apresiasi", "tidak dihargai", "reward"], "gap:tskill": ["cara mengajar", "cara menyampaikan", "membosankan"], "gap:meth": ["teori", "monoton", "kurang praktik", "praktek"],
  "gap:plan": ["training plan", "tidak sesuai jadwal", "sering batal", "dibatalkan"], "gap:wifi": ["wifi", "internet", "sinyal"], "gap:hulong": ["terlalu panjang", "sulit dipahami", "terlalu lama"],
  "target:gsat": ["kepuasan tamu", "hiys", "review", "rating"], "target:qa": ["qa", "audit"], "target:rev": ["revenue", "pendapatan", "upsell", "penjualan"],
  "target:cost": ["biaya", "cost", "efisien", "produktivitas"], "target:gtms": ["gtms", "engagement"], "target:safe": ["keselamatan", "safety", "k3", "kepatuhan"],
  "target:speed": ["kecepatan", "waktu tunggu", "lebih cepat"], "target:succ": ["suksesi", "promosi", "kaderisasi", "regenerasi"], "target:mand": ["training wajib", "mandatory"],
  /* talent */
  "inPlace:ment": ["mentor", "buddy"], "inPlace:cross": ["cross training", "rotasi"], "inPlace:acting": ["acting", "relief", "menggantikan"],
  "inPlace:proj": ["proyek", "project"], "inPlace:hu": ["hilton university", "elearning", "people leader"], "inPlace:tt": ["top talent"],
  "partner:idp": ["idp", "rencana pengembangan", "development plan"], "partner:ws": ["workshop", "pelatihan kepemimpinan", "leadership training"],
  "partner:coach": ["coaching", "coach"], "partner:ttt": ["ttt", "train the trainer"], "partner:tr": ["talent review"],
  "partner:exp": ["departemen lain", "secondment", "exposure", "paparan"],
  "dev:d1": ["strategis", "visi", "strategic"], "dev:d2": ["ingin tahu", "wawasan"], "dev:d3": ["memimpin", "memotivasi", "kepemimpinan", "leadership"],
  "dev:d4": ["coaching", "mentoring", "komunikasi"], "dev:d5": ["percaya diri", "kepercayaan diri", "wibawa", "pemalu", "presence"],
  "dev:d6": ["prioritas", "delegasi", "eksekusi"], "dev:d7": ["tekanan", "stres", "emosi", "tangguh"], "dev:d8": ["inovasi", "kreatif", "pemecahan masalah"],
  "dev:f1": ["jadwal", "roster", "disiplin", "people management", "mengelola tim"], "dev:f2": ["keuangan", "p&l", "biaya", "budget"],
  "dev:f3": ["melatih", "trainer", "ttt"], "dev:f4": ["sistem", "laporan", "administrasi", "excel"], "dev:f5": ["bahasa", "menulis", "email", "english"],
  "dev:f6": ["departemen lain", "lintas departemen"],
  /* trainer */
  "tpos:rutin": ["rutin", "rajin", "konsisten melatih"], "tpos:rel": ["relevan", "praktis", "aplikatif"], "tpos:antusias": ["antusias", "menarik", "seru"],
  "tpos:hasil": ["hasilnya terlihat", "ada perubahan", "membaik", "dampak"], "tpos:role": ["role model", "teladan", "contoh yang baik"],
  "timp:jarang": ["jarang", "sering batal", "dibatalkan", "tidak rutin"], "timp:fas": ["cara mengajar", "membosankan", "monoton", "fasilitasi", "cara menyampaikan"],
  "timp:materi": ["materi lama", "materi usang", "update materi", "perlu diperbarui"], "timp:waktu": ["tidak ada waktu", "sibuk operasional", "tidak sempat"],
  "timp:ttt": ["sertifikasi", "ttt", "train the trainer"]
};
var LNA_KW_EN = {
  "ev:guest": ["guest complain", "complaint", "complained", "guest comment", "bad review", "negative review", "reviews"],
  "ev:qa": ["brand audit", "audit finding", "qa finding"],
  "ev:obs": ["i see", "i saw", "i noticed", "i observe", "observed", "observation"],
  "ev:kpi": ["kpi", "target not met", "missed target", "sales dropped", "revenue"],
  "ev:inc": ["incident", "accident", "injury", "injured", "lost item"],
  "ev:gtms": ["gtms", "staff survey", "team feedback", "engagement survey"],
  "ev:pr": ["performance review", "appraisal", "partially meets"],
  "ev:new": ["new sop", "new system", "new standard", "new procedure", "newly introduced"],
  "who:all": ["everyone", "all staff", "whole team", "all team members", "entire team"],
  "who:new": ["new hire", "new staff", "new joiner", "newcomer", "new employee", "recently joined"],
  "who:spv": ["supervisor", "team leader"],
  "who:mgr": ["manager", "assistant manager"],
  "who:intern": ["intern", "trainee", "casual"],
  "who:pos": ["receptionist", "waiter", "waitress", "bartender", "cook", "attendant", "concierge", "technician", "security officer"],
  "can:no": ["cannot", "can not", "can't", "do not know how", "don't know how", "not trained", "never learned", "lack the skill", "do not understand", "don't understand", "unable to"],
  "can:yes": ["they can", "they know how", "know how but", "not consistent", "inconsistent", "forget", "lazy"],
  "can:some": ["some of them", "only a few", "not all of them", "some can", "a few can"],
  "why:prac": ["rarely practise", "rarely practice", "no practice", "out of practice", "lack of practice"],
  "why:sop": ["sop", "unclear standard", "no standard", "no procedure", "no guideline", "procedure unclear"],
  "why:fb": ["no feedback", "no monitoring", "not monitored", "not checked", "no supervision", "no follow up"],
  "why:ldr": ["no role model", "leaders do not", "leader does not", "not reinforced"],
  "why:mot": ["motivation", "unmotivated", "demotivated", "not motivated", "bored", "low morale", "lazy"],
  "why:tool": ["equipment", "tools", "broken", "out of stock", "system is slow", "slow system", "faulty", "lack of supplies"],
  "why:staff": ["short staffed", "short-staffed", "understaffed", "not enough staff", "workload", "overloaded", "manpower"],
  "why:inc": ["no recognition", "not appreciated", "no reward", "no incentive", "no consequence"],
  "why:proc": ["other department", "cross department", "process", "bureaucracy", "waiting for"],
  "pri:IM": ["urgent", "immediately", "asap", "right away", "critical now"],
  "pri:IN": ["grow in their role", "current role", "medium term", "this year"],
  "pri:TR": ["promotion", "promote", "next level", "prepare to become", "career progression"],
  "int:pre": ["pre shift", "preshift", "briefing", "huddle"],
  "int:ojt": ["on the job", "ojt", "hands on", "job skills checklist"],
  "int:kelas": ["classroom", "class", "workshop"],
  "int:hu": ["hilton university", "elearning", "e learning", "online course"],
  "int:mentor": ["mentor", "shadow", "buddy", "coaching"],
  "int:aid": ["job aid", "poster", "visual sop", "short video", "cheat sheet"],
  "int:ext": ["external", "vendor", "certification"],
  "mes:m1": ["guest satisfaction", "review score", "rating"],
  "mes:m2": ["qa score", "audit score"],
  "mes:m3": ["fewer complaints", "less complaints", "zero complaint"],
  "mes:m4": ["revenue", "upsell", "sales"],
  "mes:m5": ["fewer incidents", "zero accident"],
  "mes:m6": ["engagement", "gtms"],
  "mes:m7": ["productivity", "on time", "deadline"],
  "mes:m8": ["time to competence", "faster onboarding", "independent sooner"],
  "baik:pre": ["pre shift", "briefing", "huddle"],
  "baik:dt": ["departmental trainer", "trainer"],
  "baik:ojt": ["on the job", "ojt", "job skills"],
  "baik:hu": ["hilton university", "elearning", "e learning", "mandatory course"],
  "baik:hudev": ["development course", "optional course", "extra course"],
  "baik:cross": ["cross training", "rotation"],
  "baik:ld": ["l&d class", "english class", "hr class"],
  "baik:buddy": ["buddy", "mentor"],
  "baik:coach": ["coaching", "on the spot"],
  "baik:orient": ["orientation", "induction", "onboarding"],
  "baik:lead": ["leadership programme", "leadership program", "top talent"],
  "baik:task": ["task force", "another hotel"],
  "baik:ext": ["external training", "certification", "vendor"],
  "baik:comp": ["competition", "contest", "role play", "mystery guest"],
  "gap:time": ["no time", "too busy", "schedule clash", "clashes with operations", "busy operations"],
  "gap:staff": ["short staffed", "understaffed", "not enough staff", "cannot be released"],
  "gap:shift": ["night shift", "split shift", "shift pattern"],
  "gap:turn": ["turnover", "resign", "people leaving"],
  "gap:fu": ["no follow up", "no evaluation"],
  "gap:ldsup": ["leaders do not support", "no support from leaders", "manager does not support"],
  "gap:nocoach": ["no coaching", "rarely coach"],
  "gap:norec": ["no recognition", "not appreciated"],
  "gap:dt": ["no trainer", "inactive trainer", "not enough trainers"],
  "gap:tskill": ["trainer skills", "poor delivery"],
  "gap:rel": ["not relevant", "irrelevant"],
  "gap:meth": ["boring", "too much theory", "monotonous", "no practice"],
  "gap:plan": ["training plan", "cancelled", "postponed"],
  "gap:acc": ["no access", "no device", "no account", "no computer"],
  "gap:wifi": ["wifi", "internet", "signal"],
  "gap:hulong": ["too long", "hard to follow", "difficult to understand"],
  "gap:lang": ["language barrier", "english", "language"],
  "target:gsat": ["guest satisfaction", "reviews", "rating"],
  "target:qa": ["qa", "brand audit"],
  "target:rev": ["revenue", "upsell", "sales"],
  "target:cost": ["cost", "productivity", "efficiency"],
  "target:gtms": ["engagement", "gtms"],
  "target:safe": ["safety", "compliance"],
  "target:speed": ["speed", "faster service", "waiting time"],
  "target:succ": ["succession", "promotion", "internal promotion"],
  "target:mand": ["mandatory training", "compliance training"],
  "inPlace:ment": ["mentor", "buddy"],
  "inPlace:cross": ["cross training", "rotation"],
  "inPlace:acting": ["acting", "relief"],
  "inPlace:proj": ["project"],
  "inPlace:hu": ["hilton university", "people leader"],
  "inPlace:tt": ["top talent"],
  "partner:idp": ["idp", "development plan"],
  "partner:ws": ["workshop", "leadership training"],
  "partner:coach": ["coaching"],
  "partner:ttt": ["train the trainer", "ttt"],
  "partner:tr": ["talent review"],
  "partner:exp": ["secondment", "exposure", "other department"],
  "dev:d1": ["strategic", "vision"],
  "dev:d2": ["curiosity", "big picture"],
  "dev:d3": ["lead a team", "leading people", "motivate", "leadership"],
  "dev:d4": ["coaching", "mentoring", "communication"],
  "dev:d5": ["confidence", "presence", "shy"],
  "dev:d6": ["prioritise", "prioritize", "delegation", "delegate", "execution"],
  "dev:d7": ["pressure", "stress", "resilien"],
  "dev:d8": ["innovation", "problem solving", "creative"],
  "dev:f1": ["rostering", "roster", "discipline", "people management"],
  "dev:f2": ["finance", "p&l", "budget", "cost"],
  "dev:f3": ["train others", "trainer", "ttt"],
  "dev:f4": ["system", "report", "administration", "excel"],
  "dev:f5": ["writing", "email", "english"],
  "dev:f6": ["other department", "cross department"],
  "tpos:rutin": ["regularly", "consistent", "on schedule"],
  "tpos:rel": ["relevant", "practical"],
  "tpos:antusias": ["engaging", "fun", "enthusiastic"],
  "tpos:hasil": ["impact", "improved", "results"],
  "tpos:role": ["role model"],
  "timp:jarang": ["rarely", "cancelled", "not regular"],
  "timp:fas": ["boring", "delivery", "facilitation"],
  "timp:materi": ["outdated", "update the content", "old material"],
  "timp:waktu": ["no time", "too busy"],
  "timp:ttt": ["certification", "train the trainer", "ttt"],
  "fa:H1": ["anticipate", "personalised", "personalized", "guest preference", "guest name"],
  "fa:H2": ["complaint", "service recovery", "make it right", "angry guest"],
  "fa:H3": ["honors", "enrol", "enroll", "loyalty", "membership"],
  "fa:H4": ["brand standard", "qa", "audit"],
  "fa:H5": ["phone", "telephone", "greeting", "etiquette", "body language"],
  "fa:H6": ["upsell", "upselling", "menu knowledge", "product knowledge", "cross sell"],
  "fa:H7": ["slow", "too long", "waiting time", "speed", "queue", "inconsistent service"],
  "fa:H8": ["warm", "warmth", "friendly", "smile", "cookie"],
  "fa:H9": ["culture", "disability", "wheelchair", "foreign guest", "special needs"],
  "fa:H10": ["guest history", "repeat guest", "regular guest", "guest data"],
  "fa:H11": ["difficult guest", "angry guest", "rude guest", "emotional guest"],
  "fa:H12": ["grooming", "appearance", "uniform", "hair"],
  "fa:H14": ["dirty", "not clean", "dirty room", "cleanliness", "food quality", "taste", "public area", "dust"],
  "fa:H15": ["wow", "surprise", "memorable", "delight"],
  "fa:H16": ["digital key", "honors app", "guest chat", "online review", "reply to reviews"],
  "fa:L1": ["listen", "listening", "curious"],
  "fa:L2": ["vision", "team goal", "direction"],
  "fa:L3": ["optimistic", "positive mindset", "big picture"],
  "fa:L4": ["delegate", "delegation", "empower"],
  "fa:L5": ["coaching", "mentoring", "coach"],
  "fa:L6": ["briefing", "communicate", "storytelling", "presentation"],
  "fa:L7": ["feedback", "recognition", "appreciate", "praise"],
  "fa:L8": ["confidence", "presence", "inclusive"],
  "fa:L9": ["prioritise", "prioritize", "planning", "plan the work"],
  "fa:L10": ["pressure", "stress", "panic", "emotional"],
  "fa:L11": ["problem solving", "solution", "creative", "innovation"],
  "fa:L12": ["roster", "schedule", "performance", "discipline", "targets"],
  "fa:T1": ["other department", "cross department", "coordination", "collaboration", "cooperation"],
  "fa:T2": ["handover", "shift to shift", "log book", "logbook"],
  "fa:T3": ["conflict", "argument", "disagreement", "misunderstanding"],
  "fa:T4": ["cross training", "multiskill", "multi skill", "rotation"],
  "fa:T5": ["help each other", "peak", "busy period", "full house"],
  "fa:T6": ["respectful", "tone", "miscommunication", "polite"],
  "fa:T7": ["buddy", "new hire", "onboarding", "welcome new"],
  "fa:T8": ["peer feedback", "constructive feedback", "criticism"],
  "fa:T9": ["respect", "bullying", "bully", "inclusive", "discrimination"],
  "fa:T10": ["catch me", "recognise colleagues", "recognize colleagues", "appreciation"],
  "fa:T11": ["beo", "rooming list", "function sheet", "event", "banquet", "group"],
  "fa:T12": ["role clarity", "who does what", "unclear tasks", "job description"],
  "fa:O1": ["accountability", "accountable", "responsibility", "standards"],
  "fa:O2": ["cost", "waste", "profit", "productivity", "overtime", "efficien"],
  "fa:O3": ["safety", "security", "accident", "ppe", "injury"],
  "fa:O4": ["initiative", "proactive", "wait to be told", "without being asked"],
  "fa:O5": ["mandatory training", "job skills checklist", "checklist"],
  "fa:O6": ["asset", "equipment care", "report damage", "maintenance"],
  "fa:O7": ["environment", "sustainab", "food waste", "energy", "water", "lightstay"],
  "fa:O8": ["authority", "empowerment", "decide", "wait for the manager"],
  "fa:O9": ["root cause", "blame", "blaming"],
  "fa:O10": ["self development", "personal development", "learning plan", "idp"],
  "fa:O11": ["administration", "inventory", "log book", "closing", "report"],
  "fa:O12": ["follow up", "follow through", "promise", "keep promises"],
  "fa:N1": ["time management", "late", "deadline"],
  "fa:N2": ["change", "adapt", "new system", "new sop"],
  "fa:N3": ["urgency", "respond", "response", "guest request"],
  "fa:N4": ["last minute", "sudden", "reprioritise", "reprioritize", "priorities change"],
  "fa:N5": ["onq", "lightstay", "app", "digital", "computer", "opera"],
  "fa:N6": ["punctual", "absent", "attendance", "late for shift"],
  "fa:N7": ["response time", "turnaround", "ticket time", "waiting time"],
  "fa:N8": ["efficient", "wasted time", "back and forth"],
  "fa:N9": ["panic", "pressure", "peak time", "emergency"],
  "fa:N10": ["learn quickly", "slow to learn", "new things"],
  "fa:N11": ["mise en place", "preparation", "set up", "setup"],
  "fa:X1": ["onq", "delphi", "pos", "micros", "opera", "hotel system"],
  "fa:X2": ["english", "foreign language", "mandarin", "grammar"],
  "fa:X3": ["excel", "powerpoint", "microsoft", "report writing"],
  "fa:X4": ["food safety", "hygiene", "haccp", "sanitation"],
  "fa:X5": ["technical skill", "job skills", "technical"],
  "fa:X6": ["certificate", "licence", "license", "certification"],
  "fa:X7": ["sales", "negotiation", "closing deals"],
  "fa:X8": ["finance", "p&l", "budget", "financial"],
  "fa:X9": ["first aid", "cpr", "evacuation", "fire"],
  "fa:X10": ["cooking", "culinary", "pastry", "plating", "recipe"],
  "fa:X11": ["barista", "coffee", "mixology", "cocktail", "wine"],
  "fa:X12": ["chemical", "cleaning technique", "linen"],
  "fa:X13": ["electrical", "hvac", "plumbing", "boiler", "genset", "air conditioning"],
  "fa:X14": ["revenue management", "pricing", "distribution", "ota"],
  "fa:X15": ["social media", "instagram", "tiktok", "content", "digital marketing"],
  "fa:X16": ["dashboard", "data analysis", "pivot"],
  "fa:X17": ["public speaking", "presentation"],
  "fa:X18": ["train the trainer", "ttt", "train colleagues"],
  "fa:X19": ["mental health", "burnout", "wellbeing", "stress", "fatigue"],
  "fa:X20": ["phishing", "cyber", "password", "card data", "pci"]
};
/* kata umum yang diabaikan saat mencocokkan dengan label pilihan */
var LNA_STOP = (" yang dan atau untuk dengan dari pada dalam tidak belum sudah lebih kurang sesuai saat agar bisa ada tim team member members semua para setiap antar oleh baru " +
  "the and with for from that this their your into more less not when have been other staff training hotel work kerja tamu guest guests mis misalnya dll etc ").split(" ").reduce(function (o, w) { if (w) o[w] = 1; return o; }, {});
var LNA_ABBR = { yg: "yang", tdk: "tidak", gak: "tidak", ga: "tidak", gk: "tidak", nggak: "tidak", enggak: "tidak", blm: "belum", sdh: "sudah", udh: "sudah", udah: "sudah",
  krn: "karena", karna: "karena", utk: "untuk", untk: "untuk", dgn: "dengan", dg: "dengan", jg: "juga", bgt: "sekali", tsb: "tersebut", org: "orang", bln: "bulan",
  thn: "tahun", hrs: "harus", msh: "masih", lbh: "lebih", krg: "kurang", spt: "seperti", sbg: "sebagai", pd: "pada", tmn: "teman", kmrn: "kemarin", skrg: "sekarang",
  sy: "saya", mrk: "mereka", bs: "bisa", bsa: "bisa", trs: "terus", jd: "jadi", aja: "saja", kalo: "kalau", klo: "kalau", gimana: "bagaimana", emg: "memang",
  dll: "dan lain-lain", dsb: "dan sebagainya", sbb: "sebagai berikut", tp: "tapi", tpi: "tapi", sm: "sama", lg: "lagi", dr: "dari", kpd: "kepada", ttg: "tentang", bbrp: "beberapa" };
var LNA_ACR = { sop: "SOP", kpi: "KPI", qa: "QA", hiys: "HIYS", gtms: "GTMS", ojt: "OJT", hod: "HoD", gm: "GM", pic: "PIC", ttt: "TTT", hu: "HU", onq: "OnQ", fo: "FO",
  hk: "HK", hr: "HR", idp: "IDP", haccp: "HACCP", k3: "K3", apd: "APD", hilton: "Hilton", doubletree: "DoubleTree", excom: "EXCOM", spv: "SPV", ld: "L&D" };
function lnaNorm(t) {
  var w = String(t || '').toLowerCase().replace(/\b([a-z]+)2\b/g, '$1 $1').replace(/[^a-z0-9&\s]/g, ' ').split(/\s+/).filter(String)
    .map(function (x) { return LNA_ABBR[x] || x; });
  return ' ' + w.join(' ') + ' ';
}
/** Kunci pilihan dalam grup g yang kata kuncinya muncul di teks (kata kunci Indonesia dan Inggris).
 *  opts (opsional): daftar pilihan grup itu; kata-kata label ID/EN-nya ikut dicocokkan, sehingga tulisan dalam bahasa apa pun
 *  menemukan pilihan yang sama. Saran selalu ditampilkan dalam bahasa platform yang aktif. */
function lnaDetect(text, g, opts) {
  var n = lnaNorm(text), out = [];
  if (n.length < 4) return out;
  var hasKw = function (list) { return (list || []).some(function (s) { s = lnaNorm(s).trim(); return s.length <= 3 ? n.indexOf(' ' + s + ' ') >= 0 : n.indexOf(' ' + s) >= 0; }); };
  [LNA_KW, LNA_KW_EN].forEach(function (KW) {
    Object.keys(KW).forEach(function (key) {
      var i = key.indexOf(':'), k = key.slice(i + 1);
      if (key.slice(0, i) !== g || out.indexOf(k) >= 0) return;
      if (hasKw(KW[key])) out.push(k);
    });
  });
  (opts || []).forEach(function (o) {
    if (!o || o.ex || out.indexOf(o.k) >= 0) return;
    if ([o.id, o.en].some(function (lbl) { return lnaLabelHit(n, lbl); })) out.push(o.k);
  });
  return out;
}
/** Label cocok bila sebagian besar kata pentingnya (>= 4 huruf, bukan kata umum) muncul di teks; kata dicocokkan dari awalnya (6 huruf). */
function lnaLabelHit(n, lbl) {
  var w = lnaNorm(lbl).trim().split(' ').filter(function (x) { return x.length >= 4 && !LNA_STOP[x]; });
  w = w.filter(function (x, i) { return w.indexOf(x) === i; });
  if (!w.length) return false;
  var hit = w.filter(function (x) { return n.indexOf(' ' + x.slice(0, 6)) >= 0; }).length;
  return w.length === 1 ? hit === 1 && w[0].length >= 6 : hit >= 2 && hit * 2 >= w.length;
}
/** Merapikan tulisan tanpa mengubah maknanya: singkatan, akronim, spasi, huruf kapital, titik. */
function lnaTidy(t) {
  var s = String(t || '').replace(/\r/g, '');
  s = s.replace(/\b([A-Za-z]+)2\b/g, '$1-$1');
  s = s.replace(/[A-Za-z&]+/g, function (w) {
    var l = w.toLowerCase();
    if (LNA_ACR[l]) return LNA_ACR[l];
    if (LNA_ABBR[l]) return w[0] === w[0].toUpperCase() && w.length > 1 && w[1] === w[1].toLowerCase() ? LNA_ABBR[l][0].toUpperCase() + LNA_ABBR[l].slice(1) : LNA_ABBR[l];
    return w;
  });
  s = s.split('\n').map(function (line) {
    line = line.replace(/[ \t]+/g, ' ').replace(/ +([,.;:!?])/g, '$1').replace(/([,;:!?])(?=[A-Za-z])/g, '$1 ').replace(/\.(?=[A-Za-z]{2})/g, '. ').trim();
    line = line.replace(/(^|[.!?]\s+)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); });
    if (/[A-Za-z0-9)]$/.test(line) && line.split(' ').length >= 3) line += '.';
    return line;
  }).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return s;
}

/* ===================== Learning Needs Analysis (LNA) — wawancara digital HoD =====================
 * Bank pertanyaan: src/lna-bank.js (LNA_BANK). Server: src/Lna.gs. Desain: review/lna/LNA-Analisis-dan-Desain-2026-12-23.md
 * Kinerja: 1 panggilan saat membuka (lnaMine, SWR); pindah langkah tanpa server; simpan otomatis di latar (keepSwr); PDF di browser.
 */
var LN = null;
function lnT(o) { return o ? (LANG === 'en' ? o.en : o.id) : ''; }
function lnOpt(list, k) { return (list || []).filter(function (o) { return o.k === k; })[0] || null; }
function lnVal(k) { return lnOpt(LNA_BANK.values, k); }
function lnFocusList(vk) { return (LNA_BANK.focus[vk] || []).slice(); }
/* prioritas: label lengkap di layar (ID/EN), label singkat untuk pill & PDF */
function lnPriSh(k) { var o = lnOpt(LNA_BANK.fu[5].opts, k); return o ? (o.sh || o.en) : ''; }
/* LNA-11: bagian yang ditugaskan ke penilai ini (data lama tanpa 'parts' = semua bagian) */
function lnPartsSig(P) { P = P || {}; return [P.p1 ? 1 : 0, P.p2 ? 1 : 0, P.p3 ? 1 : 0, P.p1 || 0, P.p2 || 0, P.p3 || 0].join(','); }
/* LNA-14: bagian yang ditambah / dilepas L&D saat penilai sedang mengisi. Jawaban (LN.v) tidak pernah dihapus; hanya langkah yang dihitung ulang. */
function lnPartsNote(oldP, newP) {
  oldP = oldP || {}; newP = newP || {};
  var nm = { 1: 'Part 1 · Departmental Training Needs', 2: 'Part 2 · Talent Management', 3: 'Part 3 · Departmental Trainer' }, add = [], rm = [];
  [1, 2, 3].forEach(function (n) { if (newP['p' + n] && !oldP['p' + n]) add.push(nm[n]); else if (!newP['p' + n] && oldP['p' + n]) rm.push(nm[n]); });
  if (!add.length && !rm.length) return L_('L&D memperbarui daftar Team Member yang Anda nilai. Periksa kembali bagian Anda.');
  return (add.length ? L_('L&D menambahkan bagian') + ': ' + add.join(', ') + '. ' : '') + (rm.length ? L_('Bagian ini tidak lagi ditugaskan kepada Anda') + ': ' + rm.join(', ') + '. ' : '') + L_('Jawaban Anda yang sudah tersimpan tetap utuh.');
}
function lnStepKey() { var s = lnSteps(LN.v)[LN.step]; return s ? s.k : 'start'; }
function lnStepAt(k) { var i = lnSteps(LN.v).map(function (s) { return s.k; }).indexOf(k); return i; }
/* tim kecil (< 6 orang dalam daftar talent): tidak ada anjuran "minimal 3 / three or more" */
var LNA_SMALL_TEAM_ = 6;
function lnSmallTeam() { return lnPpl(2).length < LNA_SMALL_TEAM_; }
function lnHas(n) { var P = LN && LN.d && LN.d.parts; return !P || !!P['p' + n]; }
function lnPpl(part) {
  var c = LN.d.ctx;
  if (part === 2) return c.tal || c.people;
  if (part === 3) return (c.trn && c.trn.people) || c.people;
  var all = {}; [c.people, c.tal || [], (c.trn && c.trn.people) || []].forEach(function (l) { l.forEach(function (p) { all[p.id] = p; }); });
  return Object.keys(all).map(function (k) { return all[k]; });
}
function lnItemLabel(it, vk, en) { if (it.lbl) return it.lbl; var o = lnOpt(lnFocusList(vk), it.k); return o ? (en ? o.en : lnT(o)) : it.k; }
function lnEmpty() { return { st: {}, p1: { nilai: [], items: {} }, p2: { tm: [] }, p3: { tr: {} }, sum: {} }; }
function lnNorm(v) {
  v = v && typeof v === 'object' ? v : {};
  var e = lnEmpty();
  Object.keys(e).forEach(function (k) { if (!v[k] || typeof v[k] !== 'object') v[k] = e[k]; });
  v.p1.nilai = v.p1.nilai || []; v.p1.items = v.p1.items || {}; v.p2.tm = v.p2.tm || []; v.p3.tr = v.p3.tr || {};
  return v;
}

/* ---------- diagnosis "apakah ini masalah training?" (Mager & Pipe + Gilbert) ---------- */
function lnDiag(fu) {
  fu = fu || {};
  var sc = lnaWhyScope(fu), onlyOut = sc.out > 0 && !sc.ld && !sc.mix;
  if (fu.can === 'no') return { k: 'train', id: fu.pernah === 'prev' ? 'Kebutuhan training: penyegaran & latihan' : 'Kebutuhan training: keterampilan baru', en: fu.pernah === 'prev' ? 'Training need: refresher and practice' : 'Training need: new skill to be learned', c: 'ok' };
  if (fu.can === 'some') return { k: 'mix', id: onlyOut ? 'Training untuk yang belum bisa; penghambat lainnya di luar ranah L&D' : 'Training untuk yang belum bisa + penguatan di tempat kerja', en: onlyOut ? 'Training for those who cannot yet; the other barriers are outside L&D' : 'Training for those who cannot yet, plus reinforcement on the job', c: 'gold' };
  if (fu.can === 'yes') {
    if (onlyOut) return { k: 'env', id: 'Di luar ranah L&D: tim sudah bisa, penghambatnya ada di lingkungan kerja', en: 'Outside L&D: the team can do it; the barriers are in the workplace', c: 'bad' };
    if (sc.ld || sc.mix) return { k: 'reinf', id: 'Bukan kekurangan keterampilan: perlu penguatan di tempat kerja (praktik, SOP, feedback, contoh dari leader)', en: 'Not a skill gap: needs reinforcement on the job (practice, SOPs, feedback, role-modelling)', c: 'gold' };
    return { k: 'env', id: 'Bukan kekurangan keterampilan: cari penghambat di tempat kerja', en: 'Not a skill gap: look for workplace barriers', c: 'gold' };
  }
  return null;
}
var LN_DGP = { train: 'Training', mix: 'Training + lingkungan', reinf: 'Penguatan kerja', env: 'Di luar ranah L&D' };
function lnFuQs(vk, fu) {
  fu = fu || {};
  var qs = LNA_BANK.fu.filter(function (q) { return !q.show || q.show(fu); });
  var order = ['who', 'ev', 'can', fu.can === 'some' ? 'pernah' : 'why', fu.can === 'some' ? 'why' : 'pernah', 'own', 'pri', 'out', 'int'];
  qs.sort(function (a, b) { return order.indexOf(a.k) - order.indexOf(b.k); });
  if (fu.can === 'some') qs = qs.map(function (q) {
    if (q.k === 'pernah') return Object.assign({}, q, { qId: 'Untuk Team Member yang belum bisa: apakah dulu mereka pernah bisa?', qEn: 'For those who cannot yet: have they ever been able to do it?' });
    if (q.k === 'why') return Object.assign({}, q, { qId: 'Untuk yang sudah bisa: apa yang menghambat mereka melakukannya secara konsisten?', qEn: 'For those who can: what prevents them from doing it consistently?' });
    return q;
  });
  return qs.map(function (q) {
    if (!q.byValue) return q;
    var b = LNA_BANK.out[vk] || LNA_BANK.out.others;
    return { k: 'out', multi: true, qId: q.qId, qEn: q.qEn, opts: b, extra: { k: 'mes', qId: 'Bagaimana kita mengukurnya?', qEn: 'How will we measure it?', opts: LNA_BANK.out.measure } };
  });
}
function lnItemDone(it, vk) { var f = it.fu || {}; return !!(f.pri && f.can && (f.ev || []).length); }

/* ---------- langkah ---------- */
function lnSteps(v) {
  var s = [{ k: 'start', id: 'Pembuka', en: 'Conversation starters' }];
  if (lnHas(1)) {
    s.push({ k: 'values', id: 'Pilih 3 Hilton Values', en: 'Choose 3 Hilton Values' });
    v.p1.nilai.forEach(function (vk, i) { s.push({ k: 'v:' + vk, id: 'Kompetensi ' + (i + 1) + ': ' + lnVal(vk).id, en: 'Competency ' + (i + 1) + ': ' + lnVal(vk).en }); });
    s.push({ k: 'v:others', id: 'Topik lain', en: 'Others' });
  }
  if (lnHas(2)) s.push({ k: 'talent', id: 'Talent Management', en: 'Talent Management' }, { k: 'talent2', id: 'Dukungan untuk talent', en: 'Support for talent' });
  if (lnHas(3)) s.push({ k: 'trainer', id: 'Departmental Trainer', en: 'Departmental Trainer' });
  s.push({ k: 'sum', id: 'Kesimpulan', en: 'Summary' });
  return s;
}
function lnProgress(v) {
  var p = 0, max = 10 + (lnHas(1) ? 55 : 0) + (lnHas(2) ? 20 : 0) + (lnHas(3) ? 15 : 0);
  if ((v.st.baik || []).length || (v.st.baikX || []).length || (v.st.target || []).length || (v.st.targetX || []).length) p += 10;
  if (lnHas(1)) {
    if (v.p1.nilai.length === 3) p += 10;
    v.p1.nilai.forEach(function (vk) { var it = v.p1.items[vk] || []; if (it.length && it.every(function (x) { return lnItemDone(x, vk); })) p += 15; else if (it.length) p += 7; });
  }
  if (lnHas(2)) {
    if (v.p2.tidakAda || v.p2.tm.some(function (x) { return x.box !== undefined && x.role; })) p += 15;
    if ((v.p2.inPlace || []).length || (v.p2.partner || []).length) p += 5;
  }
  if (lnHas(3) && (Object.keys(v.p3.tr).some(function (k) { return v.p3.tr[k].rating; }) || v.p3.none)) p += 15;
  return Math.min(100, Math.round(p / max * 100));
}
function lnMissing(v, withStep) {
  var out = [];
  if (lnHas(1)) {
    if (v.p1.nilai.length < 3) out.push(['pilih 3 Hilton Values di Part 1', 'values']);
    v.p1.nilai.forEach(function (k) { if (!(v.p1.items[k] || []).length) out.push(['focused area untuk ' + k, 'v:' + k]); });
  }
  if (lnHas(2) && !v.p2.tm.filter(function (x) { return x && x.id; }).length && !v.p2.tidakAda) out.push(['minimal 1 Team Member di Part 2 (atau tandai belum ada)', 'talent']);
  return withStep ? out : out.map(function (x) { return x[0]; });
}

/* ---------- komponen chip ---------- */
function lnChips(name, opts, sel, o) {
  o = o || {}; sel = sel || (o.multi ? [] : '');
  var on = function (k) { return o.multi ? sel.indexOf(k) >= 0 : sel === k; };
  var btn = function (x) {
    return '<button type="button" class="ln-c' + (on(x.k) ? ' on' : '') + (x.lock ? ' lock' : '') + (x.ex ? ' ex' : '') + '" data-k="' + esc(x.k) + '"' + (x.ex ? ' data-ex="1"' : '') + (x.lock ? ' disabled' : '') + '>' + (o.multi ? '<i></i>' : '') + '<span translate="no">' + esc(o.label ? o.label(x) : lnT(x)) + '</span>' + (x.sc === 'out' ? '<em class="ln-tg" translate="no">' + esc(L_('di luar L&D')) + '</em>' : '') + '</button>';
  };
  /* pilihan penetral (Belum ada yang menonjol / Semua berjalan cukup baik): baris sendiri, gaya berbeda, dengan keterangan */
  var exO = opts.filter(function (x) { return x.ex; }); opts = opts.filter(function (x) { return !x.ex; });
  var exH = (o.extra || '') + (exO.length ? '<div class="ln-exw"><div class="ln-exl">' + esc(L_('Atau, bila tidak ada yang sesuai — pilihan ini membatalkan semua pilihan di atas:')) + '</div>' +
    '<div class="ln-chips" data-n="' + esc(name) + '" data-m="' + (o.multi ? 1 : 0) + '">' + exO.map(btn).join('') + '</div></div>' : '');
  var open = '<div class="ln-chips" data-n="' + esc(name) + '" data-m="' + (o.multi ? 1 : 0) + '"' + (o.max ? ' data-max="' + o.max + '"' : '') + (o.pair ? ' data-pair="' + esc(o.pair) + '"' : '') + '>';
  if (!opts.some(function (x) { return x.g; })) return open + opts.map(btn).join('') + '</div>' + exH;
  /* kelompok berjudul (mis. Platform digital / Pelatihan oleh leader & trainer / Program hotel); pilihan eksklusif di akhir */
  var gs = [], by = {};
  opts.forEach(function (x) { var g = x.g || ''; if (!by[g]) { by[g] = []; gs.push(g); } by[g].push(x); });
  return gs.map(function (g) { return (g ? '<div class="ln-g ln-gh" translate="no">' + esc(LANG === 'en' ? (by[g][0].gEn || g) : g) + '</div>' : '<div class="ln-g ln-gh"></div>') + open + by[g].map(btn).join('') + '</div>'; }).join('') + exH;
}
/* LNA Pembuka: poin "jawaban lainnya" singkat (maks 3), tampil sebagai chip; pair = daftar pilihan pasangan (batas gabungan) */
function lnOther(name, list, o) {
  o = o || {}; list = list || [];
  return '<div class="ln-oth" data-o="' + esc(name) + '"' + (o.max ? ' data-max="' + o.max + '"' : '') + (o.pair ? ' data-pair="' + esc(o.pair) + '"' : '') + (o.exOf ? ' data-exof="' + esc(o.exOf) + '"' : '') + '>' +
    list.map(function (t, i) { return '<span class="ln-oc">' + esc(t) + '<button type="button" data-orm="' + i + '" aria-label="x">✕</button></span>'; }).join('') +
    (list.length < 3 ? '<span class="ln-oi"><input maxlength="80" placeholder="' + esc(L_('Jawaban lainnya (singkat)')) + '"><button type="button" class="btn ghost sm">+ ' + esc(L_('Tambah')) + '</button></span>' : '<small class="muted">' + esc(L_('Maksimal 3 poin lainnya')) + '</small>') + '</div>';
}
function lnQ(title, hint, body, n) { return '<div class="ln-q"><div class="ln-qt">' + (n ? '<span class="ln-n">' + n + '</span>' : '') + '<span translate="no">' + esc(L_(title)) + '</span></div>' + (hint ? '<div class="ln-h" translate="no">' + esc(L_(hint)) + '</div>' : '') + body + '</div>'; }
var LN_PH = { note: 'Tulis dengan kata-kata Anda sendiri (opsional). Portal mengenali kata kuncinya dan menyarankan jawaban.', more: 'Tulis dengan kata-kata Anda sendiri (opsional). Portal mengenali kata kuncinya dan menyarankan jawaban.', find: 'Cari nama atau posisi…', add: 'Tulis focused area lain…',
  cerita: 'Contoh: tamu sering komplain check-in terlalu lama, staf baru belum paham sistem OnQ…' };
function lnQt(q) { return LANG === 'en' ? q.qEn : q.qId; }
function lnNote(name, val, ph, sg) {
  var ta = '<textarea class="ln-note" data-note="' + esc(name) + '" rows="2" maxlength="1500" placeholder="' + esc(L_(ph || LN_PH.note)) + '">' + esc(val || '') + '</textarea>';
  return sg ? '<div class="ln-nw" data-sg="' + sg + '">' + ta + '<div class="ln-sug"></div></div>' : ta;
}
/* ---------- LNA-06 saran dari tulisan HoD (pengenal kata kunci di browser, tanpa AI eksternal) ---------- */
function lnSugGroups(ctx) {
  var B = LNA_BANK, sx = LN ? lnSteps(LN.v)[LN.step || 0] : null, st = sx ? sx.k : '', vk = st.indexOf('v:') === 0 ? st.slice(2) : '';
  var G = {
    st: [['st.baik', 'baik', B.starters.baik.opts, 1, 0, 'Berjalan baik'], ['st.gap', 'gap', B.starters.gap.opts, 1, 0, 'Belum berjalan baik'], ['st.target', 'target', B.starters.target.opts, 1, 3, 'Target']],
    item: [['fu.who', 'who', B.fu[0].opts, 1, 0, 'Siapa'], ['fu.ev', 'ev', B.fu[1].opts, 1, 0, 'Bukti'], ['fu.can', 'can', B.fu[2].opts, 0, 0, 'Kemampuan tim'], ['fu.why', 'why', B.fu[3].opts, 1, 0, 'Penghambat'],
      ['fu.pri', 'pri', B.fu[5].opts, 0, 0, 'Prioritas'], ['fu.mes', 'mes', B.out.measure, 1, 0, 'Ukuran keberhasilan'], ['fu.int', 'int', B.fu[7].opts, 1, 0, 'Bentuk belajar'], ['fu.own', 'own', B.fu[8].opts, 1, 0, 'Ditindaklanjuti oleh']],
    cerita: [['fa', 'fa', vk ? lnFocusList(vk) : [], 1, 3, 'Focused area']],
    p2: [['p2.inPlace', 'inPlace', B.talent.inPlace, 1, 0, 'Sudah tersedia'], ['p2.partner', 'partner', B.talent.partner, 1, 0, 'Kemitraan dengan L&D']],
    tm: [['dev', 'dev', B.talent.dev, 1, 3, 'Kebutuhan pengembangan'], ['pri', 'pri', B.fu[5].opts, 0, 0, 'Prioritas']],
    tr: [['pos', 'tpos', B.trainer.pos, 1, 0, 'Sudah baik'], ['imp', 'timp', B.trainer.imp, 1, 0, 'Perlu ditingkatkan']]
  }[ctx] || [];
  return G.map(function (a) { return { n: a[0], g: a[1], opts: a[2], multi: !!a[3], max: a[4], lbl: a[5] }; });
}
function lnSugFill(w) {
  var t = $('textarea', w), box = $('.ln-sug', w), txt = t.value, out = [];
  if (txt.trim().length >= 4) lnSugGroups(w.getAttribute('data-sg')).forEach(function (g) {
    var cur = lnTarget(t, g.n).get();
    if (!g.multi && cur) return;
    lnaDetect(txt, g.g, g.opts).forEach(function (k) {
      var o = lnOpt(g.opts, k);
      if (!o || (g.multi && (cur || []).indexOf(k) >= 0)) return;
      out.push('<button type="button" class="ln-sc" data-n="' + esc(g.n) + '" data-k="' + esc(k) + '" data-m="' + (g.multi ? 1 : 0) + '" data-max="' + (g.max || 0) + '" translate="no"><small>' + esc(L_(g.lbl)) + '</small>+ ' + esc(lnT(o)) + '</button>');
    });
  });
  box.innerHTML = out.length ? '<div class="ln-sh2">' + icon('info', 13) + ' ' + esc(L_('Saran dari tulisan Anda. Klik untuk menambahkan ke jawaban:')) + '</div>' + out.join('') : '';
  $$('.ln-sc', box).forEach(function (b) {
    b.onclick = function () {
      var tgt = lnTarget(t, b.getAttribute('data-n')), k = b.getAttribute('data-k');
      if (b.getAttribute('data-m') === '1') {
        var g0 = lnSugGroups(w.getAttribute('data-sg')).filter(function (x) { return x.n === b.getAttribute('data-n'); })[0];
        var exk = g0 ? g0.opts.filter(function (o) { return o.ex; }).map(function (o) { return o.k; }) : [];
        var cur = (tgt.get() || []).filter(function (x) { return exk.indexOf(x) < 0; }), mx = +b.getAttribute('data-max');   // saran melepas pilihan penetral
        if (mx && cur.length >= mx) return toast(L_('Maksimal') + ' ' + mx); cur.push(k); tgt.set(cur);
      }
      else tgt.set(k);
      lnChanged(true);
    };
  });
}
/** Kesimpulan profesional dari catatan bebas: poin yang dikenali (belum dipilih) + tulisan yang dirapikan. */
function lnNoteSum(text, ctx, obj, en, ind) {
  if (!text || !String(text).trim()) return '';
  var th = [];
  lnSugGroups(ctx).forEach(function (g) {
    var cur = obj ? obj[g.n.replace(/^(st|p2|fu)\./, '')] : null;
    if (!g.multi && cur) return;
    lnaDetect(text, g.g, g.opts).forEach(function (k) {
      var o = lnOpt(g.opts, k);
      if (!o || (g.multi && (cur || []).indexOf(k) >= 0)) return;
      var l = en ? o.en : lnT(o); if (th.indexOf(l) < 0) th.push(l);
    });
  });
  if (en) return th.length ? 'Additional points raised by the HOD: ' + th.join('; ') + '.' : 'HOD note: ' + lnaTidy(text);
  return (th.length ? L_('Poin tambahan dari catatan Anda') + ': ' + th.join('; ') + '.\n' + (ind || '') : '') + L_('Catatan') + ': ' + lnaTidy(text);
}
function lnKwAll(text) {
  var labels = [], add = function (o) { if (o) { var l = lnT(o); if (labels.indexOf(l) < 0) labels.push(l); } };
  ['st', 'item', 'p2', 'tm', 'tr'].forEach(function (c) { lnSugGroups(c).forEach(function (g) { lnaDetect(text, g.g, g.opts).forEach(function (k) { add(lnOpt(g.opts, k)); }); }); });
  var fa = lnaDetect(text, 'fa');
  Object.keys(LNA_BANK.focus).forEach(function (vk) { fa.forEach(function (k) { add(lnOpt(LNA_BANK.focus[vk], k)); }); });
  return labels;
}

/* ---------- halaman ---------- */
PAGES.lna = function (m, pg) {
  callSWR('lnaMine', {}, function (d, cached) {
    if (d.belumRilis || d.kosong) {
      LN = null;
      m.innerHTML = head(pg, 'Learning Needs Analysis ' + d.cfg.tahun, '') + '<div class="card ln-intro"><div class="ln-hero">' + icon('doc', 30) + '<div><h2>' +
        (d.belumRilis ? L_('LNA belum dirilis') : L_('Anda tidak memiliki penugasan LNA')) + '</h2><p>' +
        (d.belumRilis ? L_('L&D sedang menyiapkan Learning Needs Analysis') + ' ' + d.cfg.tahun + '. ' + L_('Setelah dirilis, tugas ini akan muncul di Action Needed Anda.')
          : L_('Penilai LNA ditetapkan oleh L&D: HoD menilai tim level 4–10 di departemennya, 4D menilai HoD, dan GM menilai 4D. Bila menurut Anda ini keliru, hubungi L&D.')) + '</p></div></div></div>';
      return;
    }
    if (LN && LN.m === m && LN.ready && LN.d.pemilik && d.pemilik && LN.d.pemilik.id === d.pemilik.id) {   // pembaruan dari server saat editor sudah terbuka
      var oldP = LN.d.parts, chg = lnPartsSig(oldP) !== lnPartsSig(d.parts), key = lnStepKey();
      LN.d.ctx = d.ctx; LN.d.cfg = d.cfg; LN.d.parts = d.parts; LN.d.nObs = d.nObs; LN.d.dept = d.dept;
      var rs = d.lna ? d.lna.rev : 0;
      if (!LN.dirty && rs !== LN.rev) { LN.d = d; LN.rev = rs; LN.v = lnNorm(d.lna ? d.lna.data : null); chg = true; }
      if (chg) { if (oldP) LN.note = lnPartsNote(oldP, d.parts); var i = lnStepAt(key); LN.step = i >= 0 ? i : 0; lnRender(); }
      return;
    }
    LN = { m: m, pg: pg, d: d, v: lnNorm(d.lna ? JSON.parse(JSON.stringify(d.lna.data || {})) : null), rev: d.lna ? d.lna.rev : 0, step: 0, dirty: false, ready: true, admin: false };
    LN_LAST = { m: m, pg: pg };
    var st = d.lna ? d.lna.status : 'Draf';
    LN.edit = d.bisaUbah && (st === 'Draf' || st === 'Perlu Revisi');
    if (!d.lna || (LN.v.p1.nilai.length === 0 && !(LN.v.st.baik || []).length)) LN.intro = true;
    lnRender();
  }, function (e) { fail(e, m); });
};

function lnHeader() {
  var d = LN.d, l = d.lna, st = LN.practice ? 'Latihan' : l ? l.status : 'Belum mulai';
  if (LN.practice) return head(LN.pg, 'Learning Needs Analysis ' + d.cfg.tahun, L_('Penilai') + ': ' + d.pemilik.nama + ' · ' + L_('mode latihan')) +
    '<div class="alert warn"><b>' + L_('Mode latihan (Admin).') + '</b> ' + L_('Anda melihat persis tampilan penilai ini. Jawaban hanya tersimpan di perangkat ini, tidak dikirim ke server, dan tidak terlihat oleh penilai maupun rekap hotel.') +
    '<div class="row" style="margin-top:8px"><button class="btn ghost sm" id="lnpx">‹ ' + L_('Keluar dari latihan') + '</button><button class="btn ghost sm" id="lnpr">' + L_('Hapus jawaban latihan') + '</button></div></div>' +
    '<div class="ln-top"><span class="pill gold">' + L_('Latihan') + '</span><span class="ln-saved" id="lnsv"></span></div>';
  var cls = { 'Draf': 'gold', 'Diajukan': '', 'Perlu Revisi': 'bad', 'Divalidasi': 'ok' }[st] || '';
  return head(LN.pg, 'Learning Needs Analysis ' + d.cfg.tahun, (d.pemilik ? L_('Penilai') + ': ' + d.pemilik.nama + ' · ' : '') + (d.nObs || d.ctx.n) + ' ' + L_('Team Member yang dinilai') + ' · ' + d.dept) +
    '<div class="ln-top"><span class="pill ' + cls + '">' + esc(st) + '</span>' + (d.cfg.tenggat ? '<span class="muted">Tenggat ' + tgl(d.cfg.tenggat) + '</span>' : '') +
    (l && l.oleh ? '<span class="muted">Terakhir diisi ' + esc(l.oleh) + ' · ' + tgl(l.diperbarui) + '</span>' : '') + '<span class="ln-saved" id="lnsv"></span></div>' +
    (LN.note && LN.edit ? '<div class="alert info" id="lnnote">' + icon('info', 16) + ' ' + esc(LN.note) + ' <button type="button" class="btn ghost sm" id="lnnotex">' + esc(L_('Mengerti')) + '</button></div>' : '') +
    (l && l.status === 'Perlu Revisi' && l.catatan ? '<div class="alert warn"><b>Catatan revisi dari L&amp;D (' + esc(l.peninjau) + '):</b> ' + esc(l.catatan) + '</div>' : '') +
    (l && l.status === 'Divalidasi' ? '<div class="alert ok">LNA ini sudah divalidasi L&amp;D (' + esc(l.peninjau) + ', ' + tgl(l.ditinjau) + '). Unduh PDF format Hilton di bawah.</div>' : '') +
    (l && l.status === 'Diajukan' ? '<div class="alert info">LNA sudah diajukan ' + tgl(l.diajukan) + ' dan sedang ditinjau L&amp;D.</div>' : '');
}

function lnRender() {
  var m = LN.m, v = LN.v;
  if (!LN.edit) return lnRenderRead();
  if (LN.intro) return lnRenderIntro();
  var steps = lnSteps(v); if (LN.step >= steps.length) LN.step = steps.length - 1;
  var cur = steps[LN.step], pct = lnProgress(v);
  m.innerHTML = lnHeader() +
    '<div class="ln-prog"><div class="ln-bar"><i style="width:' + pct + '%"></i></div><b>' + pct + '%</b></div>' +
    '<div class="ln-steps">' + lnStepsHtml(steps) + '</div>' +
    (lnData() ? '<div class="ln-wrap"><div class="card ln-main" id="lnmain"></div><aside class="ln-side">' + lnCtxPanel() + '</aside></div>' : '<div class="ln-wrap ln-solo"><div class="card ln-main" id="lnmain"></div></div>') +
    '<div class="ln-nav"><button class="btn ghost" id="lnprev"' + (LN.step ? '' : ' disabled') + '>‹ ' + L_('Kembali') + '</button><span class="muted">' + (LN.step + 1) + ' / ' + steps.length + '</span>' +
    (cur.k === 'sum' ? '<button class="btn" id="lnsub">' + icon('check', 16) + ' ' + esc(L_('Ajukan ke L&D')) + '</button>' : '<button class="btn" id="lnnext">' + L_('Lanjut') + ' ›</button>') + '</div>';
  lnRenderStep(cur.k);
  lnWireSteps();
  $('#lnprev', m).onclick = function () { lnGo(LN.step - 1); };
  var nx = $('#lnnext', m); if (nx) nx.onclick = function () { lnGo(LN.step + 1); };
  var sb = $('#lnsub', m); if (sb) sb.onclick = lnSubmit;
  var nx2 = $('#lnnotex', m); if (nx2) nx2.onclick = function () { LN.note = ''; var e = $('#lnnote', m); if (e) e.remove(); };
  lnWirePractice();
  lnSavedLabel();
}
/* ganti bahasa: gambar ulang LNA dari bank dua bahasa (bukan terjemahan sebagian oleh penerjemah DOM) */
document.addEventListener('langchange', function () {
  if (!LN || !LN.m || !document.body.contains(LN.m)) return;
  var y = window.scrollY; lnRender(); window.scrollTo(0, y);
});
/* Label 3-Box Hilton (Pengaturan, berbahasa Inggris) di layar mengikuti bahasa; PDF tetap memakai label asli */
var LNA_BOX_ID = { 'top talent (ready to be promoted)': 'Top Talent (siap dipromosikan)', 'solid talent (has big potential, need more preparation)': 'Solid Talent (potensi besar, perlu persiapan lebih)', 'needs improvement': 'Needs Improvement (perlu peningkatan)' };
function lnBoxLbl(x) { return x && LANG !== 'en' ? LNA_BOX_ID[String(x).trim().toLowerCase()] || x : x || ''; }
/* LNA-06: saran dari tulisan — satu pendengar di tingkat dokumen, tahan terhadap gambar ulang langkah */
document.addEventListener('input', function (e) {
  var t = e.target, w = t && t.closest && t.tagName === 'TEXTAREA' ? t.closest('.ln-nw') : null;
  if (!w || !LN) return;
  clearTimeout(w.__sgT); w.__sgT = setTimeout(function () { if (document.body.contains(w)) lnSugFill(w); }, 250);
});
function lnPKey() { return 'lna-practice:' + LN.d.cfg.tahun + ':' + LN.d.pemilik.id; }
function lnWirePractice() {
  var x = $('#lnpx', LN.m), r = $('#lnpr', LN.m);
  if (x) x.onclick = function () { lnSaveNow(); var m = LN.m, pg = LN_LAST.pg0 || LN.pg; LN = null; PAGES.adm_lna(m, pg); };
  if (r) r.onclick = function () { if (!confirm(L_('Hapus semua jawaban latihan untuk penilai ini?'))) return; try { localStorage.removeItem(lnPKey()); } catch (e) { /* abaikan */ } LN.v = lnNorm(null); LN.step = 0; LN.intro = true; LN.dirty = false; lnRender(); };
}
function lnPractice(m, pg, pen, tahun) {
  call('lnaMine', { penilai: pen, tahun: tahun }).then(function (x) {
    x.lna = null;
    LN = { m: m, pg: pg, d: x, v: lnNorm(null), rev: 0, step: 0, edit: true, practice: true, admin: true, ready: true, dirty: false };
    try { var sv = localStorage.getItem(lnPKey()); if (sv) LN.v = lnNorm(JSON.parse(sv)); } catch (e) { /* abaikan */ }
    if (!LN.v.p1.nilai.length && !(LN.v.st.baik || []).length) LN.intro = true;
    LN_LAST = { m: m, pg: pg, pg0: pg }; lnRender(); window.scrollTo(0, 0);
  }).catch(function (e) { toast(e.message); });
}
function lnStepsHtml(steps) { return steps.map(function (s, i) { return '<button type="button" class="ln-st' + (i === LN.step ? ' on' : '') + (i < LN.step ? ' done' : '') + '" data-step="' + i + '"><span>' + (i + 1) + '</span>' + esc(lnT(s)) + '</button>'; }).join(''); }
function lnWireSteps() { $$('[data-step]', LN.m).forEach(function (b) { b.onclick = function () { lnGo(+b.getAttribute('data-step')); }; }); }
/* pembaruan ringan setelah klik: hanya progres, daftar langkah, dan isi langkah (tanpa membangun ulang halaman) */
function lnRefresh() {
  var steps = lnSteps(LN.v), box = $('.ln-steps', LN.m);
  if (!box || !$('#lnmain', LN.m)) return lnRender();
  if (LN.step >= steps.length) return lnRender();
  var cur = steps[LN.step].k;
  if ((cur === 'sum') !== !!$('#lnsub', LN.m)) return lnRender();
  box.innerHTML = lnStepsHtml(steps); lnWireSteps();
  $('.ln-bar i', LN.m).style.width = lnProgress(LN.v) + '%'; $('.ln-prog b', LN.m).textContent = lnProgress(LN.v) + '%';
  $('.ln-nav .muted', LN.m).textContent = (LN.step + 1) + ' / ' + steps.length;
  lnRenderStep(cur);
}
function lnGo(i) { LN.step = Math.max(0, i); lnSaveNow(); lnRender(); var mm = $('#lnmain'); if (mm && mm.scrollIntoView) window.scrollTo({ top: 0, behavior: 'smooth' }); }

function lnRenderIntro() {
  var d = LN.d, c = d.ctx;
  var grp = {}; c.people.forEach(function (p) { (grp[p.dept] = grp[p.dept] || []).push(p); });
  var P = d.parts || { p1: c.n, p2: c.n, p3: c.n };
  var partList = function (title, desc, ppl) {
    return '<details class="ln-pp"><summary><b>' + esc(title) + '</b> · ' + ppl.length + ' Team Member<span class="muted"> — ' + esc(desc) + '</span></summary><div class="ln-sg"><div>' +
      ppl.map(function (p) { return '<span>' + esc(p.nama) + '<small>' + esc(p.posisi) + '</small></span>'; }).join('') + '</div></div></details>';
  };
  var partsHtml = '<div class="ln-parts-i"><div class="ln-pi-t">' + esc(L_('Bagian yang Anda isi')) + '</div>' +
    (P.p1 ? '<div class="ln-pi on">' + icon('check', 14) + ' <b>Part 1 · ' + esc(L_('Kebutuhan training departemen')) + '</b> · ' + P.p1 + ' Team Member</div>' : '') +
    (P.p2 ? partList('Part 2 · Talent Management', L_('pilih talent dari daftar ini'), lnPpl(2)) : '') +
    (P.p3 ? partList('Part 3 · Departmental Trainer', L_('Departmental Trainer di antara Team Member ini'), lnPpl(3)) : '') +
    ((!P.p2 || !P.p3) ? '<div class="ln-pi off">' + esc(L_('Tidak ditugaskan kepada Anda:')) + ' ' + [!P.p1 ? 'Part 1' : '', !P.p2 ? 'Part 2 · Talent Management' : '', !P.p3 ? 'Part 3 · Departmental Trainer' : ''].filter(String).join(', ') + '</div>' : '') + '</div>';
  var scope = '<div class="ln-scope"><h3>' + icon('tm', 16) + ' ' + L_('LNA Anda mewakili') + ' ' + (d.nObs || c.n) + ' Team Member</h3>' +
    '<p>' + L_('Learning Needs Analysis ini disusun berdasarkan observasi Anda terhadap Team Member berikut. Anda berbicara mewakili kebutuhan belajar mereka, bukan kebutuhan pribadi Anda.') + '</p>' +
    Object.keys(grp).sort().map(function (k) { return '<div class="ln-sg"><b>' + esc(k) + ' · ' + grp[k].length + '</b><div>' + grp[k].map(function (p) { return '<span>' + esc(p.nama) + '<small>' + esc(p.posisi) + '</small></span>'; }).join('') + '</div></div>'; }).join('') +
    partsHtml + '<p class="muted" style="font-size:12px">' + L_('Ada nama yang seharusnya tidak Anda nilai, atau ada yang terlewat? Hubungi L&D sebelum mulai.') + '</p>' +
    '<label class="chk ln-ack"><input type="checkbox" id="lnack"' + (LN.v.ack ? ' checked' : '') + '> ' + L_('Saya memahami bahwa jawaban saya mewakili kebutuhan belajar Team Member di atas, berdasarkan observasi saya.') + '</label></div>';
  LN.m.innerHTML = lnHeader() + '<div class="card ln-intro"><div class="ln-hero">' + icon('doc', 30) + '<div><h2>' + L_('Mari susun rencana belajar tim Anda untuk') + ' ' + d.cfg.tahun + '</h2>' +
    '<p>Wawancara ini menggantikan LNA Conversation Form Hilton versi kertas. Anda cukup memilih jawaban; pertanyaan lanjutan akan muncul sesuai pilihan Anda. Esai hanya opsi terakhir.</p></div></div>' +
    '<div class="ln-how"><div><b>1</b><span>Pilih 3 Hilton Values yang ingin dikuatkan, lalu focused area dan buktinya.</span></div><div><b>2</b><span>Tentukan Team Member berpotensi (3-Box Rating) dan kebutuhan pengembangannya.</span></div>' +
    '<div><b>3</b><span>Nilai Departmental Trainer Anda.</span></div><div><b>4</b><span>Baca kesimpulan otomatis, ubah bila perlu, lalu ajukan ke L&amp;D.</span></div></div>' +
    '<p class="muted">' + L_(lnData() ? 'Perkiraan waktu 20–30 menit. Jawaban tersimpan otomatis, jadi Anda bisa berhenti dan melanjutkan kapan saja. Data tim yang Anda nilai ditampilkan di samping untuk membantu Anda.' : 'Perkiraan waktu 20–30 menit. Jawaban tersimpan otomatis, jadi Anda bisa berhenti dan melanjutkan kapan saja.') + '</p>' +
    scope + (lnData() ? '<div class="ln-kpi">' + lnKpis(c) + '</div>' : '') + '<button class="btn" id="lngo"' + (LN.v.ack ? '' : ' disabled') + '>Mulai wawancara ›</button></div>';
  var ack = $('#lnack', LN.m), go = $('#lngo', LN.m);
  ack.onchange = function () { LN.v.ack = ack.checked; go.disabled = !ack.checked; lnChanged(false); };
  go.onclick = function () { if (!LN.v.ack) return; LN.intro = false; lnRender(); };
  lnWirePractice();
}
/* LNA-10: data portal untuk penilai hanya bila Admin mengaktifkannya (mode latihan mengikuti tampilan penilai) */
function lnData() { return !!(LN && LN.d && (LN.d.cfg.dataTim || (LN.admin && !LN.practice))); }
function lnKpis(c) {
  return '<div><span>Team Member yang dinilai</span><b>' + c.n + '</b></div>' +
    '<div><span>Kepatuhan modul wajib</span><b>' + (c.comp.pct === null ? '-' : c.comp.pct + '%') + '</b></div>' +
    '<div><span>Jam training ' + c.jam.tahun + ' / orang</span><b>' + String(c.jam.perOrang).replace('.', ',') + '</b></div>' +
    '<div><span>Departmental Trainer</span><b>' + c.trainers.length + '</b></div>';
}
function lnCtxPanel() {
  var c = LN.d.ctx;
  var low = c.comp.low.length ? '<ul class="ln-low">' + c.comp.low.map(function (x) { return '<li><span>' + esc(x.nama) + '</span><b class="' + (x.pct < 60 ? 'bad' : x.pct < 90 ? 'gold' : 'ok') + '">' + x.pct + '%</b></li>'; }).join('') + '</ul>' : '<p class="muted">Tidak ada data.</p>';
  var tr = c.trainers.length ? c.trainers.map(function (t) { return '<li><span>' + esc(t.nama) + '</span><small>' + t.sesi + ' sesi · ' + String(t.jam).replace('.', ',') + ' jam</small></li>'; }).join('') : '<li class="muted">Belum ada Departmental Trainer.</li>';
  return '<div class="card ln-ctx"><h3>' + icon('info', 15) + ' Data tim yang Anda nilai</h3><div class="ln-kpi sm">' + lnKpis(c) + '</div>' +
    '<details class="ln-who"><summary>' + (LANG === 'en' ? 'Show all ' + c.n + ' team members' : 'Lihat daftar ' + c.n + ' Team Member') + '</summary><ul class="ln-low">' + c.people.map(function (p) { return '<li><span>' + esc(p.nama) + '</span><small>' + esc(p.posisi) + '</small></li>'; }).join('') + '</ul></details>' +
    (c.jsc ? '<p class="ln-jsc">Job Skill Checklist New Hire selesai: <b>' + c.jsc.selesai + ' / ' + c.jsc.wajib + '</b></p>' : '') +
    '<h4>Modul wajib dengan penyelesaian terendah</h4>' + low + '<h4>Aktivitas trainer ' + c.jam.tahun + '</h4><ul class="ln-low">' + tr + '</ul>' +
    '<p class="muted" style="font-size:11.5px">Gunakan data ini sebagai bukti saat memilih focused area.</p></div>';
}

/* ---------- isi tiap langkah ---------- */
function lnRenderStep(k) {
  var box = $('#lnmain'), v = LN.v, B = LNA_BANK, h = '';
  if (k === 'start') {
    var s = B.starters;
    h = '<h2>Pembuka</h2><p class="muted">Mari mulai dengan melihat tahun ini dan tahun depan.</p><div class="ln-qbox">' +
      lnQ(lnQt(s.baik), L_(s.baik.hId), lnChips('st.baik', s.baik.opts, v.st.baik, { multi: true, extra: lnOther('st.baikX', v.st.baikX, { exOf: 'st.baik' }) }), 1) +
      lnQ(lnQt(s.gap), L_(s.gap.hId), lnChips('st.gap', s.gap.opts, v.st.gap, { multi: true, extra: lnOther('st.gapX', v.st.gapX, { exOf: 'st.gap' }) }), 2) +
      lnQ(lnQt(s.target), '', lnChips('st.target', s.target.opts, v.st.target, { multi: true, max: 3, pair: 'st.targetX' }) + lnOther('st.targetX', v.st.targetX, { max: 3, pair: 'st.target' }), 3) +
      '<div class="ln-q ln-qc"><div class="ln-qt">' + icon('doc', 15) + ' ' + esc(L_('Komentar lainnya tentang yang sudah dan belum berjalan baik (opsional)')) + '</div>' + lnNote('st.note', v.st.note, null, 'st') + '</div></div>';
  } else if (k === 'values') {
    h = '<h2>Part 1 · Kebutuhan training departemen</h2><p>Pilih <b>3 Hilton Values</b> yang paling ingin Anda kuatkan pada tim tahun depan. Pertanyaan bantu: <i>tantangan apa yang dihadapi departemen Anda sekarang yang bisa diselesaikan lewat pembelajaran?</i></p>' +
      '<div class="ln-vals">' + B.values.map(function (x) {
        var on = v.p1.nilai.indexOf(x.k), dis = x.lock;
        return '<button type="button" class="ln-val' + (on >= 0 ? ' on' : '') + (dis ? ' lock' : '') + '" data-v="' + x.k + '"' + (dis ? ' disabled' : '') + '>' + (on >= 0 ? '<em>' + (on + 1) + '</em>' : '') + '<b>' + esc(x.en) + '</b><span>' + esc(lnT({ id: x.dId, en: x.dEn })) + '</span>' +
          (dis ? '<small>Integrity biasanya hasil dari kompetensi lain dan jarang merupakan masalah training (catatan form Hilton).</small>' : '') + '</button>';
      }).join('') + '</div><p class="muted">' + v.p1.nilai.length + ' / 3 dipilih. Urutan pilihan menjadi nomor kompetensi 1–3.</p>';
  } else if (k.indexOf('v:') === 0) {
    h = lnValueStep(k.slice(2));
  } else if (k === 'talent') h = lnTalentStep();
  else if (k === 'talent2') {
    h = '<h2>Part 2 · Dukungan untuk talent</h2>' +
      lnQ('Apa yang sudah dimiliki departemen untuk membantu mereka naik ke level berikutnya?', '', lnChips('p2.inPlace', B.talent.inPlace, v.p2.inPlace, { multi: true }), 1) +
      lnQ('Area apa yang ingin Anda kerjakan bersama L&D?', '', lnChips('p2.partner', B.talent.partner, v.p2.partner, { multi: true }), 2) + lnNote('p2.note', v.p2.note, null, 'p2');
  } else if (k === 'trainer') h = lnTrainerStep();
  else if (k === 'sum') h = lnSummaryStep();
  box.innerHTML = h;
  lnWire(box, k);
}

function lnValueStep(vk) {
  var v = LN.v, isO = vk === 'others', val = lnVal(vk), items = v.p1.items[vk] || [], list = lnFocusList(vk);
  var idx = v.p1.nilai.indexOf(vk);
  var sel = items.map(function (x) { return x.k; });
  var h = '<h2>' + (isO ? L_('Topik lain') : (LANG === 'en' ? 'Competency ' : 'Kompetensi ') + (idx + 1) + ' · ' + esc(val.en)) + '</h2>' +
    '<p class="muted">' + (isO ? L_('Topik yang tidak masuk ke Hilton Values mana pun (opsional, maks. 3).') : esc(lnT({ id: val.dId, en: val.dEn })) + '. Pilih 1–3 focused area, lalu jawab pertanyaan lanjutannya.') + '</p>' +
    '<div class="ln-q"><div class="ln-qt">' + esc(L_('Ceritakan tantangannya dengan kata-kata Anda (opsional)')) + '</div><div class="ln-h">' + esc(L_('Portal akan mengenali kata kuncinya dan menyarankan focused area yang cocok.')) + '</div>' + lnNote('cerita', (v.p1.cerita || {})[vk], LN_PH.cerita, 'cerita') + '</div>' +
    lnQ('Focused area apa yang paling perlu dikuatkan?', 'Maksimal 3. Label Technical/Soft terisi otomatis dan bisa diubah.', lnChips('fa', list.concat(items.filter(function (x) { return x.lbl; }).map(function (x) { return { k: x.k, id: x.lbl, en: x.lbl }; })), sel, { multi: true, max: 3 }) +
      '<div class="ln-add"><input id="lnadd" maxlength="120" placeholder="' + esc(L_(LN_PH.add)) + '"><button class="btn ghost sm" id="lnaddb" type="button">Tambah</button></div>');
  h += items.map(function (it, i) { return lnItemCard(vk, it, i); }).join('');
  return h;
}
function lnItemCard(vk, it, i) {
  var fu = it.fu || (it.fu = {}), qs = lnFuQs(vk, fu), dg = lnDiag(fu), done = lnItemDone(it, vk), open = LN.open === vk + i || (!done && LN.open === undefined);
  var body = '<div class="ln-ts"><span class="muted">Jenis:</span>' + lnChips('t', [{ k: 'T', id: 'Technical', en: 'Technical' }, { k: 'S', id: 'Soft skills', en: 'Soft skills' }], it.t) + '</div>';
  var n = 0, stop = false;
  qs.forEach(function (q) {
    if (stop) return;
    n++;
    body += lnQ(lnQt(q), q.hint ? lnT({ id: q.hint, en: q.hEn }) : '', lnChips('fu.' + q.k, q.opts, fu[q.k], { multi: q.multi }), n);
    if (q.k === 'why') body += lnScopeNote(fu);
    if (q.extra) { n++; body += lnQ(lnQt(q.extra), '', lnChips('fu.' + q.extra.k, q.extra.opts, fu[q.extra.k], { multi: true }), n); }
    var ans = fu[q.k]; if (!ans || (q.multi && !ans.length)) stop = true;   // tampilkan bertahap: pertanyaan berikutnya muncul setelah dijawab
  });
  if (dg) body += '<div class="ln-dg ' + dg.c + '">' + icon('info', 15) + ' <b>' + L_('Diagnosis') + ':</b> <span translate="no">' + esc(lnT(dg)) + '</span>' + (lnaWhyScope(fu).out ? '. ' + esc(L_('L&D akan meneruskan penghambat di luar ranah L&D ke pihak terkait.')) : '') + '</div>';
  body += lnNote('note', it.note, LN_PH.more, 'item');
  var pri = fu.pri ? { en: lnPriSh(fu.pri) } : null;
  return '<div class="ln-item' + (done ? ' done' : '') + (open ? ' open' : '') + '" data-i="' + i + '"><button type="button" class="ln-ih" data-tog="' + i + '"><span class="ln-n">' + (i + 1) + '</span><b>' + esc(lnItemLabel(it, vk)) + '</b>' +
    (pri ? '<span class="pill">' + esc(pri.en) + '</span>' : '') + (dg ? '<span class="pill ' + dg.c + '">' + esc(L_(LN_DGP[dg.k] || dg.k)) + '</span>' : '') + (done ? '<span class="ln-ok">✓</span>' : '<span class="muted">' + 'belum lengkap' + '</span>') + '</button>' +
    '<div class="ln-ib">' + body + '</div></div>';
}

/* LNA-12: penghambat di luar ranah L&D — beri tahu penilai, terutama bila hanya itu yang dipilih */
function lnScopeNote(fu) {
  var sc = lnaWhyScope(fu), W = LNA_BANK.fu[3].opts, outs = (fu.why || []).filter(function (k) { var o = lnOpt(W, k); return o && o.sc === 'out'; });
  if (!outs.length) return '';
  var names = lnJoin(outs, W), only = !sc.ld && !sc.mix;
  return '<div class="ln-scope-n ' + (only ? 'warn' : 'info') + '">' + icon('info', 15) + '<div><b>' + esc(only ? L_('Penghambat ini di luar ranah Learning Needs Analysis') : L_('Sebagian penghambat di luar ranah L&D')) + '</b><br><span translate="no">' + esc(names) + '</span>. ' +
    esc(only && fu.can === 'some' ? L_('Penghambat bagi yang sudah bisa ini tidak bisa diselesaikan dengan training. L&D meneruskannya ke pihak terkait; training hanya ditujukan untuk Team Member yang belum bisa.') : only ? (outs.length === 1 && (fu.why || []).length === 1 ? L_('Anda hanya memilih satu penghambat, dan penghambat itu tidak bisa diselesaikan dengan training. Tetap dicatat agar L&D meneruskannya ke pihak terkait; pertanyaan bentuk belajar dilewati. Bila sebenarnya ada kebutuhan belajar, tambahkan penghambat lain atau ubah jawaban "bisakah tim melakukannya".') : L_('Semua penghambat yang Anda pilih tidak bisa diselesaikan dengan training. Tetap dicatat agar L&D meneruskannya ke pihak terkait; pertanyaan bentuk belajar dilewati.'))
      : L_('Bagian itu akan diteruskan L&D ke pihak terkait. Training hanya menjawab penghambat lainnya.')) + '</div></div>';
}
/* pertanyaan di dalam kartu orang: huruf (a, b, c) agar tidak tertukar dengan nomor orang, plus nama orangnya */
function lnQp(title, hint, body, letter, who) {
  return '<div class="ln-q ln-qp"><div class="ln-qt"><span class="ln-l">' + letter + '</span><span translate="no">' + esc(L_(title)) + '</span>' + (who ? '<span class="ln-qwho" translate="no">' + esc(who) + '</span>' : '') + '</div>' +
    (hint ? '<div class="ln-h" translate="no">' + esc(L_(hint)) + '</div>' : '') + body + '</div>';
}
function lnPersonHead(kind, i, n, name, sub, rm) {
  return '<div class="ln-ph"><span class="ln-av" translate="no">' + esc(initials(name)) + '</span><div class="ln-phx"><small>' + esc(L_(kind)) + ' ' + (i + 1) + ' ' + esc(L_('dari')) + ' ' + n + '</small>' +
    '<b translate="no">' + esc(name) + '</b>' + (sub ? '<span translate="no">' + esc(sub) + '</span>' : '') + '</div>' + (rm || '') + '</div>';
}
function lnTalentStep() {
  var v = LN.v, c = LN.d.ctx, B = LNA_BANK.talent, box = LN.d.cfg.box.map(lnBoxLbl);
  var chosen = {}; v.p2.tm.forEach(function (x) { chosen[x.id] = 1; });
  var people = lnPpl(2).filter(function (p) { return !chosen[p.id]; });
  var h = '<h2>Part 2 · Talent Management</h2><p>Berdasarkan <b>3-Box Potential Rating</b>' + (lnSmallTeam()
      ? L_(', pilih Team Member yang mau dan mampu dikembangkan ke level berikutnya. Nama dengan ★ adalah Top Talent di portal.')
      : L_(', pilih minimal 3 Team Member yang mau dan mampu dikembangkan ke level berikutnya. Nama dengan ★ adalah Top Talent di portal.')) + '</p>' +
    '<div class="ln-pick"><input id="lnps" placeholder="' + esc(L_(LN_PH.find)) + '" autocomplete="off"><div class="ln-pl" id="lnpl">' + people.map(function (p) {
      return '<button type="button" data-p="' + esc(p.id) + '" data-s="' + esc((p.nama + ' ' + p.posisi).toLowerCase()) + '">' + (p.tt ? '★ ' : '') + '<b>' + esc(p.nama) + '</b><small>' + esc(p.posisi || p.level) + '</small></button>';
    }).join('') + '</div></div>' +
    '<label class="chk" style="margin:8px 0"><input type="checkbox" id="lnnone"' + (v.p2.tidakAda ? ' checked' : '') + '> Belum ada Team Member yang siap dikembangkan tahun ini</label>';
  var nT = v.p2.tm.length;
  h += v.p2.tm.map(function (t, i) {
    var nm = t.nama;
    return '<div class="ln-item open ln-tm ln-person" data-t="' + i + '">' + lnPersonHead('Talent', i, nT, nm, t.posisi || '', '<button type="button" class="btn ghost sm" data-rm="' + i + '">' + esc(L_('Hapus')) + '</button>') + '<div class="ln-ib">' +
      lnQp('3-Box Potential Rating', '', lnChips('box', box.map(function (b, j) { return { k: String(j), id: b, en: b }; }), t.box), 'a', nm) +
      lnQp('Potensi peran berikutnya', '', lnChips('role', B.roles.map(function (r) { return { k: r, id: r, en: r }; }), t.role), 'b', nm) +
      lnQp('Kapan kira-kira siap?', '', lnChips('time', B.time, t.time), 'c', nm) +
      lnQp('Kebutuhan pengembangan / skill gap (maks. 3)', 'Mengacu Leadership Capabilities Hilton: Dream Big · Inspire Others · Make It Happen.', lnChips('dev', B.dev, t.dev, { multi: true, max: 3 }), 'd', nm) +
      lnQp('Prioritas pengembangan', '', lnChips('pri', LNA_BANK.fu[5].opts, t.pri), 'e', nm) +
      '<div class="ln-q ln-qp"><div class="ln-qt"><span class="ln-l">f</span><span>' + esc(L_('Catatan lain (opsional)')) + '</span><span class="ln-qwho" translate="no">' + esc(nm) + '</span></div>' + lnNote('note', t.note, null, 'tm') + '</div></div></div>';
  }).join('');
  return h;
}

function lnTrainerStep() {
  var v = LN.v, c = LN.d.ctx.trn || LN.d.ctx, B = LNA_BANK.trainer;
  var list = c.trainers.slice();
  (v.p3.add || []).forEach(function (id) { var p = c.people.filter(function (x) { return x.id === id; })[0]; if (p && !list.some(function (t) { return t.id === id; })) list.push({ id: p.id, nama: p.nama, posisi: p.posisi, sesi: 0, jam: 0, peserta: 0, tambahan: true }); });
  var opts = c.people.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.nama) + '</option>'; }).join('');
  var h = '<h2>Part 3 · Departmental Trainer</h2><p>' + (lnData() ? 'Apakah Anda puas dengan kinerja Departmental Trainer Anda? Data aktivitas ' + c.jam.tahun + ' diambil otomatis dari portal.' : L_('Apakah Anda puas dengan kinerja Departmental Trainer Anda?')) + '</p>';
  if (!list.length) h += '<div class="alert info">Tim yang Anda nilai belum punya Departmental Trainer di portal. Pilih calon trainer di bawah agar L&amp;D bisa menyiapkan sertifikasi Train-the-Trainer.</div>';
  h += list.map(function (t, i) {
    var r = v.p3.tr[t.id] || {}, nm = t.nama;
    return '<div class="ln-item open ln-person" data-tr="' + esc(t.id) + '">' + lnPersonHead('Trainer', i, list.length, nm, (t.posisi || '') + (lnData() ? ' · ' + t.sesi + ' sesi · ' + String(t.jam).replace('.', ',') + ' jam · ' + t.peserta + ' peserta dilatih' : ''), '') + '<div class="ln-ib">' +
      lnQp('Training effectiveness rating', '', lnChips('rating', B.rating, r.rating), 'a', nm) +
      lnQp('Apa yang sudah baik?', '', lnChips('pos', B.pos, r.pos, { multi: true }), 'b', nm) +
      lnQp('Apa yang perlu ditingkatkan?', '', lnChips('imp', B.imp, r.imp, { multi: true }), 'c', nm) +
      lnQp('Calon pengganti (potential successor)', '', '<select data-succ="1"><option value="">— ' + esc(L_('belum ada')) + ' —</option>' + opts + '</select>', 'd', nm) +
      '<div class="ln-q ln-qp"><div class="ln-qt"><span class="ln-l">e</span><span>' + esc(L_('Catatan lain (opsional)')) + '</span><span class="ln-qwho" translate="no">' + esc(nm) + '</span></div>' + lnNote('note', r.note, null, 'tr') + '</div></div></div>';
  }).join('');
  h += '<div class="ln-add"><select id="lntra"><option value="">Tambah trainer / calon trainer…</option>' + opts + '</select></div>';
  return h;
}

/* ---------- kesimpulan otomatis (ID di layar, EN untuk PDF) ---------- */
function lnJoin(list, opts, en) { return (list || []).map(function (k) { var o = lnOpt(opts, k); return o ? (en ? o.en : lnT(o)) : ''; }).filter(String).join(', '); }
function lnAuto(key, en) {
  var v = LN.v, B = LNA_BANK, s = B.starters, L = function (id, e) { return en ? e : L_(id); };
  if (key === 'st') {
    var a = [];
    var jx = function (keys, opts, extra) { return [lnJoin(keys, opts, en)].concat(extra || []).filter(String).join(', '); };
    if ((v.st.baik || []).length || (v.st.baikX || []).length) a.push(L('Yang berjalan baik', 'What worked') + ': ' + jx(v.st.baik, s.baik.opts, v.st.baikX) + '.');
    if ((v.st.gap || []).length || (v.st.gapX || []).length) a.push(L('Yang belum berjalan baik', 'What did not work') + ': ' + jx(v.st.gap, s.gap.opts, v.st.gapX) + '.');
    if ((v.st.target || []).length || (v.st.targetX || []).length) a.push(L('Target departemen tahun depan', 'Departmental objectives for next year') + ': ' + jx(v.st.target, s.target.opts, v.st.targetX) + '.');
    if (v.st.note) a.push(lnNoteSum(v.st.note, 'st', v.st, en, ''));
    return a.join('\n');
  }
  if (key.indexOf('c:') === 0) {
    var vk = key.slice(2), items = v.p1.items[vk] || [], cer = (v.p1.cerita || {})[vk];
    return (cer && !en ? L_('Tantangan (kata Anda)') + ': ' + lnaTidy(cer) + '\n' : '') + items.map(function (it, i) {
      var f = it.fu || {}, dg = lnDiag(f), out = [];
      out.push((i + 1) + '. ' + lnItemLabel(it, vk, en) + (f.pri ? ' (' + lnPriSh(f.pri) + ')' : ''));
      if ((f.who || []).length) out.push('   ' + L('Untuk', 'For') + ': ' + lnJoin(f.who, B.fu[0].opts, en));
      if ((f.ev || []).length) out.push('   ' + L('Bukti', 'Evidence') + ': ' + lnJoin(f.ev, B.fu[1].opts, en));
      if (dg) out.push('   ' + L('Masalah training?', 'Training problem?') + ' ' + (en ? dg.en : lnT(dg)) + ((f.why || []).length ? ' — ' + L('penghambat', 'barriers') + ': ' + lnJoin(f.why, B.fu[3].opts, en) : ''));
      if ((f.out || []).length) out.push('   ' + L('Perilaku yang diharapkan', 'Desired behaviours') + ': ' + lnJoin(f.out, B.out[vk] || B.out.others, en));
      if ((f.mes || []).length) out.push('   ' + L('Ukuran keberhasilan', 'Success measures') + ': ' + lnJoin(f.mes, B.out.measure, en));
      if ((f.own || []).length) out.push('   ' + L('Ditindaklanjuti oleh (di luar L&D)', 'Action owner (outside L&D)') + ': ' + lnJoin(f.own, B.fu[8].opts, en));
      if ((f.int || []).length) out.push('   ' + L('Bentuk belajar', 'Learning approach') + ': ' + lnJoin(f.int, B.fu[7].opts, en));
      if (it.note) out.push('   ' + lnNoteSum(it.note, 'item', f, en, '   '));
      return out.join('\n');
    }).join('\n');
  }
  if (key === 'q5') {
    var b = [];
    if ((v.p2.inPlace || []).length) b.push(L('Sudah tersedia', 'Currently in place') + ': ' + lnJoin(v.p2.inPlace, B.talent.inPlace, en) + '.');
    if ((v.p2.partner || []).length) b.push(L('Kemitraan dengan L&D', 'Partnership with L&D') + ': ' + lnJoin(v.p2.partner, B.talent.partner, en) + '.');
    if (v.p2.note) b.push(lnNoteSum(v.p2.note, 'p2', v.p2, en, ''));
    return b.join('\n');
  }
  if (key.indexOf('tr:') === 0) {
    var r = v.p3.tr[key.slice(3)] || {}, c = [];
    if ((r.pos || []).length) c.push(L('Kekuatan', 'Strengths') + ': ' + lnJoin(r.pos, B.trainer.pos, en) + '.');
    if ((r.imp || []).length) c.push(L('Perlu ditingkatkan', 'To improve') + ': ' + lnJoin(r.imp, B.trainer.imp, en) + '.');
    if (r.note) c.push(lnNoteSum(r.note, 'tr', r, en, ''));
    return c.join(' ');
  }
  return '';
}
function lnText(key, en) { var s = LN.v.sum[key]; return s && String(s).trim() ? lnaTidy(s) : lnAuto(key, en); }
function lnSumKeys() {
  var v = LN.v, k = [{ k: 'st', id: 'Pembuka', step: 'start' }];
  if (lnHas(1)) v.p1.nilai.forEach(function (vk, i) { k.push({ k: 'c:' + vk, id: (LANG === 'en' ? 'Competency ' : 'Kompetensi ') + (i + 1) + ': ' + lnVal(vk).en, step: 'v:' + vk }); });
  if (lnHas(1) && (v.p1.items.others || []).length) k.push({ k: 'c:others', id: 'Topik lain (Others)', step: 'v:others' });
  if (lnHas(2)) k.push({ k: 'q5', id: 'Dukungan untuk talent (Q5)', step: 'talent2' });
  if (lnHas(3)) Object.keys(v.p3.tr).forEach(function (id) { var p = lnPpl(3).filter(function (x) { return x.id === id; })[0]; k.push({ k: 'tr:' + id, id: 'Umpan balik trainer: ' + (p ? p.nama : id), step: 'trainer' }); });
  return k;
}
function lnSummaryStep() {
  var v = LN.v, miss = lnMissing(v), steps = lnSteps(v);
  var tm = v.p2.tm.length ? '<table class="ptt"><thead><tr><th>Nama</th><th>3-Box</th><th>Peran berikutnya</th><th>Waktu</th><th>Kebutuhan pengembangan</th></tr></thead><tbody>' + v.p2.tm.map(function (t) {
    return '<tr><td><b>' + esc(t.nama) + '</b></td><td>' + esc(lnBoxLbl(LN.d.cfg.box[+t.box]) || '-') + '</td><td>' + esc(t.role || '-') + '</td><td>' + esc(lnT(lnOpt(LNA_BANK.talent.time, t.time)) || '-') + '</td><td>' + esc(lnJoin(t.dev, LNA_BANK.talent.dev)) + '</td></tr>';
  }).join('') + '</tbody></table>' : '<p class="muted">' + (v.p2.tidakAda ? 'Ditandai: belum ada Team Member yang siap dikembangkan.' : 'Belum diisi.') + '</p>';
  return '<h2>Kesimpulan</h2><p>Baca kembali kesimpulan dari jawaban Anda. Untuk menambah atau merevisi, pilih <b>Ubah lewat pilihan</b> atau <b>Tulis sendiri</b>.</p>' +
    (miss.length ? '<div class="alert warn">Sebelum diajukan, lengkapi: ' + esc(miss.join('; ')) + '.</div>' : '<div class="alert ok">Semua bagian wajib sudah terisi. Anda bisa mengajukan LNA ke L&amp;D.</div>') +
    lnSumKeys().map(function (s) {
      var own = v.sum[s.k] && String(v.sum[s.k]).trim(), si = steps.map(function (x) { return x.k; }).indexOf(s.step);
      return '<div class="ln-sum" data-sk="' + esc(s.k) + '"><div class="ln-sh"><b>' + esc(s.id) + '</b>' + (own ? '<span class="pill gold">ditulis sendiri</span>' : '<span class="pill">otomatis</span>') +
        '<span class="sp"></span>' + (si >= 0 ? '<button type="button" class="btn ghost sm" data-goto="' + si + '">Ubah lewat pilihan</button>' : '') + '<button type="button" class="btn ghost sm" data-own="1">' + (own ? 'Edit tulisan' : 'Tulis sendiri') + '</button>' +
        (own ? '<button type="button" class="btn ghost sm" data-auto="1">Kembali ke otomatis</button>' : '') + '</div><div class="ln-st-txt">' + (esc(lnText(s.k)) || '<span class="muted">Belum ada jawaban.</span>') + '</div></div>';
    }).join('') +
    (lnHas(2) ? '<div class="ln-sum"><div class="ln-sh"><b>Talent Management</b><span class="sp"></span><button type="button" class="btn ghost sm" data-goto="' + steps.map(function (x) { return x.k; }).indexOf('talent') + '">Ubah lewat pilihan</button></div>' + tm + '</div>' : '') +
    '<p class="muted" style="font-size:12px">PDF format Hilton dibuat dalam Bahasa Inggris dari pilihan Anda. Bagian yang Anda tulis sendiri dicetak apa adanya.</p>';
}

/* ---------- interaksi ---------- */
function lnWire(box, k) {
  var v = LN.v;
  $$('.ln-chips', box).forEach(function (g) {
    $$('.ln-c', g).forEach(function (b) {
      b.onclick = function () {
        var name = g.getAttribute('data-n'), multi = g.getAttribute('data-m') === '1', max = +g.getAttribute('data-max') || 0, key = b.getAttribute('data-k');
        var tgt = lnTarget(b, name), cur = tgt.get(), pair = g.getAttribute('data-pair'), pn = pair ? (lnTarget(b, pair).get() || []).length : 0;
        if (multi) {
          cur = (cur || []).slice(); var i = cur.indexOf(key);
          if (i >= 0) cur.splice(i, 1);
          else if (b.getAttribute('data-ex')) {   // pilihan eksklusif: batalkan semua jawaban lain di pertanyaan ini (termasuk poin lainnya)
            var ox = lnTarget(b, name + 'X'), ol = ox.get() || [];
            if (ol.length && !confirm(L_('Pilihan ini membatalkan semua jawaban lain di pertanyaan ini, termasuk poin yang Anda tulis. Lanjutkan?'))) return;
            cur = [key]; ox.set([]);
          } else {
            var exk = $$('.ln-c[data-ex]', g.parentNode).map(function (x) { return x.getAttribute('data-k'); });
            cur = cur.filter(function (k2) { return exk.indexOf(k2) < 0; });
            if (max && cur.length + pn >= max) return toast(L_('Maksimal') + ' ' + max);
            cur.push(key);
          }
        } else cur = cur === key ? '' : key;
        tgt.set(cur); lnChanged(true);
      };
    });
  });
  $$('.ln-oth', box).forEach(function (w) {
    var name = w.getAttribute('data-o'), tg = lnTarget(w, name), inp = $('input', w), add = $('.ln-oi button', w);
    var go = function () {
      var t = lnaTidy((inp.value || '').trim()).replace(/\.$/, ''); if (t.length < 2) return;
      var list = (tg.get() || []).slice(), pair = w.getAttribute('data-pair'), mx = +w.getAttribute('data-max') || 3;
      var pn = pair ? (lnTarget(w, pair).get() || []).length : 0;
      if (list.length >= 3 || (pair && list.length + pn >= mx)) return toast(L_('Maksimal') + ' ' + mx);
      if (list.some(function (x) { return x.toLowerCase() === t.toLowerCase(); })) return;
      list.push(t); tg.set(list);
      var ex = w.getAttribute('data-exof');   // menulis poin "berjalan baik" membatalkan "Belum ada yang menonjol"
      if (ex) { var et = lnTarget(w, ex); et.set((et.get() || []).filter(function (k2) { return k2 !== 'none'; })); }
      lnChanged(true);
      var ni = $('.ln-oth[data-o="' + name + '"] input', LN.m); if (ni) ni.focus();
    };
    if (add) add.onclick = go;
    if (inp) inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } };
    $$('[data-orm]', w).forEach(function (x) { x.onclick = function () { var list = (tg.get() || []).slice(); list.splice(+x.getAttribute('data-orm'), 1); tg.set(list); lnChanged(true); }; });
  });
  $$('textarea.ln-note', box).forEach(function (t) { t.oninput = function () { lnTarget(t, t.getAttribute('data-note')).set(t.value); lnChanged(false); }; });
  $$('.ln-nw', box).forEach(function (w) { lnSugFill(w); });
  if (k === 'values') $$('[data-v]', box).forEach(function (b) {
    b.onclick = function () {
      var key = b.getAttribute('data-v'), i = v.p1.nilai.indexOf(key);
      if (i >= 0) { if ((v.p1.items[key] || []).length && !confirm(L_('Hapus nilai ini beserta focused area yang sudah diisi?'))) return; v.p1.nilai.splice(i, 1); delete v.p1.items[key]; }
      else { if (v.p1.nilai.length >= 3) return toast(L_('Pilih tepat 3 nilai. Batalkan salah satu dulu.')); v.p1.nilai.push(key); }
      lnChanged(true);
    };
  });
  $$('[data-tog]', box).forEach(function (b) { b.onclick = function () { var vk = k.slice(2), i = b.getAttribute('data-tog'); LN.open = LN.open === vk + i ? null : vk + i; b.parentNode.classList.toggle('open'); }; });
  var ad = $('#lnaddb', box); if (ad) ad.onclick = function () {
    var t = $('#lnadd', box).value.trim(), vk = k.slice(2), items = v.p1.items[vk] = v.p1.items[vk] || [];
    if (t.length < 3) return; if (items.length >= 3) return toast(L_('Maksimal') + ' 3');
    items.push({ k: 'C:' + Date.now().toString(36), lbl: t, t: 'S', fu: {} }); LN.open = vk + (items.length - 1); lnChanged(true);
  };
  if (k === 'talent') {
    var ps = $('#lnps', box);
    ps.value = LN.ps || '';
    ps.oninput = function () { LN.ps = ps.value; var q = ps.value.toLowerCase().trim(); $$('#lnpl button', box).forEach(function (b) { b.style.display = !q || b.getAttribute('data-s').indexOf(q) >= 0 ? '' : 'none'; }); };
    if (LN.ps) ps.oninput();
    $$('#lnpl button', box).forEach(function (b) { b.onclick = function () { var p = lnPpl(2).filter(function (x) { return x.id === b.getAttribute('data-p'); })[0]; v.p2.tm.push({ id: p.id, nama: p.nama, posisi: p.posisi, box: p.tt ? '0' : undefined, dev: [] }); v.p2.tidakAda = false; lnChanged(true); }; });
    $$('[data-rm]', box).forEach(function (b) { b.onclick = function () { v.p2.tm.splice(+b.getAttribute('data-rm'), 1); lnChanged(true); }; });
    $('#lnnone', box).onchange = function () { v.p2.tidakAda = this.checked; lnChanged(false); };
  }
  if (k === 'trainer') {
    $$('[data-succ]', box).forEach(function (s) { var id = s.closest('[data-tr]').getAttribute('data-tr'); s.value = (v.p3.tr[id] || {}).succ || ''; s.onchange = function () { (v.p3.tr[id] = v.p3.tr[id] || {}).succ = s.value; lnChanged(false); }; });
    $('#lntra', box).onchange = function () { if (!this.value) return; v.p3.add = v.p3.add || []; if (v.p3.add.indexOf(this.value) < 0) v.p3.add.push(this.value); lnChanged(true); };
  }
  if (k === 'sum') {
    $$('[data-goto]', box).forEach(function (b) { b.onclick = function () { lnGo(+b.getAttribute('data-goto')); }; });
    $$('.ln-sum[data-sk]', box).forEach(function (s) {
      var key = s.getAttribute('data-sk'), own = $('[data-own]', s), au = $('[data-auto]', s);
      own.onclick = function () {
        var bg = modal('<h2>' + esc($('b', s).textContent) + '</h2><p class="muted">' + esc(L_('Ubah teks kesimpulan sesuka Anda. Teks ini menggantikan kesimpulan otomatis di LNA dan PDF.')) + '</p><textarea id="lnown" rows="12" maxlength="4000" style="width:100%">' + esc(lnText(key)) + '</textarea><div class="ln-kw" id="lnownk"></div>' +
          '<div class="row" style="margin-top:12px"><button class="btn" id="lnownok">Simpan</button><button class="btn ghost" id="lnownt">' + esc(L_('Rapikan tulisan')) + '</button><button class="btn ghost" id="lnownx">Batal</button></div>');
        var ta = $('#lnown', bg), kt, kw = function () { var l = lnKwAll(ta.value); $('#lnownk', bg).innerHTML = l.length ? '<b>' + esc(L_('Kata kunci yang dikenali portal')) + ':</b> ' + esc(l.join(' · ')) : ''; };
        kw(); ta.oninput = function () { clearTimeout(kt); kt = setTimeout(kw, 300); };
        $('#lnownt', bg).onclick = function () { ta.value = lnaTidy(ta.value); kw(); };
        $('#lnownx', bg).onclick = function () { bg.remove(); };
        $('#lnownok', bg).onclick = function () { v.sum[key] = $('#lnown', bg).value.trim(); bg.remove(); lnChanged(true); };
      };
      if (au) au.onclick = function () { if (!confirm(L_('Hapus tulisan Anda dan kembali ke kesimpulan otomatis?'))) return; delete v.sum[key]; lnChanged(true); };
    });
  }
}
/* lokasi data untuk sebuah elemen, berdasarkan langkah & kartu tempat elemen berada */
function lnTarget(el, name) {
  var v = LN.v, st = lnSteps(v)[LN.step].k, it = el.closest('.ln-item');
  var obj, key = name;
  if (name.indexOf('st.') === 0) { obj = v.st; key = name.slice(3); }
  else if (name.indexOf('p2.') === 0) { obj = v.p2; key = name.slice(3); }
  else if (st.indexOf('v:') === 0) {
    var vk = st.slice(2), items = v.p1.items[vk] = v.p1.items[vk] || [];
    if (name === 'cerita') { var ce = v.p1.cerita = v.p1.cerita || {}; return { get: function () { return ce[vk]; }, set: function (x) { ce[vk] = x; } }; }
    if (name === 'fa') return { get: function () { return items.map(function (x) { return x.k; }); }, set: function (ks) {
      var list = lnFocusList(vk);
      v.p1.items[vk] = ks.map(function (k2) { return items.filter(function (x) { return x.k === k2; })[0] || { k: k2, t: (lnOpt(list, k2) || {}).t || 'S', fu: {} }; });
      LN.open = vk + (v.p1.items[vk].length - 1);
    } };
    obj = items[+it.getAttribute('data-i')];
    if (name.indexOf('fu.') === 0) { obj = obj.fu = obj.fu || {}; key = name.slice(3); }
  } else if (st === 'talent') obj = v.p2.tm[+it.getAttribute('data-t')];
  else if (st === 'trainer') { var id = it.getAttribute('data-tr'); obj = v.p3.tr[id] = v.p3.tr[id] || {}; }
  return { get: function () { return obj[key]; }, set: function (x) { obj[key] = x; } };
}
function lnChanged(rerender) {
  LN.dirty = true; LN.seq = (LN.seq || 0) + 1;
  if (rerender) { var y = window.scrollY; lnRefresh(); window.scrollTo(0, y); }
  else { var b = $('.ln-bar i', LN.m); if (b) b.style.width = lnProgress(LN.v) + '%'; }
  lnSavedLabel('…');
  clearTimeout(LN.timer); LN.timer = setTimeout(lnSaveNow, 1500);
}
function lnSavedLabel(s) { var e = $('#lnsv'); if (e) e.textContent = s === '…' ? L_('Menyimpan…') : LN.dirty ? '' : LN.saved ? L_('Tersimpan') + ' ' + LN.saved : ''; }
function lnSaveNow() {
  clearTimeout(LN.timer);
  if (!LN || !LN.dirty || !LN.edit || LN.saving) return Promise.resolve();
  if (LN.practice) {   // mode latihan: hanya di perangkat, tanpa server
    try { localStorage.setItem(lnPKey(), JSON.stringify(LN.v)); } catch (e) { /* penuh */ }
    LN.dirty = false; LN.saved = new Date().toTimeString().slice(0, 5); lnSavedLabel(); return Promise.resolve();
  }
  var seq = LN.seq; LN.saving = true;
  return call('lnaSave', { tahun: LN.d.cfg.tahun, rev: LN.rev, progres: lnProgress(LN.v), data: LN.v }, { quiet: true, keepSwr: true }).then(function (r) {
    LN.saving = false;
    if (r.konflik) {
      alert(L_('LNA ini baru saja diubah oleh') + ' ' + r.lna.oleh + '. ' + L_('Versi terbaru akan dimuat.'));
      LN.v = lnNorm(r.lna.data); LN.rev = r.lna.rev; LN.dirty = false; LN.d.lna = r.lna; lnRender(); return;
    }
    LN.rev = r.rev; LN.saved = (r.diperbarui || '').slice(11, 16);
    if (seq === LN.seq) LN.dirty = false;
    var dl = LN.d.lna || (LN.d.lna = { status: 'Draf', data: {} });
    dl.rev = r.rev; dl.data = JSON.parse(JSON.stringify(LN.v)); dl.oleh = S.boot.user.nama; dl.diperbarui = r.diperbarui;
    swrPut(swrKey('lnaMine', {}), LN.d);
    var pl = $('.ln-top .pill', LN.m); if (pl && dl.status === 'Draf' && pl.textContent !== L_('Draf')) { pl.textContent = L_('Draf'); pl.className = 'pill gold'; }
    lnSavedLabel(); if (LN.dirty) LN.timer = setTimeout(lnSaveNow, 1500);
  }).catch(function (e) { LN.saving = false; lnSavedLabel(); toast(e.message); });
}
function lnSubmitGap() {
  var miss = lnMissing(LN.v, true);
  if (!miss.length) return false;
  var i = lnStepAt(miss[0][1]);
  if (i >= 0) lnGo(i);
  toast(L_('Lengkapi dulu') + ': ' + miss.map(function (x) { return L_(x[0]); }).join('; '));
  return true;
}
function lnSubmit() {
  if (LN.practice) { if (lnSubmitGap()) return; return lnSubmitGo(); }
  /* periksa ulang penugasan di server: L&D mungkin baru saja menambah / melepas bagian */
  var b = $('#lnsub', LN.m); if (b) b.disabled = true;
  call('lnaMine', {}, { quiet: true, keepSwr: true }).then(function (d) {
    if (b) b.disabled = false;
    if (!LN || d.belumRilis || d.kosong || !d.pemilik) return lnSubmitGo();
    if (lnPartsSig(LN.d.parts) !== lnPartsSig(d.parts)) {
      LN.note = lnPartsNote(LN.d.parts, d.parts);
      LN.d.ctx = d.ctx; LN.d.cfg = d.cfg; LN.d.parts = d.parts; LN.d.nObs = d.nObs; LN.d.dept = d.dept;
      swrPut(swrKey('lnaMine', {}), LN.d);
      if (!lnSubmitGap()) lnRender();
      return;
    }
    if (lnSubmitGap()) return;
    lnSubmitGo();
  }).catch(function () { if (b) b.disabled = false; if (!lnSubmitGap()) lnSubmitGo(); });
}
function lnSubmitGo() {
  if (LN.practice) {   // simulasi: tampilkan hasil akhir + PDF tanpa mengirim ke server
    LN.dirty = true; lnSaveNow();
    LN.edit = false; LN.d.lna = { status: 'Latihan', data: LN.v, pemilikNama: LN.d.pemilik ? LN.d.pemilik.nama : '', diperbarui: new Date().toISOString().slice(0, 10) };
    toast(L_('Latihan: beginilah tampilan LNA setelah diajukan. Tidak ada yang dikirim ke server.')); lnRenderRead(); window.scrollTo(0, 0); return;
  }
  if (!confirm(L_('Ajukan LNA ke L&D? Setelah diajukan, LNA tidak bisa diubah kecuali L&D mengembalikannya untuk revisi.'))) return;
  LN.dirty = true;
  lnSaveNow().then(function () {
    return call('lnaSubmit', { tahun: LN.d.cfg.tahun, rev: LN.rev });
  }).then(function (d) { toast(L_('LNA diajukan ke L&D. Terima kasih!')); LN = null; PAGES.lna(LN_M(), lnPg()); }).catch(function (e) { toast(e.message); });
}
var LN_LAST = {};
var LN_SORT = { k: '', dir: 1 };
function lower_c(v) { return String(v || '').toLowerCase(); }
function LN_M() { return LN_LAST.m; }
function lnPg() { return LN_LAST.pg; }
window.addEventListener('beforeunload', function () { if (LN && LN.dirty) lnSaveNow(); });

/* ---------- tampilan baca (diajukan / divalidasi / Admin) ---------- */
function lnRenderRead() {
  var m = LN.m, d = LN.d, l = d.lna, v = LN.v;
  LN_LAST = { m: m, pg: LN.pg };
  var canPdf = l && (l.status === 'Divalidasi' || LN.admin);
  var adm = LN.admin && l && (l.status === 'Diajukan' || l.status === 'Divalidasi');
  m.innerHTML = (LN.admin && !LN.practice ? '<p><a href="#" id="lnback">‹ Kembali ke daftar LNA</a></p>' : '') + lnHeader() +
    (!l ? '<div class="card"><p class="muted">' + (LN.admin ? 'Departemen ini belum mulai mengisi LNA.' : 'LNA belum diisi.') + '</p></div>' :
      '<div class="row" style="margin-bottom:12px">' + (canPdf ? '<button class="btn" id="lnpdf">' + icon('doc', 16) + ' Unduh PDF (format Hilton)' + (l.status !== 'Divalidasi' ? ' · draf' : '') + '</button>' : '') +
      (adm && l.status === 'Diajukan' ? '<button class="btn" id="lnok">' + icon('check', 16) + ' Validasi</button>' : '') + (adm ? '<button class="btn ghost" id="lnrev">Kembalikan untuk revisi</button>' : '') + '</div>' +
      '<div class="card">' + lnSummaryRead() + '</div>');
  if (LN.practice) {
    var bar = document.createElement('div'); bar.className = 'row'; bar.style.marginBottom = '12px';
    bar.innerHTML = '<button class="btn ghost" id="lnpe">‹ ' + L_('Kembali mengedit latihan') + '</button>';
    var card = $('.card', m); if (card) card.parentNode.insertBefore(bar, card);
    $('#lnpe', m).onclick = function () { LN.edit = true; LN.d.lna = null; lnRender(); };
    lnWirePractice();
  }
  var b = $('#lnback', m); if (b) b.onclick = function (e) { e.preventDefault(); LN = null; PAGES.adm_lna(m, LN_LAST.pg0 || LN_LAST.pg); };
  var p = $('#lnpdf', m); if (p) p.onclick = function () { lnPrint(); };
  var ok = $('#lnok', m); if (ok) ok.onclick = function () { lnReview('validasi'); };
  var rv = $('#lnrev', m); if (rv) rv.onclick = function () { lnReview('revisi'); };
}
function lnSummaryRead() {
  var v = LN.v;
  if (!v.p1.nilai.length && !(v.st.baik || []).length) return '<p class="muted">Belum ada jawaban.</p>';
  var tm = v.p2.tm.map(function (t) { return '<li><b>' + esc(t.nama) + '</b> · ' + esc(lnBoxLbl(LN.d.cfg.box[+t.box]) || '-') + ' · ' + esc(t.role || '-') + ' · ' + esc(lnT(lnOpt(LNA_BANK.talent.time, t.time)) || '-') + '<br><small class="muted">' + esc(lnJoin(t.dev, LNA_BANK.talent.dev)) + '</small></li>'; }).join('');
  return lnSumKeys().map(function (s) { return '<div class="ln-sum"><div class="ln-sh"><b>' + esc(s.id) + '</b></div><div class="ln-st-txt">' + (esc(lnText(s.k)) || '<span class="muted">-</span>') + '</div></div>'; }).join('') +
    (lnHas(2) ? '<div class="ln-sum"><div class="ln-sh"><b>Talent Management</b></div>' + (tm ? '<ul>' + tm + '</ul>' : '<p class="muted">' + (v.p2.tidakAda ? 'Belum ada Team Member yang siap dikembangkan.' : '-') + '</p>') + '</div>' : '');
}
function lnReview(aksi) {
  var l = LN.d.lna, note = '';
  if (aksi === 'revisi') { note = prompt(L_('Catatan revisi untuk HoD:')) || ''; if (note.trim().length < 5) return; }
  else if (!confirm(L_('Validasi LNA ini? HoD dapat mengunduh PDF setelah divalidasi.'))) return;
  call('admLnaReview', { id: l.id, aksi: aksi, catatan: note, tahun: LN.d.cfg.tahun }).then(function () {
    toast(aksi === 'validasi' ? L_('LNA divalidasi.') : L_('LNA dikembalikan ke HoD untuk revisi.'));
    var m = LN.m, pg = LN_LAST.pg0 || LN.pg; LN = null; PAGES.adm_lna(m, pg);
  }).catch(function (e) { toast(e.message); });
}

/* ---------- Admin: daftar & rekap hotel ---------- */
PAGES.adm_lna = function (m, pg, tahun) {
  callSWR('admLna', tahun ? { tahun: tahun } : {}, function (d) { lnAdm(m, pg, d); }, function (e) { fail(e, m); });
};
var LN_SRC = { auto: ['Otomatis', ''], manual: ['Diatur Admin', 'gold'], none: ['Tanpa penilai', 'bad'], skip: ['Tidak ikut LNA', ''] };
var LN_SRCP = { 2: { auto: ['Otomatis', ''], manual: ['Diatur Admin', 'gold'], none: ['Belum ditugaskan', ''], skip: ['Tidak dinilai', ''] },
  3: { auto: ['Otomatis', ''], manual: ['Diatur Admin', 'gold'], none: ['Belum ditugaskan', ''], skip: ['Tidak dinilai', ''] } };
var LN_PARTS = { 1: 'Part 1 · Kebutuhan training', 2: 'Part 2 · Talent Management', 3: 'Part 3 · Departmental Trainer' };
function lnAdm(m, pg, d, keep) {
  keep = keep || {};
  var cls = { 'Draf': 'gold', 'Diajukan': '', 'Perlu Revisi': 'bad', 'Divalidasi': 'ok' };
  var cnt = {}; d.list.forEach(function (x) { cnt[x.status] = (cnt[x.status] || 0) + 1; });
  var nm = {}; d.cands.forEach(function (c) { nm[c.id] = c; });
  /* LNA-15: urutkan Status per penilai per kepala tabel (klik = naik, klik lagi = turun); diingat selama sesi */
  var srt = LN_SORT, ST_ORD = { 'Belum mulai': 0, 'Draf': 1, 'Perlu Revisi': 2, 'Diajukan': 3, 'Divalidasi': 4 };
  var sk = {
    who: function (x) { return lower_c(x.nama); },
    tm: function (x) { return x.n || 0; },
    status: function (x) { return ST_ORD[x.status] !== undefined ? ST_ORD[x.status] : -1; },
    prog: function (x) { return x.progres || 0; },
    upd: function (x) { return x.diperbarui || ''; },
    sub: function (x) { return x.diajukan || ''; }
  };
  var list = d.list.slice();
  if (srt.k && sk[srt.k]) list.sort(function (a, b) {
    var va = sk[srt.k](a), vb = sk[srt.k](b), e = function (v) { return v === '' ? 1 : 0; };
    if (e(va) !== e(vb)) return e(va) - e(vb);   // kosong ('-') selalu di bawah
    var c = va < vb ? -1 : va > vb ? 1 : 0;
    return (srt.dir < 0 ? -c : c) || a.nama.localeCompare(b.nama);
  });
  var th = function (k, lbl) {
    var on = srt.k === k, ar = on ? (srt.dir < 0 ? '▼' : '▲') : '↕';
    return '<th class="ln-sth' + (on ? ' on' : '') + '" data-sk="' + k + '" aria-sort="' + (on ? (srt.dir < 0 ? 'descending' : 'ascending') : 'none') + '" title="' + esc(L_('Klik untuk mengurutkan')) + '">' + esc(L_(lbl)) + ' <span class="ln-sa">' + ar + '</span></th>';
  };
  var rows = list.map(function (x) {
    return '<tr><td><b>' + esc(x.nama) + '</b> <span class="pill">' + esc(x.peran) + '</span><br><small class="muted">' + esc(x.posisi) + '</small></td><td>' + x.n + (x.n2 || x.n3 !== x.n ? '<br><small class="muted" translate="no">P2 ' + (x.n2 || 0) + ' · P3 ' + (x.n3 || 0) + '</small>' : '') + '<br><small class="muted">' + esc(x.dept) + '</small></td>' +
      '<td><span class="pill ' + (cls[x.status] || 'bad') + '">' + esc(x.status) + '</span>' + (x.catatan && x.status === 'Perlu Revisi' ? '<br><small class="muted">' + esc(x.catatan) + '</small>' : '') + '</td>' +
      '<td><div class="ln-bar sm"><i style="width:' + x.progres + '%"></i></div><small>' + x.progres + '%</small></td><td>' + (x.diperbarui ? tgl(x.diperbarui) : '-') + '</td><td>' + (x.diajukan ? tgl(x.diajukan) : '-') + '</td>' +
      '<td><button class="btn ghost sm" data-pen="' + esc(x.pen) + '">' + (x.status === 'Diajukan' ? 'Tinjau' : 'Lihat') + '</button></td></tr>';
  }).join('');
  var years = d.tahunList.map(function (y) { return '<option value="' + y + '"' + (+y === +d.cfg.tahun ? ' selected' : '') + '>' + y + '</option>'; }).join('');
  /* LNA-09: daftar assessor menurut abjad, dengan label peran GM / 4D / HoD / Leaders */
  var penLbl = function (c) { return c.nama + ' (' + c.peran + ') · ' + c.posisi; };
  var candHtml = d.cands.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(penLbl(c)) + '</option>'; }).join('');
  var part = +(keep.part || 1);
  var mp = function (x) { return part === 1 ? { pen: x.pen, src: x.src } : (x['p' + part] || { pen: '', src: 'none' }); };
  var penOpts = function (sel, src) {
    var back = part === 1 ? L_('Kembali ke otomatis') : L_('Hapus penugasan');
    var none = part === 1 ? L_('pilih penilai') : L_('belum ditugaskan');
    var h = (src === 'manual' || (part > 1 && src === 'skip') ? '<option value="">↺ ' + esc(back) + '</option>' : '') + (src === 'none' ? '<option value="" selected>— ' + esc(none) + ' —</option>' : '') + candHtml +
      '<option value="-">✕ ' + esc(part === 1 ? L_('Tidak ikut LNA') : L_('Tidak dinilai di bagian ini')) + '</option>';
    var v = src === 'skip' ? '-' : src === 'none' ? '' : sel;
    return v ? h.replace('<option value="' + esc(v) + '">', '<option value="' + esc(v) + '" selected>') : h;
  };
  var lvName = function (lv) { return lv + ' · ' + ({ 1: 'GM', 2: '4D', 3: 'HoD', 4: 'Leaders (AHoD)', 5: 'Leaders (Manager)', 6: 'Asst. Manager', 7: 'Supervisor', 8: 'Team Leader', 9: 'Senior TM', 10: 'Team Member' }[lv] || ''); };
  var assigned = d.members.filter(function (x) { return x.pen; }).length;
  var dataCard = '<div class="card ln-dt"><h3>' + icon('info', 15) + ' ' + L_('Data tim untuk penilai') + '</h3>' +
    '<p>' + L_('Panel "Data tim yang Anda nilai" (kepatuhan modul wajib, jam training, aktivitas Departmental Trainer, Job Skill Checklist) di halaman LNA penilai.') + '</p>' +
    '<label class="ln-sw"><input type="checkbox" id="lndt"' + (d.cfg.dataTim ? ' checked' : '') + '><span></span><b>' + (d.cfg.dataTim ? L_('Ditampilkan ke penilai') : L_('Disembunyikan dari penilai')) + '</b></label>' +
    '<p class="muted" style="font-size:12px;margin:6px 0 0">' + L_('Aktifkan setelah data portal sudah lengkap dan valid. Admin tetap melihat data ini saat meninjau LNA.') + '</p></div>';
  var rel = d.cfg.rilis
    ? '<div class="alert ok"><b>LNA ' + d.cfg.tahun + ' ' + L_('sudah dirilis') + '</b> (' + esc(d.cfg.rilis) + '). ' + L_('Penilai sudah bisa mengisi. Anda tetap bisa memindahkan Team Member antarpenilai.') +
      ' <button class="btn ghost sm" id="lnunrel">' + L_('Tarik rilis') + '</button></div>'
    : '<div class="card ln-rel"><h3>' + icon('bell', 15) + ' ' + L_('Rilis LNA') + ' ' + d.cfg.tahun + '</h3><p>' + L_('LNA belum terlihat oleh HoD, 4D, dan GM. Periksa penugasan penilai di bawah, lalu rilis.') + '</p>' +
      '<div class="ln-kpi"><div><span>' + L_('Penilai') + '</span><b>' + d.list.filter(function (x) { return x.n; }).length + '</b></div><div><span>' + L_('Team Member dinilai') + '</span><b>' + assigned + '</b></div>' +
      '<div><span>' + L_('Tanpa penilai') + '</span><b class="' + (d.tanpa ? 'bad' : '') + '">' + d.tanpa + '</b></div><div><span>' + L_('Tenggat') + '</span><b style="font-size:14px">' + (d.cfg.tenggat ? tgl(d.cfg.tenggat) : '-') + '</b></div></div>' +
      (d.tanpa ? '<p class="bad-t">' + L_('Tentukan penilai untuk semua Team Member (atau tandai "Tidak ikut LNA") sebelum merilis.') + '</p>' : '') +
      '<button class="btn" id="lnrel"' + (d.tanpa ? ' disabled' : '') + '>' + icon('check', 16) + ' ' + L_('Rilis LNA') + ' ' + d.cfg.tahun + '</button></div>';
  var depts = [], lvs = []; d.members.forEach(function (x) { if (depts.indexOf(x.dept) < 0) depts.push(x.dept); if (lvs.indexOf(x.lv) < 0) lvs.push(x.lv); }); lvs.sort(function (a, b) { return a - b; });
  var asBtn = '<button type="button" class="btn ghost sm" id="lnasm">' + icon('tm', 14) + ' ' + L_('Kelola daftar assessor') + ' (' + d.cands.length + ')</button>';
  var nP = function (k) { return d.members.filter(function (x) { return mp(x).pen; }).length; };
  var tabs = '<div class="ln-ptabs" role="tablist">' + [1, 2, 3].map(function (k) {
    var n = d.members.filter(function (x) { return (k === 1 ? x.pen : (x['p' + k] || {}).pen); }).length;
    return '<button type="button" role="tab" class="ln-ptab' + (k === part ? ' on' : '') + '" data-part="' + k + '" aria-selected="' + (k === part) + '"><b>' + esc(L_(LN_PARTS[k])) + '</b><small>' + n + ' ' + esc(L_('dinilai')) + '</small></button>';
  }).join('') + '</div>';
  var pens = {}; d.members.forEach(function (x) { var t = mp(x); if (t.pen) pens[t.pen] = (pens[t.pen] || 0) + 1; });
  var who = Object.keys(pens).map(function (id) { var c = nm[id]; return { id: id, nama: c ? c.nama : id, peran: c ? c.peran : '', n: pens[id] }; }).sort(function (a, b) { return a.nama.localeCompare(b.nama); });
  var partInfo = '<div class="ln-pinfo">' + esc(L_(part === 1 ? 'Part 1 dan halaman Pembuka: kebutuhan training departemen. Aturan otomatis di bawah berlaku untuk bagian ini.' :
      part === 2 ? 'Hanya penilai yang ditugaskan di sini yang melihat Part 2 · Talent Management, dan mereka memilih talent dari Team Member yang ditugaskan kepadanya. Bawaan: belum ada yang ditugaskan.' :
      'Hanya penilai yang ditugaskan di sini yang melihat Part 3 · Departmental Trainer. Mereka menilai Departmental Trainer di antara Team Member yang ditugaskan kepadanya dan bisa mengusulkan calon trainer dari daftar yang sama. Penugasan ini terpisah dari Part 1. Bawaan: belum ada yang ditugaskan.')) + '</div>' +
    '<div class="ln-who2"><span class="muted">' + esc(L_('Penilai bagian ini')) + ' (' + who.length + '):</span> ' + (who.length ? who.map(function (w) { return '<button type="button" class="ln-wc" data-wf="' + esc(w.id) + '">' + esc(w.nama) + (w.peran ? ' <small>' + esc(w.peran) + '</small>' : '') + ' <b>' + w.n + '</b></button>'; }).join('') : '<span class="muted">' + esc(L_('belum ada')) + '</span>') + '</div>';
  var setup = '<details class="card ln-setup"' + (keep.open !== undefined ? (keep.open ? ' open' : '') : (!d.cfg.rilis || d.tanpa ? ' open' : '')) + '><summary><h3 style="display:inline">' + icon('tm', 15) + ' ' + L_('Penugasan penilai') + '</h3> <span class="muted">' + d.members.length + ' Team Member · ' + d.tanpa + ' ' + L_('tanpa penilai') + '</span></summary>' +
    tabs + partInfo + (part === 1 ? '<p class="muted" style="font-size:12.5px">' + L_('Penilai dipilih dari daftar assessor (bawaan GM, 4D, HoD; Admin bisa menambah siapa pun), urut abjad. Aturan otomatis: HoD (level 3) menilai tim level 4–10 di departemennya; departemen tanpa HoD dinilai 4D divisinya; 4D menilai HoD; GM menilai 4D dan Executive Office. Finance: Purchasing & Receiving dinilai Purchasing Manager, sisanya Assistant Director of Finance. HR: staf L&D dinilai LDM, sisanya Director of HR. Intern dan casual tidak ikut LNA. Ubah penilai seseorang lewat kolom Penilai; perubahan langsung tersimpan.') + '</p>' : '') +
    '<div class="row" style="margin:6px 0 2px">' + asBtn + '<span class="muted" style="font-size:12px">' + L_('Hanya orang di daftar assessor yang bisa dipilih sebagai penilai.') + '</span></div>' +
    '<div class="row ln-bulk"><span class="muted" id="lnbn">0 ' + L_('dipilih') + '</span><select id="lnbp">' + penOpts('', 'bulk').replace(/ selected/g, '') + '</select><button class="btn ghost sm" id="lnbgo">' + L_('Pindahkan yang dipilih') + '</button></div>' +
    '<div class="ptw" style="max-height:560px;overflow:auto"><table class="ptt ln-mt"><thead><tr><th><input type="checkbox" id="lnball"></th><th>' + L_('Team Member') + '</th><th>' + L_('Departemen') + '</th><th>Level</th><th>' + L_('Penilai') + '</th><th></th></tr>' +
    '<tr class="ln-fr"><th></th><th><input id="lnfq" placeholder="' + esc(L_('Cari nama / posisi…')) + '" value="' + esc(keep.q || '') + '"></th>' +
    '<th><select id="lnfd"><option value="">' + L_('Semua') + '</option>' + depts.slice().sort().map(function (x) { return '<option' + (keep.dept === x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></th>' +
    '<th><select id="lnfl"><option value="">' + L_('Semua') + '</option>' + lvs.map(function (x) { return '<option value="' + x + '"' + (String(keep.lv) === String(x) ? ' selected' : '') + '>' + esc(lvName(x)) + '</option>'; }).join('') + '</select></th>' +
    '<th><select id="lnfp"><option value="">' + L_('Semua') + '</option><option value="!"' + (keep.pen === '!' ? ' selected' : '') + '>⚠ ' + (part === 1 ? L_('Tanpa penilai') : L_('Belum ditugaskan')) + '</option><option value="-"' + (keep.pen === '-' ? ' selected' : '') + '>✕ ' + (part === 1 ? L_('Tidak ikut LNA') : L_('Tidak dinilai')) + '</option>' +
      d.cands.filter(function (c) { return d.members.some(function (x) { return mp(x).pen === c.id; }); }).map(function (c) { return '<option value="' + esc(c.id) + '"' + (keep.pen === c.id ? ' selected' : '') + '>' + esc(c.nama + ' (' + c.peran + ')') + '</option>'; }).join('') + '</select></th><th><span class="muted" id="lnfn"></span></th></tr></thead><tbody>' +
    d.members.map(function (x0) {
      var x = Object.assign({}, x0, mp(x0)), S = part === 1 ? LN_SRC : LN_SRCP[part], s = S[x.src] || S.auto;
      return '<tr data-m="' + esc(x.id) + '" data-d="' + esc(x.dept) + '" data-l="' + x.lv + '" data-p="' + esc(x.src === 'none' ? '!' : x.src === 'skip' ? '-' : x.pen) + '" data-s="' + esc((x.nama + ' ' + x.posisi).toLowerCase()) + '"><td><input type="checkbox" class="lnck"></td><td><b>' + esc(x.nama) + '</b><br><small class="muted">' + esc(x.posisi) + '</small></td><td>' + esc(x.dept) + '</td><td>' + esc(lvName(x.lv)) + '</td>' +
        '<td><select class="lnps">' + penOpts(x.pen, x.src) + '</select></td><td><span class="pill ' + s[1] + '">' + esc(L_(s[0])) + '</span></td></tr>';
    }).join('') + '</tbody></table></div></details>';
  m.innerHTML = head(pg, 'Learning Needs Analysis', 'Satu LNA per penilai: HoD, 4D, dan GM mengisi LNA untuk Team Member yang ditugaskan kepada mereka. Pengaturan lain: tab Pengaturan (LNA Tahun Aktif, LNA Tenggat, LNA Label 3-Box).') +
    '<div class="row" style="margin-bottom:12px"><label style="margin:0">Tahun</label><select id="lny" style="width:auto">' + years + '</select>' + (d.cfg.tenggat ? '<span class="muted">Tenggat ' + tgl(d.cfg.tenggat) + '</span>' : '') + '</div>' +
    rel + dataCard + setup +
    '<div class="card ln-prac" style="margin:14px 0"><h3>' + icon('tm', 15) + ' Coba sebagai penilai (mode latihan)</h3><p class="muted" style="margin:0 0 8px">Lihat dan isi LNA persis seperti penilai yang dipilih, lengkap dengan daftar dan data Team Member-nya. Jawaban latihan hanya tersimpan di perangkat ini dan tidak memengaruhi LNA asli.</p>' +
    '<div class="row"><select id="lnpd" style="width:auto">' + d.list.filter(function (x) { return x.n || x.n2 || x.n3; }).slice().sort(function (a, b) { return a.nama.localeCompare(b.nama); }).map(function (x) { return '<option value="' + esc(x.pen) + '">' + esc(x.nama + ' (' + x.peran + ') · ' + x.posisi + ' · ' + (x.n + (x.n2 ? ' · P2 ' + x.n2 : '')) + ' TM') + '</option>'; }).join('') + '</select><button class="btn" id="lnpgo">Mulai latihan</button></div></div>' +
    '<div class="pt-kpis">' + ['Belum mulai', 'Draf', 'Perlu Revisi', 'Diajukan', 'Divalidasi'].map(function (s) { return '<div class="card pt-kpi' + (s === 'Diajukan' && cnt[s] ? ' hi' : '') + '"><span>' + esc(s) + '</span><b>' + (cnt[s] || 0) + '</b><small>dari ' + d.list.length + ' penilai</small></div>'; }).join('') + '</div>' +
    '<div class="card"><h3>Status per penilai</h3><div class="ptw"><table class="ptt ln-stt"><thead><tr>' + th('who', 'Penilai') + th('tm', 'Team Member') + th('status', 'Status') + th('prog', 'Progres') + th('upd', 'Terakhir diisi') + th('sub', 'Diajukan') + '<th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
    lnRekap(d);
  $$('.ln-sth', m).forEach(function (h) { h.onclick = function () {
    var k = h.getAttribute('data-sk');
    LN_SORT = { k: k, dir: LN_SORT.k === k ? -LN_SORT.dir : (k === 'who' ? 1 : -1) };   // angka & tanggal: terbesar / terbaru dulu
    var y = window.scrollY; lnAdm(m, pg, d, st()); window.scrollTo(0, y);
  }; });
  var st = function () { var det = $('.ln-setup', m); return { part: part, open: det ? det.open : true, q: ($('#lnfq', m) || {}).value, dept: ($('#lnfd', m) || {}).value, lv: ($('#lnfl', m) || {}).value, pen: ($('#lnfp', m) || {}).value, y: window.scrollY }; };
  var apply = function (ids, pen, el) {
    if (el) el.disabled = true;
    var k = st();
    call('admLnaAssign', { tahun: d.cfg.tahun, ids: ids, penilai: pen, bagian: part }).then(function (x) { lnAdm(m, pg, x, k); window.scrollTo(0, k.y); toast(L_('Penilai diperbarui.')); })
      .catch(function (e) { if (el) el.disabled = false; toast(e.message); });
  };
  var filt = function () {
    var q = ($('#lnfq', m).value || '').toLowerCase().trim(), dp = $('#lnfd', m).value, lv = $('#lnfl', m).value, pn = $('#lnfp', m).value, n = 0;
    $$('tr[data-m]', m).forEach(function (r) {
      var on = (!q || r.getAttribute('data-s').indexOf(q) >= 0) && (!dp || r.getAttribute('data-d') === dp) && (!lv || r.getAttribute('data-l') === lv) && (!pn || r.getAttribute('data-p') === pn);
      r.style.display = on ? '' : 'none'; if (on) n++; else { var c = $('.lnck', r); if (c) c.checked = false; }
    });
    $('#lnfn', m).textContent = n + ' / ' + d.members.length; if (typeof cnt2 === 'function') cnt2();
  };
  var cnt2 = function () { $('#lnbn', m).textContent = $$('.lnck:checked', m).length + ' ' + L_('dipilih'); };
  $('#lnfq', m).oninput = filt; $('#lnfd', m).onchange = filt; $('#lnfl', m).onchange = filt; $('#lnfp', m).onchange = filt; filt();
  $$('.lnps', m).forEach(function (sel) { sel.onchange = function () { apply([sel.closest('tr').getAttribute('data-m')], sel.value, sel); }; });
  $$('.lnck', m).forEach(function (c) { c.onchange = cnt2; });
  $('#lnball', m).onchange = function () { var on = this.checked; $$('tr[data-m]', m).forEach(function (r) { if (r.style.display !== 'none') $('.lnck', r).checked = on; }); cnt2(); };
  $('#lnbgo', m).onclick = function () {
    var ids = $$('.lnck:checked', m).map(function (c) { return c.closest('tr').getAttribute('data-m'); });
    if (!ids.length) return toast(L_('Centang Team Member yang ingin dipindahkan.'));
    apply(ids, $('#lnbp', m).value, this);
  };
  $('#lnasm', m).onclick = function () { lnAsModal(m, pg, d, st()); };
  $$('[data-part]', m).forEach(function (b) { b.onclick = function () { var k = st(); k.part = +b.getAttribute('data-part'); k.pen = ''; lnAdm(m, pg, d, k); window.scrollTo(0, k.y); }; });
  $$('[data-wf]', m).forEach(function (b) { b.onclick = function () { var f = $('#lnfp', m); f.value = b.getAttribute('data-wf'); filt(); }; });
  var rb = $('#lnrel', m); if (rb) rb.onclick = function () {
    if (!confirm(L_('Rilis LNA sekarang? Semua penilai (HoD, 4D, GM) akan melihat LNA dan tugasnya di Action Needed.'))) return;
    rb.disabled = true; call('admLnaRelease', { tahun: d.cfg.tahun, rilis: true }).then(function (x) { toast(L_('LNA dirilis.')); lnAdm(m, pg, x); }).catch(function (e) { rb.disabled = false; toast(e.message); });
  };
  $('#lndt', m).onchange = function () {
    var on = this.checked, el = this; el.disabled = true;
    call('admLnaDataTim', { tahun: d.cfg.tahun, tampil: on }).then(function (x) { toast(on ? L_('Data tim sekarang terlihat oleh penilai.') : L_('Data tim disembunyikan dari penilai.')); lnAdm(m, pg, x, st()); })
      .catch(function (e) { el.disabled = false; el.checked = !on; toast(e.message); });
  };
  var ub = $('#lnunrel', m); if (ub) ub.onclick = function () {
    if (!confirm(L_('Tarik rilis? LNA akan tersembunyi dari penilai. Jawaban yang sudah diisi tetap tersimpan.'))) return;
    call('admLnaRelease', { tahun: d.cfg.tahun, rilis: false }).then(function (x) { lnAdm(m, pg, x); }).catch(function (e) { toast(e.message); });
  };
  $('#lny', m).onchange = function () { PAGES.adm_lna(m, pg, this.value); };
  $('#lnpgo', m).onclick = function () { lnPractice(m, pg, $('#lnpd', m).value, d.cfg.tahun); };
  $$('[data-pen]', m).forEach(function (b) {
    b.onclick = function () {
      call('lnaMine', { penilai: b.getAttribute('data-pen'), tahun: d.cfg.tahun }).then(function (x) {
        LN = { m: m, pg: pg, d: x, v: lnNorm(x.lna ? x.lna.data : null), rev: x.lna ? x.lna.rev : 0, edit: false, admin: true, ready: true };
        LN_LAST = { m: m, pg: pg, pg0: pg }; lnRenderRead(); window.scrollTo(0, 0);
      }).catch(function (e) { toast(e.message); });
    };
  });
}
/* LNA-09: kelola daftar assessor */
function lnAsModal(m, pg, d, keep) {
  var bg = modal('<div id="lnasbox"></div>');
  var draw = function (d) {
    var box = $('#lnasbox', bg);
    var rows = d.cands.map(function (c) {
      return '<tr><td><b>' + esc(c.nama) + '</b> <span class="pill">' + esc(c.peran) + '</span><br><small class="muted">' + esc(c.posisi) + ' · ' + esc(c.dept) + ' · level ' + c.lv + '</small></td>' +
        '<td class="num">' + c.n + '</td><td>' + (c.src === 'added' ? '<span class="pill gold">' + L_('Ditambahkan Admin') + '</span>' : '<span class="pill">' + L_('Bawaan (level 1–3)') + '</span>') + '</td>' +
        '<td><button type="button" class="btn ghost sm" data-asdel="' + esc(c.id) + '">' + L_('Hapus') + '</button></td></tr>';
    }).join('');
    box.innerHTML = '<h2>' + L_('Daftar assessor LNA') + ' ' + d.cfg.tahun + '</h2><p class="muted">' + L_('Bawaan: GM, 4D, dan HoD (level 1–3). Tambahkan siapa pun yang harus melakukan LNA (mis. Leaders level 4–6), atau hapus yang tidak perlu. Tim assessor yang dihapus kembali ke aturan otomatis.') + '</p>' +
      '<div class="row" style="margin:10px 0"><input id="lnasq" list="lnasdl" placeholder="' + esc(L_('Ketik nama untuk menambah assessor…')) + '" style="flex:1"><datalist id="lnasdl">' +
      d.others.map(function (o) { return '<option value="' + esc(o.nama + ' · ' + o.posisi + ' · level ' + o.lv) + '">'; }).join('') + '</datalist><button type="button" class="btn" id="lnasadd">' + L_('Tambah') + '</button></div>' +
      '<div class="ptw" style="max-height:420px;overflow:auto"><table class="ptt"><thead><tr><th>' + L_('Assessor') + ' (' + d.cands.length + ')</th><th class="num">TM</th><th>' + L_('Sumber') + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn ghost" id="lnasx">' + L_('Selesai') + '</button></div>';
    var go = function (aksi, ids, el) {
      if (el) el.disabled = true;
      call('admLnaAssessor', { tahun: d.cfg.tahun, aksi: aksi, ids: ids }).then(function (x) { draw(x); lnAdm(m, pg, x, keep); toast(aksi === 'tambah' ? L_('Assessor ditambahkan.') : L_('Assessor dihapus.')); })
        .catch(function (e) { if (el) el.disabled = false; toast(e.message); });
    };
    $('#lnasadd', box).onclick = function () {
      var q = $('#lnasq', box).value.trim(), o = d.others.filter(function (x) { return (x.nama + ' · ' + x.posisi + ' · level ' + x.lv) === q; })[0];
      if (!o) { var f = d.others.filter(function (x) { return x.nama.toLowerCase().indexOf(q.toLowerCase()) >= 0; }); o = f.length === 1 ? f[0] : null; }
      if (!o) return toast(L_('Pilih nama dari daftar saran.'));
      go('tambah', [o.id], this);
    };
    $$('[data-asdel]', box).forEach(function (b) {
      b.onclick = function () {
        var c = d.cands.filter(function (x) { return x.id === b.getAttribute('data-asdel'); })[0];
        if (c.n && !confirm(c.nama + ' ' + L_('saat ini menilai') + ' ' + c.n + ' Team Member. ' + L_('Hapus dari daftar assessor? Tim tersebut akan kembali ke aturan otomatis.'))) return;
        go('hapus', [c.id], b);
      };
    });
    $('#lnasx', box).onclick = function () { bg.remove(); };
  };
  draw(d);
}
function lnRekap(d) {
  var docs = d.rekap.docs || [];
  if (!docs.length) return '<div class="card" style="margin-top:14px"><h3>Rekap hotel</h3><p class="muted">Rekap muncul setelah departemen mulai mengisi LNA.</p></div>';
  var vals = {}, fa = {}, env = [], box = {}, tr = { Good: 0, Average: 0, Poor: 0 }, pri = { IM: 0, IN: 0, TR: 0 };
  docs.forEach(function (x) {
    var v = lnNorm(x.data);
    v.p1.nilai.forEach(function (k) { vals[k] = (vals[k] || 0) + 1; });
    Object.keys(v.p1.items).forEach(function (vk) {
      (v.p1.items[vk] || []).forEach(function (it) {
        var key = it.lbl ? 'C:' + it.lbl.toLowerCase() : it.k, f = it.fu || {};
        var o = fa[key] || (fa[key] = { lbl: it.lbl || (lnOpt(lnFocusListStatic(vk), it.k) || {}).id || it.k, val: vk, depts: [], im: 0 });
        o.depts.push(x.dept); if (f.pri === 'IM') o.im++; if (f.pri) pri[f.pri]++;
        var dg = lnDiag(f); if (dg && dg.k !== 'train') env.push({ dept: x.dept, area: o.lbl, why: lnJoin(f.why, LNA_BANK.fu[3].opts), k: dg.k });
      });
    });
    v.p2.tm.forEach(function (t) { var b = d.cfg.box[+t.box] || '-'; box[b] = (box[b] || 0) + 1; });
    Object.keys(v.p3.tr).forEach(function (id) { var r = v.p3.tr[id].rating; if (tr[r] !== undefined) tr[r]++; });
  });
  var faL = Object.keys(fa).map(function (k) { return fa[k]; }).sort(function (a, b) { return b.depts.length - a.depts.length || b.im - a.im; });
  var maxV = Math.max.apply(null, Object.keys(vals).map(function (k) { return vals[k]; }).concat([1]));
  return '<h3 style="margin:18px 0 8px">Rekap hotel · ' + docs.length + ' LNA</h3><div class="hgrid two">' +
    '<div class="card"><h3>Hilton Values yang dipilih</h3>' + LNA_BANK.values.map(function (x) { var n = vals[x.k] || 0; return '<div class="pt-bar"><span>' + esc(x.en) + '</span><i style="width:' + Math.round(n / maxV * 100) + '%"></i><b>' + n + '</b></div>'; }).join('') +
    '<h3 style="margin-top:14px">Prioritas</h3><p>Immediate <b>' + pri.IM + '</b> · Intermediate <b>' + pri.IN + '</b> · Transitional <b>' + pri.TR + '</b></p>' +
    '<h3>Talent (3-Box)</h3><p>' + (Object.keys(box).map(function (k) { return esc(k) + ': <b>' + box[k] + '</b>'; }).join('<br>') || '-') + '</p>' +
    '<h3>Rating Departmental Trainer</h3><p>Good <b>' + tr.Good + '</b> · Average <b>' + tr.Average + '</b> · Poor <b>' + tr.Poor + '</b></p></div>' +
    '<div class="card"><h3>Focused area lintas departemen</h3><p class="muted" style="font-size:12px">Area yang dipilih beberapa departemen adalah calon program hotel-wide.</p><div class="ptw"><table class="ptt"><thead><tr><th>Focused area</th><th class="num">Dept</th><th class="num">Immediate</th></tr></thead><tbody>' +
    faL.slice(0, 15).map(function (o) { return '<tr><td>' + esc(o.lbl) + '<br><small class="muted">' + esc(lnVal(o.val) ? lnVal(o.val).en : 'Others') + ' · ' + esc(o.depts.join(', ')) + '</small></td><td class="num"><b>' + o.depts.length + '</b></td><td class="num">' + o.im + '</td></tr>'; }).join('') + '</tbody></table></div></div></div>' +
    '<div class="card" style="margin-top:14px"><h3>Kebutuhan non-training (untuk dibahas dengan EXCOM / departemen terkait)</h3>' + (env.length ? '<div class="ptw"><table class="ptt"><thead><tr><th>Penilai</th><th>Focused area</th><th>Penghambat</th></tr></thead><tbody>' + env.map(function (e) { return '<tr><td>' + esc(e.dept) + '</td><td>' + esc(e.area) + (e.k === 'mix' ? ' <span class="pill gold">sebagian</span>' : '') + '</td><td>' + (esc(e.why) || '-') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted">Belum ada.</p>') + '</div>';
}
function lnFocusListStatic(vk) { return LNA_BANK.focus[vk] || []; }

/* ---------- PDF format Hilton (LNA Conversation Form 2025), selalu Bahasa Inggris ----------
 * Format, urutan, dan desain halaman mengikuti form Hilton; jumlah halaman mengikuti panjang isi (Eza 23 Des).
 * Penyusun halaman: isi dipecah menjadi blok, diukur di browser, lalu disusun ke halaman Letter. Kop Hilton, kaki
 * "For the Stay", nomor halaman, dan kepala tabel diulang di setiap halaman. Tulisan panjang dipecah per baris
 * dan dilanjutkan di halaman berikutnya ("continued"). Setiap PART dimulai di halaman baru, seperti form asli.
 */
function lnPrint() {
  var d = LN.d, v = LN.v, l = d.lna || {}, B = LNA_BANK;
  var old = document.getElementById('print'); if (old) old.remove();
  var ps = document.getElementById('pagesz'); if (ps) ps.remove();
  var st = document.createElement('style'); st.id = 'pagesz'; st.textContent = '@page{size:letter portrait;margin:12mm 15mm 14mm}'; document.head.appendChild(st);
  var nl = function (s) { return esc(s || '').replace(/\n/g, '<br>'); };
  var lines = function (s) { return String(s || '').split('\n').filter(function (x) { return x.trim(); }); };
  var hod = d.pemilik ? d.pemilik.nama : l.pemilikNama || '';
  var dt = (l.diajukan || l.diperbarui || '').slice(0, 10);
  var F = [];   // alur blok
  var blk = function (h, o) { o = o || {}; F.push({ h: h, keep: !!o.keep, brk: !!o.brk }); };
  var txt = function (ls, make, o) { o = o || {}; F.push({ lines: ls.length ? ls : [''], make: make, brk: !!o.brk }); };
  var tbl = function (cls, head, rows, o) { o = o || {}; F.push({ t: { cls: cls, head: head, rows: rows }, keep: !!o.keep, brk: !!o.brk }); };
  var ansBox = function (s) { return function (ls, cont) { return '<div class="ans">' + (cont ? '<i>(continued)</i><br>' : '') + ls.map(esc).join('<br>') + '</div>'; }; };

  /* Halaman pembuka */
  blk('<p>This document serves as a <b><u>conversation guide</u></b> for L&amp;D professionals to pro-actively partner with business stakeholders (i.e. HODs and 4Ds). The objective of this Learning Needs Analysis is two-fold:</p>');
  blk('<ul><li>To identify specific department training needs and common training needs from the various departments in the hotel</li><li>To support internal talent progression by actively identifying them and providing them with necessary courses / programs to be ready for the next level</li></ul>');
  blk('<p>The overall hotel results will provide a roadmap to the learning and development priorities and focus for the year and a clear line of sight on how each learning program contributes to the success and performance of the hotel.</p>');
  blk('<p><b>Note</b>: <b>Completed by HOD and validated by L&amp;D.</b></p><hr>');
  blk('<p class="fld"><b>Name of HOD:</b> ' + esc(hod) + '</p><p class="fld"><b>Department:</b> ' + esc(d.dept) + '</p><p class="fld"><b>Team members observed:</b> ' + (d.nObs || d.ctx.n) + '</p><p class="fld"><b>Date:</b> ' + esc(jsDmy(dt)) + '</p>');
  blk('<p>Competencies - Hilton Values:</p><table class="lv"><tr>' + B.values.map(function (x) { return '<th class="' + (v.p1.nilai.indexOf(x.k) >= 0 ? 'sel' : '') + '">' + esc(x.en) + '</th>'; }).join('') + '</tr><tr>' + B.values.map(function (x) { return '<td class="' + (v.p1.nilai.indexOf(x.k) >= 0 ? 'sel' : '') + '">' + esc(x.dEn) + '</td>'; }).join('') + '</tr></table>' +
    '<p><b>Note</b>: Integrity is likely a result of other competencies and is unlikely a training problem.</p>');
  blk('<h4>CONVERSATION STARTERS</h4><ul><li>Thank you for taking the time to meet me today to discuss how we could work together next year to help to improve performance and develop your team members further.</li><li>This meeting is about finding out how I can serve you better next year and what are our priorities.</li>' +
    '<li>Looking back on this year, tell me what worked and what didn’t in terms of learning and development for your team members.</li><li>Looking forward to the next year, are there areas which we could work together to help to deliver your objectives?</li></ul>', { keep: true });
  txt(lines(lnText('st', true)), ansBox());

  /* PART 1 */
  var tri = function (vk, n, label) {
    var items = v.p1.items[vk] || [], r = '';
    for (var i = 0; i < 3; i++) {
      var it = items[i], f = it ? it.fu || {} : {};
      r += '<tr>' + (i === 0 ? '<td class="no" rowspan="3">' + n + '</td><td class="hv" rowspan="3">' + esc(label) + '</td>' : '') + '<td class="no">' + (i + 1) + '</td><td>' + (it ? esc(lnItemLabel(it, vk, true)) : '') + '</td><td>' + (it ? (it.t === 'T' ? 'Technical' : 'Soft') : '') + '</td><td>' + (f.pri ? esc(lnPriSh(f.pri)) : '') + '</td></tr>';
    }
    return r;
  };
  blk('<div class="pt">PART 1: DEPARTMENTAL TRAINING NEEDS IDENTIFICATION</div><ol class="q"><li>Please identify three department training needs by competency that you would like to focus next year.<ul><li>What are some challenges you face now in your department that could be resolved by learning and development interventions?</li></ul></li></ol>', { brk: true, keep: true });
  if (!lnHas(1)) blk('<p class="na"><i>Not part of this assessor\'s LNA — completed by another assessor assigned by L&amp;D.</i></p>');
  var r1 = v.p1.nilai.concat([null, null, null]).slice(0, 3).map(function (vk, i) { return { h: tri(vk || '_', i + 1, vk ? lnVal(vk).en : '') + (i < 2 ? '<tr class="gap"><td colspan="6"></td></tr>' : '') }; });
  r1.push({ h: '<tr><td colspan="6" class="oth"><b>OTHERS</b> (Topics that can’t be classified neatly into our competencies)</td></tr>' + tri('others', 4, '') });
  tbl('lt1', '<colgroup><col style="width:4%"><col style="width:18%"><col style="width:4%"><col style="width:44%"><col style="width:14%"><col style="width:16%"></colgroup><thead><tr><th colspan="2">HILTON VALUE</th><th colspan="2">FOCUSED AREA<br><span>(E.g. in “Leadership competency” you can have delegation, motivating team members, effective communication as a leader etc.)</span></th><th>TECHNICAL / SOFT SKILLS</th><th>IMMEDIATE / INTERMEDIATE / TRANSITIONAL</th></tr></thead>', r1);
  blk('<ul class="q2"><li>Is it a training problem (training is not always the solution, it could be environment such as lack of equipment, insufficient tools, etc.)?</li><li>Could you elaborate more for me to better understand?</li><li>What’s the ideal / desired behaviors or outcomes that you wish to see?</li></ul>');
  var compRow = function (n, title) { return function (ls, cont) { return '<tr><td class="no">' + (cont ? '' : n) + '</td><td>' + (title ? '<b>' + esc(title) + (cont ? ' (continued)' : '') + '</b><br>' : '') + ls.map(esc).join('<br>') + '</td></tr>'; }; };
  tbl('lcp', '<thead><tr><th colspan="2">COMPETENCY</th></tr></thead>', [0, 1, 2].map(function (i) {
    var vk = v.p1.nilai[i];
    return { lines: vk ? lines(lnText('c:' + vk, true)) : [''], make: compRow(i + 1, vk ? lnVal(vk).en : '') };
  }));
  if ((v.p1.items.others || []).length) tbl('lcp o', '<thead><tr><th colspan="2">OTHERS</th></tr></thead>', [{ lines: lines(lnText('c:others', true)), make: compRow(4, '') }]);
  blk('<ol class="q" start="2"><li>Referring the 3 competencies identified before, please provide 2 – 3 specific focused areas in relation to each of them / what are the specific areas you want to improve or have?<ul><li><b>Immediate</b> - It’s critical to support the success of the team members now</li><li><b>Intermediate</b> - It is important to help the team members to grow in their current roles</li><li><b>Transitional</b> - it’s important for the team members in order to go to the next level</li></ul></li></ol>');

  /* PART 2 */
  var small = lnHas(2) && lnSmallTeam(), tm = v.p2.tm.slice(); while (tm.length < (small ? 1 : 3)) tm.push(null);
  blk('<div class="pt">PART 2: TALENT MANAGEMENT</div><ol class="q" start="3"><li>Referring to the Potential Rating (3-Box Rating), identify ' + (small ? 'the team member(s)' : 'three team members (or more)') + ' in your department who are willing and competent to be groomed and developed to the next level:</li></ol>', { brk: true, keep: true });
  if (!lnHas(2)) blk('<p class="na"><i>Not part of this assessor\'s LNA — completed by another assessor assigned by L&amp;D.</i></p>');
  tbl('lt2', '<colgroup><col style="width:5%"><col style="width:40%"><col style="width:33%"><col style="width:22%"></colgroup><thead><tr><th></th><th>NAME</th><th>POTENTIAL NEXT ROLE</th><th>TIME FRAME</th></tr></thead>', tm.map(function (t, i) {
    return { h: '<tr><td class="no">' + (i + 1) + '</td><td>' + (t ? esc(t.nama) + (d.cfg.box[+t.box] ? '<br><small>' + esc(d.cfg.box[+t.box]) + '</small>' : '') : '') + '</td><td>' + (t ? esc(t.role || '') : '') + '</td><td>' + (t && t.time ? esc(lnOpt(B.talent.time, t.time).en) : '') + '</td></tr>' };
  }));
  if (v.p2.tidakAda && !v.p2.tm.length) blk('<p><i>No team member identified as ready for development this year.</i></p>');
  blk('<ol class="q" start="4"><li>Do they (i.e. the HiPos identified above) require any specific development that may have not been covered yet (if any)? [referring to Question 1 &amp; 2]</li></ol>', { keep: true });
  tbl('lt2', '<colgroup><col style="width:5%"><col style="width:25%"><col style="width:48%"><col style="width:22%"></colgroup><thead><tr><th></th><th>NAME</th><th>SPECIFIC DEVELOPMENT NEED / SKILL GAPS</th><th>IMMEDIATE / INTERMEDIATE / TRANSITIONAL</th></tr></thead>', tm.map(function (t, i) {
    return { h: '<tr><td class="no">' + (i + 1) + '</td><td>' + (t ? esc(t.nama) : '') + '</td><td>' + (t ? esc(lnJoin(t.dev, B.talent.dev, true)) + (t.note ? '<br>' + esc(lnNoteSum(t.note, 'tm', t, true, '')) : '') : '') + '</td><td>' + (t && t.pri ? esc(lnPriSh(t.pri)) : '') + '</td></tr>' };
  }));
  blk('<ol class="q" start="5"><li>What does the department currently have in place to help these team members to progress to the next level (if any)? / Are there any areas that you are keen to partner with the Training Function to materialize?</li></ol>', { keep: true });
  txt(lines(lnText('q5', true)), ansBox());

  /* PART 3 */
  var ppl = {}; lnPpl(0).forEach(function (p) { ppl[p.id] = p.nama; });
  var trs = Object.keys(v.p3.tr).filter(function (id) { var r = v.p3.tr[id]; return r.rating || (r.pos || []).length || (r.imp || []).length || r.note || r.succ; });
  if (!trs.length) trs = [null];
  blk('<div class="pt">PART 3: DEPARTMENTAL TRAINER</div><ol class="q" start="6"><li>Are you happy with the performance of your Departmental Trainer(s)? Is there any feedback that you’d like to share with me</li></ol>', { brk: true, keep: true });
  if (!lnHas(3)) blk('<p class="na"><i>Not part of this assessor\'s LNA — completed by another assessor assigned by L&amp;D.</i></p>');
  tbl('lt3', '<colgroup><col style="width:5%"><col style="width:20%"><col style="width:52%"><col style="width:23%"></colgroup><thead><tr><th></th><th>NAME OF TRAINER</th><th>FEEDBACK / POTENTIAL SUCCESSOR</th><th>TRAINING EFFECTIVENESS RATING</th></tr></thead>', trs.map(function (id, i) {
    var r = id ? v.p3.tr[id] : {}, box3 = ['Good', 'Average', 'Poor'].map(function (g) { return '<div>' + jsBox(r.rating === g) + ' ' + g + '</div>'; }).join('');
    return { h: '<tr><td class="no" rowspan="3">' + (i + 1) + '</td><td rowspan="3">' + (id ? esc(ppl[id] || id) : '') + '</td><td>' + (id ? nl(lnText('tr:' + id, true)) : '') + '</td><td rowspan="3" class="rt">' + box3 + '</td></tr>' +
      '<tr><td><b>Potential Successor:</b> ' + esc(r.succ ? ppl[r.succ] || r.succ : '') + '</td></tr><tr><td><b>Potential Successor:</b></td></tr>' };
  }));
  blk('<p class="meta">' + esc(d.cfg.hotel) + ' · L&amp;D Portal · LNA ' + d.cfg.tahun + ' · ' + esc(d.dept) + ' · Status: ' + esc(l.status || 'Draft') + (l.peninjau ? ' · Validated by ' + esc(l.peninjau) + ' ' + esc(jsDmy(l.ditinjau)) : '') + '</p>');

  var box = document.createElement('div'); box.id = 'print'; box.className = 'lna'; box.setAttribute('translate', 'no');
  document.body.appendChild(box);
  var n = lnPaginate(box, F);
  box.setAttribute('data-pages', n);
  var t0 = document.title; document.title = 'LNA ' + d.cfg.tahun + ' - ' + (d.pemilik ? d.pemilik.nama : d.dept);
  setTimeout(function () { window.print(); }, 300);
  window.addEventListener('afterprint', function h() { box.remove(); document.title = t0; window.removeEventListener('afterprint', h); });
}

/** Menyusun blok ke halaman. Mengembalikan jumlah halaman. */
function lnPaginate(box, F) {
  var hdr = '<div class="lh"><div class="lg"><img src="' + HILTON_LOGO + '" alt="Hilton"></div><div class="lt">LEARNING NEEDS ANALYSIS- CONVERSATION FORM</div></div>';
  var lc = null, cap = 0, pages = [], SAFE = 6;
  var newPage = function () {
    var s = document.createElement('section'); s.className = 'lp';
    s.innerHTML = hdr + '<div class="lc"><div class="lci"></div></div><div class="lf"><img src="' + FOR_THE_STAY + '" alt="For the Stay"><span></span></div>';
    box.appendChild(s); pages.push(s); lc = s.querySelector('.lci'); cap = s.querySelector('.lc').clientHeight;
    return lc;
  };
  var fits = function () { return lc.offsetHeight <= cap - SAFE; };
  var add = function (parent, html) {
    var t = document.createElement(parent.tagName === 'TBODY' ? 'tbody' : 'div'); t.innerHTML = html;
    if (parent.tagName === 'TBODY') { var tb = document.createElement('table'); tb.innerHTML = '<tbody>' + html + '</tbody>'; t = tb.querySelector('tbody'); }
    var nodes = Array.prototype.slice.call(t.childNodes);
    nodes.forEach(function (x) { parent.appendChild(x); });
    return nodes;
  };
  var rm = function (nodes) { (nodes || []).forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); };
  var empty = function () { return !lc.childNodes.length; };
  var prev = null;   // { nodes, keep } blok terakhir di halaman ini
  /* pindah ke halaman baru; bila blok sebelumnya 'keep' (judul/pertanyaan) dan bukan satu-satunya isi, ikut dipindah */
  var turn = function () {
    var carry = prev && prev.keep && prev.nodes.length && prev.nodes[0].parentNode === lc && lc.firstChild !== prev.nodes[0] ? prev.nodes : null;
    newPage();
    if (carry) carry.forEach(function (x) { lc.appendChild(x); });
  };
  /* menaruh satu unit ke container. Hasil: {done: nodes} | {partial: nodes, rest: baris sisa} | null (tidak muat sama sekali) */
  var placeUnit = function (c, u, isEmpty) {
    if (u.h !== undefined) {
      var nodes = add(c, u.h);
      if (fits() || isEmpty(nodes)) return { done: nodes };
      rm(nodes); return null;
    }
    var nd = add(c, u.make(u.lines, u.cont));
    if (fits()) return { done: nd };
    rm(nd);
    var k = 0;
    for (var i = 1; i < u.lines.length; i++) {
      var t = add(c, u.make(u.lines.slice(0, i), u.cont)), f = fits(); rm(t);
      if (f) k = i; else break;
    }
    if (k >= 1) return { partial: add(c, u.make(u.lines.slice(0, k), u.cont)), rest: u.lines.slice(k) };
    if (isEmpty()) return { done: add(c, u.make(u.lines, u.cont)) };   // satu baris lebih tinggi dari halaman: biarkan
    return null;
  };
  newPage();
  F.forEach(function (b) {
    if (b.brk && !empty()) { prev = null; newPage(); }
    if (b.t) {
      var mkTable = function () { return add(lc, '<table class="' + b.t.cls + '">' + b.t.head + '<tbody></tbody></table>')[0].querySelector('tbody'); };
      var tbody = mkTable();
      if (!fits() && lc.firstChild !== tbody.parentNode) { rm([tbody.parentNode]); turn(); tbody = mkTable(); }
      var tEmpty = function () { return !tbody.childNodes.length && lc.firstChild === tbody.parentNode; };
      b.t.rows.forEach(function (u) {
        var unit = u.h !== undefined ? u : { lines: u.lines, make: u.make, cont: false };
        for (var g = 0; g < 60; g++) {
          var r = placeUnit(tbody, unit, tEmpty);
          if (r && r.done) break;
          if (r && r.partial) unit = { lines: r.rest, make: u.make, cont: true };
          if (!tbody.childNodes.length) { rm([tbody.parentNode]); turn(); } else { prev = null; newPage(); }
          tbody = mkTable();
        }
      });
      prev = { nodes: [tbody.parentNode], keep: b.keep };
      return;
    }
    if (b.lines) {
      var unit = { lines: b.lines, make: b.make, cont: false };
      for (var g = 0; g < 60; g++) {
        var r = placeUnit(lc, unit, empty);
        if (r && r.done) { prev = { nodes: r.done, keep: false }; break; }
        if (r && r.partial) { unit = { lines: r.rest, make: b.make, cont: true }; prev = null; newPage(); } else turn();
      }
      return;
    }
    var nodes = add(lc, b.h);
    if (!fits() && nodes.length && nodes[0] !== lc.firstChild) { rm(nodes); turn(); nodes = add(lc, b.h); }
    prev = { nodes: nodes, keep: b.keep };
  });
  if (pages.length > 1 && !pages[pages.length - 1].querySelector('.lci').childNodes.length) { box.removeChild(pages.pop()); }
  pages.forEach(function (s, i) { s.querySelector('.lf span').textContent = i + 1; });
  return pages.length;
}

