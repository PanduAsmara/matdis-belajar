/**
 * Matdis Studio — Modul 4: Konversi Bilangan (Tanpa Kalkulator) & Tree (Bonus Kisi-Kisi UAS)
 */
(function (global) {
  const HEX_DIGITS = '0123456789ABCDEF';

  let convState = {
    input: '173',
    fromBase: 10,
    toBase: 16
  };

  let drillState = null;
  let treeOrderMode = 'pre';
  let treeStepIdx = -1;
  let treeTimer = null;

  const TREE_ORDERS = {
    pre: {
      name: 'Preorder (Root → Kiri → Kanan)',
      rule: 'Kunjungi Akar dulu, lalu subpohon kiri, lalu subpohon kanan.',
      seq: ['A', 'B', 'D', 'E', 'C', 'F', 'G']
    },
    in: {
      name: 'Inorder (Kiri → Root → Kanan)',
      rule: 'Kunjungi subpohon kiri dulu, lalu Akar, lalu subpohon kanan.',
      seq: ['D', 'B', 'E', 'A', 'F', 'C', 'G']
    },
    post: {
      name: 'Postorder (Kiri → Kanan → Root)',
      rule: 'Kunjungi subpohon kiri, lalu subpohon kanan, baru Akar terakhir.',
      seq: ['D', 'E', 'B', 'F', 'G', 'C', 'A']
    }
  };

  function validateBaseString(str, base) {
    const clean = str.trim().toUpperCase();
    if (!clean) return { ok: false, msg: 'Masukkan angka terlebih dahulu.' };
    const patterns = {
      2: /^[01]+$/,
      8: /^[0-7]+$/,
      10: /^[0-9]+$/,
      16: /^[0-9A-F]+$/
    };
    if (!patterns[base].test(clean)) {
      return { ok: false, msg: `Karakter tidak valid untuk Basis ${base}!` };
    }
    const dec = parseInt(clean, base);
    if (!Number.isSafeInteger(dec) || dec > 1000000) {
      return { ok: false, msg: 'Gunakan bilangan bulat positif sampai 1.000.000.' };
    }
    return { ok: true, clean, dec };
  }

  function divisionSteps(dec, targetBase) {
    if (dec === 0) return [{ n: 0, base: targetBase, q: 0, r: 0, rChar: '0' }];
    const steps = [];
    let cur = dec;
    while (cur > 0) {
      const q = Math.floor(cur / targetBase);
      const r = cur % targetBase;
      steps.push({ n: cur, base: targetBase, q, r, rChar: HEX_DIGITS[r] });
      cur = q;
    }
    return steps;
  }

  function toDecimalExpansion(cleanStr, base) {
    const digits = cleanStr.split('');
    const len = digits.length;
    const terms = digits.map((ch, idx) => {
      const power = len - 1 - idx;
      const val = parseInt(ch, base);
      return `${val}×${base}<sup>${power}</sup>`;
    });
    const values = digits.map((ch, idx) => {
      const power = len - 1 - idx;
      const val = parseInt(ch, base);
      return val * Math.pow(base, power);
    });
    return {
      formula: terms.join(' + '),
      vals: values.join(' + '),
      sum: values.reduce((a, b) => a + b, 0)
    };
  }

  function groupBits(binStr, chunkSize) {
    const padLen = Math.ceil(binStr.length / chunkSize) * chunkSize;
    const padded = binStr.padStart(padLen, '0');
    const chunks = [];
    for (let i = 0; i < padded.length; i += chunkSize) {
      const bits = padded.slice(i, i + chunkSize);
      const val = parseInt(bits, 2);
      chunks.push({ bits, digit: HEX_DIGITS[val] });
    }
    return { padded, chunks };
  }

  function buildManualExplanation(clean, fromBase, toBase, dec) {
    const bin = dec.toString(2);
    const oct = dec.toString(8);
    const hex = dec.toString(16).toUpperCase();

    if (fromBase === toBase) {
      return `<p>Basis asal dan tujuan sama-sama <strong>Basis ${fromBase}</strong>, jadi nilainya tetap <span class="mono">${clean}</span>.</p>`;
    }

    let html = '';

    // Case 1: Binary <-> Octal / Hex (Grouping!)
    if (fromBase === 2 && (toBase === 8 || toBase === 16)) {
      const size = toBase === 8 ? 3 : 4;
      const g = groupBits(clean, size);
      html += `
        <p><strong>Trik Cepat (Grouping ${size} bit dari kanan — bobot ${size === 3 ? '4-2-1' : '8-4-2-1'}):</strong></p>
        <p>Tambahkan nol di kiri agar panjangnya kelipatan ${size}: <span class="mono">${g.padded}</span></p>
        <div class="bit-group-row">
          ${g.chunks.map((c) => `<div class="bit-chunk"><span class="bits">${c.bits}</span><span class="digit">${c.digit}</span></div>`).join('')}
        </div>
        <p>Gabungkan hasilnya: <strong class="mono">${g.chunks.map((c) => c.digit).join('')}<sub>${toBase}</sub></strong></p>`;
      return html;
    }

    if ((fromBase === 8 || fromBase === 16) && toBase === 2) {
      const size = fromBase === 8 ? 3 : 4;
      const chunks = clean.split('').map((ch) => ({
        digit: ch,
        bits: parseInt(ch, fromBase).toString(2).padStart(size, '0')
      }));
      html += `
        <p><strong>Trik Cepat (Pecah tiap digit menjadi ${size} bit biner):</strong></p>
        <div class="bit-group-row">
          ${chunks.map((c) => `<div class="bit-chunk"><span class="digit">${c.digit}</span><span class="bits">${c.bits}</span></div>`).join('')}
        </div>
        <p>Gabungkan (nol paling depan boleh dihapus): <strong class="mono">${bin}<sub>2</sub></strong></p>`;
      return html;
    }

    // Case 2: Octal <-> Hex via Binary Bridge!
    if ((fromBase === 8 && toBase === 16) || (fromBase === 16 && toBase === 8)) {
      const fromSize = fromBase === 8 ? 3 : 4;
      const toSize = toBase === 8 ? 3 : 4;
      const step1 = clean.split('').map((ch) => ({
        digit: ch,
        bits: parseInt(ch, fromBase).toString(2).padStart(fromSize, '0')
      }));
      const rawBin = step1.map((c) => c.bits).join('');
      const step2 = groupBits(rawBin, toSize);
      html += `
        <p><strong>Jembatan Emas via Biner (Paling Cepat Tanpa Kalkulator!):</strong></p>
        <p><strong>Langkah 1:</strong> Ubah tiap digit Basis ${fromBase} menjadi blok <strong>${fromSize}-bit</strong> biner:</p>
        <div class="bit-group-row">
          ${step1.map((c) => `<div class="bit-chunk"><span class="digit">${c.digit}</span><span class="bits">${c.bits}</span></div>`).join('')}
        </div>
        <p><strong>Langkah 2:</strong> Kelompokkan ulang deretan biner dari kanan per <strong>${toSize}-bit</strong> untuk Basis ${toBase}:</p>
        <div class="bit-group-row">
          ${step2.chunks.map((c) => `<div class="bit-chunk"><span class="bits">${c.bits}</span><span class="digit">${c.digit}</span></div>`).join('')}
        </div>
        <p>Hasil akhir: <strong class="mono">${toBase === 8 ? oct : hex}<sub>${toBase}</sub></strong></p>`;
      return html;
    }

    // Case 3: Decimal -> 2, 8, 16 (Repeated Division!)
    if (fromBase === 10) {
      const steps = divisionSteps(dec, toBase);
      let fastTrick = '';
      if (toBase === 2 && dec > 0 && dec <= 4095) {
        const powers = [];
        let rem = dec;
        let p = 1;
        while (p * 2 <= dec) p *= 2;
        while (p >= 1) {
          if (rem >= p) {
            powers.push(p);
            rem -= p;
          }
          p = Math.floor(p / 2);
        }
        fastTrick = `<div class="tip-box tip-mint" style="margin-top:10px;">
          <strong>⚡ Trik Cepat Tanpa Pembagian Panjang (Jumlah Pangkat 2):</strong><br/>
          <span class="mono">${dec} = ${powers.join(' + ')}</span><br/>
          <small>Tulis 1 pada posisi pangkat yang dipakai dan 0 sisanya &rArr; <strong class="mono">${bin}₂</strong></small>
        </div>`;
      }
      html += `
        <p><strong>Metode Bagi Berulang dengan ${toBase} (Baca sisa dari BAWAH ke ATAS &uarr;):</strong></p>
        <table class="div-steps-table">
          <thead><tr><th>Operasi Bagi</th><th>Hasil Bulat</th><th>Sisa (Digit)</th></tr></thead>
          <tbody>
            ${steps
              .map(
                (s) => `
              <tr>
                <td>${s.n} &divide; ${s.base}</td>
                <td>${s.q}</td>
                <td class="rem-col">${s.r} ${s.r >= 10 ? `(= ${s.rChar})` : ''}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
        <p style="margin-top:8px;">Susun sisa dari bawah ke atas: <strong class="mono">${toBase === 2 ? bin : toBase === 8 ? oct : hex}<sub>${toBase}</sub></strong></p>
        ${fastTrick}`;
      return html;
    }

    // Case 4: 2, 8, 16 -> Decimal (Positional weights)
    const exp = toDecimalExpansion(clean, fromBase);
    html += `
      <p><strong>Metode Bobot Posisi (Kalikan tiap digit dengan pangkat ${fromBase} dari kanan mulai ${fromBase}<sup>0</sup>):</strong></p>
      <div class="formula-box">
        ${clean}<sub>${fromBase}</sub> = ${exp.formula}<br/>
        &nbsp;&nbsp;&nbsp;&nbsp;= ${exp.vals}<br/>
        &nbsp;&nbsp;&nbsp;&nbsp;= <strong>${exp.sum}<sub>10</sub></strong>
      </div>`;
    return html;
  }

  function newDrillProblem() {
    const pairs = [
      [10, 2],
      [2, 10],
      [10, 8],
      [8, 10],
      [10, 16],
      [16, 10],
      [2, 8],
      [8, 2],
      [2, 16],
      [16, 2],
      [8, 16],
      [16, 8]
    ];
    const [from, to] = pairs[Math.floor(Math.random() * pairs.length)];
    const dec = Math.floor(Math.random() * 220) + 18;
    const questionStr = dec.toString(from).toUpperCase();
    const answerStr = dec.toString(to).toUpperCase();
    drillState = {
      from,
      to,
      dec,
      questionStr,
      answerStr,
      userAns: '',
      checked: false,
      isCorrect: false,
      showSteps: false
    };
  }

  const BASE_NAMES = {
    10: 'Desimal (Basis 10)',
    2: 'Biner (Basis 2)',
    8: 'Oktal (Basis 8)',
    16: 'Heksadesimal (Basis 16)'
  };

  function renderSection(subId) {
    if (subId === 'nt-konversi') {
      const check = validateBaseString(convState.input, convState.fromBase);
      const dec = check.ok ? check.dec : 0;

      return `
      <div class="study-card">
        <h3>🔢 Panduan Konversi Bilangan Manual (NO KALKULATOR!)</h3>
        <div class="content-grid-2">
          <div>
            <h4>4 Jurus Coretan Kertas UAS:</h4>
            <ul class="step-list">
              <li><strong>Desimal &rarr; Biner/Oktal/Heksa:</strong> Bagi terus dengan basis tujuan (<span class="mono">2</span>, <span class="mono">8</span>, atau <span class="mono">16</span>), catat sisa pembagian lalu baca dari <strong>bawah ke atas</strong>!</li>
              <li><strong>Basis r &rarr; Desimal:</strong> Kalikan tiap digit dari kanan dengan <span class="mono">r⁰, r¹, r², ...</span> lalu jumlahkan. (Untuk Biner cukup hafal bobot: <span class="mono">128, 64, 32, 16, 8, 4, 2, 1</span>!).</li>
              <li><strong>Biner &harr; Oktal:</strong> Kelompokkan <strong>3 bit dari kanan</strong> (bobot <span class="mono">4-2-1</span>).</li>
              <li><strong>Biner &harr; Heksadesimal:</strong> Kelompokkan <strong>4 bit dari kanan</strong> (bobot <span class="mono">8-4-2-1</span>, ingat <span class="mono">10=A, 11=B, 12=C, 13=D, 14=E, 15=F</span>).</li>
              <li><strong>Oktal &harr; Heksadesimal:</strong> Lewati <strong>Biner sebagai jembatan</strong> (Oktal &rarr; 3-bit Biner &rarr; potong 4-bit &rarr; Heksa)!</li>
            </ul>
          </div>
          <div>
            <h4>📋 Tabel Contekan Wajib Hafal (0–15)</h4>
            <div class="table-wrap">
              <table class="nice-table tt-table" style="font-size:0.8rem;">
                <thead><tr><th>Des</th><th>Bin (4-bit)</th><th>Okt</th><th>Hek</th><th>Des</th><th>Bin (4-bit)</th><th>Okt</th><th>Hek</th></tr></thead>
                <tbody>
                  ${Array.from({ length: 8 }, (_, i) => {
                    const j = i + 8;
                    return `<tr>
                      <td>${i}</td><td>${i.toString(2).padStart(4, '0')}</td><td>${i.toString(8)}</td><td><strong>${i.toString(16).toUpperCase()}</strong></td>
                      <td>${j}</td><td>${j.toString(2).padStart(4, '0')}</td><td>${j.toString(8)}</td><td><strong>${j.toString(16).toUpperCase()}</strong></td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="study-card">
        <h3>🧮 Kalkulator Langkah Manual ("Coretan Kertas UAS")</h3>
        <div class="conv-grid">
          <div>
            <label style="display:block; font-weight:700; margin-bottom:6px;">Masukkan Bilangan &amp; Pilih Basis:</label>
            <div class="input-row">
              <input id="conv-inp" class="field-input" type="text" value="${convState.input}" placeholder="Misal: 173 atau 10110110 atau 2F"/>
            </div>
            <div class="input-row">
              <select id="conv-from" class="field-select">
                ${[10, 2, 8, 16].map((b) => `<option value="${b}" ${convState.fromBase === b ? 'selected' : ''}>Dari: ${BASE_NAMES[b]}</option>`).join('')}
              </select>
              <select id="conv-to" class="field-select">
                ${[2, 8, 16, 10].map((b) => `<option value="${b}" ${convState.toBase === b ? 'selected' : ''}>Ke: ${BASE_NAMES[b]}</option>`).join('')}
              </select>
            </div>
            <div class="preset-bar">
              <button class="preset-chip" data-conv-preset="173|10|16" type="button">173₁₀ → Heksa</button>
              <button class="preset-chip" data-conv-preset="10110110|2|8" type="button">10110110₂ → Oktal</button>
              <button class="preset-chip" data-conv-preset="375|8|16" type="button">375₈ → Heksa</button>
              <button class="preset-chip" data-conv-preset="2F|16|10" type="button">2F₁₆ → Desimal</button>
            </div>

            ${
              check.ok
                ? `<div class="formula-box">
                    <div><strong>Desimal (10):</strong> ${dec}</div>
                    <div><strong>Biner (2):</strong> ${dec.toString(2)}</div>
                    <div><strong>Oktal (8):</strong> ${dec.toString(8)}</div>
                    <div><strong>Heksa (16):</strong> ${dec.toString(16).toUpperCase()}</div>
                  </div>`
                : `<div class="tip-box tip-rose">${check.msg}</div>`
            }
          </div>

          <div class="gate-sim-box" style="margin-bottom:0;">
            <h4 style="margin-top:0;">✍️ Langkah Pengerjaan Tanpa Kalkulator</h4>
            ${check.ok ? buildManualExplanation(check.clean, convState.fromBase, convState.toBase, dec) : '<p class="muted-text">Perbaiki format input untuk melihat langkah manual.</p>'}
          </div>
        </div>

        <div class="content-grid-2" style="margin-top:16px; margin-bottom:0;">
          <div class="tip-box" style="margin:0;">
            <strong>💡 Kenapa Heksadesimal Pakai Huruf A–F?</strong><br/>
            Karena satu digit hanya boleh 1 karakter, sedangkan basis 16 butuh nilai <span class="mono">0</span> sampai <span class="mono">15</span>. Maka angka <span class="mono">10=A, 11=B, 12=C, 13=D, 14=E, 15=F</span>!
          </div>
          <div class="tip-box tip-cyan" style="margin:0;">
            <strong>🔣 Bonus: Bagaimana Jika Ada Koma Desimal (Pecahan)?</strong><br/>
            Kalikan pecahan dengan basis tujuan (<span class="mono">2, 8, atau 16</span>), ambil angka bulat di depan koma dari <strong>ATAS ke BAWAH</strong>!<br/>
            Contoh <span class="mono">0.625₁₀ &rarr; Biner</span>: <span class="mono">0.625&times;2=<strong>1</strong>.25</span>, <span class="mono">0.25&times;2=<strong>0</strong>.5</span>, <span class="mono">0.5&times;2=<strong>1</strong>.0</span> &rArr; <span class="mono"><strong>0.101₂</strong></span>!
          </div>
        </div>
      </div>`;
    }

    if (subId === 'nt-drill') {
      if (!drillState) newDrillProblem();
      const d = drillState;
      return `
      <div class="study-card">
        <h3>⚡ Latihan Cepat Konversi Bilangan (Siap UAS Tanpa Kalkulator!)</h3>
        <p>Ambil kertas coretan dan pensil 2B-mu, hitung manual tanpa kalkulator, lalu cek jawabannya!</p>

        <div class="gate-sim-box">
          <div style="font-size:1.25rem; font-weight:800; margin-bottom:12px;">
            Ubahlah bilangan berikut: <span class="mono" style="background:#EEF2FF; color:#4338CA; padding:4px 10px; border-radius:9px;">${d.questionStr}<sub>${d.from}</sub></span> &rarr; <span style="color:#047857;">${BASE_NAMES[d.to]}</span>
          </div>
          <div class="input-row">
            <input id="drill-ans" class="field-input" type="text" value="${d.userAns}" placeholder="Ketik jawaban di sini (contoh: 10110 atau 3F)..."/>
            <button id="drill-check" class="btn btn-primary" type="button">Cek Jawaban</button>
            <button id="drill-next" class="btn btn-secondary" type="button">Soal Baru 🎲</button>
          </div>
          <button id="drill-toggle-steps" class="btn btn-sm btn-ghost" type="button">${d.showSteps ? 'Sembunyikan' : 'Lihat'} Coretan Langkah Manual</button>

          ${
            d.checked
              ? `<div class="tip-box ${d.isCorrect ? 'tip-mint' : 'tip-rose'}" style="margin-top:12px;">
                  ${
                    d.isCorrect
                      ? `🎉 <strong>BENAR! (+15 XP)</strong> Jawabannya memang <span class="mono">${d.answerStr}<sub>${d.to}</sub></span>!`
                      : `😿 <strong>Belum tepat.</strong> Jawaban yang benar adalah <span class="mono">${d.answerStr}<sub>${d.to}</sub></span>. Yuk cek langkah manualnya!`
                  }
                </div>`
              : ''
          }
          ${
            d.showSteps
              ? `<div style="margin-top:12px; background:#fff; padding:14px; border-radius:12px; border:2px solid #cbd5e1;">
                  ${buildManualExplanation(d.questionStr, d.from, d.to, d.dec)}
                </div>`
              : ''
          }
        </div>
      </div>`;
    }

    // nt-tree (Bonus Kisi-Kisi UAS!)
    const activeOrd = TREE_ORDERS[treeOrderMode];
    const litSet = new Set(treeStepIdx >= 0 ? activeOrd.seq.slice(0, treeStepIdx + 1) : []);
    const curNode = treeStepIdx >= 0 ? activeOrd.seq[treeStepIdx] : null;

    const treeCoords = {
      A: [210, 34],
      B: [120, 96],
      C: [300, 96],
      D: [70, 160],
      E: [170, 160],
      F: [250, 160],
      G: [350, 160]
    };
    const treeEdges = [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['B', 'E'],
      ['C', 'F'],
      ['C', 'G']
    ];

    return `
    <div class="tip-box" style="margin-bottom:16px;">
      <strong>📌 Catatan Materi:</strong> Kamu menuliskan di kisi-kisi UAS bahwa soal quiz meliputi <strong>Teori Graf dan Tree</strong>, namun PDF materi <em>Tree</em> belum dilampirkan. Ringkasan di bawah ini disiapkan khusus agar kamu tetap siap menghadapi soal Tree di UAS!
    </div>

    <div class="content-grid-2">
      <div class="study-card">
        <h3>🌳 Definisi &amp; Sifat Wajib Pohon (Tree)</h3>
        <p><strong>Pohon (Tree)</strong> adalah <strong>graf tak-berarah terhubung yang tidak mengandung sirkuit</strong>.</p>
        <div class="formula-box">
          Jika Pohon T memiliki n simpul &rArr; jumlah sisi m = n &minus; 1
        </div>
        <ul>
          <li>Setiap pasang simpul terhubung oleh <strong>tepat 1 lintasan tunggal</strong>.</li>
          <li>Menambah 1 sisi baru di antara simpul mana pun akan menciptakan <strong>tepat 1 sirkuit</strong>.</li>
          <li>Menghapus 1 sisi mana pun akan memutus pohon menjadi <strong>2 komponen</strong> (semua sisi adalah jembatan).</li>
          <li><strong>Hutan (<em>Forest</em>):</strong> kumpulan pohon yang saling lepas. Jika ada <span class="mono">n</span> simpul dan <span class="mono">k</span> komponen, jumlah sisi = <span class="mono">n &minus; k</span>.</li>
        </ul>
      </div>

      <div class="study-card">
        <h3>🏷️ Terminologi Pohon Berakar (Rooted Tree)</h3>
        <ul>
          <li><strong>Akar (<em>Root</em>):</strong> simpul paling atas (derajat masuk = 0).</li>
          <li><strong>Orangtua (<em>Parent</em>) &amp; Anak (<em>Child</em>):</strong> simpul di atas langsung vs cabang di bawahnya.</li>
          <li><strong>Saudara (<em>Sibling</em>):</strong> simpul-simpul dengan orangtua yang sama.</li>
          <li><strong>Daun (<em>Leaf</em>):</strong> simpul yang tidak punya anak (<em>derajat keluar = 0</em>, contoh D, E, F, G).</li>
          <li><strong>Simpul Dalam (<em>Internal Node</em>):</strong> simpul yang punya anak (contoh A, B, C).</li>
          <li><strong>Aras (<em>Level</em>) &amp; Tinggi (<em>Height</em>):</strong> Akar berada di aras 0 (sebagian buku tulis aras 1); tinggi pohon = aras maksimum.</li>
          <li><strong>Pohon Merentang (<em>Spanning Tree</em>):</strong> upagraf merentang berbentuk pohon! Untuk mencari total bobot terkecil (<strong>MST</strong>), gunakan <strong>Algoritma Prim</strong> atau <strong>Kruskal</strong> (urutkan sisi dari bobot terkecil tanpa membentuk siklus).</li>
        </ul>
      </div>
    </div>

    <div class="study-card">
      <h3>🚶 Simulator Traversal Pohon Biner (Preorder, Inorder, Postorder)</h3>
      <p>Klik mode traversal di bawah lalu tekan <strong>Putar Animasi Langkah</strong> untuk melihat urutan kunjungan simpul!</p>

      <div class="preset-bar">
        ${Object.entries(TREE_ORDERS)
          .map(
            ([k, v]) => `<button class="preset-chip ${treeOrderMode === k ? 'active' : ''}" data-tree-mode="${k}" type="button">${v.name}</button>`
          )
          .join('')}
        <button id="tree-play" class="btn btn-sm btn-emerald" type="button">▶ Putar Animasi</button>
      </div>

      <div class="content-grid-2">
        <div class="svg-diagram-box">
          <svg viewBox="0 0 420 200" width="400" height="190">
            ${treeEdges
              .map(([u, v]) => {
                const [x1, y1] = treeCoords[u];
                const [x2, y2] = treeCoords[v];
                return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94A3B8" stroke-width="3"/>`;
              })
              .join('')}
            ${Object.entries(treeCoords)
              .map(([label, [x, y]]) => {
                const isCur = curNode === label;
                const isVisited = litSet.has(label);
                const fill = isCur ? '#F59E0B' : isVisited ? '#10B981' : '#FFFFFF';
                const txtCol = isCur || isVisited ? '#FFFFFF' : '#1E293B';
                return `
                <circle cx="${x}" cy="${y}" r="20" fill="${fill}" stroke="#1E293B" stroke-width="3"/>
                <text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Fredoka" font-size="15" font-weight="700" fill="${txtCol}">${label}</text>`;
              })
              .join('')}
          </svg>
        </div>

        <div>
          <h4>${activeOrd.name}</h4>
          <p>${activeOrd.rule}</p>
          <div class="traversal-pills">
            ${activeOrd.seq
              .map(
                (n, idx) => `<span class="trav-node ${idx === treeStepIdx ? 'active-step' : ''}" style="${idx < treeStepIdx ? 'background:#D1FAE5; border-color:#059669;' : ''}">${n}</span>`
              )
              .join('')}
          </div>
          <div class="tip-box tip-cyan" style="margin-top:12px;">
            <strong>💡 Trik Cepat Mengingat:</strong><br/>
            • <strong>PRE</strong>order &rarr; Akar di <em>awal</em> (Root-L-R)<br/>
            • <strong>IN</strong>order &rarr; Akar di <em>tengah</em> (L-Root-R)<br/>
            • <strong>POST</strong>order &rarr; Akar di <em>akhir</em> (L-R-Root)
          </div>
        </div>
      </div>
    </div>

    <div class="content-grid-2">
      <div class="study-card">
        <h3>🔍 Pohon vs Bukan Pohon (Jangan Terkecoh!)</h3>
        <div class="svg-diagram-box" style="margin:8px 0;">
          <svg viewBox="0 0 415 115" width="400" height="110">
            <!-- Tree -->
            <line x1="60" y1="22" x2="35" y2="55" stroke="#10B981" stroke-width="2.4"/>
            <line x1="60" y1="22" x2="85" y2="55" stroke="#10B981" stroke-width="2.4"/>
            <line x1="35" y1="55" x2="25" y2="85" stroke="#10B981" stroke-width="2.4"/>
            <line x1="35" y1="55" x2="50" y2="85" stroke="#10B981" stroke-width="2.4"/>
            <circle cx="60" cy="22" r="5" fill="#10B981"/><circle cx="35" cy="55" r="5" fill="#10B981"/><circle cx="85" cy="55" r="5" fill="#10B981"/>
            <circle cx="25" cy="85" r="5" fill="#10B981"/><circle cx="50" cy="85" r="5" fill="#10B981"/>
            <text x="60" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">Pohon ✓ (n=5, m=4)</text>

            <!-- Has Cycle -->
            <polygon points="205,24 178,72 232,72" fill="none" stroke="#EF4444" stroke-width="2.4"/>
            <circle cx="205" cy="24" r="5" fill="#EF4444"/><circle cx="178" cy="72" r="5" fill="#EF4444"/><circle cx="232" cy="72" r="5" fill="#EF4444"/>
            <text x="205" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Bukan Pohon ✗ (Ada siklus)</text>

            <!-- Disconnected Forest -->
            <line x1="315" y1="30" x2="340" y2="70" stroke="#F59E0B" stroke-width="2.4"/>
            <line x1="365" y1="30" x2="388" y2="70" stroke="#F59E0B" stroke-width="2.4"/>
            <circle cx="315" cy="30" r="5" fill="#F59E0B"/><circle cx="340" cy="70" r="5" fill="#F59E0B"/>
            <circle cx="365" cy="30" r="5" fill="#F59E0B"/><circle cx="388" cy="70" r="5" fill="#F59E0B"/>
            <text x="352" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Hutan (Forest, k=2)</text>
          </svg>
        </div>
        <h4>🧮 Pohon Ekspresi Matematika</h4>
        <p>Ekspresi <span class="mono">(a + b) * (c &minus; d)</span> dibuat dengan operator utama <span class="mono">*</span> sebagai Akar:</p>
        <ul>
          <li><strong>Preorder (Prefix):</strong> <span class="mono">* + a b &minus; c d</span></li>
          <li><strong>Inorder (Infix):</strong> <span class="mono">a + b * c &minus; d</span></li>
          <li><strong>Postorder (Postfix):</strong> <span class="mono">a b + c d &minus; *</span></li>
        </ul>
      </div>

      <div class="study-card">
        <h3>🛣️ Langkah Algoritma Kruskal &amp; Prim (Minimum Spanning Tree)</h3>
        <p><strong>Tujuan:</strong> Menghubungkan seluruh <span class="mono">n</span> simpul pada graf berbobot memakai tepat <span class="mono">n &minus; 1</span> sisi dengan <strong>total bobot paling kecil</strong> tanpa siklus!</p>
        <div class="tip-box tip-mint">
          <strong>1. Algoritma Kruskal (Fokus Sisi Termurah):</strong><br/>
          Urutkan semua sisi dari bobot terkecil ke terbesar. Ambil sisi satu per satu <em>selama kedua ujungnya belum terhubung (tidak membentuk siklus)</em> sampai terkumpul <span class="mono">n &minus; 1</span> sisi!
        </div>
        <div class="tip-box tip-cyan">
          <strong>2. Algoritma Prim (Fokus Tumbuh dari 1 Simpul):</strong><br/>
          Pilih 1 simpul awal, lalu berulang kali pilih <strong>sisi berbobot terkecil</strong> yang menghubungkan simpul yang SUDAH terpilih dengan simpul yang BELUM terpilih, hingga semua <span class="mono">n</span> simpul terhubung!
        </div>
        <p class="muted-text" style="margin-bottom:0;">💡 Kamu bisa langsung mempraktikkan cara kerja MST ini secara interaktif di tab <strong>Quiz &rarr; Tantangan Bangun Tree / MST</strong>!</p>
      </div>
    </div>`;
  }

  function attachListeners(container, refreshFn, addXP) {
    const convInp = container.querySelector('#conv-inp');
    const convFrom = container.querySelector('#conv-from');
    const convTo = container.querySelector('#conv-to');
    if (convInp && convFrom && convTo) {
      const update = () => {
        convState.input = convInp.value;
        convState.fromBase = parseInt(convFrom.value, 10);
        convState.toBase = parseInt(convTo.value, 10);
        refreshFn();
      };
      convInp.addEventListener('change', update);
      convInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') update();
      });
      convFrom.addEventListener('change', update);
      convTo.addEventListener('change', update);
    }

    container.querySelectorAll('[data-conv-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [val, f, t] = btn.getAttribute('data-conv-preset').split('|');
        convState.input = val;
        convState.fromBase = parseInt(f, 10);
        convState.toBase = parseInt(t, 10);
        refreshFn();
      });
    });

    const drillCheck = container.querySelector('#drill-check');
    const drillAns = container.querySelector('#drill-ans');
    const drillNext = container.querySelector('#drill-next');
    const drillStepsBtn = container.querySelector('#drill-toggle-steps');

    if (drillCheck && drillAns) {
      const doCheck = () => {
        const raw = drillAns.value.trim().toUpperCase().replace(/^0+(?=.)/, '');
        const target = drillState.answerStr.replace(/^0+(?=.)/, '');
        drillState.userAns = drillAns.value;
        drillState.checked = true;
        drillState.isCorrect = raw === target;
        if (drillState.isCorrect && addXP) addXP(15);
        refreshFn();
      };
      drillCheck.addEventListener('click', doCheck);
      drillAns.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') doCheck();
      });
    }
    if (drillNext) {
      drillNext.addEventListener('click', () => {
        newDrillProblem();
        refreshFn();
      });
    }
    if (drillStepsBtn) {
      drillStepsBtn.addEventListener('click', () => {
        drillState.showSteps = !drillState.showSteps;
        refreshFn();
      });
    }

    container.querySelectorAll('[data-tree-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        clearInterval(treeTimer);
        treeOrderMode = btn.getAttribute('data-tree-mode');
        treeStepIdx = -1;
        refreshFn();
      });
    });

    const playBtn = container.querySelector('#tree-play');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        clearInterval(treeTimer);
        treeStepIdx = 0;
        refreshFn();
        treeTimer = setInterval(() => {
          treeStepIdx++;
          if (treeStepIdx >= TREE_ORDERS[treeOrderMode].seq.length) {
            clearInterval(treeTimer);
            return;
          }
          refreshFn();
        }, 700);
      });
    }
  }

  global.MatdisNumTree = {
    renderSection,
    attachListeners
  };
})(window);
