/**
 * Matdis Studio — Cute Expressive SVG Mascots
 * Boolie (Aljabar Boolean), Karna (K-Map), Grafi (Teori Graf), Bini (Konversi & Tree)
 */
(function (global) {
  const MASCOT_META = {
    boolie: {
      name: 'Boolie',
      role: 'Robot Aljabar Boolean',
      tab: 'boolean',
      quotes: [
        'Ingat! A + ĀB = A + B dan A + A = A!',
        'De Morgan: pecah garisnya, balik + jadi · !',
        'Minterm itu 0 jadi aksen (A′), 1 tetap (A)!'
      ]
    },
    karna: {
      name: 'Karna',
      role: 'Rubah Teliti K-Map',
      tab: 'kmap',
      quotes: [
        'Urutan K-Map itu Gray Code: 00, 01, 11, 10! Jangan ketuker!',
        'Cari Octet (8) dulu, lalu Quad (4), baru Pair (2)!',
        'Ingat sisi ujung K-Map bisa di-ROLLING kiri-kanan & atas-bawah!'
      ]
    },
    grafi: {
      name: 'Grafi',
      role: 'Gurita Teori Graf',
      tab: 'graf',
      quotes: [
        'Lemma Jabat Tangan: Σ d(v) = 2|E|, jumlah derajat SELALU genap!',
        'Loop (gelang) menyumbang 2 derajat pada simpulnya!',
        'Graf tanpa siklus ganjil? Cek apakah dia Bipartit!'
      ]
    },
    bini: {
      name: 'Bini',
      role: 'Kucing Biner & Pensil 2B',
      tab: 'numtree',
      quotes: [
        'NO KALKULATOR! Biner ↔ Oktal pakai blok 3 bit, Heksa pakai 4 bit!',
        'Bawa penggaris asli buat UAS ya, jangan pakai Kartu Pelajar!!',
        'Pohon (Tree) dengan n simpul selalu punya tepat n − 1 sisi!'
      ]
    }
  };

  function getEyes(mood, cx1, cx2, cy) {
    if (mood === 'cheer') {
      return `
        <path d="M ${cx1 - 7} ${cy + 2} Q ${cx1} ${cy - 8} ${cx1 + 7} ${cy + 2}" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M ${cx2 - 7} ${cy + 2} Q ${cx2} ${cy - 8} ${cx2 + 7} ${cy + 2}" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
        <text x="${cx1 - 16}" y="${cy - 12}" font-size="11">✨</text>
        <text x="${cx2 + 8}" y="${cy - 12}" font-size="11">✨</text>
      `;
    }
    if (mood === 'thinking') {
      return `
        <circle cx="${cx1}" cy="${cy}" r="5" fill="#1E293B"/>
        <circle cx="${cx1 - 1.5}" cy="${cy - 1.8}" r="1.8" fill="#FFF"/>
        <path d="M ${cx2 - 6} ${cy} L ${cx2 + 6} ${cy}" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
        <path d="M ${cx1 - 6} ${cy - 9} L ${cx1 + 5} ${cy - 11}" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
      `;
    }
    return `
      <circle cx="${cx1}" cy="${cy}" r="5.2" fill="#1E293B"/>
      <circle cx="${cx1 - 1.6}" cy="${cy - 1.8}" r="2" fill="#FFF"/>
      <circle cx="${cx2}" cy="${cy}" r="5.2" fill="#1E293B"/>
      <circle cx="${cx2 - 1.6}" cy="${cy - 1.8}" r="2" fill="#FFF"/>
    `;
  }

  function getMouth(mood, cx, cy) {
    if (mood === 'cheer') {
      return `<path d="M ${cx - 9} ${cy - 1} Q ${cx} ${cy + 11} ${cx + 9} ${cy - 1} Z" fill="#FB7185" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>`;
    }
    if (mood === 'thinking') {
      return `<path d="M ${cx - 6} ${cy + 3} Q ${cx} ${cy - 2} ${cx + 6} ${cy + 3}" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    return `<path d="M ${cx - 7} ${cy} Q ${cx} ${cy + 7} ${cx + 7} ${cy}" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>`;
  }

  function renderMascotSVG(id, mood = 'happy') {
    if (id === 'boolie') {
      return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Maskot Boolie">
        <!-- Antenna (NOT gate circle!) -->
        <line x1="60" y1="26" x2="60" y2="12" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="60" cy="10" r="6" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
        <!-- Side ears -->
        <rect x="13" y="47" width="12" height="22" rx="6" fill="#0284C7" stroke="#1E293B" stroke-width="3"/>
        <rect x="95" y="47" width="12" height="22" rx="6" fill="#0284C7" stroke="#1E293B" stroke-width="3"/>
        <!-- Robot Head -->
        <rect x="22" y="25" width="76" height="62" rx="22" fill="#BAE6FD" stroke="#1E293B" stroke-width="3.5"/>
        <!-- Visor screen -->
        <rect x="30" y="37" width="60" height="36" rx="13" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <!-- Blush -->
        <ellipse cx="37" cy="63" rx="4.5" ry="2.8" fill="#FDA4AF"/>
        <ellipse cx="83" cy="63" rx="4.5" ry="2.8" fill="#FDA4AF"/>
        ${getEyes(mood, 45, 75, 53)}
        ${getMouth(mood, 60, 62)}
        <!-- Mini body badge 0/1 -->
        <rect x="36" y="87" width="48" height="24" rx="11" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
        <text x="60" y="103" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#0F172A">0 • 1</text>
      </svg>`;
    }

    if (id === 'karna') {
      return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Maskot Karna">
        <!-- Cute tail peeking -->
        <path d="M 85 95 Q 112 88 108 66 Q 98 66 86 82 Z" fill="#FB923C" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
        <!-- Fox Ears -->
        <path d="M 26 44 L 24 14 L 49 30 Z" fill="#FB923C" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 30 39 L 29 22 L 43 32 Z" fill="#FED7AA"/>
        <path d="M 94 44 L 96 14 L 71 30 Z" fill="#FB923C" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 90 39 L 91 22 L 77 32 Z" fill="#FED7AA"/>
        <!-- Head -->
        <ellipse cx="60" cy="62" rx="40" ry="34" fill="#FDBA74" stroke="#1E293B" stroke-width="3.5"/>
        <!-- Cream cheeks -->
        <path d="M 22 65 Q 38 56 60 76 Q 82 56 98 65 Q 92 94 60 95 Q 28 94 22 65 Z" fill="#FFFBEB"/>
        <!-- Round Glasses -->
        <circle cx="44" cy="58" r="13" fill="rgba(255,255,255,0.55)" stroke="#1E293B" stroke-width="2.8"/>
        <circle cx="76" cy="58" r="13" fill="rgba(255,255,255,0.55)" stroke="#1E293B" stroke-width="2.8"/>
        <line x1="57" y1="58" x2="63" y2="58" stroke="#1E293B" stroke-width="2.8"/>
        <!-- Blush -->
        <ellipse cx="32" cy="70" rx="4.5" ry="2.8" fill="#FDA4AF"/>
        <ellipse cx="88" cy="70" rx="4.5" ry="2.8" fill="#FDA4AF"/>
        ${getEyes(mood, 44, 76, 58)}
        <!-- Fox nose -->
        <ellipse cx="60" cy="68" rx="4" ry="2.8" fill="#1E293B"/>
        ${getMouth(mood, 60, 74)}
        <!-- K-map pin -->
        <rect x="40" y="94" width="40" height="19" rx="9" fill="#F59E0B" stroke="#1E293B" stroke-width="2.8"/>
        <text x="60" y="107" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="10.5" font-weight="700" fill="#1E293B">K-MAP</text>
      </svg>`;
    }

    if (id === 'grafi') {
      return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Maskot Grafi">
        <!-- Tentacles as graph edges + vertex dots -->
        <path d="M 35 79 Q 16 92 22 104" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <path d="M 35 79 Q 16 92 22 104" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 100"/>
        <circle cx="20" cy="105" r="6" fill="#F472B6" stroke="#1E293B" stroke-width="2.8"/>
        <path d="M 48 84 Q 44 100 45 108" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <circle cx="45" cy="108" r="6" fill="#38BDF8" stroke="#1E293B" stroke-width="2.8"/>
        <path d="M 72 84 Q 76 100 75 108" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <circle cx="75" cy="108" r="6" fill="#34D399" stroke="#1E293B" stroke-width="2.8"/>
        <path d="M 85 79 Q 104 92 98 104" fill="none" stroke="#A78BFA" stroke-width="9" stroke-linecap="round"/>
        <circle cx="100" cy="105" r="6" fill="#FBBF24" stroke="#1E293B" stroke-width="2.8"/>
        <!-- Graph edge lines connecting tentacles -->
        <line x1="26" y1="106" x2="39" y2="108" stroke="#1E293B" stroke-width="2" stroke-dasharray="3 2"/>
        <line x1="51" y1="108" x2="69" y2="108" stroke="#1E293B" stroke-width="2" stroke-dasharray="3 2"/>
        <line x1="81" y1="108" x2="94" y2="106" stroke="#1E293B" stroke-width="2" stroke-dasharray="3 2"/>
        <!-- Octopus Dome Head -->
        <circle cx="60" cy="54" r="35" fill="#DDD6FE" stroke="#1E293B" stroke-width="3.5"/>
        <!-- Cute vertex bow -->
        <circle cx="84" cy="28" r="7" fill="#F472B6" stroke="#1E293B" stroke-width="2.6"/>
        <circle cx="72" cy="23" r="5" fill="#FBCFE8" stroke="#1E293B" stroke-width="2.4"/>
        <!-- Blush -->
        <ellipse cx="36" cy="64" rx="5" ry="3" fill="#FDA4AF"/>
        <ellipse cx="84" cy="64" rx="5" ry="3" fill="#FDA4AF"/>
        ${getEyes(mood, 45, 75, 55)}
        ${getMouth(mood, 60, 66)}
      </svg>`;
    }

    // bini (cat with 2B pencil)
    return `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Maskot Bini">
      <!-- Cat Ears -->
      <path d="M 27 48 L 24 16 L 51 31 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 31 42 L 29 24 L 45 33 Z" fill="#FDA4AF"/>
      <path d="M 93 48 L 96 16 L 69 31 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 89 42 L 91 24 L 75 33 Z" fill="#FDA4AF"/>
      <!-- Cat Head -->
      <ellipse cx="60" cy="60" rx="39" ry="34" fill="#FEF3C7" stroke="#1E293B" stroke-width="3.5"/>
      <!-- Forehead stripes -->
      <path d="M 60 27 L 60 36 M 51 29 L 53 36 M 69 29 L 67 36" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <!-- Whiskers -->
      <line x1="16" y1="58" x2="29" y2="61" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="16" y1="66" x2="29" y2="66" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="91" y1="61" x2="104" y2="58" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="91" y1="66" x2="104" y2="66" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Blush -->
      <ellipse cx="35" cy="67" rx="4.8" ry="2.8" fill="#FDA4AF"/>
      <ellipse cx="85" cy="67" rx="4.8" ry="2.8" fill="#FDA4AF"/>
      ${getEyes(mood, 45, 75, 56)}
      <!-- Cute triangle nose -->
      <polygon points="57,63 63,63 60,67" fill="#FB7185"/>
      ${getMouth(mood, 60, 69)}
      <!-- Tiny 2B pencil held horizontally -->
      <g transform="translate(24, 92)">
        <rect x="8" y="0" width="54" height="14" rx="4" fill="#34D399" stroke="#1E293B" stroke-width="2.6"/>
        <polygon points="62,0 74,7 62,14" fill="#FDE68A" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="69,4 74,7 69,10" fill="#1E293B"/>
        <rect x="0" y="0" width="11" height="14" rx="3" fill="#FB7185" stroke="#1E293B" stroke-width="2.6"/>
        <text x="35" y="10.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="9.5" font-weight="700" fill="#064E3B">2B</text>
      </g>
    </svg>`;
  }

  function hydrateMascotSlots() {
    document.querySelectorAll('[data-mascot]').forEach((el) => {
      const id = el.getAttribute('data-mascot');
      const mood = el.getAttribute('data-mood') || 'happy';
      el.innerHTML = renderMascotSVG(id, mood);
    });
  }

  function renderHeroSquad() {
    const container = document.getElementById('hero-squad');
    if (!container) return;
    container.innerHTML = Object.entries(MASCOT_META)
      .map(([id, info]) => {
        return `
        <div class="squad-card" data-nav="${info.tab}" title="Klik untuk belajar bersama ${info.name}!">
          <div class="mascot-svg-wrap">${renderMascotSVG(id, 'happy')}</div>
          <div class="squad-name">${info.name}</div>
          <div class="squad-role">${info.role}</div>
        </div>`;
      })
      .join('');
  }

  let toastTimer = null;
  function showBuddyToast(mascotId, text, mood = 'cheer') {
    const toast = document.getElementById('buddy-toast');
    const avatar = document.getElementById('buddy-toast-avatar');
    const msg = document.getElementById('buddy-toast-msg');
    if (!toast || !avatar || !msg) return;
    avatar.innerHTML = renderMascotSVG(mascotId, mood);
    msg.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4200);
  }

  global.MatdisMascots = {
    META: MASCOT_META,
    render: renderMascotSVG,
    hydrate: hydrateMascotSlots,
    renderHeroSquad,
    showToast: showBuddyToast
  };
})(window);
