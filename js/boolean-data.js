/**
 * Matdis Studio — Modul 1: Aljabar Boolean (PDF 1, 61 Slide — Edisi Lengkap & Ramah Pemula)
 */
(function (global) {
  function b(txt) {
    return `<span class="bar">${txt}</span>`;
  }

  function gateSVG(type) {
    const stroke = '#1E293B';
    if (type === 'AND') {
      return `<svg viewBox="0 0 130 60" width="120" height="55">
        <line x1="8" y1="18" x2="36" y2="18" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="8" y1="42" x2="36" y2="42" stroke="${stroke}" stroke-width="2.6"/>
        <path d="M 36 10 L 66 10 A 20 20 0 0 1 66 50 L 36 50 Z" fill="#E0F2FE" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="86" y1="30" x2="120" y2="30" stroke="${stroke}" stroke-width="2.6"/>
      </svg>`;
    }
    if (type === 'OR') {
      return `<svg viewBox="0 0 130 60" width="120" height="55">
        <line x1="8" y1="18" x2="40" y2="18" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="8" y1="42" x2="40" y2="42" stroke="${stroke}" stroke-width="2.6"/>
        <path d="M 34 10 Q 48 30 34 50 L 58 50 Q 80 50 90 30 Q 80 10 58 10 Z" fill="#F3E8FF" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="90" y1="30" x2="120" y2="30" stroke="${stroke}" stroke-width="2.6"/>
      </svg>`;
    }
    if (type === 'NOT') {
      return `<svg viewBox="0 0 130 60" width="120" height="55">
        <line x1="10" y1="30" x2="40" y2="30" stroke="${stroke}" stroke-width="2.6"/>
        <polygon points="40,12 40,48 76,30" fill="#DCFCE7" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="82" cy="30" r="5" fill="#FFF" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="87" y1="30" x2="120" y2="30" stroke="${stroke}" stroke-width="2.6"/>
      </svg>`;
    }
    if (type === 'NAND') {
      return `<svg viewBox="0 0 130 60" width="120" height="55">
        <line x1="8" y1="18" x2="34" y2="18" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="8" y1="42" x2="34" y2="42" stroke="${stroke}" stroke-width="2.6"/>
        <path d="M 34 10 L 62 10 A 20 20 0 0 1 62 50 L 34 50 Z" fill="#FEF3C7" stroke="${stroke}" stroke-width="2.6"/>
        <circle cx="87" cy="30" r="5" fill="#FFF" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="92" y1="30" x2="120" y2="30" stroke="${stroke}" stroke-width="2.6"/>
      </svg>`;
    }
    if (type === 'NOR') {
      return `<svg viewBox="0 0 130 60" width="120" height="55">
        <line x1="8" y1="18" x2="38" y2="18" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="8" y1="42" x2="38" y2="42" stroke="${stroke}" stroke-width="2.6"/>
        <path d="M 32 10 Q 46 30 32 50 L 54 50 Q 74 50 84 30 Q 74 10 54 10 Z" fill="#FFE4E6" stroke="${stroke}" stroke-width="2.6"/>
        <circle cx="89" cy="30" r="5" fill="#FFF" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="94" y1="30" x2="120" y2="30" stroke="${stroke}" stroke-width="2.6"/>
      </svg>`;
    }
    if (type === 'XOR') {
      return `<svg viewBox="0 0 130 60" width="120" height="55">
        <line x1="8" y1="18" x2="32" y2="18" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="8" y1="42" x2="32" y2="42" stroke="${stroke}" stroke-width="2.6"/>
        <path d="M 27 10 Q 41 30 27 50" fill="none" stroke="${stroke}" stroke-width="2.6"/>
        <path d="M 36 10 Q 50 30 36 50 L 60 50 Q 82 50 92 30 Q 82 10 60 10 Z" fill="#E0E7FF" stroke="${stroke}" stroke-width="2.6"/>
        <line x1="92" y1="30" x2="120" y2="30" stroke="${stroke}" stroke-width="2.6"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 130 60" width="120" height="55">
      <line x1="8" y1="18" x2="30" y2="18" stroke="${stroke}" stroke-width="2.6"/>
      <line x1="8" y1="42" x2="30" y2="42" stroke="${stroke}" stroke-width="2.6"/>
      <path d="M 25 10 Q 39 30 25 50" fill="none" stroke="${stroke}" stroke-width="2.6"/>
      <path d="M 34 10 Q 48 30 34 50 L 56 50 Q 76 50 86 30 Q 76 10 56 10 Z" fill="#FCE7F3" stroke="${stroke}" stroke-width="2.6"/>
      <circle cx="91" cy="30" r="5" fill="#FFF" stroke="${stroke}" stroke-width="2.6"/>
      <line x1="96" y1="30" x2="120" y2="30" stroke="${stroke}" stroke-width="2.6"/>
    </svg>`;
  }

  let simA = 0;
  let simB = 1;

  function renderSection(subId) {
    if (subId === 'bool-dasar') {
      return `
      <div class="study-card" style="background:linear-gradient(135deg,#F0F9FF,#FFFFFF);">
        <h3>💡 Pahami Dari Nol: Kenapa <span class="mono">1 + 1 = 1</span> (Bukan 2)?</h3>
        <p>Banyak pemula kaget waktu pertama belajar Aljabar Boolean: kok <span class="mono">1 + 1 = 1</span> dan <span class="mono">A + A = A</span>? Kuncinya: <strong>di Aljabar Boolean, 0 dan 1 BUKAN angka jumlah uang/benda, melainkan KONDISI SAKLAR LISTRIK!</strong></p>
        <div class="content-grid-3" style="margin-bottom:0;">
          <div class="tip-box tip-mint">
            <strong>🔌 1 = ON / Nyala / Benar</strong><br/>
            <strong>🔌 0 = OFF / Mati / Salah</strong><br/>
            Tidak ada angka 2, 3, atau negatif! Hanya ada dua status: ON atau OFF.
          </div>
          <div class="tip-box tip-cyan">
            <strong>➕ Tanda <span class="mono">+</span> = OR (Saklar Paralel)</strong><br/>
            Bayangkan 2 saklar sejajar menuju 1 lampu. Kalau Saklar A <strong>ON (1)</strong> dan Saklar B <strong>ON (1)</strong>, apakah lampunya menyala lebih terang jadi "2"? Tidak, lampunya tetap berstatus <strong>MENYALA (1)</strong>! Makanya <span class="mono">1 + 1 = 1</span>.
          </div>
          <div class="tip-box">
            <strong>✖️ Tanda <span class="mono">·</span> = AND (Saklar Seri)</strong><br/>
            Bayangkan 2 saklar berurutan (seri). Kalau salah satu saja <strong>OFF (0)</strong>, arus putus sehingga lampu mati (<span class="mono">1 · 0 = 0</span>). Harus dua-duanya ON baru menyala (<span class="mono">1 · 1 = 1</span>).
          </div>
        </div>
      </div>

      <div class="content-grid-2">
        <div class="study-card">
          <h3>🏛️ Sejarah &amp; Evolusi ke Komputer Modern (Slide 2 &amp; 60)</h3>
          <ul class="step-list">
            <li><strong>1847 / 1854 — George Boole:</strong> Menemukan Aljabar Boolean (<em>The Laws of Thought</em>) dari kesamaan sifat himpunan &amp; logika proposisi.</li>
            <li><strong>1937 — Claude Shannon:</strong> Membuktikan logika Boolean dapat diterapkan pada <strong>rangkaian saklar listrik</strong>.</li>
            <li><strong>1940-an &rarr; 1950-an:</strong> Tabung vakum (ENIAC) digantikan oleh <strong>Transistor</strong>.</li>
            <li><strong>1960-an &rarr; 1970-an:</strong> Lahir <strong>IC TTL Seri 74xx</strong> (7400, 7408, 7432, 7404) &amp; <strong>CMOS IC</strong> yang lebih hemat daya.</li>
            <li><strong>1971 &rarr; Sekarang:</strong> LSI/VLSI, Mikroprosesor pertama <strong>Intel 4004</strong>, hingga Chip Nano (5nm, 3nm) berisi miliaran gerbang logika!</li>
          </ul>
        </div>

        <div class="study-card">
          <h3>📐 Definisi Formal &amp; Notasi Wajib</h3>
          <p>Aljabar Boolean didefinisikan sebagai struktur aljabar:</p>
          <div class="formula-box">⟨B, +, ·, ′, 0, 1⟩</div>
          <ul>
            <li><strong>B</strong> : himpunan elemen (bernilai 0 dan 1).</li>
            <li><strong>+</strong> : operasi <strong>OR</strong> (penjumlahan / <em>sum</em>) — butuh 2 operand (biner).</li>
            <li><strong>·</strong> : operasi <strong>AND</strong> (perkalian / <em>product</em>) — butuh 2 operand (biner). Titiknya boleh tidak ditulis: <span class="mono">x · y = xy</span>.</li>
            <li><strong>′ atau ${b('x')}</strong> : operasi <strong>komplemen / NOT</strong> — butuh 1 operand (uner).</li>
          </ul>
          <div class="tip-box">
            <strong>📝 Catatan Notasi UAS:</strong> <span class="mono">A′ = ${b('A')}</span> artinya persis sama (NOT A). Contoh: jika <span class="mono">A = 0</span> maka <span class="mono">A′ = 1</span>; jika <span class="mono">A = 1</span> maka <span class="mono">A′ = 0</span>.
          </div>
        </div>
      </div>

      <div class="study-card">
        <h3>⚖️ 5 Aksioma Dasar &amp; Prinsip Dualitas (Slide 5)</h3>
        <p><strong>Cara Mencari Dual:</strong> Tukar setiap tanda <span class="mono">+</span> menjadi <span class="mono">·</span> (dan sebaliknya), serta tukar <span class="mono">0</span> menjadi <span class="mono">1</span> (dan sebaliknya)!</p>
        <div class="table-wrap">
          <table class="nice-table">
            <thead>
              <tr><th>No</th><th>Nama Aksioma</th><th>Bentuk (i)</th><th>Bentuk (ii) — Dualnya</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Identitas</strong></td><td class="mono">a + 0 = a</td><td class="mono">a · 1 = a</td></tr>
              <tr><td>2</td><td><strong>Komutatif</strong></td><td class="mono">a + b = b + a</td><td class="mono">a · b = b · a</td></tr>
              <tr><td>3</td><td><strong>Komplemen</strong></td><td class="mono">a + a′ = 1</td><td class="mono">a · a′ = 0</td></tr>
              <tr><td>4</td><td><strong>Distributif</strong></td><td class="mono">a · (b + c) = ab + ac</td><td class="mono">a + (b · c) = (a + b) · (a + c)</td></tr>
              <tr><td>5</td><td><strong>Asosiatif</strong></td><td class="mono">a + (b + c) = (a + b) + c</td><td class="mono">a · (b · c) = (a · b) · c</td></tr>
            </tbody>
          </table>
        </div>
        <div class="tip-box tip-rose">
          <strong>⚠️ Jebakan Aljabar Biasa!</strong> Pada aljabar angka biasa tidak ada <span class="mono">a + bc = (a+b)(a+c)</span>, tapi di Aljabar Boolean hukum <strong>Distributif (ii)</strong> ini BENAR! Contoh bukti: jika <span class="mono">a=1</span>, ruas kiri <span class="mono">1+bc=1</span>, ruas kanan <span class="mono">(1+b)(1+c)=1·1=1</span>.
        </div>
      </div>

      <div class="study-card">
        <h3>🔢 Kaidah 3 Operasi Utama &amp; Pengertian Literal (Slide 6 &amp; 11)</h3>
        <div class="content-grid-3">
          <div>
            <h4>AND (<span class="mono">a · b</span>) — Semua 1 baru 1</h4>
            <table class="nice-table tt-table">
              <thead><tr><th>a</th><th>b</th><th>a · b</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>0</td></tr>
                <tr><td>1</td><td>0</td><td>0</td></tr>
                <tr class="row-highlight"><td>1</td><td>1</td><td>1</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h4>OR (<span class="mono">a + b</span>) — Ada 1 jadi 1</h4>
            <table class="nice-table tt-table">
              <thead><tr><th>a</th><th>b</th><th>a + b</th></tr></thead>
              <tbody>
                <tr class="row-zero"><td>0</td><td>0</td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>1</td></tr>
                <tr><td>1</td><td>0</td><td>1</td></tr>
                <tr><td>1</td><td>1</td><td>1</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h4>NOT (<span class="mono">a′</span>) &amp; Literal</h4>
            <table class="nice-table tt-table">
              <thead><tr><th>a</th><th>a′</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>1</td></tr>
                <tr><td>1</td><td>0</td></tr>
              </tbody>
            </table>
            <p class="muted-text" style="margin-top:8px;"><strong>Literal:</strong> setiap variabel (baik asli maupun aksennya) di dalam ekspresi. Contoh: <span class="mono">F(x,y,z) = xyz′</span> punya <strong>3 literal</strong>: <span class="mono">x</span>, <span class="mono">y</span>, <span class="mono">z′</span>. Jika <span class="mono">x=1, y=1, z=0</span> maka <span class="mono">F(1,1,0) = 1·1·0′ = 1</span>.</p>
          </div>
        </div>
      </div>`;
    }

    if (subId === 'bool-hukum') {
      return `
      <div class="study-card" style="background:linear-gradient(135deg,#EEF2FF,#FFFFFF);">
        <h3>🧭 Resep 5 Jurus Menyederhanakan Aljabar Boolean (Anti-Bingung!)</h3>
        <p>Kalau ketemu soal panjang seperti minterms di UAS, ikuti urutan resep ini supaya tidak bingung mulai dari mana:</p>
        <ol class="step-list">
          <li><strong>Jurus 1 — Pecah kurung beraksen pakai De Morgan:</strong> Kalau ada <span class="mono">(AB)′</span> ubah jadi <span class="mono">A′ + B′</span>; kalau ada <span class="mono">(A+B)′</span> ubah jadi <span class="mono">A′B′</span>.</li>
          <li><strong>Jurus 2 — Faktorkan huruf kembar (Distributif balik):</strong> Lihat dua suku yang hurufnya mirip (cuma beda 1 aksen), misal <span class="mono">AB + AB′ = A(B + B′)</span>!</li>
          <li><strong>Jurus 3 — Coret pasangan sakti:</strong> Setiap ketemu <span class="mono">(X + X′)</span> ganti langsung jadi <strong>1</strong>! Setiap ketemu <span class="mono">X · X′</span> ganti jadi <strong>0</strong>!</li>
          <li><strong>Jurus 4 — Pakai Penyerapan &amp; Idempoten:</strong> Kalau ada suku yang sama persis (<span class="mono">A + A = A</span>), buang duplikatnya. Boleh juga <em>menduplikat</em> suku untuk membantu pengelompokan lain!</li>
          <li><strong>Jurus 5 — Jurus Pamungkas 11a &amp; 11b:</strong> Begitu bentuknya tinggal <span class="mono">A + A′B</span>, langsung coret <span class="mono">A′</span>-nya menjadi <span class="mono">A + B</span>!</li>
        </ol>
      </div>

      <div class="study-card">
        <h3>📜 11 Hukum Aljabar Boolean + Peraturan Tambahan (Slide 8 &amp; 9)</h3>
        <div class="laws-grid">
          <div class="law-card">
            <div class="law-title">1. Hukum Identitas</div>
            <div class="law-eq">A + 0 = A</div>
            <div class="law-eq">A · 1 = A</div>
          </div>
          <div class="law-card">
            <div class="law-title">2. Hukum Idempoten</div>
            <div class="law-eq">A + A = A</div>
            <div class="law-eq">A · A = A</div>
            <small class="muted-text">Tidak ada koefisien 2A atau A²!</small>
          </div>
          <div class="law-card">
            <div class="law-title">3. Hukum Komplemen</div>
            <div class="law-eq">A + ${b('A')} = 1</div>
            <div class="law-eq">A · ${b('A')} = 0</div>
          </div>
          <div class="law-card">
            <div class="law-title">4. Hukum Dominansi</div>
            <div class="law-eq">A · 0 = 0</div>
            <div class="law-eq">A + 1 = 1</div>
          </div>
          <div class="law-card">
            <div class="law-title">5. Hukum Involusi (Negasi Ganda)</div>
            <div class="law-eq">(A′)′ = A &nbsp;|&nbsp; ${b(b('A'))} = A</div>
          </div>
          <div class="law-card">
            <div class="law-title">6. Hukum Penyerapan (Absorpsi)</div>
            <div class="law-eq">A + AB = A</div>
            <div class="law-eq">A(A + B) = A</div>
            <small class="muted-text">Bukti: A + AB = A(1 + B) = A·1 = A</small>
          </div>
          <div class="law-card">
            <div class="law-title">7. Hukum Komutatif</div>
            <div class="law-eq">A + B = B + A</div>
            <div class="law-eq">AB = BA</div>
          </div>
          <div class="law-card">
            <div class="law-title">8. Hukum Asosiatif</div>
            <div class="law-eq">A + (B + C) = (A + B) + C</div>
            <div class="law-eq">A(BC) = (AB)C</div>
          </div>
          <div class="law-card">
            <div class="law-title">9. Hukum Distributif</div>
            <div class="law-eq">A(B + C) = AB + AC</div>
            <div class="law-eq">A + BC = (A + B)(A + C)</div>
            <div class="law-eq" style="font-size:0.78rem;">(A+B)(C+D) = AC+AD+BC+BD</div>
          </div>
          <div class="law-card law-vip">
            <div class="law-title">⭐ 10. Hukum De Morgan</div>
            <div class="law-eq">(A + B)′ = A′ · B′</div>
            <div class="law-eq">(AB)′ = A′ + B′</div>
            <small>Trik ingat: <strong>"Pecah garisnya, balik tandanya!"</strong></small>
          </div>
          <div class="law-card">
            <div class="law-title">11. Hukum 0 / 1</div>
            <div class="law-eq">0′ = 1 &nbsp;|&nbsp; 1′ = 0</div>
          </div>
          <div class="law-card law-vip">
            <div class="law-title">🔥 Peraturan 11a &amp; 11b (Slide 9)</div>
            <div class="law-eq">11a: A + ${b('A')}B = A + B</div>
            <div class="law-eq">11b: ${b('A')} + AB = ${b('A')} + B</div>
            <div class="law-eq">Dual: A(${b('A')} + B) = AB</div>
            <small>Super wajib hafal buat soal penyederhanaan minterm UAS!</small>
          </div>
        </div>

        <div class="study-card" style="background:#f8fafc; margin-bottom:0;">
          <h4>🧪 Pembuktian Peraturan 11a &amp; Dualnya (Contoh 2, Slide 10)</h4>
          <div class="content-grid-2" style="margin-bottom:0;">
            <div>
              <strong>(i) Buktikan: <span class="mono">a + a′b = a + b</span></strong>
              <div class="formula-box">
                a + a′b = (a + ab) + a′b &nbsp;&nbsp;(Penyerapan: a = a + ab)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a + (ab + a′b) &nbsp;(Asosiatif)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a + (a + a′)b &nbsp;&nbsp;(Distributif)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a + 1 · b &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Komplemen: a+a′=1)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= a + b &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Identitas)
              </div>
            </div>
            <div>
              <strong>(ii) Buktikan: <span class="mono">a(a′ + b) = ab</span></strong>
              <div class="formula-box">
                a(a′ + b) = aa′ + ab &nbsp;&nbsp;&nbsp;(Distributif)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 0 + ab &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Komplemen: aa′=0)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= ab &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Identitas)
              </div>
            </div>
          </div>
        </div>
      </div>`;
    }

    if (subId === 'bool-kanonik') {
      return `
      <div class="study-card">
        <h3>🧩 Bentuk Kanonik: SOP (Minterm) vs POS (Maxterm)</h3>
        <p><strong>Apa bedanya ekspresi biasa dan bentuk kanonik?</strong> Dalam bentuk kanonik, <strong>setiap suku wajib berisi SEMUA variabel</strong> (lengkap, boleh biasa atau aksen). Misalnya jika variabelnya <span class="mono">x, y, z</span> (3 variabel):</p>
        <div class="tip-box">
          • <span class="mono">x′y</span> &rarr; <strong>BUKAN minterm</strong> (huruf <span class="mono">z</span> hilang/tidak lengkap!).<br/>
          • <span class="mono">xy′z</span> &rarr; <strong>Minterm</strong> (lengkap ada x, y, z dalam bentuk hasil kali).<br/>
          • <span class="mono">(x + z)</span> &rarr; <strong>BUKAN maxterm</strong> (huruf <span class="mono">y</span> tidak ada!).<br/>
          • <span class="mono">(xy′ + y′ + z)</span> &rarr; <strong>BUKAN maxterm</strong> (di dalam kurung ada perkalian <span class="mono">xy′</span>!).
        </div>

        <div class="content-grid-2">
          <div class="tip-box tip-mint">
            <h4>1. SOP (Sum-of-Product) — Pakai Minterm (<span class="mono">m<sub>j</sub></span>)</h4>
            <ul>
              <li>Bentuk: <strong>Penjumlahan (+) dari hasil kali (·)</strong>. Contoh: <span class="mono">x′y′z + xy′z′ + xyz</span>.</li>
              <li>Diambil dari baris tabel kebenaran yang outputnya <strong>1</strong>.</li>
              <li>Aturan Minterm: nilai <strong>0 &rarr; komplemen (<span class="mono">x′</span>)</strong>, nilai <strong>1 &rarr; biasa (<span class="mono">x</span>)</strong>.</li>
              <li>Kenapa? Karena kalau kita masukkan input baris itu, hasil kali suku minterm-nya bernilai <span class="mono">1 · 1 · 1 = 1</span>!</li>
              <li>Lambang ringkas: <span class="mono">F(x,y,z) = &Sigma;m(1, 4, 7)</span>.</li>
            </ul>
          </div>
          <div class="tip-box tip-rose">
            <h4>2. POS (Product-of-Sum) — Pakai Maxterm (<span class="mono">M<sub>j</sub></span>)</h4>
            <ul>
              <li>Bentuk: <strong>Perkalian (·) dari hasil jumlah (+)</strong>. Contoh: <span class="mono">(x+y+z)(x+y′+z)...</span>.</li>
              <li>Diambil dari baris tabel kebenaran yang outputnya <strong>0</strong>.</li>
              <li>Aturan Maxterm (kebalikannya!): nilai <strong>0 &rarr; biasa (<span class="mono">x</span>)</strong>, nilai <strong>1 &rarr; komplemen (<span class="mono">x′</span>)</strong>.</li>
              <li>Kenapa? Karena kalau kita masukkan input baris itu, hasil jumlah maxterm-nya jadi <span class="mono">0 + 0 + 0 = 0</span>!</li>
              <li>Lambang ringkas: <span class="mono">F(x,y,z) = &Pi;M(0, 2, 3, 5, 6)</span>.</li>
            </ul>
          </div>
        </div>

        <h4>📋 Tabel Lengkap Minterm &amp; Maxterm (2 Peubah &amp; 3 Peubah — Slide 19 &amp; 20)</h4>
        <div class="content-grid-2">
          <div class="table-wrap">
            <table class="nice-table tt-table">
              <thead>
                <tr><th>x</th><th>y</th><th>Minterm</th><th>Lambang</th><th>Maxterm</th><th>Lambang</th></tr>
              </thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>x′y′</td><td>m<sub>0</sub></td><td>x + y</td><td>M<sub>0</sub></td></tr>
                <tr><td>0</td><td>1</td><td>x′y</td><td>m<sub>1</sub></td><td>x + y′</td><td>M<sub>1</sub></td></tr>
                <tr><td>1</td><td>0</td><td>xy′</td><td>m<sub>2</sub></td><td>x′ + y</td><td>M<sub>2</sub></td></tr>
                <tr><td>1</td><td>1</td><td>xy</td><td>m<sub>3</sub></td><td>x′ + y′</td><td>M<sub>3</sub></td></tr>
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <table class="nice-table tt-table">
              <thead>
                <tr><th>x</th><th>y</th><th>z</th><th>Minterm</th><th>Lambang</th><th>Maxterm</th><th>Lambang</th></tr>
              </thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td>x′y′z′</td><td>m<sub>0</sub></td><td>x + y + z</td><td>M<sub>0</sub></td></tr>
                <tr><td>0</td><td>0</td><td>1</td><td>x′y′z</td><td>m<sub>1</sub></td><td>x + y + z′</td><td>M<sub>1</sub></td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td>x′yz′</td><td>m<sub>2</sub></td><td>x + y′ + z</td><td>M<sub>2</sub></td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td>x′yz</td><td>m<sub>3</sub></td><td>x + y′ + z′</td><td>M<sub>3</sub></td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>xy′z′</td><td>m<sub>4</sub></td><td>x′ + y + z</td><td>M<sub>4</sub></td></tr>
                <tr><td>1</td><td>0</td><td>1</td><td>xy′z</td><td>m<sub>5</sub></td><td>x′ + y + z′</td><td>M<sub>5</sub></td></tr>
                <tr><td>1</td><td>1</td><td>0</td><td>xyz′</td><td>m<sub>6</sub></td><td>x′ + y′ + z</td><td>M<sub>6</sub></td></tr>
                <tr><td>1</td><td>1</td><td>1</td><td>xyz</td><td>m<sub>7</sub></td><td>x′ + y′ + z′</td><td>M<sub>7</sub></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="tip-box tip-cyan">
          <strong>🔄 Trik Konversi Cepat SOP &harr; POS (Slide 32):</strong><br/>
          Karena <span class="mono">m<sub>j</sub>′ = M<sub>j</sub></span>, indeks POS selalu merupakan <strong>sisa angka</strong> yang tidak ada di SOP!<br/>
          Contoh: untuk 3 variabel (indeks <span class="mono">0..7</span>), jika <span class="mono">F(x,y,z) = &Sigma;(1, 4, 5, 6, 7)</span>, maka bentuk POS-nya langsung <span class="mono">&Pi;(0, 2, 3)</span>!
        </div>
      </div>`;
    }

    if (subId === 'bool-gerbang') {
      const gates = [
        { name: 'AND', ic: '7408', eq: 'X = A · B', val: simA & simB, desc: 'Output 1 hanya jika SEMUA input = 1 (seperti perkalian).' },
        { name: 'OR', ic: '7432', eq: 'X = A + B', val: simA | simB, desc: 'Output 1 jika MINIMAL SATU input = 1.' },
        { name: 'NOT', ic: '7404', eq: 'X = Ā (pakai A)', val: simA ? 0 : 1, desc: 'Inverter: membalik sinyal 0 ↔ 1.' },
        { name: 'NAND', ic: '7400', eq: 'X = (A·B)′', val: (simA & simB) ? 0 : 1, desc: 'NOT-AND: output 0 hanya jika semua input 1.' },
        { name: 'NOR', ic: '7402', eq: 'X = (A+B)′', val: (simA | simB) ? 0 : 1, desc: 'NOT-OR: output 1 hanya jika semua input 0.' },
        { name: 'Ex-OR (XOR)', ic: '7486', eq: 'X = A ⊕ B', val: simA ^ simB, desc: 'Exclusive OR: output 1 jika kedua input BERBEDA (0,1 atau 1,0).' },
        { name: 'Ex-NOR (XNOR)', ic: '74266', eq: 'X = (A ⊕ B)′', val: (simA ^ simB) ? 0 : 1, desc: 'Exclusive NOR: output 1 jika kedua input SAMA (0,0 atau 1,1).' }
      ];

      return `
      <div class="study-card">
        <h3>⚡ Simulator 7 Gerbang Logika (3 Dasar + 4 Pengembangan)</h3>
        <p>Klik tombol input <strong>A</strong> dan <strong>B</strong> di bawah untuk melihat keluaran seluruh gerbang logika beserta tipe <strong>IC TTL Seri 74xx</strong> dari Slide 34–35!</p>
        <div class="gate-sim-box">
          <div class="switch-row">
            <strong>Input Saklar:</strong>
            <button id="sim-toggle-a" class="bit-toggle ${simA ? 'is-on' : ''}" type="button">A = ${simA}</button>
            <button id="sim-toggle-b" class="bit-toggle ${simB ? 'is-on' : ''}" type="button">B = ${simB}</button>
            <span class="muted-text">Klik untuk mengubah 0 &harr; 1 secara langsung!</span>
          </div>
          <div class="gate-grid">
            ${gates
              .map(
                (g) => `
              <div class="gate-card" style="border-color:${g.val ? '#10b981' : '#cbd5e1'}; background:${g.val ? '#f0fdf4' : '#fff'};">
                <div class="gate-top">
                  <strong>${g.name}</strong>
                  <span class="ic-tag">IC ${g.ic}</span>
                </div>
                <div style="text-align:center; margin:6px 0;">${gateSVG(g.name.split(' ')[0].replace('Ex-OR', 'XOR').replace('Ex-NOR', 'XNOR'))}</div>
                <div class="mono" style="font-size:0.86rem; font-weight:700;">${g.eq} &rArr; <span style="padding:2px 8px; border-radius:6px; background:${g.val ? '#10b981' : '#e2e8f0'}; color:${g.val ? '#fff' : '#1e293b'};">OUT = ${g.val}</span></div>
                <small class="muted-text" style="margin-top:6px;">${g.desc}</small>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="tip-box tip-cyan">
          <strong>🔁 Ekuivalensi De Morgan pada Gerbang (Slide 40):</strong><br/>
          • Gerbang <strong>NOR</strong> (<span class="mono">(x+y)′</span>) ekivalen dengan gerbang <strong>OR + NOT</strong>, dan juga ekivalen dengan gerbang <strong>AND yang kedua inputnya di-NOT-kan</strong> (<span class="mono">x′y′</span>).<br/>
          • Gerbang <strong>NAND</strong> (<span class="mono">(xy)′</span>) ekivalen dengan gerbang <strong>AND + NOT</strong>, dan juga ekivalen dengan gerbang <strong>OR yang kedua inputnya di-NOT-kan</strong> (<span class="mono">x′ + y′</span>).
        </div>
      </div>`;
    }

    // bool-latihan (Expanded with 8 detailed worked examples + circuit tracing!)
    return `
    <div class="study-card">
      <h3>📝 Pembahasan Lengkap Seluruh Soal &amp; Latihan PDF 1 (8 Contoh)</h3>
      <p>Semua contoh soal dari slide Bu Estu (Kuis 2022, Latihan 2015, Kuis 2021, Penyederhanaan, Penelusuran Rangkaian, hingga Soal Cerita Lampu Jalan) dibahas pelan-pelan langkah demi langkah. Klik kartu mana saja!</p>

      <div class="example-card">
        <button class="example-head" type="button">
          <span>1. Latihan (Kuis 2022) — Komplemen Fungsi <span class="mono">F(x,y,z) = x′y(x + z + yz′)</span></span>
          <span>▼</span>
        </button>
        <div class="example-body">
          <p><strong>Langkah Penyelesaian (Hukum De Morgan &amp; Distributif):</strong></p>
          <div class="formula-box">
            F′(x,y,z) = (x′y(x + z + yz′))′<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= (x′y)′ + (x + z + yz′)′ &nbsp;&nbsp;&nbsp;(De Morgan: perkalian → penjumlahan)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= (x + y′) + x′z′(yz′)′ &nbsp;&nbsp;&nbsp;&nbsp;(De Morgan: (x′)′=x, penjumlahan → perkalian)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= x + y′ + x′z′(y′ + z) &nbsp;&nbsp;&nbsp;&nbsp;(De Morgan)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= x + y′ + x′y′z′ + x′z′z &nbsp;&nbsp;(Distributif)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= x + y′ + x′y′z′ + 0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Hukum komplemen: z′z = 0)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= x + y′ + x′y′z′ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(dan diserap oleh y′ menjadi <strong>x + y′</strong>!)
          </div>
          <div class="tip-box tip-rose">
            <strong>🔍 Catatan Teliti Slide 12:</strong> Di baris terakhir slide asli tertulis <span class="mono">x + y′ + x′yz′</span> (ada salah ketik aksen hilang pada <span class="mono">y′</span>). Yang tepat dari baris sebelumnya adalah <span class="mono">x + y′ + x′y′z′</span>, yang jika disederhanakan lagi memakai penyerapan <span class="mono">y′ + x′y′z′ = y′(1 + x′z′) = y′</span> menghasilkan bentuk terpendek <strong><span class="mono">x + y′</span></strong>!
          </div>
        </div>
      </div>

      <div class="example-card">
        <button class="example-head" type="button">
          <span>2. Latihan (2015) — Nyatakan <span class="mono">F(x,y,z) = x′(x + y′ + z′)</span> hanya dengan + dan ′</span>
          <span>▼</span>
        </button>
        <div class="example-body">
          <div class="formula-box">
            F(x,y,z) = x′(x + y′ + z′)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= x′x + x′y′ + x′z′ &nbsp;&nbsp;(Distributif)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 0 + x′y′ + x′z′ &nbsp;&nbsp;&nbsp;(x′x = 0)<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= x′y′ + x′z′<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <strong>(x + y)′ + (x + z)′</strong> &nbsp;(De Morgan balik: x′y′ = (x+y)′)
          </div>
          <p>Sekarang tidak ada lagi perkalian AND; hanya ada operator <span class="mono">+</span> dan <span class="mono">′</span> saja!</p>
        </div>
      </div>

      <div class="example-card">
        <button class="example-head" type="button">
          <span>3. Aplikasi Penyederhanaan (Slide 27–28: Contoh 1, 2, 3)</span>
          <span>▼</span>
        </button>
        <div class="example-body">
          <ul>
            <li><strong>Contoh 1:</strong> <span class="mono">A · (AB + C) = A·A·B + AC = AB + AC = <strong>A(B + C)</strong></span> (Idempoten <span class="mono">A·A=A</span> lalu faktorkan <span class="mono">A</span>)</li>
            <li><strong>Contoh 2:</strong> <span class="mono">A′B + AB + A′B′ = (A′ + A)B + A′B′ = 1·B + A′B′ = B + A′B′ = <strong>B + A′</strong></span> (Hukum 11a!)</li>
            <li><strong>Contoh 3:</strong> <span class="mono">A + AB′ + A′B = (A + AB′) + A′B = A + A′B = <strong>A + B</strong></span> (Penyerapan <span class="mono">A+AB′=A</span> lalu Hukum 11a!)</li>
          </ul>
        </div>
      </div>

      <div class="example-card">
        <button class="example-head" type="button">
          <span>4. Mengubah ke Bentuk Kanonik SOP &amp; POS (Contoh 6, Contoh 7, &amp; Kuis 2021)</span>
          <span>▼</span>
        </button>
        <div class="example-body">
          <p><strong>a) Contoh 6: <span class="mono">F(x,y,z) = x + y′z</span></strong></p>
          <ul>
            <li><strong>Ke SOP:</strong> Kalikan suku yang kurang literal dengan <span class="mono">(v + v′)</span> (nilai 1):<br/>
            <span class="mono">x = x(y+y′)(z+z′) = xyz + xyz′ + xy′z + xy′z′</span><br/>
            <span class="mono">y′z = y′z(x+x′) = xy′z + x′y′z</span><br/>
            Gabungkan (hapus duplikat <span class="mono">xy′z</span>): <span class="mono">x′y′z + xy′z′ + xy′z + xyz′ + xyz = <strong>&Sigma;(1, 4, 5, 6, 7)</strong></span>.</li>
            <li><strong>Ke POS:</strong> Distributifkan <span class="mono">x + y′z = (x+y′)(x+z)</span>, lalu tambah <span class="mono">vv′</span> (nilai 0):<br/>
            <span class="mono">x+y′+zz′ = (x+y′+z)(x+y′+z′)</span> dan <span class="mono">x+z+yy′ = (x+y+z)(x+y′+z)</span><br/>
            Hasil POS: <span class="mono">(x+y+z)(x+y′+z)(x+y′+z′) = <strong>&Pi;(0, 2, 3)</strong></span>.</li>
          </ul>
          <p><strong>b) Contoh 7 (Slide 29): <span class="mono">F(x,y,z) = xy + x′z</span> ke Kanonik POS</strong></p>
          <p><span class="mono">xy + x′z = (xy + x′)(xy + z) = (x+x′)(y+x′)(x+z)(y+z) = (x′+y)(x+z)(y+z)</span> &rarr; lengkapi tiap kurung &rarr; <span class="mono"><strong>&Pi;(0, 2, 4, 5)</strong></span>.</p>
          <p><strong>c) Latihan Kuis 2021 (Slide 30–31): <span class="mono">F(x,y,z) = x′y + y′z</span></strong></p>
          <ul>
            <li>SOP: <span class="mono">x′y(z+z′) + y′z(x+x′) = x′yz + x′yz′ + xy′z + x′y′z = <strong>&Sigma;(1, 2, 3, 5)</strong></span>.</li>
            <li>POS (pakai De Morgan / komplemen indeks dari 0..7): <span class="mono"><strong>&Pi;(0, 4, 6, 7)</strong> = (x+y+z)(x′+y+z)(x′+y′+z)(x′+y′+z′)</span>.</li>
          </ul>
        </div>
      </div>

      <div class="example-card">
        <button class="example-head" type="button">
          <span>5. Menelusuri Keluaran Rangkaian Logika (Latihan Slide 42–43 &amp; Slide 36)</span>
          <span>▼</span>
        </button>
        <div class="example-body">
          <div class="content-grid-2">
            <div>
              <strong>Soal (a) Slide 42–43:</strong>
              <div class="svg-diagram-box" style="margin:8px 0;">
                <svg viewBox="0 0 300 115" width="290" height="110">
                  <text x="8" y="24" font-size="12" font-weight="700">x</text>
                  <text x="8" y="42" font-size="12" font-weight="700">y</text>
                  <line x1="22" y1="20" x2="55" y2="20" stroke="#1E293B" stroke-width="2"/>
                  <line x1="22" y1="38" x2="55" y2="38" stroke="#1E293B" stroke-width="2"/>
                  <path d="M 52 10 Q 64 29 52 48 L 76 48 Q 96 48 104 29 Q 96 10 76 10 Z" fill="#F3E8FF" stroke="#1E293B" stroke-width="2"/>
                  <text x="115" y="22" font-size="11" font-weight="700" fill="#6D28D9">x+y</text>
                  <line x1="104" y1="29" x2="170" y2="44" stroke="#1E293B" stroke-width="2"/>

                  <text x="8" y="90" font-size="12" font-weight="700">y</text>
                  <line x1="22" y1="86" x2="62" y2="86" stroke="#1E293B" stroke-width="2"/>
                  <polygon points="62,74 62,98 86,86" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>
                  <circle cx="90" cy="86" r="3.8" fill="#FFF" stroke="#1E293B" stroke-width="2"/>
                  <text x="112" y="80" font-size="11" font-weight="700" fill="#047857">y′</text>
                  <line x1="94" y1="86" x2="170" y2="66" stroke="#1E293B" stroke-width="2"/>

                  <path d="M 170 36 L 195 36 A 19 19 0 0 1 195 74 L 170 74 Z" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>
                  <line x1="214" y1="55" x2="290" y2="55" stroke="#1E293B" stroke-width="2"/>
                  <text x="255" y="45" text-anchor="middle" font-size="12" font-weight="800">(x+y)y′</text>
                </svg>
              </div>
              <p><strong>Cara baca:</strong> Gerbang atas OR menghasilkan <span class="mono">x+y</span>, gerbang bawah NOT menghasilkan <span class="mono">y′</span>, lalu digabung AND &rArr; <strong><span class="mono">(x + y)y′</span></strong> (jika disederhanakan: <span class="mono">xy′ + yy′ = xy′</span>!).</p>
            </div>
            <div>
              <strong>Soal (b) Slide 42–43:</strong>
              <p>Input <span class="mono">x, y</span> masuk AND lalu NOT &rArr; <span class="mono">(xy)′</span>. Input <span class="mono">z</span> masuk NOT (<span class="mono">z′</span>) lalu OR dengan <span class="mono">x</span> &rArr; <span class="mono">z′ + x</span>. Keduanya masuk OR terakhir &rArr; <strong><span class="mono">(xy)′ + (z′ + x)</span></strong>.</p>
              <hr style="border:none; border-top:1px dashed #cbd5e1; margin:10px 0;"/>
              <strong>Contoh Rangkaian Slide 36 (Node 1–6):</strong>
              <p style="margin:4px 0;"><span class="mono">1 = Ā</span>, <span class="mono">2 = ĀB</span>, <span class="mono">3 = A+B</span>, <span class="mono">4 = (ĀB)+(A+B)</span>, <span class="mono">5 = (A+B)·C</span>, <span class="mono">6 = ((ĀB)+(A+B)) · ((A+B)·C)</span>.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="example-card">
        <button class="example-head" type="button">
          <span>6. Contoh 8 &amp; 9 (Slide 38–39) — Menggambar Rangkaian dari Fungsi</span>
          <span>▼</span>
        </button>
        <div class="example-body">
          <ul>
            <li><strong>Contoh 8: <span class="mono">F(x, y) = xy + x′y</span></strong><br/>
            Dapat digambar dengan 2 gerbang AND (untuk <span class="mono">xy</span> dan <span class="mono">x′y</span>), 1 gerbang NOT (untuk <span class="mono">x′</span>), lalu digabung 1 gerbang OR. <em>(Bonus tip: kalau disederhanakan dulu: <span class="mono">y(x + x′) = y</span> — cukup 1 kabel langsung!)</em></li>
            <li><strong>Contoh 9: <span class="mono">F(w, x, y, z) = wz + x′yz + xyz′</span></strong><br/>
            Buat 4 jalur garis vertikal untuk <span class="mono">w, x, y, z</span>. Suku 1 (<span class="mono">wz</span>) masuk AND ke-1; suku 2 (<span class="mono">x′yz</span>) beri NOT pada <span class="mono">x</span> lalu masuk AND ke-2; suku 3 (<span class="mono">xyz′</span>) beri NOT pada <span class="mono">z</span> lalu masuk AND ke-3. Ketiga output AND digabung ke 1 gerbang OR!</li>
          </ul>
        </div>
      </div>

      <div class="example-card">
        <button class="example-head" type="button">
          <span>7. Soal Cerita Rangkaian: Sistem Penerangan Jalan (Slide 44–45)</span>
          <span>▼</span>
        </button>
        <div class="example-body">
          <p><strong>Soal:</strong> Lampu menyala jika: (1) <span class="mono">switch (x)</span> dinyalakan (<span class="mono">x=1</span>), ATAU (2) switch mati (<span class="mono">x=0</span>), namun <span class="mono">timer (y)</span> malam (<span class="mono">y=1</span>) DAN <span class="mono">sensor cahaya (z)</span> sedikit cahaya (<span class="mono">z=0</span>).</p>
          <p><strong>Fungsi Awal &amp; Penyederhanaan:</strong> <span class="mono">f(x,y,z) = x + x′yz′ = <strong>x + yz′</strong></span> (pakai Hukum 11a!).<br/>
          <strong>Rangkaian Logika:</strong> <span class="mono">z</span> masuk ke <strong>NOT</strong> (<span class="mono">z′</span>), digabung dengan <span class="mono">y</span> di <strong>AND</strong> (<span class="mono">yz′</span>), lalu digabung dengan <span class="mono">x</span> di <strong>OR</strong> menuju lampu!</p>
        </div>
      </div>
    </div>`;
  }

  function attachListeners(container, refreshFn) {
    const btnA = container.querySelector('#sim-toggle-a');
    const btnB = container.querySelector('#sim-toggle-b');
    if (btnA) {
      btnA.addEventListener('click', () => {
        simA = simA ? 0 : 1;
        refreshFn();
      });
    }
    if (btnB) {
      btnB.addEventListener('click', () => {
        simB = simB ? 0 : 1;
        refreshFn();
      });
    }
    container.querySelectorAll('.example-head').forEach((btn) => {
      btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        const hidden = body.style.display === 'none';
        body.style.display = hidden ? 'block' : 'none';
      });
    });
  }

  global.MatdisBoolean = {
    renderSection,
    attachListeners
  };
})(window);
