/**
 * Matdis Studio — Tantangan Praktik Interaktif (Rangkai Sirkuit, Bangun Graf, Bangun Tree/MST)
 * & Soal ESSAI UAS dengan Koreksi Otomatis
 */
(function (global) {
  // ==================== BOOLEAN EXPRESSION EVALUATOR (FOR ESSAY CHECKING) ====================
  function parseAndEvalBool(exprRaw, varNames, envBits) {
    let s = (exprRaw || '').trim();
    if (!s) return { ok: false };
    // Normalize common user notations: Y = ..., F(...) = ..., spaces, overline, multiplication
    s = s.replace(/^[YF]\s*(\([^)]*\))?\s*=\s*/i, '');
    s = s.replace(/[’`]/g, "'");
    s = s.replace(/\s+/g, '');
    // Replace lowercase variables with uppercase if needed
    varNames.forEach((v) => {
      s = s.replace(new RegExp(v, 'gi'), v.toUpperCase());
    });

    // Tokenize into variables, constants, operators, parens, prime '
    const tokens = [];
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '+' || ch === '(' || ch === ')' || ch === "'") {
        tokens.push(ch);
      } else if (ch === '·' || ch === '.' || ch === '*') {
        tokens.push('*');
      } else if (ch === '0' || ch === '1') {
        tokens.push(ch);
      } else if (varNames.map((v) => v.toUpperCase()).includes(ch)) {
        tokens.push(ch);
      } else {
        return { ok: false };
      }
    }

    // Insert implicit AND * between: (var|const|')|') followed by (var|const|'(')
    const expanded = [];
    for (let i = 0; i < tokens.length; i++) {
      const cur = tokens[i];
      expanded.push(cur);
      if (i + 1 < tokens.length) {
        const nxt = tokens[i + 1];
        const curEnd = cur !== '+' && cur !== '*' && cur !== '(';
        const nxtStart = nxt !== '+' && nxt !== '*' && nxt !== ')' && nxt !== "'";
        if (curEnd && nxtStart) {
          expanded.push('*');
        }
      }
    }

    let pos = 0;
    function parseOr() {
      let left = parseAnd();
      while (pos < expanded.length && expanded[pos] === '+') {
        pos++;
        const right = parseAnd();
        left = left | right;
      }
      return left;
    }
    function parseAnd() {
      let left = parseUnary();
      while (pos < expanded.length && expanded[pos] === '*') {
        pos++;
        const right = parseUnary();
        left = left & right;
      }
      return left;
    }
    function parseUnary() {
      let val = parsePrimary();
      while (pos < expanded.length && expanded[pos] === "'") {
        pos++;
        val = val ? 0 : 1;
      }
      return val;
    }
    function parsePrimary() {
      if (pos >= expanded.length) throw new Error('EOF');
      const tok = expanded[pos++];
      if (tok === '(') {
        const inner = parseOr();
        if (expanded[pos] !== ')') throw new Error('Paren');
        pos++;
        return inner;
      }
      if (tok === '0') return 0;
      if (tok === '1') return 1;
      const idx = varNames.map((v) => v.toUpperCase()).indexOf(tok);
      if (idx === -1) throw new Error('Var');
      return envBits[idx];
    }

    try {
      const val = parseOr();
      if (pos !== expanded.length) return { ok: false };
      return { ok: true, val };
    } catch {
      return { ok: false };
    }
  }

  function countBoolLiterals(exprRaw, varNames) {
    let s = (exprRaw || '').replace(/^[YF]\s*(\([^)]*\))?\s*=\s*/i, '');
    let count = 0;
    const set = new Set(varNames.map((v) => v.toUpperCase()));
    for (const ch of s.toUpperCase()) {
      if (set.has(ch)) count++;
    }
    return count;
  }

  // ==================== 1. INTERACTIVE CIRCUIT BUILDER CHALLENGES ====================
  const CIRCUIT_CHALLENGES = [
    {
      id: 'cb1',
      title: 'Tantangan 1: Rangkai Soal K-Map 1 — Y = Σm(0, 2, 3)',
      prompt: 'Sederhanakan Y = Σm(0, 2, 3) (hasil K-Map = A + B′) lalu rangkai menggunakan maksimal 2 gerbang logika!',
      vars: ['A', 'B'],
      targetFn: (A, B) => (A | (B ? 0 : 1)) & 1,
      maxGates: 2,
      hint: 'Pasang G1 = NOT(B) untuk mendapat B′, lalu G2 = OR(A, G1), dan arahkan Output Y = G2!'
    },
    {
      id: 'cb2',
      title: 'Tantangan 2: Rangkai Soal K-Map 3 — Y = Σm(1, 2, 3, 5, 7)',
      prompt: 'Hasil penyederhanaan Σm(1,2,3,5,7) adalah Y = C + A′B. Bangun rangkaiannya dengan A, B, C (maksimal 3 gerbang)!',
      vars: ['A', 'B', 'C'],
      targetFn: (A, B, C) => (C | ((A ? 0 : 1) & B)) & 1,
      maxGates: 3,
      hint: 'G1 = NOT(A), G2 = AND(G1, B) untuk suku A′B, lalu G3 = OR(G2, C), Output Y = G3!'
    },
    {
      id: 'cb3',
      title: 'Tantangan 3: Rangkaian Lampu Jalan (Slide 44–45) — Y = A + B·C′',
      prompt: 'A = Switch, B = Timer Malam, C = Sensor Cahaya. Lampu (Y) menyala jika A=1 ATAU (B=1 dan C=0). Rangkai gerbangnya!',
      vars: ['A', 'B', 'C'],
      targetFn: (A, B, C) => (A | (B & (C ? 0 : 1))) & 1,
      maxGates: 3,
      hint: 'G1 = NOT(C), G2 = AND(B, G1), G3 = OR(A, G2), Output Y = G3.'
    },
    {
      id: 'cb4',
      title: 'Tantangan 4: Rangkai Komparator Kesamaan (XNOR: Y = 1 jika A == B)',
      prompt: 'Bangun rangkaian agar Output Y = 1 saat A dan B bernilai sama (0,0 atau 1,1). Boleh pakai 1 gerbang XNOR atau kombinasi gerbang dasar!',
      vars: ['A', 'B'],
      targetFn: (A, B) => (A === B ? 1 : 0),
      maxGates: 5,
      hint: 'Cara singkat: cukup 1 gerbang G1 = XNOR(A, B) lalu Output Y = G1! Atau pakai 2 NOT + 2 AND + 1 OR untuk AB + A′B′.'
    }
  ];

  let cbState = {
    idx: 0,
    gates: [{ type: 'NOT', in1: 'B', in2: 'A' }, { type: 'OR', in1: 'A', in2: 'G1' }],
    outputSource: 'G2',
    checked: false,
    showHint: false
  };

  function resetCBChallenge(newIdx) {
    const ch = CIRCUIT_CHALLENGES[newIdx];
    cbState = {
      idx: newIdx,
      gates: [{ type: 'NOT', in1: ch.vars[ch.vars.length - 1], in2: ch.vars[0] }],
      outputSource: 'G1',
      checked: false,
      showHint: false
    };
  }

  function evalCircuitUser(vars, gates, outputSource, envMap) {
    const vals = { ...envMap };
    gates.forEach((g, i) => {
      const a = vals[g.in1] ?? 0;
      const b = vals[g.in2] ?? 0;
      let res = 0;
      if (g.type === 'NOT') res = a ? 0 : 1;
      else if (g.type === 'AND') res = a & b;
      else if (g.type === 'OR') res = a | b;
      else if (g.type === 'NAND') res = (a & b) ? 0 : 1;
      else if (g.type === 'NOR') res = (a | b) ? 0 : 1;
      else if (g.type === 'XOR') res = a ^ b;
      else if (g.type === 'XNOR') res = (a ^ b) ? 0 : 1;
      vals['G' + (i + 1)] = res;
    });
    return vals[outputSource] ?? 0;
  }

  function renderCircuitBuilderSVG(ch, gates, outputSource) {
    const h = Math.max(170, 50 + gates.length * 56);
    const w = 520;
    const gateX = 210;
    let svg = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a; border-radius:12px;">`;

    // Input labels
    ch.vars.forEach((v, i) => {
      const y = 38 + i * 38;
      svg += `<rect x="16" y="${y - 14}" width="42" height="28" rx="7" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
              <text x="37" y="${y + 5}" text-anchor="middle" fill="#FFF" font-family="JetBrains Mono" font-size="13" font-weight="700">${v}</text>`;
    });

    const nodePositions = {};
    ch.vars.forEach((v, i) => {
      nodePositions[v] = { x: 58, y: 38 + i * 38 };
    });

    gates.forEach((g, i) => {
      const gy = 40 + i * 54;
      const gName = 'G' + (i + 1);
      nodePositions[gName] = { x: gateX + 76, y: gy };
      const p1 = nodePositions[g.in1] || { x: 58, y: gy };
      const p2 = nodePositions[g.in2] || { x: 58, y: gy };

      if (g.type === 'NOT') {
        svg += `<path d="M ${p1.x} ${p1.y} C ${p1.x + 50} ${p1.y}, ${gateX - 50} ${gy}, ${gateX} ${gy}" fill="none" stroke="#94A3B8" stroke-width="2"/>`;
        svg += `<text x="${gateX - 18}" y="${gy - 6}" font-size="10" fill="#CBD5E1" font-family="JetBrains Mono">${g.in1}</text>`;
      } else {
        svg += `<path d="M ${p1.x} ${p1.y} C ${p1.x + 50} ${p1.y}, ${gateX - 50} ${gy - 10}, ${gateX} ${gy - 10}" fill="none" stroke="#94A3B8" stroke-width="2"/>`;
        svg += `<path d="M ${p2.x} ${p2.y} C ${p2.x + 50} ${p2.y}, ${gateX - 50} ${gy + 10}, ${gateX} ${gy + 10}" fill="none" stroke="#38BDF8" stroke-width="2"/>`;
        svg += `<text x="${gateX - 20}" y="${gy - 13}" font-size="10" fill="#CBD5E1" font-family="JetBrains Mono">${g.in1}</text>`;
        svg += `<text x="${gateX - 20}" y="${gy + 18}" font-size="10" fill="#7DD3FC" font-family="JetBrains Mono">${g.in2}</text>`;
      }

      svg += `<rect x="${gateX}" y="${gy - 18}" width="76" height="36" rx="10" fill="#1E293B" stroke="#F59E0B" stroke-width="2.4"/>
              <text x="${gateX + 38}" y="${gy + 5}" text-anchor="middle" fill="#FEF3C7" font-family="Fredoka" font-size="12.5" font-weight="700">${gName}: ${g.type}</text>`;
    });

    const outP = nodePositions[outputSource] || { x: 58, y: h / 2 };
    const finalY = h / 2;
    svg += `<path d="M ${outP.x} ${outP.y} C ${outP.x + 40} ${outP.y}, 410 ${finalY}, 450 ${finalY}" fill="none" stroke="#34D399" stroke-width="3"/>`;
    svg += `<circle cx="472" cy="${finalY}" r="22" fill="#10B981" stroke="#ECFDF5" stroke-width="2.6"/>
            <text x="472" y="${finalY + 5}" text-anchor="middle" fill="#FFF" font-family="JetBrains Mono" font-size="13" font-weight="800">Y</text>`;
    svg += `</svg>`;
    return svg;
  }

  // ==================== 2. INTERACTIVE GRAPH BUILDER CHALLENGES ====================
  const GRAPH_CHALLENGES = [
    {
      id: 'gb1',
      title: 'Tantangan Graf 1: Bangun Graf Sederhana Derajat (4, 4, 3, 2, 3)',
      prompt: 'Klik 2 simpul bergantian untuk menggambar sisi! Hubungkan ke-5 simpul sehingga derajatnya membentuk barisan {4, 4, 3, 2, 3} (urutan bebas, tanpa sisi ganda/loop).',
      nodes: [
        { id: '1', x: 160, y: 34 },
        { id: '2', x: 265, y: 105 },
        { id: '3', x: 220, y: 215 },
        { id: '4', x: 100, y: 215 },
        { id: '5', x: 55, y: 105 }
      ],
      hint: 'Pilih dua simpul yang berderajat 4 (hubungkan ke semua simpul lain!), lalu atur 1 sisi tambahan agar dua simpul lain berderajat 3 dan satu simpul berderajat 2!',
      check: (nodes, edges) => {
        const degs = nodes.map((n) => edges.filter(([u, v]) => u === n.id || v === n.id).length).sort((a, b) => a - b);
        const ok = JSON.stringify(degs) === JSON.stringify([2, 3, 3, 4, 4]);
        return {
          ok,
          msg: ok
            ? `🎉 Hebat! Derajat simpulmu [${degs.join(', ')}] tepat sekali membentuk graf sederhana (4, 4, 3, 2, 3) dengan ${edges.length} sisi!`
            : `Belum cocok! Derajat simpulmu saat ini (urut): [${degs.join(', ')}], padahal targetnya adalah [2, 3, 3, 4, 4].`
        };
      }
    },
    {
      id: 'gb2',
      title: 'Tantangan Graf 2: Buat Graf dengan Sirkuit Euler (4 Simpul)',
      prompt: 'Hubungkan ke-4 simpul (A, B, C, D) menjadi satu graf TERHUBUNG yang memiliki Sirkuit Euler (minimal 4 sisi)!',
      nodes: [
        { id: 'A', x: 90, y: 48 },
        { id: 'B', x: 230, y: 48 },
        { id: 'C', x: 230, y: 188 },
        { id: 'D', x: 90, y: 188 }
      ],
      hint: 'Syarat Sirkuit Euler: graf harus terhubung dan SEMUA simpul berderajat GENAP (>0). Cukup buat siklus segi empat A-B-C-D-A (masing-masing berderajat 2)!',
      check: (nodes, edges) => {
        const degs = nodes.map((n) => edges.filter(([u, v]) => u === n.id || v === n.id).length);
        const connected = isGraphConnected(nodes.map((n) => n.id), edges);
        const allEven = degs.every((d) => d > 0 && d % 2 === 0);
        const ok = connected && allEven;
        return {
          ok,
          msg: ok
            ? '🎉 Mantap! Grafmu terhubung dan semua simpulnya berderajat genap — pasti punya Sirkuit Euler!'
            : !connected
            ? 'Graf belum terhubung ke semua 4 simpul!'
            : `Ada simpul berderajat ganjil (${degs.join(', ')}). Ingat: Sirkuit Euler mewajibkan SEMUA simpul berderajat genap!`
        };
      }
    },
    {
      id: 'gb3',
      title: 'Tantangan Graf 3: Bangun Graf Bipartit Lengkap K₂,₃',
      prompt: 'Buat graf Bipartit lengkap antara kelompok kiri/atas {1, 2} dan kanan/bawah {3, 4, 5}. Jangan sampai ada sisi di dalam kelompok yang sama!',
      nodes: [
        { id: '1', x: 105, y: 55 },
        { id: '2', x: 215, y: 55 },
        { id: '3', x: 60, y: 185 },
        { id: '4', x: 160, y: 185 },
        { id: '5', x: 260, y: 185 }
      ],
      hint: 'Hubungkan simpul 1 ke {3, 4, 5} dan simpul 2 ke {3, 4, 5}. Total = 6 sisi, dan tidak boleh ada sisi (1,2) atau sesama {3,4,5}!',
      check: (nodes, edges) => {
        const v1 = new Set(['1', '2']);
        const v2 = new Set(['3', '4', '5']);
        const bad = edges.some(([u, v]) => (v1.has(u) && v1.has(v)) || (v2.has(u) && v2.has(v)));
        const ok = !bad && edges.length === 6;
        return {
          ok,
          msg: ok
            ? '🎉 Sempurna! Kamu baru saja membangun graf Bipartit Lengkap K₂,₃ dengan 6 sisi!'
            : bad
            ? '⚠️ Ada sisi yang menghubungkan simpul di kelompok yang sama (melanggar aturan Bipartit)!'
            : `Baru ada ${edges.length} sisi yang menghubungkan V₁ ke V₂ — K₂,₃ harus memiliki tepat 6 sisi!`
        };
      }
    }
  ];

  let gbState = {
    idx: 0,
    edges: [],
    selectedNode: null,
    feedback: null,
    showHint: false
  };

  function isGraphConnected(nodeIds, edges) {
    if (nodeIds.length === 0) return true;
    const adj = {};
    nodeIds.forEach((id) => (adj[id] = []));
    edges.forEach(([u, v]) => {
      if (adj[u] && adj[v]) {
        adj[u].push(v);
        adj[v].push(u);
      }
    });
    const vis = new Set([nodeIds[0]]);
    const q = [nodeIds[0]];
    while (q.length > 0) {
      const cur = q.shift();
      for (const nxt of adj[cur]) {
        if (!vis.has(nxt)) {
          vis.add(nxt);
          q.push(nxt);
        }
      }
    }
    return vis.size === nodeIds.length;
  }

  // ==================== 3. INTERACTIVE TREE / MST / CUT-SET BUILDER CHALLENGES ====================
  const TREE_CHALLENGES = [
    {
      id: 'tb1',
      mode: 'mst',
      title: 'Tantangan Tree 1: Minimum Spanning Tree (Graf Slide 84)',
      prompt: 'Klik sisi-sisi pada graf berbobot di bawah untuk memilih Pohon Merentang Minimum (MST) yang menghubungkan semua 5 simpul dengan TOTAL BOBOT TERKECIL!',
      nodes: [
        { id: 'a', x: 165, y: 30 },
        { id: 'b', x: 265, y: 95 },
        { id: 'c', x: 265, y: 195 },
        { id: 'd', x: 65, y: 195 },
        { id: 'e', x: 65, y: 95 }
      ],
      edges: [
        { u: 'a', v: 'e', w: 10 },
        { u: 'a', v: 'b', w: 12 },
        { u: 'e', v: 'b', w: 8 },
        { u: 'b', v: 'c', w: 9 },
        { u: 'b', v: 'd', w: 11 },
        { u: 'c', v: 'd', w: 14 },
        { u: 'e', v: 'd', w: 15 }
      ],
      optimalWeight: 38,
      hint: 'Pakai Kruskal: urutkan bobot terkecil → e-b (8), b-c (9), a-e (10), b-d (11). Total = 38!'
    },
    {
      id: 'tb2',
      mode: 'mst',
      title: 'Tantangan Tree 2: MST Jaringan Fiber 6 Kota',
      prompt: 'Pilih 5 sisi untuk menghubungkan seluruh 6 kota tanpa siklus dengan total bobot minimum!',
      nodes: [
        { id: '1', x: 60, y: 50 },
        { id: '2', x: 165, y: 35 },
        { id: '3', x: 110, y: 165 },
        { id: '4', x: 245, y: 115 },
        { id: '5', x: 215, y: 200 },
        { id: '6', x: 305, y: 190 }
      ],
      edges: [
        { u: '1', v: '2', w: 4 },
        { u: '1', v: '3', w: 2 },
        { u: '2', v: '3', w: 1 },
        { u: '2', v: '4', w: 5 },
        { u: '3', v: '5', w: 6 },
        { u: '4', v: '5', w: 3 },
        { u: '4', v: '6', w: 2 },
        { u: '5', v: '6', w: 4 }
      ],
      optimalWeight: 13,
      hint: 'Ambil sisi termurah tanpa siklus: 2-3(1), 1-3(2), 4-6(2), 4-5(3), lalu penghubung 2-4(5). Total = 13!'
    },
    {
      id: 'tb3',
      mode: 'cutset',
      title: 'Tantangan Graf/Cut-Set 3: Cari Cut-Set Minimal (Slide 62)',
      prompt: 'Klik sisi yang ingin DIBUANG untuk memutus graf ini menjadi tepat 2 komponen secara MINIMAL (tidak boleh membuang sisi berlebih)!',
      nodes: [
        { id: 'a', x: 35, y: 115 },
        { id: 'b', x: 90, y: 45 },
        { id: 'c', x: 145, y: 115 },
        { id: 'd', x: 90, y: 185 },
        { id: 'e', x: 215, y: 115 },
        { id: 'f', x: 270, y: 45 },
        { id: 'g', x: 325, y: 115 },
        { id: 'h', x: 270, y: 185 }
      ],
      edges: [
        { u: 'a', v: 'b', w: '' },
        { u: 'b', v: 'c', w: '' },
        { u: 'c', v: 'd', w: '' },
        { u: 'a', v: 'd', w: '' },
        { u: 'c', v: 'e', w: '' },
        { u: 'e', v: 'f', w: '' },
        { u: 'f', v: 'g', w: '' },
        { u: 'g', v: 'h', w: '' },
        { u: 'e', v: 'h', w: '' }
      ],
      hint: 'Bisa pilih jembatan {(c,e)} saja (1 sisi!), ATAU pilih tepat 2 sisi dari siklus kiri (a-b-c-d), ATAU tepat 2 sisi dari siklus kanan (e-f-g-h)!'
    }
  ];

  let tbState = {
    idx: 0,
    selectedEdges: new Set(),
    feedback: null,
    showHint: false
  };

  function countComponents(nodeIds, edges) {
    const adj = {};
    nodeIds.forEach((id) => (adj[id] = []));
    edges.forEach((e) => {
      adj[e.u].push(e.v);
      adj[e.v].push(e.u);
    });
    const vis = new Set();
    let comps = 0;
    for (const id of nodeIds) {
      if (!vis.has(id)) {
        comps++;
        const q = [id];
        vis.add(id);
        while (q.length > 0) {
          const cur = q.shift();
          for (const nxt of adj[cur]) {
            if (!vis.has(nxt)) {
              vis.add(nxt);
              q.push(nxt);
            }
          }
        }
      }
    }
    return comps;
  }

  // ==================== 4. ESSAI INTERAKTIF UAS ====================
  const ESSAY_QUESTIONS = [
    {
      id: 'e1',
      badge: 'Essai 1 • Kisi-Kisi #2 (Aljabar Boolean & Minterm)',
      q: 'Sederhanakan fungsi minterms 2 variabel Y = Σm(0, 2, 3) menggunakan Aljabar Boolean / K-Map. Tuliskan hasil akhir Y =',
      kind: 'bool',
      vars: ['A', 'B'],
      targetExpr: "A + B'",
      maxLiterals: 2,
      placeholder: "Contoh format: A + B'",
      solution: "Y = m₀ + m₂ + m₃ = A′B′ + AB′ + AB = B′(A′+A) + AB = B′ + AB = B′ + A = A + B′ (Hukum 11b)."
    },
    {
      id: 'e2',
      badge: 'Essai 2 • Kisi-Kisi #2 (Soal 3 K-Map)',
      q: 'Sederhanakan Y = Σm(1, 2, 3, 5, 7) dengan variabel A, B, C! Tuliskan hasil akhirnya (Y = ...):',
      kind: 'bool',
      vars: ['A', 'B', 'C'],
      targetExpr: "C + A'B",
      maxLiterals: 3,
      placeholder: "Contoh format: C + A'B",
      solution: 'Quad (1,3,5,7) menghasilkan C; Pair overlap (2,3) menghasilkan A′B. Jadi Y = C + A′B.'
    },
    {
      id: 'e3',
      badge: 'Essai 3 • Kisi-Kisi #2 (Soal 4 K-Map Rolling)',
      q: 'Sederhanakan fungsi 3 variabel Y = Σm(0, 2, 4, 6, 7)! Tuliskan persamaan akhirnya (Y = ...):',
      kind: 'bool',
      vars: ['A', 'B', 'C'],
      targetExpr: "C' + AB",
      maxLiterals: 3,
      placeholder: "Contoh format: C' + AB",
      solution: 'Quad Rolling (0,2,4,6) menghasilkan C′; Pair (6,7) menghasilkan AB. Jadi Y = C′ + AB.'
    },
    {
      id: 'e4',
      badge: 'Essai 4 • Kisi-Kisi #2 (Soal 5 K-Map 4 Variabel)',
      q: 'Sederhanakan fungsi 4 variabel Y = Σm(1, 3, 5, 7, 9, 11, 13, 15) menggunakan A, B, C, D!',
      kind: 'bool',
      vars: ['A', 'B', 'C', 'D'],
      targetExpr: 'D',
      maxLiterals: 1,
      placeholder: 'Contoh format: D',
      solution: 'Kedelapan minterm membentuk 1 Octet di kolom 01 dan 11 yang menghilangkan A, B, dan C, sehingga tersisa Y = D.'
    },
    {
      id: 'e5',
      badge: 'Essai 5 • Aljabar Boolean (Hukum De Morgan)',
      q: 'Sederhanakan ekspresi F(x, y) = (x′y′)′ · x menggunakan hukum De Morgan dan identitas! (Gunakan huruf x, y):',
      kind: 'bool',
      vars: ['X', 'Y'],
      targetExpr: 'X',
      maxLiterals: 1,
      placeholder: 'Contoh: x',
      solution: '(x′y′)′ · x = (x + y) · x = x (Hukum De Morgan lalu Hukum Penyerapan!).'
    },
    {
      id: 'e6',
      badge: 'Essai 6 • Kisi-Kisi #1 (Konversi Desimal → Biner, No Kalkulator)',
      q: 'Konversikan bilangan Desimal 173₁₀ ke dalam bilangan BINER secara manual:',
      kind: 'text',
      accepted: ['10101101'],
      placeholder: 'Contoh: 10101101',
      solution: '173 = 128 + 32 + 8 + 4 + 1 → posisi 128(1), 64(0), 32(1), 16(0), 8(1), 4(1), 2(0), 1(1) = 10101101₂.'
    },
    {
      id: 'e7',
      badge: 'Essai 7 • Kisi-Kisi #1 (Konversi Oktal → Heksadesimal)',
      q: 'Konversikan bilangan Oktal 375₈ ke dalam bilangan HEKSADESIMAL (gunakan jembatan 3-bit ke 4-bit biner):',
      kind: 'text',
      accepted: ['FD'],
      placeholder: 'Contoh: FD',
      solution: '3=011, 7=111, 5=101 → Biner = 011111101 = 1111 1101 → 1111=F, 1101=D → FD₁₆.'
    },
    {
      id: 'e8',
      badge: 'Essai 8 • Kisi-Kisi #1 (Konversi Heksadesimal → Desimal)',
      q: 'Konversikan bilangan Heksadesimal 2F₁₆ ke dalam bilangan DESIMAL secara manual:',
      kind: 'text',
      accepted: ['47'],
      placeholder: 'Contoh: 47',
      solution: '2×16¹ + 15×16⁰ = 32 + 15 = 47₁₀.'
    },
    {
      id: 'e9',
      badge: 'Essai 9 • Teori Graf (Lemma Jabat Tangan)',
      q: 'Sebuah graf memiliki 6 simpul dengan derajat masing-masing 2, 3, 3, 4, 4, 2. Berapakah jumlah SISI (|E|) graf tersebut?',
      kind: 'text',
      accepted: ['9'],
      placeholder: 'Masukkan angka saja, misal: 9',
      solution: 'Σd(v) = 2 + 3 + 3 + 4 + 4 + 2 = 18. Karena Σd(v) = 2|E|, maka |E| = 18 / 2 = 9 sisi.'
    },
    {
      id: 'e10',
      badge: 'Essai 10 • Teori Graf (Graf Lengkap Kn)',
      q: 'Berapa jumlah sisi pada graf lengkap K₈ (8 simpul saling terhubung semua)?',
      kind: 'text',
      accepted: ['28'],
      placeholder: 'Masukkan angka saja, misal: 28',
      solution: 'Jumlah sisi Kn = n(n − 1)/2 = 8 × 7 / 2 = 28 sisi.'
    },
    {
      id: 'e11',
      badge: 'Essai 11 • Tree (Hutan / Forest)',
      q: 'Sebuah hutan (forest) memiliki 20 simpul dan terbagi menjadi 4 komponen pohon yang terpisah. Berapakah jumlah sisi seluruhnya?',
      kind: 'text',
      accepted: ['16'],
      placeholder: 'Masukkan angka saja',
      solution: 'Untuk hutan dengan n simpul dan k komponen pohon, jumlah sisi = n − k = 20 − 4 = 16 sisi.'
    },
    {
      id: 'e12',
      badge: 'Essai 12 • Tree (Binary Tree Traversal)',
      q: 'Untuk pohon biner dengan akar A; anak A adalah B (kiri) dan C (kanan); anak B adalah D (kiri) dan E (kanan); anak C adalah F (kiri) dan G (kanan). Tuliskan urutan traversal POSTORDER-nya (pisahkan spasi atau tanda strip):',
      kind: 'order',
      accepted: ['DEBFGCA'],
      placeholder: 'Contoh: D E B F G C A',
      solution: 'Postorder (Kiri → Kanan → Root): Subpohon B (D, E, B), Subpohon C (F, G, C), terakhir Root A → D - E - B - F - G - C - A.'
    }
  ];

  let essayState = {
    idx: 0,
    answers: {},
    checked: {},
    showKey: {}
  };

  // ==================== UI RENDERERS FOR BUILDERS & ESSAY ====================
  function renderMode(mode, root, addXP, onBackToMenu) {
    if (mode === 'circuit-builder') {
      renderCircuitBuilder(root, addXP, onBackToMenu);
    } else if (mode === 'graph-builder') {
      renderGraphBuilder(root, addXP, onBackToMenu);
    } else if (mode === 'tree-builder') {
      renderTreeBuilder(root, addXP, onBackToMenu);
    } else if (mode === 'essay') {
      renderEssayMode(root, addXP, onBackToMenu);
    }
  }

  function renderCircuitBuilder(root, addXP, onBack) {
    const ch = CIRCUIT_CHALLENGES[cbState.idx];
    const totalRows = 1 << ch.vars.length;
    const rows = [];
    let allMatch = true;
    for (let m = 0; m < totalRows; m++) {
      const bits = m.toString(2).padStart(ch.vars.length, '0').split('').map(Number);
      const env = {};
      ch.vars.forEach((v, i) => (env[v] = bits[i]));
      const target = ch.targetFn(...bits);
      const userOut = evalCircuitUser(ch.vars, cbState.gates, cbState.outputSource, env);
      const ok = target === userOut;
      if (!ok) allMatch = false;
      rows.push({ bits, target, userOut, ok });
    }

    const availableOutputs = [...ch.vars, ...cbState.gates.map((_, i) => 'G' + (i + 1))];

    root.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-topbar">
          <div>
            <strong>🔌 Tantangan Merangkai Gerbang Logika</strong>
            <span class="badge badge-orange" style="margin-left:8px;">Tantangan ${cbState.idx + 1} / ${CIRCUIT_CHALLENGES.length}</span>
          </div>
          <button id="cb-back" class="btn btn-sm btn-ghost" type="button">✕ Kembali ke Menu Quiz</button>
        </div>

        <div class="preset-bar">
          ${CIRCUIT_CHALLENGES.map(
            (c, i) => `<button class="preset-chip ${cbState.idx === i ? 'active' : ''}" data-cb-pick="${i}" type="button">Soal ${i + 1}</button>`
          ).join('')}
        </div>

        <div class="tip-box tip-cyan">
          <strong>${ch.title}</strong><br/>
          <span>${ch.prompt}</span>
        </div>

        <div class="builder-layout">
          <div>
            <h4>1. Papan Rakit Gerbang Logika</h4>
            ${cbState.gates
              .map((g, i) => {
                const allowedIn = [...ch.vars, ...Array.from({ length: i }, (_, k) => 'G' + (k + 1))];
                return `
                <div class="gate-row-builder">
                  <strong class="mono">G${i + 1}</strong>
                  <select data-cb-type="${i}">
                    ${['NOT', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR']
                      .map((t) => `<option value="${t}" ${g.type === t ? 'selected' : ''}>${t}</option>`)
                      .join('')}
                  </select>
                  <span>In 1:</span>
                  <select data-cb-in1="${i}">
                    ${allowedIn.map((inp) => `<option value="${inp}" ${g.in1 === inp ? 'selected' : ''}>${inp}</option>`).join('')}
                  </select>
                  ${
                    g.type !== 'NOT'
                      ? `<span>In 2:</span>
                         <select data-cb-in2="${i}">
                           ${allowedIn.map((inp) => `<option value="${inp}" ${g.in2 === inp ? 'selected' : ''}>${inp}</option>`).join('')}
                         </select>`
                      : ''
                  }
                  ${
                    cbState.gates.length > 1
                      ? `<button class="btn btn-sm btn-ghost" data-cb-del="${i}" type="button" title="Hapus gerbang">🗑</button>`
                      : ''
                  }
                </div>`;
              })
              .join('')}

            <div class="input-row" style="align-items:center; margin-top:10px;">
              <button id="cb-add" class="btn btn-sm btn-secondary" type="button">+ Tambah Gerbang</button>
              <strong>Output Akhir Y =</strong>
              <select id="cb-out" class="field-select" style="padding:6px 10px; font-size:0.9rem;">
                ${availableOutputs.map((o) => `<option value="${o}" ${cbState.outputSource === o ? 'selected' : ''}>${o}</option>`).join('')}
              </select>
            </div>

            <div class="input-row" style="margin-top:12px;">
              <button id="cb-test" class="btn btn-primary" type="button">⚡ Uji Rangkaian!</button>
              <button id="cb-hint-btn" class="btn btn-ghost btn-sm" type="button">${cbState.showHint ? 'Tutup' : '💡'} Petunjuk</button>
            </div>

            ${
              cbState.showHint
                ? `<div class="tip-box">${ch.hint}</div>`
                : ''
            }
            ${
              cbState.checked
                ? `<div class="tip-box ${allMatch ? 'tip-mint' : 'tip-rose'}">
                    ${
                      allMatch
                        ? `🎉 <strong>BENAR! (+35 XP)</strong> Seluruh ${totalRows} baris tabel kebenaran cocok sempurna! ${
                            cbState.gates.length <= ch.maxGates
                              ? 'Rangkaianmu juga sangat efisien!'
                              : `(Tips: coba ringkas lagi agar pakai ≤ ${ch.maxGates} gerbang!)`
                          }`
                        : `😿 <strong>Belum cocok semua.</strong> Periksa baris yang bertanda ❌ pada tabel di sebelah kanan!`
                    }
                  </div>`
                : ''
            }
          </div>

          <div>
            <h4>2. Pratinjau Rangkaian &amp; Uji Kebenaran Live</h4>
            <div style="overflow-x:auto; margin-bottom:12px;">
              ${renderCircuitBuilderSVG(ch, cbState.gates, cbState.outputSource)}
            </div>
            <div class="table-wrap">
              <table class="nice-table tt-table">
                <thead>
                  <tr>${ch.vars.map((v) => `<th>${v}</th>`).join('')}<th>Target Y</th><th>Rangkaianmu</th><th>Status</th></tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (r) => `<tr class="${r.ok ? 'row-highlight' : 'row-zero'}">
                        ${r.bits.map((b) => `<td>${b}</td>`).join('')}
                        <td><strong>${r.target}</strong></td>
                        <td><strong>${r.userOut}</strong></td>
                        <td>${r.ok ? '✅' : '❌'}</td>
                      </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>`;

    root.querySelector('#cb-back').addEventListener('click', onBack);
    root.querySelectorAll('[data-cb-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        resetCBChallenge(parseInt(btn.getAttribute('data-cb-pick'), 10));
        renderCircuitBuilder(root, addXP, onBack);
      });
    });

    root.querySelectorAll('[data-cb-type]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const i = parseInt(sel.getAttribute('data-cb-type'), 10);
        cbState.gates[i].type = sel.value;
        cbState.checked = false;
        renderCircuitBuilder(root, addXP, onBack);
      });
    });
    root.querySelectorAll('[data-cb-in1]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const i = parseInt(sel.getAttribute('data-cb-in1'), 10);
        cbState.gates[i].in1 = sel.value;
        cbState.checked = false;
        renderCircuitBuilder(root, addXP, onBack);
      });
    });
    root.querySelectorAll('[data-cb-in2]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const i = parseInt(sel.getAttribute('data-cb-in2'), 10);
        cbState.gates[i].in2 = sel.value;
        cbState.checked = false;
        renderCircuitBuilder(root, addXP, onBack);
      });
    });
    root.querySelectorAll('[data-cb-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.getAttribute('data-cb-del'), 10);
        cbState.gates.splice(i, 1);
        cbState.gates.forEach((g, idx) => {
          const valid = new Set([...ch.vars, ...Array.from({ length: idx }, (_, k) => 'G' + (k + 1))]);
          if (!valid.has(g.in1)) g.in1 = ch.vars[0];
          if (!valid.has(g.in2)) g.in2 = ch.vars[0];
        });
        cbState.outputSource = 'G' + cbState.gates.length;
        cbState.checked = false;
        renderCircuitBuilder(root, addXP, onBack);
      });
    });

    root.querySelector('#cb-add').addEventListener('click', () => {
      if (cbState.gates.length >= 6) return;
      const newIdx = cbState.gates.length + 1;
      cbState.gates.push({ type: 'AND', in1: ch.vars[0], in2: 'G' + (newIdx - 1) });
      cbState.outputSource = 'G' + newIdx;
      cbState.checked = false;
      renderCircuitBuilder(root, addXP, onBack);
    });

    root.querySelector('#cb-out').addEventListener('change', (e) => {
      cbState.outputSource = e.target.value;
      cbState.checked = false;
      renderCircuitBuilder(root, addXP, onBack);
    });

    root.querySelector('#cb-hint-btn').addEventListener('click', () => {
      cbState.showHint = !cbState.showHint;
      renderCircuitBuilder(root, addXP, onBack);
    });

    root.querySelector('#cb-test').addEventListener('click', () => {
      cbState.checked = true;
      if (allMatch) {
        addXP(35);
        global.MatdisMascots.showToast('karna', 'Keren! Rangkaian buatanmu lolos 100% uji tabel kebenaran! (+35 XP)', 'cheer');
      }
      renderCircuitBuilder(root, addXP, onBack);
    });
  }

  function renderGraphBuilder(root, addXP, onBack) {
    const ch = GRAPH_CHALLENGES[gbState.idx];
    const degMap = {};
    ch.nodes.forEach((n) => (degMap[n.id] = 0));
    gbState.edges.forEach(([u, v]) => {
      degMap[u]++;
      degMap[v]++;
    });

    const nodeLookup = {};
    ch.nodes.forEach((n) => (nodeLookup[n.id] = n));

    root.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-topbar">
          <div>
            <strong>🐙 Tantangan Menggambar Graf Interaktif</strong>
            <span class="badge badge-purple" style="margin-left:8px;">Tantangan ${gbState.idx + 1} / ${GRAPH_CHALLENGES.length}</span>
          </div>
          <button id="gb-back" class="btn btn-sm btn-ghost" type="button">✕ Kembali ke Menu Quiz</button>
        </div>

        <div class="preset-bar">
          ${GRAPH_CHALLENGES.map(
            (g, i) => `<button class="preset-chip ${gbState.idx === i ? 'active' : ''}" data-gb-pick="${i}" type="button">Tantangan ${i + 1}</button>`
          ).join('')}
        </div>

        <div class="tip-box tip-cyan">
          <strong>${ch.title}</strong><br/>
          <span>${ch.prompt}</span>
        </div>

        <div class="builder-layout">
          <div class="builder-svg-board">
            <svg viewBox="0 0 320 245" width="320" height="245">
              ${gbState.edges
                .map(([u, v], eIdx) => {
                  const p1 = nodeLookup[u];
                  const p2 = nodeLookup[v];
                  return `<line class="svg-edge-click" data-gb-edge="${eIdx}" x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#6366F1" stroke-width="4" stroke-linecap="round"/>`;
                })
                .join('')}
              ${ch.nodes
                .map((n) => {
                  const isSel = gbState.selectedNode === n.id;
                  return `
                  <g class="svg-node-click" data-gb-node="${n.id}">
                    <circle cx="${n.x}" cy="${n.y}" r="21" fill="${isSel ? '#F59E0B' : '#EEF2FF'}" stroke="${isSel ? '#B45309' : '#1E293B'}" stroke-width="3"/>
                    <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-family="Fredoka" font-size="14" font-weight="700" fill="#1E293B">${n.id}</text>
                    <rect x="${n.x - 16}" y="${n.y + 22}" width="32" height="16" rx="6" fill="#1E293B"/>
                    <text x="${n.x}" y="${n.y + 33}" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#FFF">d=${degMap[n.id]}</text>
                  </g>`;
                })
                .join('')}
            </svg>
            <p class="muted-text" style="margin:4px 0 0;">💡 Klik simpul pertama lalu simpul kedua untuk pasang/lepas sisi (atau klik langsung garis sisinya).</p>
          </div>

          <div>
            <h4>Status Graf Buatanmu</h4>
            <div class="formula-box">
              <div><strong>Jumlah Simpul:</strong> ${ch.nodes.length}</div>
              <div><strong>Jumlah Sisi (|E|):</strong> ${gbState.edges.length}</div>
              <div><strong>Derajat tiap simpul:</strong> ${ch.nodes.map((n) => `${n.id}:${degMap[n.id]}`).join(', ')}</div>
              <div><strong>Sisi aktif:</strong> ${gbState.edges.map(([u, v]) => `(${u},${v})`).join(', ') || 'Belum ada'}</div>
            </div>
            <div class="input-row">
              <button id="gb-check" class="btn btn-primary" type="button">✓ Periksa Graf Saya!</button>
              <button id="gb-reset" class="btn btn-ghost btn-sm" type="button">🗑 Hapus Semua Sisi</button>
              <button id="gb-hint" class="btn btn-ghost btn-sm" type="button">${gbState.showHint ? 'Tutup' : '💡'} Petunjuk</button>
            </div>
            ${gbState.showHint ? `<div class="tip-box">${ch.hint}</div>` : ''}
            ${
              gbState.feedback
                ? `<div class="tip-box ${gbState.feedback.ok ? 'tip-mint' : 'tip-rose'}">${gbState.feedback.msg}</div>`
                : ''
            }
          </div>
        </div>
      </div>`;

    root.querySelector('#gb-back').addEventListener('click', onBack);
    root.querySelectorAll('[data-gb-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gbState = { idx: parseInt(btn.getAttribute('data-gb-pick'), 10), edges: [], selectedNode: null, feedback: null, showHint: false };
        renderGraphBuilder(root, addXP, onBack);
      });
    });

    root.querySelectorAll('[data-gb-node]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-gb-node');
        gbState.feedback = null;
        if (!gbState.selectedNode) {
          gbState.selectedNode = id;
        } else if (gbState.selectedNode === id) {
          gbState.selectedNode = null;
        } else {
          const u = gbState.selectedNode;
          const v = id;
          const existIdx = gbState.edges.findIndex(([a, b]) => (a === u && b === v) || (a === v && b === u));
          if (existIdx >= 0) gbState.edges.splice(existIdx, 1);
          else gbState.edges.push([u, v]);
          gbState.selectedNode = null;
        }
        renderGraphBuilder(root, addXP, onBack);
      });
    });

    root.querySelectorAll('[data-gb-edge]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-gb-edge'), 10);
        gbState.edges.splice(idx, 1);
        gbState.feedback = null;
        renderGraphBuilder(root, addXP, onBack);
      });
    });

    root.querySelector('#gb-reset').addEventListener('click', () => {
      gbState.edges = [];
      gbState.selectedNode = null;
      gbState.feedback = null;
      renderGraphBuilder(root, addXP, onBack);
    });
    root.querySelector('#gb-hint').addEventListener('click', () => {
      gbState.showHint = !gbState.showHint;
      renderGraphBuilder(root, addXP, onBack);
    });
    root.querySelector('#gb-check').addEventListener('click', () => {
      gbState.feedback = ch.check(ch.nodes, gbState.edges);
      if (gbState.feedback.ok) {
        addXP(35);
        global.MatdisMascots.showToast('grafi', 'Mantap! Graf buatanmu memenuhi seluruh syarat! (+35 XP)', 'cheer');
      }
      renderGraphBuilder(root, addXP, onBack);
    });
  }

  function renderTreeBuilder(root, addXP, onBack) {
    const ch = TREE_CHALLENGES[tbState.idx];
    const nodeLookup = {};
    ch.nodes.forEach((n) => (nodeLookup[n.id] = n));

    const chosenList = Array.from(tbState.selectedEdges).map((idx) => ch.edges[idx]);
    const totalWeight = chosenList.reduce((sum, e) => sum + (Number(e.w) || 0), 0);

    root.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-topbar">
          <div>
            <strong>🌳 Tantangan Membangun Tree (MST) &amp; Cut-Set Interaktif</strong>
            <span class="badge badge-mint" style="margin-left:8px;">Tantangan ${tbState.idx + 1} / ${TREE_CHALLENGES.length}</span>
          </div>
          <button id="tb-back" class="btn btn-sm btn-ghost" type="button">✕ Kembali ke Menu Quiz</button>
        </div>

        <div class="preset-bar">
          ${TREE_CHALLENGES.map(
            (t, i) => `<button class="preset-chip ${tbState.idx === i ? 'active' : ''}" data-tb-pick="${i}" type="button">Tantangan ${i + 1}</button>`
          ).join('')}
        </div>

        <div class="tip-box tip-mint">
          <strong>${ch.title}</strong><br/>
          <span>${ch.prompt}</span>
        </div>

        <div class="builder-layout">
          <div class="builder-svg-board">
            <svg viewBox="0 0 360 230" width="350" height="225">
              ${ch.edges
                .map((e, eIdx) => {
                  const p1 = nodeLookup[e.u];
                  const p2 = nodeLookup[e.v];
                  const selected = tbState.selectedEdges.has(eIdx);
                  const mx = (p1.x + p2.x) / 2;
                  const my = (p1.y + p2.y) / 2;
                  const strokeCol = ch.mode === 'cutset' ? (selected ? '#EF4444' : '#64748B') : selected ? '#10B981' : '#CBD5E1';
                  const dash = ch.mode === 'cutset' && selected ? 'stroke-dasharray="6 4"' : '';
                  return `
                  <g class="svg-edge-click" data-tb-edge="${eIdx}">
                    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="transparent" stroke-width="16"/>
                    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${strokeCol}" stroke-width="${selected ? 5 : 3}" ${dash} stroke-linecap="round"/>
                    ${
                      e.w !== ''
                        ? `<circle cx="${mx}" cy="${my}" r="11" fill="${selected ? '#ECFDF5' : '#FFF'}" stroke="${strokeCol}" stroke-width="1.8"/>
                           <text x="${mx}" y="${my + 4}" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#1E293B">${e.w}</text>`
                        : ''
                    }
                  </g>`;
                })
                .join('')}
              ${ch.nodes
                .map((n) => {
                  return `
                  <circle cx="${n.x}" cy="${n.y}" r="16" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.6"/>
                  <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-family="Fredoka" font-size="13" font-weight="700" fill="#1E293B">${n.id}</text>`;
                })
                .join('')}
            </svg>
            <p class="muted-text" style="margin:4px 0 0;">💡 Klik langsung pada garis sisi (atau angka bobotnya) untuk memilih / membatalkan.</p>
          </div>

          <div>
            <h4>Status Pilihanmu</h4>
            <div class="formula-box">
              <div><strong>Jumlah Simpul (n):</strong> ${ch.nodes.length}</div>
              <div><strong>Sisi Dipilih:</strong> ${chosenList.length} (${chosenList.map((e) => `${e.u}-${e.v}`).join(', ') || 'Belum ada'})</div>
              ${ch.mode === 'mst' ? `<div><strong>Total Bobot Pilihanmu:</strong> ${totalWeight}</div>` : ''}
            </div>
            <div class="input-row">
              <button id="tb-check" class="btn btn-primary" type="button">✓ Periksa Jawaban!</button>
              <button id="tb-reset" class="btn btn-ghost btn-sm" type="button">🔄 Reset</button>
              <button id="tb-hint" class="btn btn-ghost btn-sm" type="button">${tbState.showHint ? 'Tutup' : '💡'} Petunjuk</button>
            </div>
            ${tbState.showHint ? `<div class="tip-box">${ch.hint}</div>` : ''}
            ${
              tbState.feedback
                ? `<div class="tip-box ${tbState.feedback.ok ? 'tip-mint' : 'tip-rose'}">${tbState.feedback.msg}</div>`
                : ''
            }
          </div>
        </div>
      </div>`;

    root.querySelector('#tb-back').addEventListener('click', onBack);
    root.querySelectorAll('[data-tb-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tbState = { idx: parseInt(btn.getAttribute('data-tb-pick'), 10), selectedEdges: new Set(), feedback: null, showHint: false };
        renderTreeBuilder(root, addXP, onBack);
      });
    });

    root.querySelectorAll('[data-tb-edge]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-tb-edge'), 10);
        if (tbState.selectedEdges.has(idx)) tbState.selectedEdges.delete(idx);
        else tbState.selectedEdges.add(idx);
        tbState.feedback = null;
        renderTreeBuilder(root, addXP, onBack);
      });
    });

    root.querySelector('#tb-reset').addEventListener('click', () => {
      tbState.selectedEdges.clear();
      tbState.feedback = null;
      renderTreeBuilder(root, addXP, onBack);
    });
    root.querySelector('#tb-hint').addEventListener('click', () => {
      tbState.showHint = !tbState.showHint;
      renderTreeBuilder(root, addXP, onBack);
    });

    root.querySelector('#tb-check').addEventListener('click', () => {
      const nodeIds = ch.nodes.map((n) => n.id);
      if (ch.mode === 'mst') {
        const needed = ch.nodes.length - 1;
        const comps = countComponents(nodeIds, chosenList);
        if (chosenList.length !== needed) {
          tbState.feedback = {
            ok: false,
            msg: `Tree dengan ${ch.nodes.length} simpul HARUS punya tepat ${needed} sisi! Kamu baru memilih ${chosenList.length} sisi.`
          };
        } else if (comps !== 1) {
          tbState.feedback = {
            ok: false,
            msg: `Graf masih terpisah menjadi ${comps} komponen (berarti ada siklus di suatu tempat dan ada simpul yang belum terhubung)!`
          };
        } else if (totalWeight > ch.optimalWeight) {
          tbState.feedback = {
            ok: false,
            msg: `Sudah menjadi Spanning Tree (bobot ${totalWeight}), tetapi belum MINIMUM! Masih bisa ditekan sampai bobot ${ch.optimalWeight}.`
          };
        } else {
          tbState.feedback = {
            ok: true,
            msg: `🎉 SEMPURNA! (+35 XP) Kamu berhasil membangun Minimum Spanning Tree dengan ${needed} sisi dan total bobot minimum ${totalWeight}!`
          };
          addXP(35);
          global.MatdisMascots.showToast('bini', 'Brilian! Minimum Spanning Tree tercapai tanpa siklus! (+35 XP)', 'cheer');
        }
      } else {
        // Cut-set validation: remaining edges must produce >= 2 components, AND removing any single edge from chosenEdges returns to 1 component (minimality!)
        const remaining = ch.edges.filter((_, idx) => !tbState.selectedEdges.has(idx));
        const comps = countComponents(nodeIds, remaining);
        if (chosenList.length === 0 || comps < 2) {
          tbState.feedback = { ok: false, msg: 'Graf belum terputus menjadi 2 komponen!' };
        } else {
          // Check minimality: putting ANY single removed edge back should reconnect the graph (comps === 1)
          let redundant = false;
          for (const remIdx of tbState.selectedEdges) {
            const testRem = ch.edges.filter((_, idx) => !tbState.selectedEdges.has(idx) || idx === remIdx);
            if (countComponents(nodeIds, testRem) >= 2) {
              redundant = true;
              break;
            }
          }
          if (redundant) {
            tbState.feedback = {
              ok: false,
              msg: '⚠️ Himpunanmu berhasil memutus graf, TAPI TIDAK MINIMAL (masih ada sisi berlebih yang sebenarnya tidak perlu dibuang)!'
            };
          } else {
            tbState.feedback = {
              ok: true,
              msg: `🎉 TEPAT SEKALI! (+35 XP) Sisi yang kamu buang (${chosenList.map((e) => `(${e.u},${e.v})`).join(', ')}) adalah Cut-Set yang sah dan minimal!`
            };
            addXP(35);
            global.MatdisMascots.showToast('grafi', 'Jago! Itu dia Cut-Set minimal yang tepat! (+35 XP)', 'cheer');
          }
        }
      }
      renderTreeBuilder(root, addXP, onBack);
    });
  }

  function renderEssayMode(root, addXP, onBack) {
    const q = ESSAY_QUESTIONS[essayState.idx];
    const userVal = essayState.answers[q.id] || '';
    const checkRes = essayState.checked[q.id];
    const showKey = !!essayState.showKey[q.id];

    root.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-topbar">
          <div>
            <strong>✍️ Mode Soal ESSAI UAS (Koreksi Otomatis + Kunci Langkah)</strong>
            <span class="badge badge-amber" style="margin-left:8px;">Essai ${essayState.idx + 1} / ${ESSAY_QUESTIONS.length}</span>
          </div>
          <button id="es-back" class="btn btn-sm btn-ghost" type="button">✕ Kembali ke Menu Quiz</button>
        </div>

        <div class="preset-bar">
          ${ESSAY_QUESTIONS.map((item, i) => {
            const res = essayState.checked[item.id];
            const mark = res ? (res.ok ? '✅' : '❌') : '';
            return `<button class="preset-chip ${essayState.idx === i ? 'active' : ''}" data-es-pick="${i}" type="button">No.${i + 1} ${mark}</button>`;
          }).join('')}
        </div>

        <div class="quiz-question-row">
          <div>
            <span class="badge badge-purple">${q.badge}</span>
            <div class="quiz-q-text">${q.q}</div>
            ${
              q.id === 'e12'
                ? `<div class="svg-diagram-box" style="margin-bottom:10px;">
                    <svg viewBox="0 0 360 140" width="340" height="130">
                      <line x1="180" y1="24" x2="100" y2="68" stroke="#64748B" stroke-width="2.4"/>
                      <line x1="180" y1="24" x2="260" y2="68" stroke="#64748B" stroke-width="2.4"/>
                      <line x1="100" y1="68" x2="60" y2="115" stroke="#64748B" stroke-width="2.4"/>
                      <line x1="100" y1="68" x2="140" y2="115" stroke="#64748B" stroke-width="2.4"/>
                      <line x1="260" y1="68" x2="220" y2="115" stroke="#64748B" stroke-width="2.4"/>
                      <line x1="260" y1="68" x2="300" y2="115" stroke="#64748B" stroke-width="2.4"/>
                      ${[
                        ['A', 180, 24],
                        ['B', 100, 68],
                        ['C', 260, 68],
                        ['D', 60, 115],
                        ['E', 140, 115],
                        ['F', 220, 115],
                        ['G', 300, 115]
                      ]
                        .map(
                          ([lbl, x, y]) =>
                            `<circle cx="${x}" cy="${y}" r="14" fill="#ECFDF5" stroke="#1E293B" stroke-width="2.2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-weight="800" font-size="12">${lbl}</text>`
                        )
                        .join('')}
                    </svg>
                  </div>`
                : ''
            }
          </div>
          <div class="quiz-mascot-box">
            ${global.MatdisMascots.render('bini', checkRes ? (checkRes.ok ? 'cheer' : 'thinking') : 'happy')}
            <div class="quiz-mascot-say">${checkRes ? (checkRes.ok ? 'Mantap! (+25 XP)' : 'Cek kuncinya yuk!') : 'Tulis jawabanmu!'}</div>
          </div>
        </div>

        ${
          q.kind === 'bool'
            ? `<div class="symbol-bar">
                <span class="muted-text" style="align-self:center; margin-right:4px;">Sisipkan simbol cepat:</span>
                ${["'", '+', '·', '(', ')']
                  .map((sym) => `<button class="sym-btn" data-es-sym="${sym}" type="button">${sym}</button>`)
                  .join('')}
              </div>`
            : ''
        }

        <textarea id="es-input" class="essay-textarea" placeholder="${q.placeholder}">${userVal}</textarea>

        <div class="input-row" style="margin-top:12px;">
          <button id="es-check" class="btn btn-primary" type="button">✓ Koreksi Jawaban</button>
          <button id="es-toggle-key" class="btn btn-secondary" type="button">${showKey ? 'Sembunyikan' : '📖 Lihat'} Kunci &amp; Pembahasan</button>
          <button id="es-next" class="btn btn-ghost" type="button">Soal Berikutnya &rarr;</button>
        </div>

        ${
          checkRes
            ? `<div class="tip-box ${checkRes.ok ? 'tip-mint' : 'tip-rose'}">${checkRes.msg}</div>`
            : ''
        }
        ${
          showKey
            ? `<div class="tip-box tip-cyan">
                <strong>✅ Kunci &amp; Langkah Pembahasan UAS:</strong><br/>
                ${q.solution}
              </div>`
            : ''
        }
      </div>`;

    root.querySelector('#es-back').addEventListener('click', onBack);
    root.querySelectorAll('[data-es-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        essayState.idx = parseInt(btn.getAttribute('data-es-pick'), 10);
        renderEssayMode(root, addXP, onBack);
      });
    });

    const inp = root.querySelector('#es-input');
    inp.addEventListener('input', () => {
      essayState.answers[q.id] = inp.value;
    });

    root.querySelectorAll('[data-es-sym]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sym = btn.getAttribute('data-es-sym');
        const start = inp.selectionStart || inp.value.length;
        const end = inp.selectionEnd || inp.value.length;
        inp.value = inp.value.slice(0, start) + sym + inp.value.slice(end);
        essayState.answers[q.id] = inp.value;
        inp.focus();
        inp.setSelectionRange(start + sym.length, start + sym.length);
      });
    });

    root.querySelector('#es-toggle-key').addEventListener('click', () => {
      essayState.showKey[q.id] = !essayState.showKey[q.id];
      renderEssayMode(root, addXP, onBack);
    });

    root.querySelector('#es-next').addEventListener('click', () => {
      essayState.idx = (essayState.idx + 1) % ESSAY_QUESTIONS.length;
      renderEssayMode(root, addXP, onBack);
    });

    root.querySelector('#es-check').addEventListener('click', () => {
      const val = inp.value.trim();
      essayState.answers[q.id] = val;
      if (!val) {
        essayState.checked[q.id] = { ok: false, msg: 'Isi jawaban terlebih dahulu sebelum dikoreksi!' };
        renderEssayMode(root, addXP, onBack);
        return;
      }

      if (q.kind === 'bool') {
        const total = 1 << q.vars.length;
        let validSyntax = true;
        let matchAll = true;
        for (let m = 0; m < total; m++) {
          const bits = m.toString(2).padStart(q.vars.length, '0').split('').map(Number);
          const u = parseAndEvalBool(val, q.vars, bits);
          const t = parseAndEvalBool(q.targetExpr, q.vars, bits);
          if (!u.ok) {
            validSyntax = false;
            break;
          }
          if (u.val !== t.val) {
            matchAll = false;
            break;
          }
        }
        const litCount = countBoolLiterals(val, q.vars);
        if (!validSyntax) {
          essayState.checked[q.id] = {
            ok: false,
            msg: `Format ekspresi belum terbaca. Gunakan huruf variabel (${q.vars.join(', ')}) serta simbol ', +, dan kurung!`
          };
        } else if (!matchAll) {
          essayState.checked[q.id] = {
            ok: false,
            msg: '❌ Nilai kebenaran ekspresimu belum sama dengan fungsi soal. Klik "Lihat Kunci & Pembahasan" untuk mencocokkan langkahnya!'
          };
        } else if (litCount > q.maxLiterals) {
          essayState.checked[q.id] = {
            ok: false,
            msg: `Ekspresimu sudah ekivalen secara logika, TETAPI belum paling sederhana (masih memakai ${litCount} literal, seharusnya maksimal ${q.maxLiterals} literal)!`
          };
        } else {
          essayState.checked[q.id] = {
            ok: true,
            msg: '🎉 BENAR & PALING SEDERHANA! (+25 XP) Jawaban Boolean-mu tepat sekali!'
          };
          essayState.showKey[q.id] = true;
          addXP(25);
        }
      } else if (q.kind === 'order') {
        const norm = val.toUpperCase().replace(/[^A-Z]/g, '');
        const ok = q.accepted.includes(norm);
        essayState.checked[q.id] = ok
          ? { ok: true, msg: '🎉 BENAR! (+25 XP) Urutan traversal-mu tepat!' }
          : { ok: false, msg: '❌ Urutan belum tepat. Cek lagi urutan Kiri → Kanan → Root!' };
        if (ok) {
          essayState.showKey[q.id] = true;
          addXP(25);
        }
      } else {
        const norm = val.toUpperCase().replace(/\s+/g, '').replace(/^0+(?=\d)/, '');
        const ok = q.accepted.includes(norm);
        essayState.checked[q.id] = ok
          ? { ok: true, msg: '🎉 TEPAT SEKALI! (+25 XP) Perhitungan manualmu akurat!' }
          : { ok: false, msg: '❌ Belum tepat. Cek hitunganmu atau klik "Lihat Kunci & Pembahasan"!' };
        if (ok) {
          essayState.showKey[q.id] = true;
          addXP(25);
        }
      }
      renderEssayMode(root, addXP, onBack);
    });
  }

  global.MatdisBuilders = {
    renderMode,
    CIRCUIT_COUNT: CIRCUIT_CHALLENGES.length,
    GRAPH_COUNT: GRAPH_CHALLENGES.length,
    TREE_COUNT: TREE_CHALLENGES.length,
    ESSAY_COUNT: ESSAY_QUESTIONS.length
  };
})(window);
