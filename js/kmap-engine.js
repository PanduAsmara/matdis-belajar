/**
 * Matdis Studio — Modul 2: Peta Karnaugh (K-Map), Penyederhanaan, & Generator Rangkaian Logika
 * Mencakup PDF 2 (Peta Karnaugh), PDF 3 (Soal K-Map: Contoh + Soal 1-5), & Kisi-Kisi UAS #2.
 */
(function (global) {
  const VARS_LIST = ['A', 'B', 'C', 'D'];
  const GROUP_COLORS = [
    { stroke: '#ef4444', bg: '#fee2e2', text: '#b91c1c' },
    { stroke: '#8b5cf6', bg: '#f3e8ff', text: '#6d28d9' },
    { stroke: '#10b981', bg: '#d1fae5', text: '#047857' },
    { stroke: '#f59e0b', bg: '#fef3c7', text: '#b45309' },
    { stroke: '#06b6d4', bg: '#cffafe', text: '#0e7490' },
    { stroke: '#ec4899', bg: '#fce7f3', text: '#be185d' }
  ];

  const PRESETS = {
    contoh: {
      label: 'Contoh Soal (2 Var)',
      vars: 2,
      minterms: [1, 2, 3],
      algebraSteps: [
        'Y = A′B + AB′ + AB',
        'Y = A′B + (AB′ + AB)  [Asosiatif]',
        'Y = A′B + A(B′ + B)    [Distributif]',
        'Y = A′B + A·1 = A + A′B [Komplemen & Identitas]',
        'Y = A + B              [Hukum 11a: A + A′B = A + B]'
      ]
    },
    soal1: {
      label: 'Soal 1: Σm(0,2,3)',
      vars: 2,
      minterms: [0, 2, 3],
      algebraSteps: [
        'Y = m₀ + m₂ + m₃ = A′B′ + AB′ + AB',
        'Y = (A′B′ + AB′) + AB   [Asosiatif]',
        'Y = B′(A′ + A) + AB     [Distributif]',
        'Y = B′·1 + AB = B′ + AB [Komplemen & Identitas]',
        'Y = B′ + A = A + B′     [Hukum 11b: B′ + BA = B′ + A]'
      ]
    },
    soal2: {
      label: 'Soal 2: Σm(1,3,5,7)',
      vars: 3,
      minterms: [1, 3, 5, 7],
      algebraSteps: [
        'Y = A′B′C + A′BC + AB′C + ABC',
        'Y = A′C(B′ + B) + AC(B′ + B)  [Distributif]',
        'Y = A′C·1 + AC·1 = A′C + AC   [Komplemen & Identitas]',
        'Y = C(A′ + A) = C·1 = C       [Distributif & Komplemen]'
      ]
    },
    soal3: {
      label: 'Soal 3: Σm(1,2,3,5,7)',
      vars: 3,
      minterms: [1, 2, 3, 5, 7],
      algebraSteps: [
        'Y = A′B′C + A′BC′ + A′BC + AB′C + ABC',
        'Y = (A′B′C + A′BC + AB′C + ABC) + A′BC′  [Kelompokkan 4 suku berisi C]',
        'Y = C(A′B′ + A′B + AB′ + AB) + A′BC′',
        'Y = C(A′(B′+B) + A(B′+B)) + A′BC′ = C(A′ + A) + A′BC′',
        'Y = C + C′(A′B)                          [Tulis ulang A′BC′ = C′(A′B)]',
        'Y = C + A′B                              [Hukum 11a: X + X′Z = X + Z]'
      ]
    },
    soal4: {
      label: 'Soal 4: Σm(0,2,4,6,7)',
      vars: 3,
      minterms: [0, 2, 4, 6, 7],
      algebraSteps: [
        'Y = A′B′C′ + A′BC′ + AB′C′ + ABC′ + ABC',
        'Y = A′C′(B′ + B) + AC′(B′ + B) + ABC  [Distributif 4 suku pertama]',
        'Y = A′C′ + AC′ + ABC                  [B′ + B = 1]',
        'Y = C′(A′ + A) + ABC = C′ + C(AB)     [A′ + A = 1]',
        'Y = C′ + AB                           [Hukum 11b: C′ + C(AB) = C′ + AB]'
      ]
    },
    soal5: {
      label: 'Soal 5: Σm(1,3,5,7,9,11,13,15)',
      vars: 4,
      minterms: [1, 3, 5, 7, 9, 11, 13, 15],
      algebraSteps: [
        'Perhatikan semua indeks ganjil memiliki bit paling kanan D = 1:',
        'Y = A′B′C′D + A′B′CD + A′BC′D + A′BCD + AB′C′D + AB′CD + ABC′D + ABCD',
        'Y = A′B′D(C′+C) + A′BD(C′+C) + AB′D(C′+C) + ABD(C′+C)',
        'Y = A′B′D + A′BD + AB′D + ABD',
        'Y = A′D(B′ + B) + AD(B′ + B) = A′D + AD',
        'Y = D(A′ + A) = D'
      ]
    },
    ekstra1: {
      label: 'Ekstra UAS 1: 4 Sudut Σm(0,2,8,10)',
      vars: 4,
      minterms: [0, 2, 8, 10],
      algebraSteps: [
        'Y = m₀ + m₂ + m₈ + m₁₀ = A′B′C′D′ + A′B′CD′ + AB′C′D′ + AB′CD′',
        'Y = A′B′D′(C′ + C) + AB′D′(C′ + C)  [Distributif]',
        'Y = A′B′D′ + AB′D′                   [Komplemen: C′+C = 1]',
        'Y = B′D′(A′ + A) = B′D′              [4 sudut di K-Map = 1 Quad Rolling!]'
      ]
    },
    ekstra2: {
      label: 'Ekstra UAS 2: Σm(0,2,4,5,6,7,8,10,12,14)',
      vars: 4,
      minterms: [0, 2, 4, 5, 6, 7, 8, 10, 12, 14],
      algebraSteps: [
        'Kelompokkan 8 suku genap (bit D = 0) dan sisanya m₅(0101), m₇(0111):',
        'Y = D′(seluruh 8 kombinasi A,B,C) + A′BC′D + A′BCD',
        'Y = D′·1 + A′BD(C′ + C)   [8 suku genap = 1 Octet D′]',
        'Y = D′ + A′BD             [Hukum 11b: D′ + D(A′B) = D′ + A′B]',
        'Y = D′ + A′B              [Hasil akhir Octet + Quad Overlap!]'
      ]
    }
  };

  let labState = {
    vars: 3,
    minterms: new Set([1, 2, 3, 5, 7]),
    activePreset: 'soal3',
    switches: [0, 1, 0, 0]
  };

  function toBin(n, width) {
    return n.toString(2).padStart(width, '0');
  }

  function mintermLabel(idx, nVars) {
    const bits = toBin(idx, nVars);
    return bits
      .split('')
      .map((bit, i) => (bit === '1' ? VARS_LIST[i] : VARS_LIST[i] + '′'))
      .join('');
  }

  // Exact Quine-McCluskey style Prime Implicant & Minimum Cover Solver (for n <= 4)
  function solveKMap(nVars, mintermSet) {
    const target = Array.from(mintermSet).sort((a, b) => a - b);
    const maxCells = 1 << nVars;
    if (target.length === 0) {
      return { groups: [], exprText: '0', exprHtml: '0', isZero: true, isOne: false };
    }
    if (target.length === maxCells) {
      return {
        groups: [{ pattern: '-'.repeat(nVars), cells: target, literals: 0, text: '1', html: '1', kind: 'Semua Sel (1)', rolling: false }],
        exprText: '1',
        exprHtml: '1',
        isZero: false,
        isOne: true
      };
    }

    // Generate all 3^n ternary patterns
    const allPatterns = [];
    function gen(prefix) {
      if (prefix.length === nVars) {
        allPatterns.push(prefix);
        return;
      }
      gen(prefix + '0');
      gen(prefix + '1');
      gen(prefix + '-');
    }
    gen('');

    const validGroups = [];
    for (const pat of allPatterns) {
      const cells = [];
      let ok = true;
      for (let m = 0; m < maxCells; m++) {
        const b = toBin(m, nVars);
        let match = true;
        for (let i = 0; i < nVars; i++) {
          if (pat[i] !== '-' && pat[i] !== b[i]) {
            match = false;
            break;
          }
        }
        if (match) {
          if (!mintermSet.has(m)) {
            ok = false;
            break;
          }
          cells.push(m);
        }
      }
      if (ok && cells.length > 0) {
        validGroups.push({ pattern: pat, cells, size: cells.length });
      }
    }

    // Keep only Prime Implicants (not strictly contained in another valid group)
    const primeImplicants = validGroups.filter((g, idx) => {
      return !validGroups.some((other, j) => {
        if (idx === j || other.size <= g.size) return false;
        return g.cells.every((c) => other.cells.includes(c));
      });
    });

    // Determine Essential PIs
    const selected = [];
    const covered = new Set();

    for (const m of target) {
      const covering = primeImplicants.filter((pi) => pi.cells.includes(m));
      if (covering.length === 1) {
        const pi = covering[0];
        if (!selected.includes(pi)) {
          selected.push(pi);
          pi.cells.forEach((c) => covered.add(c));
        }
      }
    }

    const uncovered = target.filter((m) => !covered.has(m));
    if (uncovered.length > 0) {
      const remainingPIs = primeImplicants.filter((pi) => !selected.includes(pi));
      let bestCombo = null;

      function search(idx, chosen, covSet) {
        if (uncovered.every((m) => covSet.has(m))) {
          if (
            !bestCombo ||
            chosen.length < bestCombo.length ||
            (chosen.length === bestCombo.length &&
              chosen.reduce((s, p) => s + p.pattern.replace(/-/g, '').length, 0) <
                bestCombo.reduce((s, p) => s + p.pattern.replace(/-/g, '').length, 0))
          ) {
            bestCombo = chosen.slice();
          }
          return;
        }
        if (bestCombo && chosen.length >= bestCombo.length) return;
        if (idx >= remainingPIs.length) return;

        // Try including remainingPIs[idx] if it covers at least 1 uncovered minterm
        const pi = remainingPIs[idx];
        const addsNew = pi.cells.some((c) => uncovered.includes(c) && !covSet.has(c));
        if (addsNew) {
          const nextCov = new Set(covSet);
          pi.cells.forEach((c) => nextCov.add(c));
          chosen.push(pi);
          search(idx + 1, chosen, nextCov);
          chosen.pop();
        }
        search(idx + 1, chosen, covSet);
      }

      search(0, [], new Set(covered));
      if (bestCombo) {
        bestCombo.forEach((pi) => selected.push(pi));
      }
    }

    const kindMap = { 8: 'Octet (8)', 4: 'Quad (4)', 2: 'Pair (2)', 1: 'Tunggal (1)' };

    const formatted = selected.map((pi, i) => {
      let text = '';
      let html = '';
      let literals = 0;
      const litList = [];
      for (let k = 0; k < nVars; k++) {
        const ch = pi.pattern[k];
        if (ch === '1') {
          text += VARS_LIST[k];
          html += VARS_LIST[k];
          literals++;
          litList.push({ v: VARS_LIST[k], idx: k, neg: false });
        } else if (ch === '0') {
          text += VARS_LIST[k] + '′';
          html += `<span class="bar">${VARS_LIST[k]}</span>`;
          literals++;
          litList.push({ v: VARS_LIST[k], idx: k, neg: true });
        }
      }

      // Check rolling (wrap-around) visually on K-map
      let rolling = false;
      if (nVars === 3) {
        // Columns 00, 01, 11, 10 -> BC=00 and BC=10 wrap! (i.e. B='-', C='0')
        if (pi.pattern[1] === '-' && pi.pattern[2] === '0') rolling = true;
      } else if (nVars === 4) {
        if ((pi.pattern[0] === '-' && pi.pattern[1] === '0') || (pi.pattern[2] === '-' && pi.pattern[3] === '0')) {
          rolling = true;
        }
      }

      return {
        ...pi,
        literals,
        litList,
        text: text || '1',
        html: html || '1',
        kind: kindMap[pi.size] || `Grup (${pi.size})`,
        rolling,
        color: GROUP_COLORS[i % GROUP_COLORS.length]
      };
    });

    // Sort shorter/simpler terms cleanly
    formatted.sort((a, b) => a.literals - b.literals || a.text.localeCompare(b.text));

    return {
      groups: formatted,
      exprText: formatted.map((g) => g.text).join(' + '),
      exprHtml: formatted.map((g) => g.html).join(' + '),
      isZero: false,
      isOne: false
    };
  }

  function getLayout(nVars) {
    if (nVars === 2) {
      return {
        rowHeader: 'A \\ B',
        rowLabels: ['0', '1'],
        colLabels: ['0', '1'],
        cellIndex: (r, c) => (r << 1) | c
      };
    }
    if (nVars === 3) {
      return {
        rowHeader: 'A \\ BC',
        rowLabels: ['0', '1'],
        colLabels: ['00', '01', '11', '10'],
        cellIndex: (r, c) => {
          const bcMap = [0, 1, 3, 2];
          return (r << 2) | bcMap[c];
        }
      };
    }
    return {
      rowHeader: 'AB \\ CD',
      rowLabels: ['00', '01', '11', '10'],
      colLabels: ['00', '01', '11', '10'],
      cellIndex: (r, c) => {
        const gray = [0, 1, 3, 2];
        return (gray[r] << 2) | gray[c];
      }
    };
  }

  function renderKMapGrid(nVars, mintermSet, groups, interactive = true) {
    const layout = getLayout(nVars);
    let html = `<div class="kmap-grid-wrapper"><table class="kmap-table"><thead><tr><th>${layout.rowHeader}</th>`;
    for (const col of layout.colLabels) {
      html += `<th>${col}</th>`;
    }
    html += `</tr></thead><tbody>`;

    for (let r = 0; r < layout.rowLabels.length; r++) {
      html += `<tr><th>${layout.rowLabels[r]}</th>`;
      for (let c = 0; c < layout.colLabels.length; c++) {
        const mIdx = layout.cellIndex(r, c);
        const isOne = mintermSet.has(mIdx);
        const matchingGroups = groups.filter((g) => g.cells.includes(mIdx));
        const borderStyle =
          matchingGroups.length > 0
            ? `box-shadow: inset 0 0 0 3px ${matchingGroups[0].color.stroke};`
            : '';
        const dots = matchingGroups
          .map((g) => `<span class="kdot" style="background:${g.color.stroke};" title="${g.text}"></span>`)
          .join('');
        html += `
        <td class="kmap-cell ${isOne ? 'val-1' : ''} ${interactive ? 'kmap-clickable' : ''}"
            data-minterm="${mIdx}"
            style="${borderStyle}"
            title="m${mIdx} (${mintermLabel(mIdx, nVars)}) = ${isOne ? 1 : 0}">
          <div class="kmap-badges">${dots}</div>
          <span class="kcell-val">${isOne ? '1' : '0'}</span>
          <span class="kcell-idx">m${mIdx}</span>
        </td>`;
      }
      html += `</tr>`;
    }
    html += `</tbody></table></div>`;
    return html;
  }

  function renderTruthTable(nVars, mintermSet) {
    const total = 1 << nVars;
    const headers = VARS_LIST.slice(0, nVars);
    let html = `<div class="table-wrap"><table class="nice-table tt-table"><thead><tr><th>m</th>`;
    headers.forEach((h) => (html += `<th>${h}</th>`));
    html += `<th>Y</th><th>Minterm</th></tr></thead><tbody>`;
    for (let i = 0; i < total; i++) {
      const bits = toBin(i, nVars).split('');
      const y = mintermSet.has(i) ? 1 : 0;
      html += `<tr class="${y ? 'row-highlight' : ''}">
        <td>m<sub>${i}</sub></td>
        ${bits.map((b) => `<td>${b}</td>`).join('')}
        <td><strong>${y}</strong></td>
        <td>${mintermLabel(i, nVars)}</td>
      </tr>`;
    }
    html += `</tbody></table></div>`;
    return html;
  }

  function evalLit(lit, switches) {
    const raw = switches[lit.idx] ? 1 : 0;
    return lit.neg ? (raw ? 0 : 1) : raw;
  }

  // Generate crisp IEEE/ANSI Logic Gate SVG for ANY simplified SOP result
  function renderCircuitSVG(nVars, solved, switches = [0, 0, 0, 0]) {
    const vars = VARS_LIST.slice(0, nVars);
    const activeColor = '#34D399';
    const inactiveColor = '#64748B';
    const labelColor = '#F8FAFC';

    if (solved.isZero || solved.isOne) {
      const outVal = solved.isOne ? 1 : 0;
      return `<svg viewBox="0 0 460 110" width="460" height="110">
        <rect x="20" y="34" width="110" height="42" rx="10" fill="${outVal ? '#065F46' : '#1E293B'}" stroke="${outVal ? activeColor : '#94A3B8'}" stroke-width="2.5"/>
        <text x="75" y="60" text-anchor="middle" fill="#FFF" font-family="JetBrains Mono" font-size="15" font-weight="700">${outVal ? 'VCC (1)' : 'GND (0)'}</text>
        <line x1="130" y1="55" x2="360" y2="55" stroke="${outVal ? activeColor : inactiveColor}" stroke-width="3.5"/>
        <circle cx="385" cy="55" r="20" fill="${outVal ? '#FACC15' : '#334155'}" stroke="#F8FAFC" stroke-width="2.5"/>
        <text x="385" y="60" text-anchor="middle" fill="${outVal ? '#1E293B' : '#CBD5E1'}" font-family="JetBrains Mono" font-size="14" font-weight="800">Y=${outVal}</text>
      </svg>`;
    }

    const groups = solved.groups;
    const busStartX = 48;
    const busGap = 36;
    const busMap = {};
    vars.forEach((v, idx) => {
      busMap[v] = busStartX + idx * busGap;
    });

    const termStartX = busStartX + vars.length * busGap + 64;
    const rowH = 68;
    const padTop = 36;
    const height = Math.max(180, padTop + groups.length * rowH + 34);
    const needOr = groups.length > 1;
    const orX = needOr ? termStartX + 180 : termStartX + 150;
    const outX = needOr ? orX + 100 : termStartX + 205;
    const width = Math.max(540, outX + 70);

    let svg = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">`;

    // Vertical Input Bus Lines
    vars.forEach((v, idx) => {
      const x = busMap[v];
      const val = switches[idx] ? 1 : 0;
      const col = val ? activeColor : inactiveColor;
      svg += `
        <rect x="${x - 14}" y="6" width="28" height="22" rx="6" fill="${val ? '#059669' : '#1E293B'}" stroke="${col}" stroke-width="1.8"/>
        <text x="${x}" y="21" text-anchor="middle" fill="#FFF" font-family="JetBrains Mono" font-size="12" font-weight="700">${v}=${val}</text>
        <line x1="${x}" y1="28" x2="${x}" y2="${height - 16}" stroke="${col}" stroke-width="2.4"/>
      `;
    });

    const termOutputs = [];
    groups.forEach((g, gIdx) => {
      const cy = padTop + gIdx * rowH + 30;
      const lits = g.litList;
      const termVal = lits.every((lit) => evalLit(lit, switches) === 1) ? 1 : 0;
      const termCol = termVal ? activeColor : inactiveColor;

      if (lits.length === 1) {
        // Direct wire (or single NOT gate)
        const lit = lits[0];
        const bx = busMap[lit.v];
        const rawVal = switches[lit.idx] ? 1 : 0;
        const rawCol = rawVal ? activeColor : inactiveColor;
        svg += `<circle cx="${bx}" cy="${cy}" r="4" fill="${rawCol}"/>`;
        if (!lit.neg) {
          svg += `<line x1="${bx}" y1="${cy}" x2="${needOr ? orX - 10 : outX - 24}" y2="${cy}" stroke="${termCol}" stroke-width="2.8"/>`;
          if (!needOr) {
            svg += `<text x="${(bx + outX - 24) / 2}" y="${cy - 8}" text-anchor="middle" fill="${labelColor}" font-family="JetBrains Mono" font-size="12">${g.text}</text>`;
          }
        } else {
          const notX = termStartX - 36;
          svg += `
            <line x1="${bx}" y1="${cy}" x2="${notX}" y2="${cy}" stroke="${rawCol}" stroke-width="2.4"/>
            <polygon points="${notX},${cy - 12} ${notX},${cy + 12} ${notX + 24},${cy}" fill="#1E293B" stroke="#E2E8F0" stroke-width="2.2"/>
            <circle cx="${notX + 28}" cy="${cy}" r="4" fill="#0F172A" stroke="#E2E8F0" stroke-width="2"/>
            <line x1="${notX + 32}" y1="${cy}" x2="${needOr ? orX - 10 : outX - 24}" y2="${cy}" stroke="${termCol}" stroke-width="2.8"/>
          `;
        }
        termOutputs.push({ y: cy, val: termVal, label: g.text, xStart: needOr ? orX - 10 : outX - 24 });
      } else {
        // Multi-input AND gate
        const gateH = Math.max(40, lits.length * 14 + 12);
        const topY = cy - gateH / 2;
        const gateX = termStartX;
        const gateOutX = gateX + 54;

        lits.forEach((lit, lIdx) => {
          const ly = topY + ((lIdx + 1) * gateH) / (lits.length + 1);
          const bx = busMap[lit.v];
          const rawVal = switches[lit.idx] ? 1 : 0;
          const litVal = evalLit(lit, switches);
          const rawCol = rawVal ? activeColor : inactiveColor;
          const litCol = litVal ? activeColor : inactiveColor;
          svg += `<circle cx="${bx}" cy="${ly}" r="3.8" fill="${rawCol}"/>`;
          if (lit.neg) {
            const notX = gateX - 50;
            svg += `
              <line x1="${bx}" y1="${ly}" x2="${notX}" y2="${ly}" stroke="${rawCol}" stroke-width="2"/>
              <polygon points="${notX},${ly - 7} ${notX},${ly + 7} ${notX + 14},${ly}" fill="#1E293B" stroke="#E2E8F0" stroke-width="1.8"/>
              <circle cx="${notX + 17}" cy="${ly}" r="2.8" fill="#0F172A" stroke="#E2E8F0" stroke-width="1.6"/>
              <line x1="${notX + 20}" y1="${ly}" x2="${gateX}" y2="${ly}" stroke="${litCol}" stroke-width="2"/>
            `;
          } else {
            svg += `<line x1="${bx}" y1="${ly}" x2="${gateX}" y2="${ly}" stroke="${litCol}" stroke-width="2"/>`;
          }
        });

        // Draw AND Gate D-shape
        svg += `
          <path d="M ${gateX} ${topY} L ${gateX + 28} ${topY} A 22 ${gateH / 2} 0 0 1 ${gateX + 28} ${topY + gateH} L ${gateX} ${topY + gateH} Z"
                fill="#1E293B" stroke="${g.color.stroke}" stroke-width="2.6"/>
          <text x="${gateX + 22}" y="${cy + 4}" text-anchor="middle" fill="#FFF" font-family="Fredoka" font-size="11" font-weight="700">AND</text>
          <text x="${gateOutX + 34}" y="${cy - 8}" text-anchor="middle" fill="${g.color.stroke}" font-family="JetBrains Mono" font-size="12" font-weight="700">${g.text}</text>
        `;

        if (needOr) {
          svg += `<line x1="${gateOutX}" y1="${cy}" x2="${orX - 10}" y2="${cy}" stroke="${termCol}" stroke-width="2.6"/>`;
        } else {
          svg += `<line x1="${gateOutX}" y1="${cy}" x2="${outX - 24}" y2="${cy}" stroke="${termCol}" stroke-width="3"/>`;
        }
        termOutputs.push({ y: cy, val: termVal, label: g.text, xStart: gateOutX });
      }
    });

    const finalY = needOr ? (termOutputs[0].y + termOutputs[termOutputs.length - 1].y) / 2 : termOutputs[0].y;
    const finalVal = termOutputs.some((t) => t.val === 1) ? 1 : 0;
    const finalCol = finalVal ? activeColor : inactiveColor;

    if (needOr) {
      const orH = Math.max(54, groups.length * 24 + 14);
      const orTop = finalY - orH / 2;
      const orBot = finalY + orH / 2;

      // Route each term into OR inputs
      termOutputs.forEach((t, idx) => {
        const targetY = orTop + ((idx + 1) * orH) / (termOutputs.length + 1);
        const midX = orX - 10;
        const col = t.val ? activeColor : inactiveColor;
        svg += `<path d="M ${midX} ${t.y} L ${midX + 14} ${targetY} L ${orX + 10} ${targetY}" fill="none" stroke="${col}" stroke-width="2.5"/>`;
      });

      // Draw OR gate
      svg += `
        <path d="M ${orX} ${orTop} Q ${orX + 18} ${finalY} ${orX} ${orBot} L ${orX + 30} ${orBot} Q ${orX + 58} ${orBot} ${orX + 70} ${finalY} Q ${orX + 58} ${orTop} ${orX + 30} ${orTop} Z"
              fill="#1E293B" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="${orX + 33}" y="${finalY + 4}" text-anchor="middle" fill="#FFF" font-family="Fredoka" font-size="12" font-weight="700">OR</text>
        <line x1="${orX + 70}" y1="${finalY}" x2="${outX - 24}" y2="${finalY}" stroke="${finalCol}" stroke-width="3.2"/>
      `;
    }

    // Output Lamp Y
    svg += `
      <circle cx="${outX}" cy="${finalY}" r="22" fill="${finalVal ? '#FACC15' : '#334155'}" stroke="${finalVal ? '#FEF08A' : '#94A3B8'}" stroke-width="3"/>
      <text x="${outX}" y="${finalY + 5}" text-anchor="middle" fill="${finalVal ? '#1E293B' : '#E2E8F0'}" font-family="JetBrains Mono" font-size="13" font-weight="800">Y=${finalVal}</text>
    `;

    svg += `</svg>`;
    return svg;
  }

  function renderSection(subId) {
    if (subId === 'kmap-lab') {
      const solved = solveKMap(labState.vars, labState.minterms);
      const mintermList = Array.from(labState.minterms).sort((a, b) => a - b);
      const sopRaw =
        mintermList.length > 0
          ? mintermList.map((m) => mintermLabel(m, labState.vars)).join(' + ')
          : '0';

      return `
      <div class="study-card">
        <h3>🧪 Lab Interaktif K-Map + Generator Rangkaian Logika</h3>
        <p>Pilih <strong>Preset Soal K-Map (PDF 3)</strong> atau klik kotak <strong>K-Map</strong> di bawah untuk menguji soal minterm apa saja! Lihat langsung pengelompokannya, hasil penyederhanaannya, dan <strong>gambar rangkaian logika setelah disederhanakan</strong>.</p>

        <div class="preset-bar">
          ${Object.entries(PRESETS)
            .map(
              ([key, p]) => `
            <button class="preset-chip ${labState.activePreset === key ? 'active' : ''}" data-kmap-preset="${key}" type="button">${p.label}</button>`
            )
            .join('')}
        </div>

        <div class="switch-row" style="margin-bottom:14px;">
          <strong>Jumlah Variabel:</strong>
          ${[2, 3, 4]
            .map(
              (n) => `<button class="btn btn-sm ${labState.vars === n ? 'btn-primary' : 'btn-ghost'}" data-kmap-vars="${n}" type="button">${n} Variabel</button>`
            )
            .join('')}
          <button class="btn btn-sm btn-ghost" id="kmap-clear" type="button">Kosongkan (0)</button>
          <button class="btn btn-sm btn-ghost" id="kmap-fill" type="button">Isi Semua (1)</button>
        </div>

        <div class="kmap-lab-shell">
          <div>
            <h4>1. Peta Karnaugh (Klik kotak untuk ubah 0 &harr; 1)</h4>
            ${renderKMapGrid(labState.vars, labState.minterms, solved.groups, true)}

            <div class="group-pill-list">
              ${
                solved.groups.length > 0
                  ? solved.groups
                      .map(
                        (g) => `
                  <span class="group-pill" style="border-color:${g.color.stroke}; background:${g.color.bg}; color:${g.color.text};">
                    ${g.kind}: ${g.html} ${g.rolling ? '🔄 (Rolling!)' : ''}
                  </span>`
                      )
                      .join('')
                  : '<span class="muted-text">Belum ada angka 1 pada peta.</span>'
              }
            </div>

            <div class="formula-box" style="margin-top:12px;">
              <div><strong>Fungsi Minterms:</strong> Y = &Sigma;m(${mintermList.join(', ') || '∅'})</div>
              <div style="font-size:0.84rem; color:#475569; margin:4px 0;"><strong>SOP Awal:</strong> ${sopRaw}</div>
              <div style="font-size:1.08rem; color:#047857; margin-top:6px;"><strong>✅ Hasil Sederhana: Y = ${solved.exprHtml}</strong></div>
            </div>
          </div>

          <div>
            <h4>2. Tabel Kebenaran Otomatis</h4>
            ${renderTruthTable(labState.vars, labState.minterms)}
          </div>
        </div>
      </div>

      <div class="study-card">
        <h3>🔌 Gambar Rangkaian Logika Setelah Disederhanakan (Simulasi Live!)</h3>
        <p>Klik tombol input di bawah untuk menyalakan/mematikan sinyal (<span class="mono">0 / 1</span>) dan lihat aliran kabel menyala menuju output <strong>Y</strong> — persis seperti soal UAS bagian menggambar rangkaian!</p>
        <div class="switch-row">
          <strong>Uji Input:</strong>
          ${VARS_LIST.slice(0, labState.vars)
            .map(
              (v, idx) => `
            <button class="bit-toggle ${labState.switches[idx] ? 'is-on' : ''}" data-circuit-sw="${idx}" type="button">${v} = ${labState.switches[idx]}</button>`
            )
            .join('')}
        </div>
        <div class="circuit-canvas-box">
          ${renderCircuitSVG(labState.vars, solved, labState.switches)}
        </div>
      </div>`;
    }

    if (subId === 'kmap-teori') {
      return `
      <div class="content-grid-2">
        <div class="study-card">
          <h3>🎯 Kenapa Pakai Peta Karnaugh (K-Map)?</h3>
          <ul>
            <li>Dengan <strong>Aljabar Boolean</strong>, kita kadang ragu apakah hasilnya sudah paling sederhana dan langkah manipulasinya butuh kejelian.</li>
            <li><strong>Peta Karnaugh</strong> (ditemukan <strong>Maurice Karnaugh, 1953</strong>) memberi metode grafis yang sistematis dan pasti menghasilkan bentuk paling minimal!</li>
            <li>Untuk <strong>n variabel</strong>, dibutuhkan <strong>2<sup>n</sup> kotak</strong>:
              <ul>
                <li>2 Variabel = 4 kotak</li>
                <li>3 Variabel = 8 kotak</li>
                <li>4 Variabel = 16 kotak</li>
              </ul>
            </li>
            <li><strong>Komponen Level Gate (PDF 2 Slide 4):</strong> Rangkaian <em>Kombinasional</em> (Logic Gate: AND, OR, NOT, dll) vs Rangkaian <em>Sequential</em> (Flip-Flop).</li>
          </ul>
        </div>

        <div class="study-card">
          <h3>📏 Aturan Emas: Gray Code &amp; Eliminasi Variabel</h3>
          <div class="tip-box tip-rose">
            <strong>⚠️ WAJIB HAFAL UNTUK UAS:</strong><br/>
            Urutan label baris/kolom K-Map BUKAN biner biasa (<span class="mono">00, 01, 10, 11</span>), melainkan <strong>Gray Code</strong>:<br/>
            <span class="mono" style="font-size:1.1rem; font-weight:800;">00 &rarr; 01 &rarr; 11 &rarr; 10</span><br/>
            Agar dua kotak bertetangga selalu berbeda <strong>tepat 1 literal</strong>!<br/>
            <small>(Catatan slide PDF 2 hlm 13: pada label kolom ke-4 tertulis <span class="bar">C</span><span class="bar">D</span>, yang benar untuk <span class="mono">10</span> adalah C<span class="bar">D</span> seperti pada Soal 5!)</small>
          </div>
          <ul>
            <li><strong>Pair (2 buah 1 bertetangga)</strong> &rarr; menghilangkan <strong>1 variabel</strong> &amp; komplemennya.</li>
            <li><strong>Quad (4 buah 1 bertetangga)</strong> &rarr; menghilangkan <strong>2 variabel</strong> &amp; komplemennya.</li>
            <li><strong>Octet (8 buah 1 bertetangga)</strong> &rarr; menghilangkan <strong>3 variabel</strong> &amp; komplemennya.</li>
          </ul>
        </div>
      </div>

      <div class="study-card" style="background:linear-gradient(135deg,#FFFBEB,#FFFFFF);">
        <h3>🐣 Panduan Pemula: Cara Membaca Kotak K-Map &amp; Membuat Rangkaian dari Nol</h3>
        <div class="content-grid-2" style="margin-bottom:0;">
          <div>
            <h4>1. Cara Memasukkan Angka Minterm (<span class="mono">m</span>) ke Kotak:</h4>
            <ol class="step-list">
              <li>Ubah nomor minterm ke <strong>biner</strong>. Misal <span class="mono">m₅</span> (3 variabel) &rarr; <span class="mono">5 = 101₂</span>.</li>
              <li>Pisahkan: digit depan = baris (<span class="mono">A = 1</span>), dua digit belakang = kolom (<span class="mono">BC = 01</span>).</li>
              <li>Tulis angka <strong>1</strong> tepat di pertemuan baris <span class="mono">1</span> dan kolom <span class="mono">01</span>!</li>
              <li><strong>Awas Kolom Ke-3 &amp; Ke-4:</strong> Urutannya <strong>00, 01, 11, 10</strong>! Jadi <span class="mono">m₆ (110)</span> diletakkan di kolom paling kanan (<span class="mono">10</span>), sedangkan <span class="mono">m₇ (111)</span> di kolom ke-3 (<span class="mono">11</span>)!</li>
            </ol>
          </div>
          <div>
            <h4>2. Cara Membaca Hasil Grup &amp; Gambar Rangkaian UAS:</h4>
            <ol class="step-list">
              <li><strong>Cara baca huruf tiap lingkaran:</strong> Cek tiap variabel (<span class="mono">A, B, C, D</span>) di dalam kotak grup tersebut. Jika nilainya <em>berubah</em> (ada 0 &amp; ada 1) &rarr; <strong>CORET!</strong> Jika <em>tetap 1</em> &rarr; tulis biasa (<span class="mono">A</span>); jika <em>tetap 0</em> &rarr; tulis aksen (<span class="mono">A′</span>).</li>
              <li><strong>Cara gambar rangkaian setelah sederhana:</strong>
                <ul>
                  <li>Tarik garis lurus input <span class="mono">A, B, C, ...</span></li>
                  <li>Huruf beraksen &rarr; pasang gerbang <strong>NOT</strong>.</li>
                  <li>Suku perkalian (2+ huruf seperti <span class="mono">A′B</span>) &rarr; hubungkan ke <strong>AND</strong>.</li>
                  <li>Jika hasil akhir ada tanda <span class="mono">+</span> &rarr; satukan ke 1 gerbang <strong>OR</strong> menuju output <strong>Y</strong>!</li>
                </ul>
              </li>
            </ol>
          </div>
        </div>
      </div>

      <div class="study-card">
        <h3>🧭 6 Langkah Simplifikasi &amp; 3 Jurus Penting K-Map</h3>
        <div class="content-grid-2">
          <div>
            <h4>6 Langkah Simplifikasi (PDF 2 Slide 19):</h4>
            <ol class="step-list">
              <li>Masukkan angka <strong>1</strong> pada peta (sesuai minterms).</li>
              <li>Masukkan angka <strong>0</strong> pada kotak sisanya.</li>
              <li>Tandai grup terbesar dahulu: <strong>Octet &rarr; Quad &rarr; Pair</strong> (ingat <em>Rolling</em> dan <em>Overlap</em>!).</li>
              <li>Jika masih ada angka <strong>1</strong> yang tertinggal sendirian, tandai sebagai tunggal.</li>
              <li>Hilangkan grup <strong>Redundant</strong> (jika semua anggotanya sudah masuk grup lain).</li>
              <li>Bentuk persamaan Boolean akhir (ambil huruf yang nilainya tetap di dalam tiap grup!).</li>
            </ol>
          </div>
          <div>
            <h4>3 Istilah Wajib (Slide 20–22):</h4>
            <div class="tip-box tip-mint">
              <strong>1. OVERLAP:</strong> Angka 1 boleh dilingkari <em>lebih dari satu kali</em> jika dipakai untuk membentuk grup yang lebih besar (contoh: membuat Pair atau Quad daripada membiarkan 1 sendirian).
            </div>
            <div class="tip-box tip-cyan">
              <strong>2. ROLLING:</strong> Sisi tepi kiri terhubung ke tepi kanan (<span class="mono">00</span> bertetangga dengan <span class="mono">10</span>), dan tepi atas terhubung ke tepi bawah! Bahkan 4 sudut K-Map 4 variabel bisa membentuk 1 Quad!
            </div>
            <div class="tip-box tip-rose">
              <strong>3. REDUNDANT:</strong> Grup yang seluruh angka 1-nya sudah terpakai (overlap semua) oleh grup lain. Grup redundant <strong>harus dibuang</strong> agar persamaan tidak boros!
            </div>
          </div>
        </div>
      </div>`;
    }

    // kmap-soal (Full step-by-step solutions for Contoh Soal & Soal 1-5 from PDF 3)
    return `
    <div class="study-card">
      <h3>📝 Pembahasan Lengkap Soal K-Map 1–5 (PDF 3: Soal K-Map)</h3>
      <p>Di PDF <em>Soal K-Map</em> hanya Contoh Soal yang ada jawabannya, sedangkan Soal 1–5 berupa latihan kosong. Berikut kunci jawaban super lengkap (Tabel Kebenaran, K-Map, Aljabar Boolean, Hasil Akhir, &amp; Rangkaian Logika) untuk kamu belajar UAS!</p>
      ${Object.entries(PRESETS)
        .map(([key, p]) => {
          const mSet = new Set(p.minterms);
          const solved = solveKMap(p.vars, mSet);
          return `
          <div class="example-card">
            <button class="example-head" type="button">
              <span>${p.label} — Hasil Akhir: <strong style="color:#047857;">Y = ${solved.exprHtml}</strong></span>
              <span>Klik Buka/Tutup ▼</span>
            </button>
            <div class="example-body">
              <div class="kmap-lab-shell">
                <div>
                  <h4>A. Peta Karnaugh &amp; Pengelompokan</h4>
                  ${renderKMapGrid(p.vars, mSet, solved.groups, false)}
                  <div class="group-pill-list">
                    ${solved.groups
                      .map(
                        (g) => `<span class="group-pill" style="border-color:${g.color.stroke}; background:${g.color.bg}; color:${g.color.text};">${g.kind}: ${g.html} ${g.rolling ? '🔄 Rolling' : ''}</span>`
                      )
                      .join('')}
                  </div>
                  <h4>B. Penyederhanaan Aljabar Boolean</h4>
                  <div class="formula-box">${p.algebraSteps.join('<br/>')}</div>
                  <div class="tip-box tip-mint">
                    <strong>✅ Hasil Akhir Fungsi Boolean:</strong> <span class="mono" style="font-size:1.05rem; font-weight:800;">Y = ${solved.exprHtml}</span>
                  </div>
                </div>
                <div>
                  <h4>C. Tabel Kebenaran</h4>
                  ${renderTruthTable(p.vars, mSet)}
                </div>
              </div>
              <h4>D. Gambar Rangkaian Logika Setelah Disederhanakan</h4>
              <div class="circuit-canvas-box">
                ${renderCircuitSVG(p.vars, solved, [1, 0, 1, 1])}
              </div>
              <div style="margin-top:10px; text-align:right;">
                <button class="btn btn-sm btn-secondary" data-load-preset-lab="${key}" type="button">🧪 Uji Interaktif di Lab K-Map &rarr;</button>
              </div>
            </div>
          </div>`;
        })
        .join('')}
    </div>`;
  }

  function attachListeners(container, refreshFn, switchSubtabFn) {
    container.querySelectorAll('[data-kmap-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-kmap-preset');
        const p = PRESETS[key];
        if (!p) return;
        labState.activePreset = key;
        labState.vars = p.vars;
        labState.minterms = new Set(p.minterms);
        refreshFn();
      });
    });

    container.querySelectorAll('[data-kmap-vars]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = parseInt(btn.getAttribute('data-kmap-vars'), 10);
        labState.vars = n;
        labState.activePreset = 'custom';
        labState.minterms = new Set(Array.from(labState.minterms).filter((m) => m < 1 << n));
        refreshFn();
      });
    });

    const clearBtn = container.querySelector('#kmap-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        labState.activePreset = 'custom';
        labState.minterms.clear();
        refreshFn();
      });
    }

    const fillBtn = container.querySelector('#kmap-fill');
    if (fillBtn) {
      fillBtn.addEventListener('click', () => {
        labState.activePreset = 'custom';
        labState.minterms = new Set(Array.from({ length: 1 << labState.vars }, (_, i) => i));
        refreshFn();
      });
    }

    container.querySelectorAll('.kmap-clickable').forEach((cell) => {
      cell.addEventListener('click', () => {
        const m = parseInt(cell.getAttribute('data-minterm'), 10);
        labState.activePreset = 'custom';
        if (labState.minterms.has(m)) labState.minterms.delete(m);
        else labState.minterms.add(m);
        refreshFn();
      });
    });

    container.querySelectorAll('[data-circuit-sw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-circuit-sw'), 10);
        labState.switches[idx] = labState.switches[idx] ? 0 : 1;
        refreshFn();
      });
    });

    container.querySelectorAll('.example-head').forEach((btn) => {
      btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        const hidden = body.style.display === 'none';
        body.style.display = hidden ? 'block' : 'none';
      });
    });

    container.querySelectorAll('[data-load-preset-lab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-load-preset-lab');
        const p = PRESETS[key];
        if (!p) return;
        labState.activePreset = key;
        labState.vars = p.vars;
        labState.minterms = new Set(p.minterms);
        switchSubtabFn('kmap-lab');
      });
    });
  }

  global.MatdisKMap = {
    renderSection,
    attachListeners,
    solveKMap,
    renderCircuitSVG
  };
})(window);
