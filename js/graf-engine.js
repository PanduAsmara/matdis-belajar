/**
 * Matdis Studio — Modul 3: Teori Graf Lengkap (PDF 4, 124 Slide)
 */
(function (global) {
  let degreeInput = '4, 4, 3, 2, 3';
  let activeMatrixGraph = 'g1';

  const MATRIX_GRAPHS = {
    g1: {
      title: 'G₁ — Graf Sederhana (4 Simpul, 5 Sisi)',
      note: 'Tak-berarah, tanpa sisi ganda & tanpa loop. Matriks ketetanggaan simetris!',
      vertices: ['1', '2', '3', '4'],
      edges: [
        { name: 'e₁', u: 0, v: 1 },
        { name: 'e₂', u: 0, v: 2 },
        { name: 'e₃', u: 1, v: 2 },
        { name: 'e₄', u: 1, v: 3 },
        { name: 'e₅', u: 2, v: 3 }
      ],
      adj: [
        [0, 1, 1, 0],
        [1, 0, 1, 1],
        [1, 1, 0, 1],
        [0, 1, 1, 0]
      ],
      inc: [
        [1, 1, 0, 0, 0],
        [1, 0, 1, 1, 0],
        [0, 1, 1, 0, 1],
        [0, 0, 0, 1, 1]
      ],
      adjList: [
        { node: '1', list: '2, 3' },
        { node: '2', list: '1, 3, 4' },
        { node: '3', list: '1, 2, 4' },
        { node: '4', list: '2, 3' }
      ],
      svg: `<svg viewBox="0 0 260 220" width="250" height="210">
        <line x1="130" y1="30" x2="50" y2="110" stroke="#475569" stroke-width="2.6"/>
        <line x1="130" y1="30" x2="210" y2="110" stroke="#475569" stroke-width="2.6"/>
        <line x1="50" y1="110" x2="210" y2="110" stroke="#475569" stroke-width="2.6"/>
        <line x1="50" y1="110" x2="130" y2="190" stroke="#475569" stroke-width="2.6"/>
        <line x1="210" y1="110" x2="130" y2="190" stroke="#475569" stroke-width="2.6"/>
        <circle cx="130" cy="30" r="16" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.5"/><text x="130" y="35" text-anchor="middle" font-weight="800">1</text>
        <circle cx="50" cy="110" r="16" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.5"/><text x="50" y="115" text-anchor="middle" font-weight="800">2</text>
        <circle cx="210" cy="110" r="16" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.5"/><text x="210" y="115" text-anchor="middle" font-weight="800">3</text>
        <circle cx="130" cy="190" r="16" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.5"/><text x="130" y="195" text-anchor="middle" font-weight="800">4</text>
      </svg>`
    },
    g3: {
      title: 'G₃ — Graf Semu dengan Sisi Ganda & Loop (Slide 82 & 88)',
      note: 'Pada graf tak-berarah: sisi ganda diisi jumlah sisinya (2), dan 1 loop di simpul 3 bernilai 2 pada diagonal matriks ketetanggaan (d(3)=6)!',
      vertices: ['1', '2', '3', '4'],
      edges: [
        { name: 'e₁', u: 0, v: 1 },
        { name: 'e₂', u: 1, v: 2 },
        { name: 'e₃', u: 0, v: 2 },
        { name: 'e₄', u: 0, v: 2 },
        { name: 'e₅', u: 1, v: 3 },
        { name: 'e₆', u: 3, v: 2 },
        { name: 'e₇', u: 3, v: 2 },
        { name: 'e₈(loop)', u: 2, v: 2 }
      ],
      adj: [
        [0, 1, 2, 0],
        [1, 0, 1, 1],
        [2, 1, 2, 2],
        [0, 1, 2, 0]
      ],
      inc: [
        [1, 0, 1, 1, 0, 0, 0, 0],
        [1, 1, 0, 0, 1, 0, 0, 0],
        [0, 1, 1, 1, 0, 1, 1, 1],
        [0, 0, 0, 0, 1, 1, 1, 0]
      ],
      adjList: [
        { node: '1', list: '2, 3, 3' },
        { node: '2', list: '1, 3, 4' },
        { node: '3', list: '1, 1, 2, 3 (loop), 4, 4' },
        { node: '4', list: '2, 3, 3' }
      ],
      svg: `<svg viewBox="0 0 280 220" width="265" height="210">
        <!-- e1(1-2), e2(2-3), e5(2-4) -->
        <line x1="130" y1="30" x2="50" y2="110" stroke="#475569" stroke-width="2.4"/>
        <line x1="50" y1="110" x2="205" y2="110" stroke="#475569" stroke-width="2.4"/>
        <line x1="50" y1="110" x2="130" y2="190" stroke="#475569" stroke-width="2.4"/>
        <!-- e3, e4 (1-3 ganda) -->
        <path d="M 130 30 Q 158 75 205 110" fill="none" stroke="#8B5CF6" stroke-width="2.4"/>
        <path d="M 130 30 Q 186 52 205 110" fill="none" stroke="#8B5CF6" stroke-width="2.4"/>
        <!-- e6, e7 (3-4 ganda) -->
        <path d="M 205 110 Q 155 145 130 190" fill="none" stroke="#0EA5E9" stroke-width="2.4"/>
        <path d="M 205 110 Q 185 165 130 190" fill="none" stroke="#0EA5E9" stroke-width="2.4"/>
        <!-- loop e8 di simpul 3 -->
        <circle cx="233" cy="110" r="19" fill="none" stroke="#EC4899" stroke-width="2.6"/>
        <text x="259" y="114" font-size="11" fill="#BE185D" font-weight="700">e₈</text>
        <circle cx="130" cy="30" r="16" fill="#DDD6FE" stroke="#1E293B" stroke-width="2.5"/><text x="130" y="35" text-anchor="middle" font-weight="800">1</text>
        <circle cx="50" cy="110" r="16" fill="#DDD6FE" stroke="#1E293B" stroke-width="2.5"/><text x="50" y="115" text-anchor="middle" font-weight="800">2</text>
        <circle cx="205" cy="110" r="16" fill="#FBCFE8" stroke="#1E293B" stroke-width="2.5"/><text x="205" y="115" text-anchor="middle" font-weight="800">3</text>
        <circle cx="130" cy="190" r="16" fill="#DDD6FE" stroke="#1E293B" stroke-width="2.5"/><text x="130" y="195" text-anchor="middle" font-weight="800">4</text>
      </svg>`
    },
    g4: {
      title: 'G₄ — Graf Berarah / Digraph (Slide 80 & 92)',
      note: 'Matriks ketetanggaan TIDAK simetris: A[i,j]=1 artinya panah dari simpul i menuju j. Pada matriks bersisian: +1 = keluar dari simpul, -1 = masuk ke simpul!',
      vertices: ['1', '2', '3', '4'],
      edges: [
        { name: '1→2' },
        { name: '2→1' },
        { name: '2→3' },
        { name: '2→4' },
        { name: '3→1' },
        { name: '4→2' },
        { name: '4→3' }
      ],
      adj: [
        [0, 1, 0, 0],
        [1, 0, 1, 1],
        [1, 0, 0, 0],
        [0, 1, 1, 0]
      ],
      inc: [
        [1, -1, 0, 0, -1, 0, 0],
        [-1, 1, 1, 1, 0, -1, 0],
        [0, 0, -1, 0, 1, 0, -1],
        [0, 0, 0, -1, 0, 1, 1]
      ],
      adjList: [
        { node: '1 (terminal)', list: '2' },
        { node: '2 (terminal)', list: '1, 3, 4' },
        { node: '3 (terminal)', list: '1' },
        { node: '4 (terminal)', list: '2, 3' }
      ],
      svg: `<svg viewBox="0 0 260 220" width="250" height="210">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E293B"/>
          </marker>
        </defs>
        <!-- 1->2 & 2->1 curved -->
        <path d="M 118 42 Q 70 54 62 96" fill="none" stroke="#1E293B" stroke-width="2.2" marker-end="url(#arr)"/>
        <path d="M 66 102 Q 106 80 122 44" fill="none" stroke="#6366F1" stroke-width="2.2" marker-end="url(#arr)"/>
        <!-- 2->3 -->
        <line x1="66" y1="110" x2="192" y2="110" stroke="#1E293B" stroke-width="2.2" marker-end="url(#arr)"/>
        <!-- 3->1 -->
        <line x1="198" y1="98" x2="144" y2="42" stroke="#1E293B" stroke-width="2.2" marker-end="url(#arr)"/>
        <!-- 2->4 & 4->2 -->
        <path d="M 62 124 Q 72 168 116 180" fill="none" stroke="#1E293B" stroke-width="2.2" marker-end="url(#arr)"/>
        <path d="M 122 176 Q 106 138 66 118" fill="none" stroke="#6366F1" stroke-width="2.2" marker-end="url(#arr)"/>
        <!-- 4->3 -->
        <line x1="143" y1="178" x2="198" y2="122" stroke="#1E293B" stroke-width="2.2" marker-end="url(#arr)"/>
        <circle cx="130" cy="30" r="16" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/><text x="130" y="35" text-anchor="middle" font-weight="800">1</text>
        <circle cx="50" cy="110" r="16" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/><text x="50" y="115" text-anchor="middle" font-weight="800">2</text>
        <circle cx="210" cy="110" r="16" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/><text x="210" y="115" text-anchor="middle" font-weight="800">3</text>
        <circle cx="130" cy="190" r="16" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/><text x="130" y="195" text-anchor="middle" font-weight="800">4</text>
      </svg>`
    },
    weighted: {
      title: 'Graf Berbobot (Weighted Graph — Slide 84)',
      note: 'Pada graf berbobot, elemen matriks ketetanggaan diisi bobot sisi w(i,j), dan sisi yang tidak ada diisi ∞ (atau 0).',
      vertices: ['a', 'b', 'c', 'd', 'e'],
      edges: [],
      adj: [
        ['∞', 12, '∞', '∞', 10],
        [12, '∞', 9, 11, 8],
        ['∞', 9, '∞', 14, '∞'],
        ['∞', 11, 14, '∞', 15],
        [10, 8, '∞', 15, '∞']
      ],
      inc: null,
      adjList: [
        { node: 'a', list: '(b,12), (e,10)' },
        { node: 'b', list: '(a,12), (c,9), (d,11), (e,8)' },
        { node: 'c', list: '(b,9), (d,14)' },
        { node: 'd', list: '(b,11), (c,14), (e,15)' },
        { node: 'e', list: '(a,10), (b,8), (d,15)' }
      ],
      svg: `<svg viewBox="0 0 260 215" width="250" height="205">
        <line x1="130" y1="26" x2="55" y2="85" stroke="#475569" stroke-width="2.4"/>
        <line x1="130" y1="26" x2="205" y2="85" stroke="#475569" stroke-width="2.4"/>
        <line x1="55" y1="85" x2="205" y2="85" stroke="#475569" stroke-width="2.4"/>
        <line x1="55" y1="85" x2="55" y2="178" stroke="#475569" stroke-width="2.4"/>
        <line x1="205" y1="85" x2="205" y2="178" stroke="#475569" stroke-width="2.4"/>
        <line x1="55" y1="178" x2="205" y2="178" stroke="#475569" stroke-width="2.4"/>
        <line x1="205" y1="85" x2="55" y2="178" stroke="#475569" stroke-width="2.4"/>
        <text x="82" y="48" font-size="12" font-weight="800" fill="#B45309">10</text>
        <text x="172" y="48" font-size="12" font-weight="800" fill="#B45309">12</text>
        <text x="130" y="78" font-size="12" font-weight="800" fill="#B45309">8</text>
        <text x="38" y="135" font-size="12" font-weight="800" fill="#B45309">15</text>
        <text x="214" y="135" font-size="12" font-weight="800" fill="#B45309">9</text>
        <text x="130" y="128" font-size="12" font-weight="800" fill="#B45309">11</text>
        <text x="130" y="196" font-size="12" font-weight="800" fill="#B45309">14</text>
        <circle cx="130" cy="26" r="14" fill="#A7F3D0" stroke="#1E293B" stroke-width="2.4"/><text x="130" y="31" text-anchor="middle" font-weight="800">a</text>
        <circle cx="205" cy="85" r="14" fill="#A7F3D0" stroke="#1E293B" stroke-width="2.4"/><text x="205" y="90" text-anchor="middle" font-weight="800">b</text>
        <circle cx="205" cy="178" r="14" fill="#A7F3D0" stroke="#1E293B" stroke-width="2.4"/><text x="205" y="183" text-anchor="middle" font-weight="800">c</text>
        <circle cx="55" cy="178" r="14" fill="#A7F3D0" stroke="#1E293B" stroke-width="2.4"/><text x="55" y="183" text-anchor="middle" font-weight="800">d</text>
        <circle cx="55" cy="85" r="14" fill="#A7F3D0" stroke="#1E293B" stroke-width="2.4"/><text x="55" y="90" text-anchor="middle" font-weight="800">e</text>
      </svg>`
    }
  };

  function renderMatrixHTML(rows, colHeaders, rowHeaders) {
    let html = `<div class="matrix-wrap"><div class="matrix-bracket-l"></div><table class="matrix-table"><thead><tr><th></th>`;
    colHeaders.forEach((c) => (html += `<th>${c}</th>`));
    html += `</tr></thead><tbody>`;
    rows.forEach((row, rIdx) => {
      html += `<tr><th>${rowHeaders[rIdx]}</th>`;
      row.forEach((v) => {
        const cls = v === -1 ? 'neg' : v !== 0 && v !== '∞' ? 'nz' : '';
        html += `<td class="${cls}">${v}</td>`;
      });
      html += `</tr>`;
    });
    html += `</tbody></table><div class="matrix-bracket-r"></div></div>`;
    return html;
  }

  function analyzeDegrees(rawStr) {
    const nums = rawStr
      .split(/[\s,;]+/)
      .filter((s) => s.length > 0)
      .map((s) => Number(s));

    if (nums.length === 0 || nums.some((n) => !Number.isInteger(n) || n < 0)) {
      return { validInput: false };
    }

    const n = nums.length;
    const sum = nums.reduce((a, b) => a + b, 0);
    const oddCount = nums.filter((x) => x % 2 === 1).length;
    const maxDeg = Math.max(...nums);

    const anyGraphPossible = sum % 2 === 0;
    let simplePossible = anyGraphPossible && maxDeg <= n - 1;
    let simpleReason = '';

    if (!anyGraphPossible) {
      simpleReason = `Jumlah derajat = ${sum} (GANJIL), melanggar Lemma Jabat Tangan (Σd(v) harus genap) dan terdapat ${oddCount} simpul ganjil (harus genap)!`;
    } else if (maxDeg > n - 1) {
      simpleReason = `Ada simpul berderajat ${maxDeg}, melebihi batas maksimal graf sederhana (n − 1 = ${n - 1})!`;
    } else {
      // Havel-Hakimi algorithm to check exact simple graph realizability!
      const seq = nums.slice().sort((a, b) => b - a);
      while (seq.length > 0) {
        seq.sort((a, b) => b - a);
        const d = seq.shift();
        if (d === 0) break;
        if (d > seq.length) {
          simplePossible = false;
          simpleReason = `Secara Havel-Hakimi kontradiksi! Contoh pada (4,4,1,3,2): dua simpul derajat 4 memaksa simpul derajat 1 terhubung ke keduanya (minimal derajat 2).`;
          break;
        }
        for (let i = 0; i < d; i++) {
          seq[i]--;
          if (seq[i] < 0) {
            simplePossible = false;
            simpleReason = `Terdapat derajat negatif saat menghubungkan simpul — tidak bisa dibuat graf sederhana!`;
            break;
          }
        }
        if (!simplePossible) break;
      }
      if (simplePossible) {
        simpleReason = `Memenuhi Lemma Jabat Tangan (Σd = ${sum}, |E| = ${sum / 2} sisi), jumlah simpul ganjil genap (${oddCount}), dan lolos uji struktur graf sederhana!`;
      }
    }

    return {
      validInput: true,
      nums,
      n,
      sum,
      oddCount,
      anyGraphPossible,
      simplePossible,
      simpleReason
    };
  }

  function renderSection(subId) {
    if (subId === 'graf-dasar') {
      return `
      <div class="content-grid-2">
        <div class="study-card">
          <h3>🌉 Sejarah Graf: Jembatan Königsberg (1736)</h3>
          <p>Dipelopori oleh <strong>Leonhard Euler</strong>: "Bisakah seseorang berjalan melewati ke-7 jembatan di kota Königsberg tepat satu kali lalu kembali ke titik asal?"</p>
          <div class="svg-diagram-box" style="margin:10px 0;">
            <svg viewBox="0 0 370 175" width="350" height="165">
              <!-- A-C double, A-B double, C-D, A-D, B-D -->
              <path d="M 85 88 Q 52 50 85 26" fill="none" stroke="#8B5CF6" stroke-width="2.6"/>
              <path d="M 85 88 Q 118 50 85 26" fill="none" stroke="#8B5CF6" stroke-width="2.6"/>
              <path d="M 85 88 Q 52 124 85 148" fill="none" stroke="#8B5CF6" stroke-width="2.6"/>
              <path d="M 85 88 Q 118 124 85 148" fill="none" stroke="#8B5CF6" stroke-width="2.6"/>
              <line x1="85" y1="26" x2="205" y2="88" stroke="#8B5CF6" stroke-width="2.6"/>
              <line x1="85" y1="88" x2="205" y2="88" stroke="#8B5CF6" stroke-width="2.6"/>
              <line x1="85" y1="148" x2="205" y2="88" stroke="#8B5CF6" stroke-width="2.6"/>
              <circle cx="85" cy="88" r="18" fill="#FDA4AF" stroke="#1E293B" stroke-width="2.5"/><text x="85" y="92" text-anchor="middle" font-size="11.5" font-weight="800">A (5)</text>
              <circle cx="85" cy="26" r="18" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/><text x="85" y="30" text-anchor="middle" font-size="11.5" font-weight="800">C (3)</text>
              <circle cx="85" cy="148" r="18" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/><text x="85" y="152" text-anchor="middle" font-size="11.5" font-weight="800">B (3)</text>
              <circle cx="205" cy="88" r="18" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/><text x="205" y="92" text-anchor="middle" font-size="11.5" font-weight="800">D (3)</text>
              <text x="236" y="76" font-size="12" font-weight="800" fill="#BE123C">4 simpul ganjil!</text>
              <text x="236" y="94" font-size="11.5" font-weight="600" fill="#475569">Total = 7 jembatan</text>
            </svg>
          </div>
          <div class="tip-box tip-cyan">
            <strong>Aturan Euler (Slide 4):</strong><br/>
            • <strong>Sirkuit Euler</strong> (kembali ke awal): SEMUA simpul harus berderajat <strong>genap</strong>.<br/>
            • <strong>Lintasan Euler</strong> (awal &ne; akhir): tepat <strong>2 simpul</strong> berderajat ganjil.<br/>
            • Karena Königsberg punya <strong>4 simpul ganjil (5, 3, 3, 3)</strong> &rArr; <strong>Tidak ada</strong> lintasan maupun sirkuit Euler!
          </div>
        </div>

        <div class="study-card">
          <h3>📦 Definisi Graf &amp; Tabel 5 Jenis Graf (Slide 7 &amp; 17)</h3>
          <div class="formula-box">G = (V, E)</div>
          <ul>
            <li><strong>V</strong> = himpunan <strong>tidak kosong</strong> simpul-simpul (<em>vertices</em>).</li>
            <li><strong>E</strong> = himpunan sisi (<em>edges</em>) penghubung sepasang simpul (<strong>boleh kosong</strong>).</li>
          </ul>
          <div class="table-wrap">
            <table class="nice-table">
              <thead><tr><th>Jenis Graf</th><th>Arah Sisi</th><th>Sisi Ganda?</th><th>Gelang (Loop)?</th></tr></thead>
              <tbody>
                <tr><td><strong>Graf Sederhana</strong> (<em>Simple</em>)</td><td>Tak-berarah</td><td>Tidak</td><td>Tidak</td></tr>
                <tr><td><strong>Graf Ganda</strong> (<em>Multigraph</em>)</td><td>Tak-berarah</td><td>Ya</td><td>Tidak</td></tr>
                <tr><td><strong>Graf Semu</strong> (<em>Pseudograph</em>)</td><td>Tak-berarah</td><td>Ya</td><td>Ya</td></tr>
                <tr><td><strong>Graf Berarah</strong> (<em>Digraph</em>)</td><td>Berarah</td><td>Tidak</td><td>Ya</td></tr>
                <tr><td><strong>Graf-ganda Berarah</strong></td><td>Berarah</td><td>Ya</td><td>Ya</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="study-card">
        <h3>🌍 8 Penggunaan Graf &amp; Pembahasan Aplikasi Penting (Slide 18–29)</h3>
        <div class="content-grid-3">
          <div class="tip-box"><strong>1–3. Sains &amp; Jaringan:</strong> Peta jalan antar kota (simpul = kota, sisi = jalan raya), Rangkaian listrik (simpul = titik sambung, sisi = resistor), Isomer karbon (CH<sub>4</sub>, C<sub>2</sub>H<sub>6</sub>, C<sub>3</sub>H<sub>8</sub>), dan Jejaring makanan (graf berarah "dimakan oleh").</div>
          <div class="tip-box tip-cyan"><strong>4–5. Pemrograman &amp; Mesin:</strong> <em>Control Flow</em> pengujian program (7 node: <span class="mono">read(x) &rarr; while x&ne;9999 &rarr; if x&lt;0 &rarr; ...</span>) dan <em>Vending Machine</em> (saldo <span class="mono">0 &rarr; 50 &rarr; 100 &rarr; 150 &rarr; 200</span>).</div>
          <div class="tip-box tip-mint"><strong>6–8 + Latihan Turnamen:</strong> Jalur kereta api, Social network (simpul=akun, sisi=pertemanan), Jaringan komputer, &amp; Turnamen ½ kompetisi (<em>round-robin</em>) 5 tim = graf berarah (<em>tournament</em>) dengan <span class="mono">C(5,2) = (5&times;4)/2 = 10</span> pertandingan!</div>
        </div>
        <div class="content-grid-2" style="margin-bottom:0; margin-top:12px;">
          <div class="tip-box" style="margin:0;">
            <strong>🤖 Cara Baca Graf Vending Machine (Slide 24):</strong><br/>
            Mesin mulai dari <strong>state 0</strong> (saldo = 0). Koin yang diterima hanya <strong>50</strong> atau <strong>100</strong>. Di state 200, pengguna bisa menekan <span class="mono">getDrink</span> (dapat minuman &rarr; balik ke 0) atau <span class="mono">returnButton</span> (kembali uang &rarr; ke 0), dan kalau memasukkan koin lagi tetap di loop 200.
          </div>
          <div class="tip-box tip-cyan" style="margin:0;">
            <strong>🏆 Cara Baca Graf Turnamen ½ Kompetisi 5 Tim (Slide 28–29):</strong><br/>
            Setiap tim bertemu tim lain tepat 1 kali (<span class="mono">5&times;4/2 = 10</span> sisi berarah). Arah panah <span class="mono">1 &rarr; 2</span> artinya <strong>Tim 1 menang vs Tim 2</strong>! Jadi <em>d<sub>out</sub></em> = jumlah menang, <em>d<sub>in</sub></em> = jumlah kalah!
          </div>
        </div>
      </div>`;
    }

    if (subId === 'graf-derajat') {
      const res = analyzeDegrees(degreeInput);
      return `
      <div class="study-card">
        <h3>🏷️ Terminologi Wajib: Ketetanggaan, Bersisian &amp; Derajat</h3>
        <div class="content-grid-2">
          <ul>
            <li><strong>Bertetangga (<em>Adjacent</em>):</strong> dua simpul terhubung langsung oleh sebuah sisi.</li>
            <li><strong>Bersisian (<em>Incidency</em>):</strong> sisi <span class="mono">e = (v<sub>j</sub>, v<sub>k</sub>)</span> bersisian dengan simpul <span class="mono">v<sub>j</sub></span> dan <span class="mono">v<sub>k</sub></span>.</li>
            <li><strong>Simpul Terpencil (<em>Isolated</em>):</strong> simpul tanpa sisi bersisian (<span class="mono">d(v) = 0</span>).</li>
            <li><strong>Simpul Anting-anting (<em>Pendant</em>):</strong> simpul berderajat tepat 1 (<span class="mono">d(v) = 1</span>).</li>
          </ul>
          <ul>
            <li><strong>Graf Kosong (N<sub>n</sub>):</strong> himpunan sisinya kosong (<span class="mono">E = ∅</span>).</li>
            <li><strong>Derajat d(v):</strong> jumlah sisi bersisian dengan simpul v. <span style="color:#be123c; font-weight:700;">Ingat: 1 Loop menyumbang 2 derajat!</span></li>
            <li><strong>Graf Berarah:</strong> dibedakan menjadi <strong>d<sub>in</sub>(v)</strong> (panah masuk ke v) dan <strong>d<sub>out</sub>(v)</strong> (panah keluar dari v). Pada graf berarah berlaku: <span class="mono">&Sigma;d<sub>in</sub> = &Sigma;d<sub>out</sub> = |E|</span>!</li>
          </ul>
        </div>
        <div class="tip-box tip-cyan" style="margin-bottom:0;">
          <strong>🔎 Cara Cepat Menghitung d<sub>in</sub> &amp; d<sub>out</sub> pada G₄ (Slide 37):</strong><br/>
          Simpul 1: ada 2 panah masuk (dari 2 &amp; 3) dan 1 panah keluar (ke 2) &rArr; <span class="mono">d<sub>in</sub>(1) = 2, d<sub>out</sub>(1) = 1</span>.<br/>
          Simpul 4: ada 1 panah masuk (dari 2) dan 2 panah keluar (ke 2 &amp; 3) &rArr; <span class="mono">d<sub>in</sub>(4) = 1, d<sub>out</sub>(4) = 2</span>. <em>(Catatan teliti Slide 37: baris ke-4 slide tertulis <span class="mono">d<sub>out</sub>(3)=2</span>, maksudnya adalah <span class="mono">d<sub>out</sub>(4)=2</span>!).</em>
        </div>
      </div>

      <div class="study-card">
        <h3>🤝 Lemma Jabat Tangan (Handshaking Lemma) &amp; Pengecek Otomatis</h3>
        <div class="content-grid-2">
          <div>
            <div class="formula-box">
              &Sigma;<sub>v&isin;V</sub> d(v) = 2|E| &nbsp;&nbsp;(Selalu GENAP!)
            </div>
            <p><strong>Teorema Akibat (Corollary — Slide 40):</strong> Untuk sembarang graf G, banyaknya simpul berderajat <strong>ganjil</strong> selalu <strong>genap</strong>! Tidak mungkin ada graf dengan jumlah simpul ganjil sebanyak bilangan ganjil.</p>
            <div class="tip-box tip-rose">
              <strong>📌 Contoh Kuis 2020 (Slide 46–47):</strong><br/>
              "Di labtek V ada 25 telepon. Mungkinkah setiap telepon terhubung ke tepat 7 telepon lain?"<br/>
              &rArr; <span class="mono">&Sigma;d(v) = 25 &times; 7 = 175</span> (Ganjil!). Karena melanggar Lemma Jabat Tangan, jawabannya <strong>TIDAK MUNGKIN</strong>!
            </div>
          </div>

          <div class="gate-sim-box" style="margin-bottom:0;">
            <h4>🧪 Uji Barisan Derajat (Dari Slide 41 &amp; 43–45)</h4>
            <p class="muted-text">Ketik derajat simpul dipisah koma, atau klik contoh soal slide:</p>
            <div class="preset-bar">
              <button class="preset-chip" data-deg-preset="2, 3, 1, 1, 2" type="button">2,3,1,1,2</button>
              <button class="preset-chip" data-deg-preset="2, 3, 3, 4, 4" type="button">2,3,3,4,4</button>
              <button class="preset-chip" data-deg-preset="5, 2, 3, 2, 4" type="button">5,2,3,2,4</button>
              <button class="preset-chip" data-deg-preset="4, 4, 3, 2, 3" type="button">4,4,3,2,3</button>
              <button class="preset-chip" data-deg-preset="3, 3, 2, 3, 2" type="button">3,3,2,3,2</button>
              <button class="preset-chip" data-deg-preset="4, 4, 1, 3, 2" type="button">4,4,1,3,2</button>
            </div>
            <div class="input-row">
              <input id="deg-input" class="field-input" type="text" value="${degreeInput}" placeholder="Contoh: 4, 4, 3, 2, 3"/>
              <button id="deg-check-btn" class="btn btn-primary btn-sm" type="button">Cek!</button>
            </div>
            ${
              res.validInput
                ? `<div class="tip-box ${res.simplePossible ? 'tip-mint' : 'tip-rose'}" style="margin:0;">
                    <div><strong>Jumlah Simpul (n):</strong> ${res.n} | <strong>&Sigma;d(v):</strong> ${res.sum} (${res.anyGraphPossible ? 'Genap ✓' : 'Ganjil ✗'}) | <strong>Simpul Ganjil:</strong> ${res.oddCount}</div>
                    <div style="margin-top:6px;">
                      <strong>Graf Umum (boleh loop/ganda):</strong> ${res.anyGraphPossible ? '✅ Mungkin (' + res.sum / 2 + ' sisi)' : '❌ Tidak Mungkin'}<br/>
                      <strong>Graf Sederhana (tanpa loop/ganda):</strong> ${res.simplePossible ? '✅ Mungkin' : '❌ Tidak Mungkin'}
                    </div>
                    <small style="display:block; margin-top:6px;">${res.simpleReason}</small>
                  </div>`
                : `<div class="tip-box tip-rose">Masukkan bilangan bulat positif dipisah koma!</div>`
            }
          </div>
        </div>
        <div class="tip-box" style="margin-top:12px;">
          <strong>🔍 Catatan Teliti Slide 45 (d):</strong> Pada teks jawaban tertulis <strong>(4, 4, 1, 3, 2): Tidak mungkin</strong> karena simpul 1 &amp; 2 berderajat 4 harus bertetangga dengan seluruh simpul lain, memaksa simpul berderajat 1 minimal berderajat 2 (kontradiksi!). Infografis kotak hijau di bagian bawah slide sempat salah cetak kata "Mungkin", jadi ikuti penalaran teks yang benar ya!
        </div>
      </div>`;
    }

    if (subId === 'graf-khusus') {
      return `
      <div class="content-grid-2">
        <div class="study-card">
          <h3>🛤️ Lintasan, Sirkuit, Keterhubungan &amp; Upagraf</h3>
          <ul>
            <li><strong>Lintasan (<em>Path</em>):</strong> barisan simpul &amp; sisi <span class="mono">v₀, e₁, v₁, ..., vₙ</span>. Panjang lintasan = <strong>jumlah sisi</strong> yang dilalui.</li>
            <li><strong>Siklus / Sirkuit:</strong> lintasan yang berawal dan berakhir pada <strong>simpul yang sama</strong>.</li>
            <li><strong>Graf Terhubung:</strong> setiap pasang simpul punya lintasan. <strong>Komponen graf:</strong> jumlah maksimum upagraf terhubung.</li>
            <li><strong>Graf Berarah Terhubung Kuat (<em>Strongly Connected</em>):</strong> untuk setiap pasang simpul <span class="mono">u, v</span>, ada lintasan berarah <span class="mono">u &rarr; v</span> DAN <span class="mono">v &rarr; u</span>. Jika hanya terhubung saat arahnya dibuang, disebut <strong>Terhubung Lemah</strong>.</li>
            <li><strong>Upagraf (<em>Subgraph</em>):</strong> <span class="mono">V₁ &sube; V</span> dan <span class="mono">E₁ &sube; E</span>. Jika <span class="mono">V₁ = V</span> (memuat semua simpul), disebut <strong>Upagraf Merentang (<em>Spanning Subgraph</em>)</strong>!</li>
          </ul>
        </div>

        <div class="study-card">
          <h3>✂️ Cut-Set pada Graf Terhubung (Slide 61–63)</h3>
          <p><strong>Cut-Set</strong> adalah himpunan <strong>MINIMAL</strong> sisi yang jika dibuang membuat graf terhubung G terputus menjadi <strong>2 komponen</strong>.</p>
          <div class="svg-diagram-box" style="margin:8px 0;">
            <svg viewBox="0 0 340 120" width="330" height="115">
              <!-- Left diamond a,b,c,d -->
              <line x1="35" y1="60" x2="80" y2="22" stroke="#EF4444" stroke-width="2.4"/>
              <line x1="80" y1="22" x2="125" y2="60" stroke="#475569" stroke-width="2.2"/>
              <line x1="35" y1="60" x2="80" y2="98" stroke="#475569" stroke-width="2.2"/>
              <line x1="80" y1="98" x2="125" y2="60" stroke="#EF4444" stroke-width="2.4"/>
              <!-- Bridge c-e -->
              <line x1="125" y1="60" x2="215" y2="60" stroke="#10B981" stroke-width="3.2"/>
              <text x="170" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">jembatan (c,e)</text>
              <!-- Right diamond e,f,g,h -->
              <line x1="215" y1="60" x2="260" y2="22" stroke="#475569" stroke-width="2.2"/>
              <line x1="260" y1="22" x2="305" y2="60" stroke="#475569" stroke-width="2.2"/>
              <line x1="215" y1="60" x2="260" y2="98" stroke="#475569" stroke-width="2.2"/>
              <line x1="260" y1="98" x2="305" y2="60" stroke="#475569" stroke-width="2.2"/>
              <!-- Vertices -->
              <circle cx="35" cy="60" r="10" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/><text x="35" y="64" text-anchor="middle" font-size="11" font-weight="800">a</text>
              <circle cx="80" cy="22" r="10" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/><text x="80" y="26" text-anchor="middle" font-size="11" font-weight="800">b</text>
              <circle cx="125" cy="60" r="10" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/><text x="125" y="64" text-anchor="middle" font-size="11" font-weight="800">c</text>
              <circle cx="80" cy="98" r="10" fill="#BAE6FD" stroke="#1E293B" stroke-width="2"/><text x="80" y="102" text-anchor="middle" font-size="11" font-weight="800">d</text>
              <circle cx="215" cy="60" r="10" fill="#DDD6FE" stroke="#1E293B" stroke-width="2"/><text x="215" y="64" text-anchor="middle" font-size="11" font-weight="800">e</text>
              <circle cx="260" cy="22" r="10" fill="#DDD6FE" stroke="#1E293B" stroke-width="2"/><text x="260" y="26" text-anchor="middle" font-size="11" font-weight="800">f</text>
              <circle cx="305" cy="60" r="10" fill="#DDD6FE" stroke="#1E293B" stroke-width="2"/><text x="305" y="64" text-anchor="middle" font-size="11" font-weight="800">g</text>
              <circle cx="260" cy="98" r="10" fill="#DDD6FE" stroke="#1E293B" stroke-width="2"/><text x="260" y="102" text-anchor="middle" font-size="11" font-weight="800">h</text>
            </svg>
          </div>
          <div class="tip-box tip-rose">
            <strong>⚠️ Syarat Minimal!</strong> Suatu himpunan sisi BUKAN cut-set jika di dalamnya masih mengandung himpunan bagian yang sudah merupakan cut-set! (Contoh: <span class="mono">{(a,b), (a,d), (c,d)}</span> bukan cut-set karena <span class="mono">{(a,d), (c,d)}</span> saja sudah memutus graf).
          </div>
          <p><strong>Jawaban Latihan 3 (Slide 62–63) — Total 13 Cut-Set:</strong></p>
          <ul style="margin:0;">
            <li>1 jembatan (<em>bridge</em>): <span class="mono">{(c, e)}</span></li>
            <li>6 pasang dari siklus kiri <span class="mono">(a,b,c,d)</span>: pilih 2 sisi dari 4 sisi (<span class="mono">C(4,2) = 6</span>, contoh merah: <span class="mono">{(a,b), (c,d)}</span>)</li>
            <li>6 pasang dari siklus kanan <span class="mono">(e,f,g,h)</span>: pilih 2 sisi dari 4 sisi (<span class="mono">C(4,2) = 6</span>)</li>
          </ul>
        </div>
      </div>

      <div class="study-card">
        <h3>🌟 4 Graf Khusus yang Sering Keluar di Quiz &amp; UAS</h3>
        <div class="content-grid-2">
          <div class="tip-box tip-cyan">
            <h4>1. Graf Lengkap (<span class="mono">K<sub>n</sub></span>)</h4>
            Setiap simpul terhubung ke semua simpul lainnya.<br/>
            <strong>Jumlah sisi:</strong> <span class="mono">n(n &minus; 1) / 2</span><br/>
            <small>K₁=0, K₂=1, K₃=3, K₄=6, K₅=10, K₆=15, K₁₀=45.</small>
          </div>
          <div class="tip-box">
            <h4>2. Graf Lingkaran (<span class="mono">C<sub>n</sub></span>) &amp; Graf Teratur</h4>
            • <strong>C<sub>n</sub>:</strong> graf sederhana di mana setiap simpul berderajat tepat <strong>2</strong>.<br/>
            • <strong>Graf Teratur derajat r:</strong> setiap simpul berderajat sama = <span class="mono">r</span>. Jumlah sisi = <span class="mono">n·r / 2</span>.
          </div>
        </div>

        <div class="tip-box tip-mint">
          <h4>3. Graf Bipartit <span class="mono">G(V₁, V₂)</span> — Slide 70–74</h4>
          <p style="margin:4px 0;">Himpunan simpul dapat dipisah menjadi dua kelompok saling lepas <span class="mono">V₁</span> dan <span class="mono">V₂</span> sehingga <strong>setiap sisi</strong> menghubungkan simpul di <span class="mono">V₁</span> ke simpul di <span class="mono">V₂</span> (tidak ada sisi di dalam kelompok yang sama!).</p>
          <p style="margin:4px 0;"><strong>🔑 Ciri Cepat Mengenali Bipartit:</strong> Graf adalah bipartit <strong>JIKA DAN HANYA JIKA</strong> tidak memiliki siklus dengan panjang ganjil (misal segitiga panjang 3 &rarr; BUKAN bipartit!). Contoh Kubus Q₃ (Slide 73–74) adalah bipartit dengan <span class="mono">V₁ = {1, 4, 6, 7}</span> dan <span class="mono">V₂ = {2, 3, 5, 8}</span>.</p>
        </div>
      </div>`;
    }

    if (subId === 'graf-matriks') {
      const g = MATRIX_GRAPHS[activeMatrixGraph];
      return `
      <div class="study-card" style="background:linear-gradient(135deg,#F5F3FF,#FFFFFF);">
        <h3>📖 Panduan Pemula: Cara Menyusun 3 Matriks Graf Tanpa Tertukar</h3>
        <div class="content-grid-3" style="margin-bottom:0;">
          <div class="tip-box" style="margin:0;">
            <strong>1. Matriks Ketetanggaan (n &times; n)</strong><br/>
            Baris = simpul asal, Kolom = simpul tujuan.<br/>
            • Ada 1 sisi: isi <strong>1</strong>.<br/>
            • Sisi ganda: isi <strong>jumlah sisinya (2, 3, ...)</strong>.<br/>
            • Loop di graf tak-berarah: diagonal isi <strong>2</strong> (Slide 82); di graf berarah biasanya <strong>1</strong>.
          </div>
          <div class="tip-box tip-cyan" style="margin:0;">
            <strong>2. Matriks Bersisian (n &times; m)</strong><br/>
            Baris = simpul, Kolom = sisi (<span class="mono">e₁, e₂, ...</span>).<br/>
            • Tak-berarah: isi <strong>1</strong> jika simpul menyentuh sisi (setiap kolom punya dua angka 1, kecuali loop hanya satu angka 1).<br/>
            • Berarah: <strong>+1</strong> keluar dari simpul, <strong>&minus;1</strong> masuk ke simpul, <strong>0</strong> tidak bersisian.
          </div>
          <div class="tip-box tip-mint" style="margin:0;">
            <strong>3. Senarai Ketetanggaan (Adjacency List)</strong><br/>
            Daftar tetangga yang terhubung langsung ke tiap simpul. Pada graf berarah cukup tulis <strong>simpul terminal</strong> (tujuan ujung panah) saja!
          </div>
        </div>
      </div>

      <div class="study-card">
        <h3>🧮 Explorer 3 Representasi Graf (Matriks Ketetanggaan, Bersisian, &amp; Senarai)</h3>
        <p>Pilih salah satu contoh graf dari slide kuliah di bawah ini untuk membandingkan gambar graf dan ketiga representasinya sekaligus!</p>
        <div class="preset-bar">
          <button class="preset-chip ${activeMatrixGraph === 'g1' ? 'active' : ''}" data-mat-g="g1" type="button">G₁ Sederhana</button>
          <button class="preset-chip ${activeMatrixGraph === 'g3' ? 'active' : ''}" data-mat-g="g3" type="button">G₃ Ganda + Loop</button>
          <button class="preset-chip ${activeMatrixGraph === 'g4' ? 'active' : ''}" data-mat-g="g4" type="button">G₄ Graf Berarah</button>
          <button class="preset-chip ${activeMatrixGraph === 'weighted' ? 'active' : ''}" data-mat-g="weighted" type="button">Graf Berbobot</button>
        </div>

        <div class="tip-box tip-cyan">
          <strong>${g.title}</strong><br/>
          <span>${g.note}</span>
        </div>

        <div class="content-grid-2">
          <div>
            <h4>Visual Graf</h4>
            <div class="svg-diagram-box">${g.svg}</div>
            <h4>3. Senarai Ketetanggaan (Adjacency List)</h4>
            <table class="nice-table">
              <thead><tr><th>Simpul</th><th>Simpul Tetangga / Terminal</th></tr></thead>
              <tbody>
                ${g.adjList.map((r) => `<tr><td><strong>${r.node}</strong></td><td class="mono">${r.list}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>

          <div>
            <h4>1. Matriks Ketetanggaan (Adjacency Matrix, <span class="mono">n &times; n</span>)</h4>
            <p class="muted-text" style="margin-top:0;">Baris = asal, Kolom = tujuan.</p>
            ${renderMatrixHTML(g.adj, g.vertices, g.vertices)}

            ${
              g.inc
                ? `<h4>2. Matriks Bersisian (Incidency Matrix, <span class="mono">n &times; m</span>)</h4>
                   <p class="muted-text" style="margin-top:0;">Baris = simpul, Kolom = sisi.</p>
                   ${renderMatrixHTML(
                     g.inc,
                     g.edges.map((e) => e.name),
                     g.vertices
                   )}`
                : `<div class="tip-box" style="margin-top:14px;">Matriks bersisian biasanya dipakai untuk graf tak berbobot. Pada graf berbobot digunakan matriks bobot/ketetanggaan di atas.</div>`
            }
          </div>
        </div>
      </div>`;
    }

    // graf-isomorfik
    return `
    <div class="content-grid-2">
      <div class="study-card">
        <h3>🪞 Graf Isomorfik (Slide 95–112)</h3>
        <p>Dua graf <span class="mono">G₁</span> dan <span class="mono">G₂</span> disebut <strong>isomorfik</strong> jika strukturnya sama persis (ada korespondensi satu-satu antara simpul-simpulnya yang menjaga hubungan ketetanggaan), hanya berbeda penamaan dan tata letak gambar.</p>
        <h4>3 Syarat Perlu + Langkah Cek ke-4 (Wajib!):</h4>
        <ol class="step-list">
          <li>Mempunyai <strong>jumlah simpul</strong> yang sama (<span class="mono">|V₁| = |V₂|</span>).</li>
          <li>Mempunyai <strong>jumlah sisi</strong> yang sama (<span class="mono">|E₁| = |E₂|</span>).</li>
          <li>Mempunyai <strong>multiset derajat simpul</strong> yang sama persis.</li>
          <li><strong>Cek Struktur/Visual:</strong> Pasangkan simpul berderajat unik, cek tetangga-tetangganya, serta cek <strong>panjang siklus terkecil</strong> (jika satu graf punya segitiga panjang 3 dan satunya tidak, pasti TIDAK isomorfik!).</li>
        </ol>
        <div class="tip-box tip-rose">
          <strong>🔍 Wajib Cek Visual / Panjang Sirkuit!</strong><br/>
          Pada <strong>Latihan Kuis 2020 (Slide 106–107)</strong>: dua graf berjumlah 6 simpul dan semuanya berderajat 3 (memenuhi ketiga syarat!), NAMUN <strong>TIDAK isomorfik</strong> karena graf kiri punya sirkuit minimal panjang <strong>4</strong>, sedangkan graf kanan punya sirkuit segitiga panjang <strong>3</strong>!
        </div>
        <div class="tip-box tip-mint">
          <strong>✅ Jawaban Kuis 2022 (Slide 108–109):</strong> Kedua graf 5 simpul bersifat <strong>Isomorfik</strong> dengan korespondensi: <span class="mono">a&harr;5, b&harr;3, c&harr;1, d&harr;2, e&harr;4</span>!
        </div>
      </div>

      <div class="study-card">
        <h3>🗺️ Graf Planar &amp; Teorema Kuratowski (Slide 112–124)</h3>
        <ul>
          <li><strong>Graf Planar:</strong> dapat digambarkan di bidang datar tanpa sisi saling berpotongan (contoh: <span class="mono">K₄</span> adalah planar!).</li>
          <li><strong>Graf Bidang (<em>Plane Graph</em>):</strong> graf planar yang sudah digambar tanpa persilangan sisi.</li>
          <li><strong>Aplikasi:</strong> Desain papan sirkuit <strong>IC / PCB</strong> agar jalur kawat listrik tidak saling bersilangan dan memicu interferensi!</li>
        </ul>
        <div class="svg-diagram-box" style="margin:10px 0;">
          <svg viewBox="0 0 360 130" width="350" height="125">
            <!-- K4 planar -->
            <rect x="20" y="30" width="55" height="55" fill="none" stroke="#10B981" stroke-width="2.2"/>
            <line x1="20" y1="85" x2="75" y2="30" stroke="#10B981" stroke-width="2.2"/>
            <path d="M 20 30 Q 85 -8 75 85" fill="none" stroke="#10B981" stroke-width="2.2"/>
            <circle cx="20" cy="30" r="4" fill="#1E293B"/><circle cx="75" cy="30" r="4" fill="#1E293B"/>
            <circle cx="20" cy="85" r="4" fill="#1E293B"/><circle cx="75" cy="85" r="4" fill="#1E293B"/>
            <text x="50" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">K₄ (Planar ✓)</text>

            <!-- K5 non-planar -->
            <polygon points="175,20 140,48 154,90 196,90 210,48" fill="none" stroke="#EF4444" stroke-width="2"/>
            <line x1="175" y1="20" x2="154" y2="90" stroke="#EF4444" stroke-width="1.8"/>
            <line x1="175" y1="20" x2="196" y2="90" stroke="#EF4444" stroke-width="1.8"/>
            <line x1="140" y1="48" x2="210" y2="48" stroke="#EF4444" stroke-width="1.8"/>
            <line x1="140" y1="48" x2="196" y2="90" stroke="#EF4444" stroke-width="1.8"/>
            <line x1="210" y1="48" x2="154" y2="90" stroke="#EF4444" stroke-width="1.8"/>
            <text x="175" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">K₅ (Non-Planar ✗)</text>

            <!-- K3,3 non-planar -->
            <line x1="265" y1="28" x2="265" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="265" y1="28" x2="300" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="265" y1="28" x2="335" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="300" y1="28" x2="265" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="300" y1="28" x2="300" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="300" y1="28" x2="335" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="335" y1="28" x2="265" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="335" y1="28" x2="300" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <line x1="335" y1="28" x2="335" y2="88" stroke="#8B5CF6" stroke-width="1.8"/>
            <circle cx="265" cy="28" r="4" fill="#EF4444"/><circle cx="300" cy="28" r="4" fill="#EF4444"/><circle cx="335" cy="28" r="4" fill="#EF4444"/>
            <circle cx="265" cy="88" r="4" fill="#0EA5E9"/><circle cx="300" cy="88" r="4" fill="#0EA5E9"/><circle cx="335" cy="88" r="4" fill="#0EA5E9"/>
            <text x="300" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">K₃,₃ (Non-Planar ✗)</text>
          </svg>
        </div>
        <div class="tip-box tip-cyan">
          <strong>📜 Teorema Kuratowski (Kazimierz Kuratowski):</strong><br/>
          Graf G bersifat <strong>planar</strong> jika dan hanya jika ia <strong>tidak mengandung upagraf</strong> yang isomorfik atau <strong>homeomorfik</strong> (diperoleh dengan menambah/membuang simpul berderajat 2) dengan <strong>K₅</strong> (min simpul) atau <strong>K₃,₃</strong> (min sisi / <em>Utility Problem</em>)!
        </div>
      </div>
    </div>`;
  }

  function attachListeners(container, refreshFn) {
    container.querySelectorAll('[data-deg-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        degreeInput = btn.getAttribute('data-deg-preset');
        refreshFn();
      });
    });

    const degBtn = container.querySelector('#deg-check-btn');
    const degInp = container.querySelector('#deg-input');
    if (degBtn && degInp) {
      const submit = () => {
        degreeInput = degInp.value;
        refreshFn();
      };
      degBtn.addEventListener('click', submit);
      degInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') submit();
      });
    }

    container.querySelectorAll('[data-mat-g]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMatrixGraph = btn.getAttribute('data-mat-g');
        refreshFn();
      });
    });
  }

  global.MatdisGraf = {
    renderSection,
    attachListeners
  };
})(window);
