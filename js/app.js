/**
 * Matdis Studio — Controller Utama, Navigasi, State & Arena Quiz Interaktif
 */
(function () {
  const STORAGE_KEY = 'matdis_studio_state_v1';

  const DEFAULT_STATE = {
    xp: 0,
    streak: 0,
    doneModules: {
      boolean: false,
      kmap: false,
      graf: false,
      numtree: false
    },
    checklist: {
      pensil2b: false,
      bolpein: false,
      tipex: false,
      penggaris: false,
      nokalkulator: false
    }
  };

  let state = loadState();
  let activeTab = 'home';
  const activeSubtabs = {
    boolean: 'bool-dasar',
    kmap: 'kmap-lab',
    graf: 'graf-dasar',
    numtree: 'nt-konversi'
  };

  let quizSession = null;
  let activeBuilderMode = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        doneModules: { ...DEFAULT_STATE.doneModules, ...(parsed.doneModules || {}) },
        checklist: { ...DEFAULT_STATE.checklist, ...(parsed.checklist || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function addXP(pts) {
    state.xp += pts;
    saveState();
    updateHUD();
  }

  function updateHUD() {
    const xpEl = document.getElementById('hud-xp');
    const stEl = document.getElementById('hud-streak');
    const prEl = document.getElementById('hud-progress');
    if (xpEl) xpEl.textContent = state.xp;
    if (stEl) stEl.textContent = state.streak;
    if (prEl) {
      const count = Object.values(state.doneModules).filter(Boolean).length;
      prEl.textContent = count;
    }

    document.querySelectorAll('[data-module-toggle]').forEach((btn) => {
      const mod = btn.getAttribute('data-module-toggle');
      const isDone = !!state.doneModules[mod];
      btn.classList.toggle('is-done', isDone);
      btn.textContent = isDone ? '✅ Sudah Paham!' : '✓ Tandai Paham';
    });

    renderRoadmap();
  }

  function renderRoadmap() {
    const list = document.getElementById('roadmap-list');
    if (!list) return;
    const items = [
      { id: 'boolean', title: '1. Aljabar Boolean & Gerbang Logika', sub: 'PDF 1 (61 slide): Aksioma, 11 Hukum, Kanonik SOP/POS' },
      { id: 'kmap', title: '2. Peta Karnaugh & Rangkaian Logika', sub: 'PDF 2 & 3: Pair/Quad/Octet, Rolling, Soal 1–5 + Rangkaian' },
      { id: 'graf', title: '3. Teori Graf Lengkap', sub: 'PDF 4 (124 slide): Euler, Lemma Jabat Tangan, Matriks, Kuratowski' },
      { id: 'numtree', title: '4. Konversi Bilangan & Tree (UAS)', sub: 'Kisi-Kisi #1 (No Kalkulator) & Soal Quiz Tree' }
    ];

    list.innerHTML = items
      .map((item) => {
        const done = !!state.doneModules[item.id];
        return `
        <div class="roadmap-row ${done ? 'done' : ''}" data-nav="${item.id}">
          <div class="roadmap-info">
            <strong>${done ? '✅' : '📘'} ${item.title}</strong>
            <span>${item.sub}</span>
          </div>
          <span class="badge ${done ? 'badge-mint' : 'badge-cyan'}">${done ? 'Tuntas' : 'Pelajari →'}</span>
        </div>`;
      })
      .join('');

    list.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => switchTab(el.getAttribute('data-nav')));
    });
  }

  function initChecklist() {
    const inputs = document.querySelectorAll('#uas-checklist input[type="checkbox"]');
    const updateStatus = () => {
      const total = inputs.length;
      const checked = Array.from(inputs).filter((i) => i.checked).length;
      const statusEl = document.getElementById('checklist-status');
      if (statusEl) {
        statusEl.textContent =
          checked === total
            ? '🎉 5 / 5 perlengkapan UAS SIAP! Semangat ujian!!'
            : `${checked} / ${total} perlengkapan siap`;
      }
    };

    inputs.forEach((inp) => {
      const id = inp.getAttribute('data-check-id');
      inp.checked = !!state.checklist[id];
      inp.addEventListener('change', () => {
        state.checklist[id] = inp.checked;
        saveState();
        updateStatus();
        if (inp.checked) {
          if (id === 'penggaris') {
            window.MatdisMascots.showToast('bini', 'Sip! Penggaris asli sudah siap — bukan Kartu Pelajar ya! 📏😸', 'cheer');
          } else if (id === 'nokalkulator') {
            window.MatdisMascots.showToast('bini', 'Mantap! Yuk asah konversi manual di tab Konversi & Tree!', 'cheer');
          }
        }
      });
    });
    updateStatus();
  }

  function switchTab(tabName, opts = {}) {
    activeTab = tabName;
    document.querySelectorAll('.nav-tab').forEach((t) => {
      t.classList.toggle('active', t.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });

    if (opts.subscroll === 'tree-section' && tabName === 'numtree') {
      activeSubtabs.numtree = 'nt-tree';
    } else if (opts.subscroll === 'conv-section' && tabName === 'numtree') {
      activeSubtabs.numtree = 'nt-konversi';
    }

    renderActiveModule();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setSubtab(mod, subId) {
    activeSubtabs[mod] = subId;
    const navEl = document.getElementById(`${mod}-subnav`);
    if (navEl) {
      navEl.querySelectorAll('.subpill').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-target') === subId);
      });
    }
    renderActiveModule();
  }

  function renderActiveModule() {
    if (activeTab === 'boolean') {
      const container = document.getElementById('boolean-content');
      const subId = activeSubtabs.boolean;
      syncSubnav('boolean', subId);
      container.innerHTML = window.MatdisBoolean.renderSection(subId);
      window.MatdisBoolean.attachListeners(container, () => renderActiveModule());
    } else if (activeTab === 'kmap') {
      const container = document.getElementById('kmap-content');
      const subId = activeSubtabs.kmap;
      syncSubnav('kmap', subId);
      container.innerHTML = window.MatdisKMap.renderSection(subId);
      window.MatdisKMap.attachListeners(
        container,
        () => renderActiveModule(),
        (targetSub) => setSubtab('kmap', targetSub)
      );
    } else if (activeTab === 'graf') {
      const container = document.getElementById('graf-content');
      const subId = activeSubtabs.graf;
      syncSubnav('graf', subId);
      container.innerHTML = window.MatdisGraf.renderSection(subId);
      window.MatdisGraf.attachListeners(container, () => renderActiveModule());
    } else if (activeTab === 'numtree') {
      const container = document.getElementById('numtree-content');
      const subId = activeSubtabs.numtree;
      syncSubnav('numtree', subId);
      container.innerHTML = window.MatdisNumTree.renderSection(subId);
      window.MatdisNumTree.attachListeners(container, () => renderActiveModule(), addXP);
    } else if (activeTab === 'quiz') {
      renderQuizRoot();
    }
  }

  function syncSubnav(mod, subId) {
    const navEl = document.getElementById(`${mod}-subnav`);
    if (!navEl) return;
    navEl.querySelectorAll('.subpill').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-target') === subId);
    });
  }

  // ==================== QUIZ ARENA ====================
  function startQuiz(mode) {
    activeBuilderMode = null;
    const questions = window.MatdisQuizData.buildQuizSet(mode);
    const titles = {
      uas: '🚀 Simulasi Kisi-Kisi UAS (12 Soal: Graf, Tree, Konversi, K-Map)',
      all: '🌟 Marathon Lengkap (18 Soal Acak)',
      boolean: '🤖 Kuis Aljabar Boolean & Gerbang (12 Soal)',
      kmap: '🦊 Kuis K-Map & Rangkaian Logika (11 Soal)',
      graf: '🐙 Kuis Teori Graf (13 Soal)',
      numtree: '🐱 Kuis Konversi Bilangan & Tree (12 Soal)'
    };
    quizSession = {
      mode,
      title: titles[mode] || 'Quiz Matdis',
      questions,
      index: 0,
      score: 0,
      selectedOpt: null,
      history: []
    };
    switchTab('quiz');
  }

  function renderQuizRoot() {
    const root = document.getElementById('quiz-root');
    if (!root) return;

    if (activeBuilderMode && window.MatdisBuilders) {
      window.MatdisBuilders.renderMode(activeBuilderMode, root, addXP, () => {
        activeBuilderMode = null;
        renderQuizRoot();
      });
      return;
    }

    if (!quizSession) {
      const bCount = window.MatdisBuilders || { CIRCUIT_COUNT: 4, GRAPH_COUNT: 3, TREE_COUNT: 3, ESSAY_COUNT: 12 };
      root.innerHTML = `
        <div class="quiz-group-title" style="margin-top:0;">
          <h3>🛠️ Tantangan Praktik Interaktif (Bukan Pilihan Ganda!)</h3>
          <span class="badge badge-mint">+35 XP per tantangan</span>
        </div>
        <div class="quiz-mode-grid">
          <button class="quiz-mode-card" style="background:linear-gradient(135deg,#FFFBEB,#FFF);" data-start-builder="circuit-builder" type="button">
            <span class="badge badge-orange">PRAKTIK RANGKAIAN</span>
            <h3>🔌 Rangkai Gerbang Logika</h3>
            <p>Pasang gerbang NOT, AND, OR, XNOR, sambungkan kabel input/outputnya sendiri, dan uji langsung terhadap Tabel Kebenaran!</p>
            <strong style="color:#B45309;">${bCount.CIRCUIT_COUNT} Tantangan Rakit &rarr;</strong>
          </button>

          <button class="quiz-mode-card" style="background:linear-gradient(135deg,#F5F3FF,#FFF);" data-start-builder="graph-builder" type="button">
            <span class="badge badge-purple">PRAKTIK GRAF</span>
            <h3>🐙 Gambar Graf Interaktif</h3>
            <p>Klik simpul-simpul di kanvas untuk menggambar graf sesuai derajat (4,4,3,2,3), Sirkuit Euler, atau Graf Bipartit K₂,₃!</p>
            <strong style="color:#6D28D9;">${bCount.GRAPH_COUNT} Tantangan Graf &rarr;</strong>
          </button>

          <button class="quiz-mode-card" style="background:linear-gradient(135deg,#ECFDF5,#FFF);" data-start-builder="tree-builder" type="button">
            <span class="badge badge-mint">PRAKTIK TREE &amp; CUT-SET</span>
            <h3>🌳 Bangun Tree (MST) &amp; Cut-Set</h3>
            <p>Pilih sisi-sisi untuk membentuk Minimum Spanning Tree berbobot terendah (Algoritma Kruskal/Prim) &amp; Cut-Set minimal!</p>
            <strong style="color:#047857;">${bCount.TREE_COUNT} Tantangan Tree &rarr;</strong>
          </button>

          <button class="quiz-mode-card" style="background:linear-gradient(135deg,#FFF1F2,#FFF);" data-start-builder="essay" type="button">
            <span class="badge badge-amber">ESSAI TULIS UAS</span>
            <h3>✍️ Soal ESSAI Interaktif UAS</h3>
            <p>Ketik jawaban Aljabar Boolean, K-Map, konversi manual tanpa kalkulator, Graf &amp; Tree — dikoreksi otomatis beserta kunci langkahnya!</p>
            <strong style="color:#BE123C;">${bCount.ESSAY_COUNT} Soal Essai UAS &rarr;</strong>
          </button>
        </div>

        <div class="quiz-group-title">
          <h3>🎯 Quiz Pilihan Ganda (46+ Soal Kurasi &amp; Generator Acak)</h3>
          <span class="badge badge-cyan">+20 XP per soal benar</span>
        </div>
        <div class="quiz-mode-grid">
          <button class="quiz-mode-card" style="background:linear-gradient(135deg,#EEF2FF,#FFF);" data-start-quiz="uas" type="button">
            <span class="badge badge-purple">REKOMENDASI UAS!</span>
            <h3>🚀 Simulasi Kisi-Kisi UAS</h3>
            <p>12 soal gabungan lengkap 4 kisi-kisi: 3 Teori Graf, 3 Tree, 3 Konversi Bilangan (acak terus!), &amp; 3 K-Map / Aljabar + Rangkaian.</p>
            <strong style="color:#4F46E5;">12 Soal Simulasi &rarr;</strong>
          </button>

          <button class="quiz-mode-card" data-start-quiz="boolean" type="button">
            <span class="badge badge-cyan">PDF 1</span>
            <h3>🤖 Aljabar Boolean</h3>
            <p>Uji penguasaan 11 hukum, jurus 11a/11b, De Morgan, bentuk kanonik SOP/POS, &amp; tipe IC gerbang logika.</p>
            <strong style="color:#0284C7;">12 Soal Interaktif &rarr;</strong>
          </button>

          <button class="quiz-mode-card" data-start-quiz="kmap" type="button">
            <span class="badge badge-orange">PDF 2 &amp; 3</span>
            <h3>🦊 K-Map &amp; Rangkaian</h3>
            <p>Uji ketelitian Gray Code, Pair/Quad/Octet, Rolling, Redundant, Soal 1–5 K-Map, hingga rolling 4 sudut 4 variabel!</p>
            <strong style="color:#C2410C;">11 Soal Interaktif &rarr;</strong>
          </button>

          <button class="quiz-mode-card" data-start-quiz="graf" type="button">
            <span class="badge badge-purple">PDF 4</span>
            <h3>🐙 Teori Graf</h3>
            <p>Latihan Jembatan Königsberg, Lemma Jabat Tangan, Bipartit, Cut-Set, Matriks +1/−1, Isomorfisme, &amp; Kuratowski.</p>
            <strong style="color:#6D28D9;">13 Soal Interaktif &rarr;</strong>
          </button>

          <button class="quiz-mode-card" data-start-quiz="numtree" type="button">
            <span class="badge badge-mint">Kisi-Kisi #1 &amp; #2</span>
            <h3>🐱 Konversi &amp; Tree</h3>
            <p>Kombinasi soal konversi bilangan tanpa kalkulator yang selalu acak + soal Tree, MST Prim/Kruskal, &amp; Traversal!</p>
            <strong style="color:#047857;">12 Soal Interaktif &rarr;</strong>
          </button>

          <button class="quiz-mode-card" data-start-quiz="all" type="button">
            <span class="badge badge-amber">MARATHON</span>
            <h3>🌟 Campuran Lengkap</h3>
            <p>18 soal acak dari seluruh bab untuk pemanasan total sebelum masuk ruang ujian!</p>
            <strong style="color:#B45309;">18 Soal Acak &rarr;</strong>
          </button>
        </div>
      `;

      root.querySelectorAll('[data-start-quiz]').forEach((btn) => {
        btn.addEventListener('click', () => startQuiz(btn.getAttribute('data-start-quiz')));
      });
      root.querySelectorAll('[data-start-builder]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeBuilderMode = btn.getAttribute('data-start-builder');
          renderQuizRoot();
        });
      });
      return;
    }

    // Completed Quiz Summary Screen
    if (quizSession.index >= quizSession.questions.length) {
      const total = quizSession.questions.length;
      const pct = Math.round((quizSession.score / total) * 100);
      const mood = pct >= 75 ? 'cheer' : 'happy';
      const comment =
        pct === 100
          ? 'SEMPURNA! Kamu sudah siap tempur UAS Matdis!'
          : pct >= 75
          ? 'Keren banget! Tinggal sedikit lagi menuju nilai A!'
          : 'Bagus sudah mencoba! Cek pembahasan di bawah lalu ulangi lagi ya!';

      root.innerHTML = `
        <div class="quiz-stage">
          <div style="text-align:center; max-width:620px; margin:0 auto;">
            <div style="width:110px; height:110px; margin:0 auto;">${window.MatdisMascots.render('karna', mood)}</div>
            <h2 style="margin:6px 0;">Hasil Akhir: ${quizSession.score} / ${total} (${pct}%)</h2>
            <p style="font-size:1.05rem; color:#475569;">${comment}</p>
            <div class="hero-actions" style="justify-content:center; margin:18px 0;">
              <button id="quiz-retry" class="btn btn-primary" type="button">🔄 Ulangi Paket Ini</button>
              <button id="quiz-menu" class="btn btn-secondary" type="button">📋 Pilih Topik Lain</button>
            </div>
          </div>

          <h4>📖 Review Jawabanmu:</h4>
          ${quizSession.history
            .map(
              (item, i) => `
            <div class="tip-box ${item.correct ? 'tip-mint' : 'tip-rose'}">
              <strong>No. ${i + 1}: ${item.q.q}</strong><br/>
              <span>Jawabanmu: <strong>${item.q.options[item.chosen]}</strong> ${item.correct ? '✅' : `❌ (Seharusnya: <strong>${item.q.options[item.q.ans]}</strong>)`}</span><br/>
              <small>${item.q.explain}</small>
            </div>`
            )
            .join('')}
        </div>`;

      root.querySelector('#quiz-retry').addEventListener('click', () => startQuiz(quizSession.mode));
      root.querySelector('#quiz-menu').addEventListener('click', () => {
        quizSession = null;
        renderQuizRoot();
      });
      return;
    }

    // Active Question Screen
    const q = quizSession.questions[quizSession.index];
    const total = quizSession.questions.length;
    const progressPct = Math.round(((quizSession.index + (quizSession.selectedOpt !== null ? 1 : 0)) / total) * 100);
    const answered = quizSession.selectedOpt !== null;
    const isCorrect = answered && quizSession.selectedOpt === q.ans;
    const mascotMood = !answered ? 'happy' : isCorrect ? 'cheer' : 'thinking';
    const mascotLine = !answered
      ? 'Baca soalnya pelan-pelan ya!'
      : isCorrect
      ? 'Yeay! Tepat sekali (+20 XP)!'
      : 'Hampir! Lihat pembahasannya yuk!';

    const letters = ['A', 'B', 'C', 'D'];
    root.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-topbar">
          <div>
            <strong>${quizSession.title}</strong>
            <span class="badge badge-cyan" style="margin-left:8px;">Soal ${quizSession.index + 1} dari ${total}</span>
          </div>
          <button id="quiz-quit" class="btn btn-sm btn-ghost" type="button">✕ Ganti Mode</button>
        </div>

        <div class="progress-track">
          <div class="progress-fill" style="width:${progressPct}%;"></div>
        </div>

        <div class="quiz-question-row">
          <div>
            <span class="badge badge-purple">${q.badge}</span>
            <div class="quiz-q-text">${q.q}</div>
          </div>
          <div class="quiz-mascot-box">
            ${window.MatdisMascots.render(q.mascot || 'boolie', mascotMood)}
            <div class="quiz-mascot-say">${mascotLine}</div>
          </div>
        </div>

        <div class="quiz-options">
          ${q.options
            .map((opt, idx) => {
              let cls = '';
              if (answered) {
                if (idx === q.ans) cls = 'is-correct';
                else if (idx === quizSession.selectedOpt) cls = 'is-wrong';
              }
              return `
              <button class="quiz-opt ${cls}" data-opt-idx="${idx}" ${answered ? 'disabled' : ''} type="button">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${opt}</span>
              </button>`;
            })
            .join('')}
        </div>

        ${
          answered
            ? `
          <div class="quiz-explain ${isCorrect ? 'good' : 'bad'}">
            <strong>${isCorrect ? '🎉 Jawaban Benar! (+20 XP)' : '💡 Pembahasan:'}</strong>
            <p style="margin:6px 0 0;">${q.explain}</p>
          </div>
          <div style="text-align:right;">
            <button id="quiz-next" class="btn btn-primary" type="button">
              ${quizSession.index + 1 < total ? 'Lanjut Soal Berikutnya →' : 'Lihat Hasil Akhir 🏆'}
            </button>
          </div>`
            : ''
        }
      </div>`;

    root.querySelector('#quiz-quit').addEventListener('click', () => {
      quizSession = null;
      renderQuizRoot();
    });

    root.querySelectorAll('[data-opt-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizSession.selectedOpt !== null) return;
        const chosen = parseInt(btn.getAttribute('data-opt-idx'), 10);
        quizSession.selectedOpt = chosen;
        const right = chosen === q.ans;
        if (right) {
          quizSession.score++;
          state.streak++;
          addXP(20);
        } else {
          state.streak = 0;
          saveState();
          updateHUD();
        }
        quizSession.history.push({ q, chosen, correct: right });
        renderQuizRoot();
      });
    });

    const nextBtn = root.querySelector('#quiz-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        quizSession.index++;
        quizSession.selectedOpt = null;
        renderQuizRoot();
      });
    }
  }

  function init() {
    // Hydrate mascots
    const headerMascot = document.getElementById('header-mascot');
    if (headerMascot) headerMascot.innerHTML = window.MatdisMascots.render('boolie', 'happy');

    const b1 = document.getElementById('banner-boolie');
    const b2 = document.getElementById('banner-karna');
    const b3 = document.getElementById('banner-grafi');
    const b4 = document.getElementById('banner-bini');
    const b5 = document.getElementById('banner-quiz');
    if (b1) b1.innerHTML = window.MatdisMascots.render('boolie', 'cheer');
    if (b2) b2.innerHTML = window.MatdisMascots.render('karna', 'happy');
    if (b3) b3.innerHTML = window.MatdisMascots.render('grafi', 'happy');
    if (b4) b4.innerHTML = window.MatdisMascots.render('bini', 'cheer');
    if (b5) b5.innerHTML = window.MatdisMascots.render('karna', 'cheer');

    window.MatdisMascots.hydrate();
    window.MatdisMascots.renderHeroSquad();

    // Wire navigation buttons
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        const target = el.getAttribute('data-nav');
        const subscroll = el.getAttribute('data-subscroll');
        switchTab(target, { subscroll });
      });
    });

    document.querySelectorAll('[data-goto-quiz]').forEach((btn) => {
      btn.addEventListener('click', () => startQuiz(btn.getAttribute('data-goto-quiz')));
    });

    // Subnav tabs
    ['boolean', 'kmap', 'graf', 'numtree'].forEach((mod) => {
      const nav = document.getElementById(`${mod}-subnav`);
      if (!nav) return;
      nav.querySelectorAll('.subpill').forEach((btn) => {
        btn.addEventListener('click', () => setSubtab(mod, btn.getAttribute('data-target')));
      });
    });

    // Module completion toggles
    document.querySelectorAll('[data-module-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mod = btn.getAttribute('data-module-toggle');
        const nextVal = !state.doneModules[mod];
        state.doneModules[mod] = nextVal;
        if (nextVal) {
          addXP(30);
          window.MatdisMascots.showToast(
            mod === 'boolean' ? 'boolie' : mod === 'kmap' ? 'karna' : mod === 'graf' ? 'grafi' : 'bini',
            'Hebat! Modul ditandai tuntas (+30 XP)! ⭐',
            'cheer'
          );
        } else {
          saveState();
          updateHUD();
        }
      });
    });

    // Hydrate YouTube Video strips & popup modal
    if (window.MatdisVideo) {
      ['boolean', 'kmap', 'graf', 'numtree'].forEach((mod) => {
        const el = document.getElementById(`video-strip-${mod}`);
        if (el) el.innerHTML = window.MatdisVideo.renderBannerStrip(mod);
      });
      window.MatdisVideo.init();
    }

    initChecklist();
    updateHUD();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
