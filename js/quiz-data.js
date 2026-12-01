/**
 * Matdis Studio — Bank Soal Quiz Interaktif & Generator Soal Kisi-Kisi UAS
 */
(function (global) {
  const STATIC_QUESTIONS = [
    // ==================== ALJABAR BOOLEAN ====================
    {
      id: 'b1',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Hukum 11a',
      q: 'Bentuk paling sederhana dari ekspresi Boolean A + A′B adalah...',
      options: ['A + B', 'AB', 'A′ + B', 'B'],
      ans: 0,
      explain: 'Sesuai Hukum Penyerapan khusus / Peraturan 11a: A + ĀB = (A + AB) + ĀB = A + (A + Ā)B = A + B.'
    },
    {
      id: 'b2',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Latihan 2015',
      q: 'Jika F(x, y, z) = x′(x + y′ + z′) dinyatakan HANYA dengan operator + dan ′ saja, hasilnya adalah...',
      options: ['(x + y)′ + (x + z)′', '(xy)′ + (xz)′', 'x′ + y + z', '(x′ + y′)(x′ + z′)'],
      ans: 0,
      explain: 'x′(x + y′ + z′) = x′x + x′y′ + x′z′ = 0 + x′y′ + x′z′ = (x + y)′ + (x + z)′ (Hukum De Morgan).'
    },
    {
      id: 'b3',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Kanonik SOP ↔ POS',
      q: 'Diketahui fungsi 3 peubah F(x, y, z) = Σm(1, 4, 5, 6, 7). Bentuk kanonik POS-nya adalah...',
      options: ['ΠM(0, 2, 3)', 'ΠM(1, 4, 5, 6, 7)', 'ΠM(0, 1, 2)', 'ΠM(2, 3, 7)'],
      ans: 0,
      explain: 'Semesta 3 peubah adalah indeks 0 sampai 7. Karena mj′ = Mj, indeks POS mengambil angka yang tidak ada di SOP: {0, 1, 2, 3, 4, 5, 6, 7} \\ {1, 4, 5, 6, 7} = ΠM(0, 2, 3).'
    },
    {
      id: 'b4',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Minterm & Maxterm',
      q: 'Untuk 3 peubah (x, y, z), lambang minterm m₅ dan maxterm M₂ secara berturut-turut adalah...',
      options: [
        'xy′z dan (x + y′ + z)',
        'x′yz′ dan (x′ + y + z′)',
        'xy′z dan (x′ + y + z′)',
        'xyz′ dan (x + y + z′)'
      ],
      ans: 0,
      explain: '5 dalam biner = 101 → minterm (0 jadi komplemen, 1 biasa) = xy′z. 2 dalam biner = 010 → maxterm (0 biasa, 1 jadi komplemen) = x + y′ + z.'
    },
    {
      id: 'b5',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Contoh Slide 28',
      q: 'Sederhanakan ekspresi Boolean: A + A·B′ + A′·B =',
      options: ['A + B', 'A · B', 'A′ + B′', '1'],
      ans: 0,
      explain: '(A + AB′) diserap jadi A (Hukum Penyerapan). Tersisa A + A′B = A + B (Hukum 11a).'
    },
    {
      id: 'b6',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Gerbang Logika & IC 74xx',
      q: 'Manakah pasangan Nama Gerbang, Persamaan, dan Tipe IC TTL 74xx yang BENAR?',
      options: [
        'AND = 7408, OR = 7432, NOT = 7404',
        'AND = 7400, OR = 7402, NOT = 7408',
        'NAND = 7432, XOR = 7404, NOR = 7486',
        'OR = 7408, AND = 7432, XOR = 7400'
      ],
      ans: 0,
      explain: 'Sesuai Slide 35: AND = 7408, OR = 7432, NOT = 7404, NAND = 7400, NOR = 7402, Ex-OR = 7486, Ex-NOR = 74266.'
    },
    {
      id: 'b7',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Evaluasi Literal',
      q: 'Jika F(x, y, z) = x′y + y′z, maka nilai F(0, 1, 0) adalah...',
      options: ['1', '0', '2', 'Tidak terdefinisi'],
      ans: 0,
      explain: 'Substitusi x=0, y=1, z=0: F = 0′·1 + 1′·0 = 1·1 + 0·0 = 1 + 0 = 1.'
    },
    {
      id: 'b8',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Prinsip Dualitas',
      q: 'Bentuk dual dari kesamaan a + (b · c) = (a + b) · (a + c) adalah...',
      options: [
        'a · (b + c) = (a · b) + (a · c)',
        'a′ + (b′ · c′) = (a′ + b′) · (a′ + c′)',
        'a + b + c = abc',
        'a · b · c = a + b + c'
      ],
      ans: 0,
      explain: 'Prinsip dual diperoleh dengan menukar operator + ↔ · serta konstanta 0 ↔ 1 tanpa mengubah huruf variabelnya.'
    },
    {
      id: 'b9',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Kuis 2021 (Slide 30)',
      q: 'Bentuk kanonik SOP untuk F(x, y, z) = x′y + y′z adalah...',
      options: ['Σm(1, 2, 3, 5)', 'Σm(0, 4, 6, 7)', 'Σm(1, 3, 5, 7)', 'Σm(0, 2, 4, 5)'],
      ans: 0,
      explain: 'x′y(z+z′) + y′z(x+x′) = x′yz + x′yz′ + xy′z + x′y′z = m₃ + m₂ + m₅ + m₁ = Σm(1, 2, 3, 5).'
    },
    {
      id: 'b10',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Soal Cerita Lampu Jalan',
      q: 'Pada fungsi lampu jalan f(x, y, z) = x + yz′ (x=switch, y=timer malam, z=sensor cahaya banyak=1), jika switch mati (0), malam hari (1), dan banyak cahaya (1), lampu akan...',
      options: ['Mati (0)', 'Menyala (1)', 'Berkedip', 'Error'],
      ans: 0,
      explain: 'f(0, 1, 1) = 0 + 1 · 1′ = 0 + 1 · 0 = 0 (Lampu mati karena cahaya masih terang).'
    },
    {
      id: 'b11',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Menelusuri Rangkaian (Slide 42a)',
      q: 'Sebuah rangkaian menggabungkan (x + y) dari gerbang OR dengan (y′) dari gerbang NOT ke dalam sebuah gerbang AND. Keluarannya adalah...',
      options: ['(x + y)y′ (setara dengan xy′)', '(x + y) + y′', 'xy + y′', '(x′ + y′)y'],
      ans: 0,
      explain: 'Gerbang AND mengalikan kedua masukannya: (x + y) · y′ = xy′ + yy′ = xy′.'
    },
    {
      id: 'b12',
      topic: 'boolean',
      mascot: 'boolie',
      badge: 'Aljabar Boolean • Hukum De Morgan',
      q: 'Gerbang NOR dengan 2 input x dan y, yakni (x + y)′, secara hukum De Morgan EKIVALEN dengan...',
      options: [
        'Gerbang AND yang kedua inputnya di-NOT-kan (x′ · y′)',
        'Gerbang OR yang kedua inputnya di-NOT-kan (x′ + y′)',
        'Gerbang XOR',
        'Gerbang AND biasa (xy)'
      ],
      ans: 0,
      explain: 'Menurut De Morgan: (x + y)′ = x′ · y′, sehingga NOR ekivalen dengan gerbang AND dengan inverter di kedua inputnya (Slide 40).'
    },

    // ==================== K-MAP & RANGKAIAN ====================
    {
      id: 'k1',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Aturan Dasar',
      q: 'Urutan label baris/kolom 2-bit yang BENAR pada Peta Karnaugh agar dua kotak bertetangga berbeda tepat 1 literal adalah...',
      options: ['00, 01, 11, 10', '00, 01, 10, 11', '00, 10, 01, 11', '01, 00, 10, 11'],
      ans: 0,
      explain: 'K-Map wajib memakai urutan Gray Code (00 → 01 → 11 → 10) supaya perpindahan antar kotak hanya mengubah 1 bit.'
    },
    {
      id: 'k2',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Soal 1 (PDF 3)',
      q: 'Hasil penyederhanaan K-Map dan Aljabar Boolean untuk fungsi Y = Σm(0, 2, 3) (2 variabel A, B) adalah...',
      options: ['Y = A + B′', 'Y = A′ + B', 'Y = A · B′', 'Y = B′'],
      ans: 0,
      explain: 'm₀(00)=A′B′, m₂(10)=AB′, m₃(11)=AB. Pair (m₀,m₂) → B′, Pair (m₂,m₃) → A. Jadi Y = A + B′ (rangkaian: 1 gerbang NOT untuk B, lalu 1 gerbang OR bersama A).'
    },
    {
      id: 'k3',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Soal 2 (PDF 3)',
      q: 'Jika Y = Σm(1, 3, 5, 7) (3 variabel A, B, C) disederhanakan dengan K-Map, apa gambar rangkaian paling sederhananya?',
      options: [
        'Garis kabel langsung dari input C ke output Y (tanpa gerbang)',
        '1 gerbang AND dengan input A dan C',
        '1 gerbang OR dengan input B dan C',
        '1 gerbang NOT dari input C'
      ],
      ans: 0,
      explain: 'm₁, m₃, m₅, m₇ membentuk 1 Quad di kolom 01 dan 11. Variabel A dan B hilang karena berubah 0 & 1, tersisa C = 1 saja! Maka Y = C.'
    },
    {
      id: 'k4',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Soal 3 (PDF 3)',
      q: 'Hasil penyederhanaan fungsi Y = Σm(1, 2, 3, 5, 7) (variabel A, B, C) beserta gerbang rangkaiannya adalah...',
      options: [
        'Y = C + A′B (1 NOT, 1 AND, 1 OR)',
        'Y = C′ + AB (1 NOT, 1 AND, 1 OR)',
        'Y = A′C + B (1 NOT, 1 AND, 1 OR)',
        'Y = B + C (1 OR saja)'
      ],
      ans: 0,
      explain: 'Quad (1,3,5,7) menghasilkan C. Sisa m₂(010) di-overlap dengan m₃(011) menjadi Pair → A′B. Jadi Y = C + A′B!'
    },
    {
      id: 'k5',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Soal 4 (PDF 3)',
      q: 'Pada fungsi Y = Σm(0, 2, 4, 6, 7), keempat angka 1 di tepi kiri (00) dan tepi kanan (10) digabung dengan teknik ROLLING menjadi Quad. Hasil akhirnya adalah...',
      options: ['Y = C′ + AB', 'Y = C + AB', 'Y = A′ + BC', 'Y = C′ + A′B'],
      ans: 0,
      explain: 'Quad Rolling (m₀, m₄, m₂, m₆) di mana C=0 tetap → menghasilkan C′. Sisa m₇(111) di-overlap dengan m₆(110) menjadi Pair → AB. Hasil akhir: Y = C′ + AB.'
    },
    {
      id: 'k6',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Soal 5 (PDF 3)',
      q: 'Fungsi 4 variabel Y = Σm(1, 3, 5, 7, 9, 11, 13, 15) membentuk 1 buah Octet di K-Map. Berapa variabel yang tereliminasi dan apa hasil akhirnya?',
      options: [
        '3 variabel hilang, hasil Y = D',
        '2 variabel hilang, hasil Y = CD',
        '3 variabel hilang, hasil Y = A',
        '1 variabel hilang, hasil Y = BCD'
      ],
      ans: 0,
      explain: 'Sebuah Octet (8 buah 1 bertetangga) menghilangkan 3 variabel (A, B, C), menyisakan bit paling kanan yang selalu 1 pada angka ganjil yaitu D! Jadi Y = D.'
    },
    {
      id: 'k7',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Istilah Penting',
      q: 'Sebuah kelompok angka 1 di K-Map yang seluruh anggotanya sudah terpakai (overlap semua) oleh kelompok lain disebut...',
      options: ['Redundant group (harus dibuang)', 'Rolling group (wajib dipertahankan)', 'Octet group', 'Maxterm'],
      ans: 0,
      explain: 'Sesuai Slide 22 PDF Peta Karnaugh: grup yang seluruh 1-nya overlap pada grup lain disebut Redundant dan harus dibuang agar persamaan tidak boros!'
    },
    {
      id: 'k8',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Rolling 4 Sudut (4 Variabel)',
      q: 'Pada K-Map 4 variabel (A, B, C, D), jika angka 1 hanya berada di KEEMPAT SUDUT peta yaitu Y = Σm(0, 2, 8, 10), apakah keempat sudut tersebut bisa digabung, dan apa hasilnya?',
      options: [
        'Bisa menjadi 1 Quad Rolling dengan hasil B′D′',
        'Tidak bisa digabung karena berjauhan',
        'Hanya bisa jadi 2 Pair terpisah (A′B′D′ + AB′D′)',
        'Membentuk 1 Octet dengan hasil D′'
      ],
      ans: 0,
      explain: 'Tepi kiri-kanan dan atas-bawah K-Map saling terhubung (Rolling!). Keempat sudut m₀(0000), m₂(0010), m₈(1000), m₁₀(1010) bertetangga membentuk 1 Quad dengan B=0 dan D=0 tetap → B′D′!'
    },
    {
      id: 'k9',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Octet + Quad Overlap (4 Variabel)',
      q: 'Fungsi 4 variabel Y = Σm(0, 2, 4, 5, 6, 7, 8, 10, 12, 14) disederhanakan memakai 1 Octet (indeks genap) dan 1 Quad (m₄, m₅, m₆, m₇). Hasil akhirnya adalah...',
      options: ['Y = D′ + A′B', 'Y = D + AB′', 'Y = D′ + A′BC', 'Y = C′ + A′B'],
      ans: 0,
      explain: 'Octet indeks genap (bit D=0) menghasilkan D′. Sisa m₅ dan m₇ di-overlap dengan m₄ dan m₆ di baris AB=01 membentuk Quad → A′B. Jadi Y = D′ + A′B!'
    },
    {
      id: 'k10',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Eliminasi Variabel',
      q: 'Pada K-Map 4 variabel, jika kita melingkari sebuah QUAD (4 sel bernilai 1 bertetangga), berapa variabel yang tereliminasi dan berapa literal yang tersisa?',
      options: [
        '2 variabel tereliminasi, tersisa 2 literal',
        '1 variabel tereliminasi, tersisa 3 literal',
        '3 variabel tereliminasi, tersisa 1 literal',
        '4 variabel tereliminasi, hasil = 1'
      ],
      ans: 0,
      explain: 'Pair (2) membuang 1 variabel, Quad (4) membuang 2 variabel (jadi di 4-variabel menyisakan 4−2 = 2 literal), Octet (8) membuang 3 variabel.'
    },
    {
      id: 'k11',
      topic: 'kmap',
      mascot: 'karna',
      badge: 'K-Map • Gambar Rangkaian Sederhana',
      q: 'Setelah disederhanakan, fungsi menjadi Y = C′ + AB. Gerbang logika apa saja yang dibutuhkan untuk menggambar rangkaian tersebut?',
      options: [
        '1 gerbang NOT (untuk C), 1 gerbang AND (untuk AB), dan 1 gerbang OR',
        '2 gerbang NOT, 2 gerbang AND, dan 1 gerbang OR',
        '1 gerbang NAND dan 1 gerbang OR',
        '1 kabel langsung tanpa gerbang'
      ],
      ans: 0,
      explain: 'Suku C′ butuh 1 NOT pada C; suku AB butuh 1 AND untuk A & B; tanda + butuh 1 OR untuk menggabungkan C′ dan AB.'
    },

    // ==================== TEORI GRAF ====================
    {
      id: 'g1',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Sejarah Euler',
      q: 'Mengapa persoalan 7 Jembatan Königsberg (derajat daratan: 5, 3, 3, 3) TIDAK memiliki Lintasan Euler maupun Sirkuit Euler?',
      options: [
        'Karena terdapat 4 simpul berderajat ganjil (syarat lintasan maksimal 2 simpul ganjil, sirkuit 0 simpul ganjil)',
        'Karena jembatan berpotongan (bukan graf planar)',
        'Karena jumlah total jembatan genap',
        'Karena ada simpul terpencil'
      ],
      ans: 0,
      explain: 'Sirkuit Euler butuh semua simpul berderajat genap. Lintasan Euler butuh tepat 2 simpul ganjil. Königsberg punya 4 simpul ganjil!'
    },
    {
      id: 'g2',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Lemma Jabat Tangan (Kuis 2020)',
      q: 'Di Labtek V terdapat 25 pesawat telepon. Mungkinkah menghubungkan telepon tersebut sehingga setiap telepon terkoneksi ke tepat 7 telepon lainnya?',
      options: [
        'Tidak mungkin, karena Σd(v) = 25 × 7 = 175 bernilai ganjil',
        'Mungkin, karena 25 lebih besar dari 7',
        'Mungkin, dengan total 88 kabel',
        'Tidak mungkin, karena 25 adalah bilangan kuadrat'
      ],
      ans: 0,
      explain: 'Menurut Lemma Jabat Tangan, Σd(v) = 2|E| harus selalu GENAP. 25 × 7 = 175 adalah ganjil (ada 25 simpul ganjil), sehingga mustahil dibuat.'
    },
    {
      id: 'g3',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Graf Sederhana (Slide 43–45)',
      q: 'Manakah barisan derajat untuk graf sederhana 5 simpul di bawah ini yang MUNGKIN dibuat?',
      options: ['4, 4, 3, 2, 3', '5, 2, 3, 2, 4', '3, 3, 2, 3, 2', '4, 4, 1, 3, 2'],
      ans: 0,
      explain: '4,4,3,2,3 berjumlah 16 (genap) dan semua ≤ 4 sehingga bisa digambar! (5,2,3,2,4) gagal krn d=5 > n−1; (3,3,2,3,2) jumlahnya 13 ganjil; (4,4,1,3,2) kontradiksi simpul d=1 harus terhubung ke 2 simpul d=4.'
    },
    {
      id: 'g4',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Graf Lengkap',
      q: 'Berapakah jumlah sisi pada graf lengkap K₆ (6 simpul)?',
      options: ['15 sisi', '12 sisi', '30 sisi', '10 sisi'],
      ans: 0,
      explain: 'Rumus sisi graf lengkap Kn adalah n(n − 1) / 2. Untuk n = 6: 6 × 5 / 2 = 15 sisi.'
    },
    {
      id: 'g5',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Graf Bipartit',
      q: 'Mengapa graf segitiga (C₃) BUKAN merupakan graf bipartit?',
      options: [
        'Karena memiliki siklus dengan panjang ganjil (3)',
        'Karena semua simpulnya berderajat 2',
        'Karena grafnya terhubung',
        'Karena hanya memiliki 3 sisi'
      ],
      ans: 0,
      explain: 'Suatu graf bersifat bipartit jika dan hanya jika tidak mengandung siklus berpanjang ganjil. Pada segitiga, selalu ada 2 simpul yang masuk kelompok sama dan tetap terhubung sisi!'
    },
    {
      id: 'g6',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Cut-Set',
      q: 'Syarat penting agar suatu himpunan sisi S disebut Cut-Set pada graf terhubung G adalah...',
      options: [
        'Jika S dibuang G terputus menjadi 2 komponen, DAN S bersifat minimal (tidak memuat cut-set yang lebih kecil)',
        'Jika S dibuang graf menjadi graf lengkap',
        'S harus memuat seluruh sisi pada graf',
        'S boleh berisi himpunan sisi yang berlebih asalkan graf putus'
      ],
      ans: 0,
      explain: 'Cut-set harus MINIMAL. Bila sebagian himpunannya saja sudah memutus graf menjadi 2 komponen, maka himpunan yang lebih besar itu bukan cut-set!'
    },
    {
      id: 'g7',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Matriks Ketetanggaan & Loop',
      q: 'Pada graf tak-berarah G₃ (Slide 82), jika simpul 3 memiliki 1 buah loop (gelang), maka nilai elemen diagonal A[3, 3] pada matriks ketetanggaan yang digunakan di slide adalah...',
      options: ['2', '0', '-1', '3'],
      ans: 0,
      explain: 'Pada konvensi buku/slide graf tak-berarah (Slide 82 & 95), 1 buah loop di simpul i bernilai 2 pada diagonal A[i,i] karena menyumbang 2 derajat pada simpul tersebut.'
    },
    {
      id: 'g8',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Teorema Kuratowski',
      q: 'Dua graf tidak-planar paling dasar yang menjadi acuan Teorema Kuratowski adalah...',
      options: ['K₅ dan K₃,₃', 'K₄ dan K₃,₃', 'K₅ dan C₅', 'K₃ dan K₄'],
      ans: 0,
      explain: 'Graf Kuratowski pertama adalah K₅ (5 simpul, 10 sisi) dan Graf Kuratowski kedua adalah K₃,₃ / utility problem (6 simpul, 9 sisi).'
    },
    {
      id: 'g9',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Turnamen Round-Robin',
      q: 'Sebuah turnamen ½ kompetisi (round-robin) diikuti oleh 6 tim (setiap pasang tim bertanding tepat sekali). Berapakah jumlah sisi/pertandingan pada graf turnamennya?',
      options: ['15 pertandingan', '30 pertandingan', '12 pertandingan', '6 pertandingan'],
      ans: 0,
      explain: 'Banyaknya pasangan dari 6 tim adalah C(6, 2) = 6 × 5 / 2 = 15 pertandingan.'
    },
    {
      id: 'g10',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Matriks Bersisian Graf Berarah (Slide 91)',
      q: 'Pada matriks bersisian (incidency matrix) untuk GRAF BERARAH, jika sisi E keluar dari simpul A menuju simpul B, maka nilai di kolom E pada baris A dan baris B berturut-turut adalah...',
      options: ['1 dan −1', '−1 dan 1', '1 dan 1', '2 dan 0'],
      ans: 0,
      explain: 'Sesuai Slide 91: bernilai +1 jika arah sisi KELUAR dari simpul, bernilai −1 jika arah sisi MENUJU simpul, dan 0 jika tidak bersisian.'
    },
    {
      id: 'g11',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Keterhubungan Graf Berarah',
      q: 'Kapan suatu graf berarah G disebut TERHUBUNG KUAT (Strongly Connected Graph)?',
      options: [
        'Apabila untuk SETIAP pasang simpul u dan v, terdapat lintasan berarah dari u ke v DAN dari v ke u',
        'Apabila graf tidak berarahnya terhubung (arah panah diabaikan)',
        'Apabila setiap simpul memiliki minimal 1 loop',
        'Apabila jumlah derajat masuk selalu lebih besar dari derajat keluar'
      ],
      ans: 0,
      explain: 'Terhubung kuat artinya semua simpul saling dapat dicapai dua arah lewat lintasan berarah (u → v sekaligus v → u).'
    },
    {
      id: 'g12',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Isomorfisme (Kuis 2020 Slide 106–107)',
      q: 'Dua graf 6-simpul pada Latihan Kuis 2020 sama-sama memiliki 6 simpul dan seluruhnya berderajat 3, namun dinyatakan TIDAK isomorfik karena...',
      options: [
        'Graf kiri sirkuit minimalnya berpanjang 4, sedangkan graf kanan punya sirkuit segitiga berpanjang 3',
        'Graf kiri adalah graf berarah',
        'Jumlah sisinya berbeda',
        'Salah satu graf punya simpul terpencil'
      ],
      ans: 0,
      explain: 'Meskipun jumlah simpul, jumlah sisi, dan multiset derajat sama, struktur lokalnya berbeda (panjang siklus terkecil 4 vs 3), sehingga tidak isomorfik!'
    },
    {
      id: 'g13',
      topic: 'graf',
      mascot: 'grafi',
      badge: 'Teori Graf • Upagraf Merentang (Slide 59)',
      q: 'Suatu upagraf G₁ = (V₁, E₁) dari graf G = (V, E) disebut Upagraf Merentang (Spanning Subgraph) apabila...',
      options: ['V₁ = V (mengandung semua simpul dari G)', 'E₁ = E (semua sisi harus ada)', 'V₁ hanya berisi daun', 'G₁ harus berupa graf lengkap'],
      ans: 0,
      explain: 'Upagraf merentang wajib memuat SELURUH simpul dari graf asalnya (V₁ = V) dengan E₁ ⊆ E.'
    },

    // ==================== TREE (BONUS KISI-KISI) ====================
    {
      id: 't1',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Sifat Dasar',
      q: 'Sebuah pohon (Tree) memiliki tepat 12 simpul. Berapakah jumlah sisinya?',
      options: ['11 sisi', '12 sisi', '13 sisi', '66 sisi'],
      ans: 0,
      explain: 'Setiap pohon dengan n simpul selalu memiliki tepat n − 1 sisi. Jadi 12 − 1 = 11 sisi!'
    },
    {
      id: 't2',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Definisi',
      q: 'Manakah definisi yang TEPAT untuk Pohon (Tree) dalam Teori Graf?',
      options: [
        'Graf tak-berarah terhubung yang tidak mengandung sirkuit',
        'Graf berarah yang memiliki minimal 1 loop',
        'Graf lengkap dengan setiap simpul berderajat genap',
        'Graf tak-terhubung yang memiliki banyak siklus'
      ],
      ans: 0,
      explain: 'Pohon adalah graf tak-berarah yang terhubung (connected) dan asiklik (tidak mengandung sirkuit/siklus).'
    },
    {
      id: 't3',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Hutan (Forest)',
      q: 'Sebuah hutan (forest) terdiri dari 3 komponen pohon yang saling terpisah dan memiliki total 15 simpul. Berapa jumlah sisi seluruhnya?',
      options: ['12 sisi', '14 sisi', '15 sisi', '18 sisi'],
      ans: 0,
      explain: 'Untuk hutan dengan n simpul dan k komponen pohon, jumlah sisinya adalah n − k = 15 − 3 = 12 sisi.'
    },
    {
      id: 't4',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Traversal Pohon Biner',
      q: 'Diketahui pohon biner dengan akar A; anak A adalah B (kiri) dan C (kanan); anak B adalah D (kiri) dan E (kanan). Apa hasil traversal INORDER-nya?',
      options: ['D - B - E - A - C', 'A - B - D - E - C', 'D - E - B - C - A', 'A - B - C - D - E'],
      ans: 0,
      explain: 'Inorder = Kiri → Root → Kanan. Subpohon kiri A menghasilkan (D → B → E), lalu Root (A), lalu kanan (C) = D - B - E - A - C.'
    },
    {
      id: 't5',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Pohon Merentang (MST)',
      q: 'Pada Algoritma Kruskal untuk mencari Minimum Spanning Tree (MST), prinsip pemilihan sisinya adalah...',
      options: [
        'Mengurutkan semua sisi dari bobot terkecil, lalu mengambil satu per satu selama TIDAK membentuk sirkuit',
        'Selalu memilih sisi dengan bobot terbesar dahulu',
        'Menghapus semua daun (leaf) hingga tersisa akar',
        'Menghubungkan simpul-simpul secara acak membentuk sirkuit Euler'
      ],
      ans: 0,
      explain: 'Kruskal mengurutkan sisi menaik berdasarkan bobotnya, lalu memasukkan sisi termurah yang tidak menimbulkan siklus sampai terpilih (n − 1) sisi.'
    },
    {
      id: 't6',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Terminologi',
      q: 'Dalam sebuah Pohon Berakar, simpul yang TIDAK memiliki anak (derajat keluar = 0) disebut...',
      options: ['Daun (Leaf)', 'Akar (Root)', 'Simpul dalam (Internal node)', 'Saudara (Sibling)'],
      ans: 0,
      explain: 'Simpul ujung yang tidak memiliki anak disebut Daun (Leaf / Terminal node).'
    },
    {
      id: 't7',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Pohon Ekspresi',
      q: 'Jika pohon ekspresi mewakili operasi (a + b) * (c − d), bagaimanakah urutan Postorder (Postfix) dari pohon tersebut?',
      options: ['a b + c d − *', '* + a b − c d', 'a + b * c − d', '+ a b − c d *'],
      ans: 0,
      explain: 'Postorder mengunjungi Kiri (a b +), lalu Kanan (c d −), lalu Root (*), menghasilkan notasi postfix: a b + c d − *.'
    },
    {
      id: 't8',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Algoritma Prim (MST)',
      q: 'Perbedaan utama cara kerja Algoritma Prim dibanding Kruskal saat mencari Minimum Spanning Tree (MST) adalah...',
      options: [
        'Prim menumbuhkan pohon dari 1 simpul awal dengan memilih sisi termurah ke simpul yang belum terhubung',
        'Prim memilih sisi berbobot terbesar terlebih dahulu',
        'Prim hanya bisa digunakan pada graf tidak terhubung',
        'Prim selalu menghasilkan sirkuit Euler'
      ],
      ans: 0,
      explain: 'Algoritma Prim memulai dari satu simpul sembarang lalu terus memperluas pohon dengan sisi berbobot minimum yang menghubungkan himpunan simpul terpilih ke simpul luar.'
    },
    {
      id: 't9',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Ciri Pohon dari Jumlah Sisi',
      q: 'Suatu graf tak-berarah diketahui TERHUBUNG, memiliki 9 simpul dan tepat 8 sisi. Dapat dipastikan graf tersebut adalah...',
      options: [
        'Sebuah Pohon (Tree, karena terhubung dengan m = n − 1)',
        'Graf lengkap K₉',
        'Pasti mengandung minimal 1 siklus',
        'Bukan graf bipartit'
      ],
      ans: 0,
      explain: 'Salah satu teorema ekuivalen Pohon: graf tak-berarah yang TERHUBUNG dengan tepat n − 1 sisi pasti asiklik (tidak punya sirkuit), sehingga pasti merupakan Pohon!'
    },
    {
      id: 't10',
      topic: 'tree',
      mascot: 'bini',
      badge: 'Tree • Tinggi Pohon Berakar',
      q: 'Sebuah pohon biner penuh memiliki akar (aras 0), 2 anak di aras 1, dan 4 cucu daun di aras 2. Berapakah tinggi (height) pohon tersebut?',
      options: ['2', '7', '6', '4'],
      ans: 0,
      explain: 'Tinggi pohon berakar (dengan akar di aras 0) adalah aras maksimum dari daun-daunnya, yaitu 2.'
    }
  ];

  // Dynamic Number Conversion Question Generator (Fresh every round!)
  function generateConversionQuestion() {
    const scenarios = [
      { from: 10, to: 2, label: 'Desimal → Biner' },
      { from: 2, to: 10, label: 'Biner → Desimal' },
      { from: 10, to: 16, label: 'Desimal → Heksadesimal' },
      { from: 16, to: 2, label: 'Heksadesimal → Biner' },
      { from: 2, to: 8, label: 'Biner → Oktal' },
      { from: 8, to: 16, label: 'Oktal → Heksadesimal' }
    ];
    const pick = scenarios[Math.floor(Math.random() * scenarios.length)];
    const dec = Math.floor(Math.random() * 190) + 25;
    const qVal = dec.toString(pick.from).toUpperCase();
    const correct = dec.toString(pick.to).toUpperCase();

    // Generate 3 plausible distinct distractors
    const distractors = new Set();
    const deltas = [1, -1, 2, -2, 4, 8, -4, 16];
    for (const d of deltas) {
      if (dec + d > 2) {
        const cand = (dec + d).toString(pick.to).toUpperCase();
        if (cand !== correct) distractors.add(cand);
      }
      if (distractors.size >= 3) break;
    }

    const opts = [correct, ...Array.from(distractors).slice(0, 3)];
    return {
      id: 'conv_' + Math.random().toString(36).slice(2, 7),
      topic: 'numconv',
      mascot: 'bini',
      badge: `Konversi Bilangan • ${pick.label} (No Kalkulator)`,
      q: `Konversikan bilangan ${qVal} (Basis ${pick.from}) ke Basis ${pick.to} secara manual:`,
      options: opts,
      ans: 0,
      explain: `${qVal} (Basis ${pick.from}) bernilai desimal ${dec}₁₀ = ${dec.toString(2)}₂ = ${dec.toString(8)}₈ = ${dec.toString(16).toUpperCase()}₁₆. Jadi hasilnya adalah ${correct} (Basis ${pick.to}).`
    };
  }

  function shuffleOptions(questionObj) {
    const indexed = questionObj.options.map((opt, i) => ({ opt, isRight: i === questionObj.ans }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return {
      ...questionObj,
      options: indexed.map((x) => x.opt),
      ans: indexed.findIndex((x) => x.isRight)
    };
  }

  function pickShuffled(arr, count) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
  }

  function buildQuizSet(mode) {
    if (mode === 'uas') {
      // Simulasi Kisi-Kisi UAS: 3 Graf, 3 Tree, 3 Konversi Bilangan, 3 Minterm/K-Map/Rangkaian (12 Soal)
      const g = pickShuffled(STATIC_QUESTIONS.filter((x) => x.topic === 'graf'), 3);
      const t = pickShuffled(STATIC_QUESTIONS.filter((x) => x.topic === 'tree'), 3);
      const c = [generateConversionQuestion(), generateConversionQuestion(), generateConversionQuestion()];
      const k = pickShuffled(STATIC_QUESTIONS.filter((x) => x.topic === 'kmap' || x.topic === 'boolean'), 3);
      return [...g, ...t, ...c, ...k].map(shuffleOptions);
    }

    if (mode === 'boolean') {
      return pickShuffled(STATIC_QUESTIONS.filter((x) => x.topic === 'boolean'), 12).map(shuffleOptions);
    }
    if (mode === 'kmap') {
      return pickShuffled(STATIC_QUESTIONS.filter((x) => x.topic === 'kmap'), 11).map(shuffleOptions);
    }
    if (mode === 'graf') {
      return pickShuffled(STATIC_QUESTIONS.filter((x) => x.topic === 'graf'), 13).map(shuffleOptions);
    }
    if (mode === 'numtree') {
      const trees = pickShuffled(STATIC_QUESTIONS.filter((x) => x.topic === 'tree'), 6);
      const convs = [
        generateConversionQuestion(),
        generateConversionQuestion(),
        generateConversionQuestion(),
        generateConversionQuestion(),
        generateConversionQuestion(),
        generateConversionQuestion()
      ];
      return pickShuffled([...trees, ...convs], 12).map(shuffleOptions);
    }

    // all
    const mixStatic = pickShuffled(STATIC_QUESTIONS, 14);
    const mixConv = [
      generateConversionQuestion(),
      generateConversionQuestion(),
      generateConversionQuestion(),
      generateConversionQuestion()
    ];
    return pickShuffled([...mixStatic, ...mixConv], 18).map(shuffleOptions);
  }

  global.MatdisQuizData = {
    buildQuizSet
  };
})(window);
