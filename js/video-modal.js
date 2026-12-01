/**
 * Matdis Studio — Popup Pemutar Video YouTube Terintegrasi per Modul Materi
 * Semua Video ID di bawah ini telah diverifikasi aktif dan sesuai topik Matematika Diskrit.
 */
(function (global) {
  const MODULE_VIDEOS = {
    boolean: {
      title: 'Video Materi: Aljabar Boolean & Gerbang Logika',
      mascot: 'boolie',
      videos: [
        {
          id: 'URqMi7xY7kw',
          label: 'Aljabar Boolean Part 1 (Dasar & Hukum)',
          channel: 'Yutika Amelia Effendi (UNAIR)',
          desc: 'Penjelasan konsep dasar Aljabar Boolean, aksioma, dan hukum-hukum penyederhanaan.'
        },
        {
          id: 'hc3JrMv43Uw',
          label: 'Matdis 20: Fungsi Boolean (ITB)',
          channel: 'Matematika Diskrit Informatika ITB',
          desc: 'Pembahasan fungsi Boolean, literal, dan bentuk kanonik SOP / POS.'
        },
        {
          id: '4qw_uv6jk3M',
          label: 'Gerbang Logika & Rangkaian Dasar',
          channel: 'Agus Mulyana | Tech & Education',
          desc: 'Visualisasi gerbang AND, OR, NOT, NAND, NOR, XOR, XNOR dan rangkaian logika.'
        }
      ]
    },
    kmap: {
      title: 'Video Materi: Peta Karnaugh (K-Map) & Rangkaian',
      mascot: 'karna',
      videos: [
        {
          id: 'TeuLC_qt2Ss',
          label: 'Matdis 21: Pengisian Peta Karnaugh (ITB)',
          channel: 'Matematika Diskrit Informatika ITB',
          desc: 'Cara mengisi kotak K-Map dari minterms dan aturan Gray Code.'
        },
        {
          id: 'G8l-98HitO4',
          label: 'K-Map 3 Variabel Cepat & Mudah',
          channel: 'Ardian Fawaid',
          desc: 'Tutorial langkah demi langkah pengelompokan Pair & Quad 3 variabel + rangkaian.'
        },
        {
          id: 'Azc639C5X0Q',
          label: 'K-Map 4 Variabel + Aljabar Boolean',
          channel: 'Ardian Fawaid',
          desc: 'Gabungan penyederhanaan Aljabar Boolean, K-Map 4 variabel, dan gambar gerbang logika.'
        }
      ]
    },
    graf: {
      title: 'Video Materi: Teori Graf Lengkap',
      mascot: 'grafi',
      videos: [
        {
          id: 'GzfBHHA2eAI',
          label: 'Teori Graf Bagian #1 (Konsep & Jenis)',
          channel: 'Raditya Muhammad',
          desc: 'Pengenalan graf, sejarah Jembatan Königsberg, jenis graf, hingga graf isomorfik.'
        },
        {
          id: '18p_9GgTfxg',
          label: 'Terminologi Graf & Lemma Jabat Tangan',
          channel: 'Trihastuti Yuniati',
          desc: 'Pembahasan ketetanggaan, bersisian, derajat simpul, dan Lemma Jabat Tangan.'
        },
        {
          id: 'FFIZ77SOtTE',
          label: 'Teori Graf Bagian #2 (Penerapan Graf)',
          channel: 'Raditya Muhammad',
          desc: 'Penerapan graf lanjutan, lintasan terpendek, dan pewarnaan/analisis graf.'
        }
      ]
    },
    numtree: {
      title: 'Video Materi: Konversi Bilangan & Tree (Pohon)',
      mascot: 'bini',
      videos: [
        {
          id: 'r60cVFneCeg',
          label: 'Konversi Biner, Oktal, Desimal & Heksa',
          channel: 'Kelas Komputer Online',
          desc: 'Tutorial lengkap konversi antar 4 sistem bilangan tanpa bingung!'
        },
        {
          id: 'uYQX7j7N7Sk',
          label: 'Konversi Desimal ke Biner, Oktal, Heksa',
          channel: 'Bu Rahayu',
          desc: 'Langkah pembagian berulang manual untuk persiapan ujian tanpa kalkulator.'
        },
        {
          id: 'OJ544wy2yVk',
          label: 'Matdis 38: Definisi Pohon / Tree (ITB)',
          channel: 'Matematika Diskrit Informatika ITB',
          desc: 'Konsep pohon dalam teori graf, sifat m = n − 1, dan hutan (forest).'
        },
        {
          id: 'Iqi-_twHDOw',
          label: 'Pohon Berakar & Pohon Terurut',
          channel: 'Retna',
          desc: 'Terminologi pohon berakar, level, leaf, serta pohon biner & traversal.'
        },
        {
          id: 'D0BC-EDgRq8',
          label: 'Graph Pohon & Pohon Merentang (MST)',
          channel: 'Isradil Mustamin',
          desc: 'Cara membangun Spanning Tree dan Minimum Spanning Tree.'
        }
      ]
    }
  };

  let currentMod = 'boolean';
  let currentIdx = 0;

  function renderBannerStrip(modKey) {
    const pack = MODULE_VIDEOS[modKey];
    if (!pack) return '';
    return `
      <div class="video-strip-bar">
        <div class="video-strip-title">🎬 <strong>Video Penjelasan (Tonton Langsung di Popup):</strong></div>
        <div class="video-strip-pills">
          ${pack.videos
            .map(
              (v, idx) => `
            <button class="video-pill-btn" data-open-yt="${modKey}" data-yt-idx="${idx}" type="button">
              ▶ ${v.label}
            </button>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function openModal(modKey, idx = 0) {
    const pack = MODULE_VIDEOS[modKey];
    if (!pack) return;
    currentMod = modKey;
    currentIdx = Math.max(0, Math.min(idx, pack.videos.length - 1));
    renderModalBody();
    const modal = document.getElementById('yt-modal');
    if (modal) {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    const modal = document.getElementById('yt-modal');
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    const frameBox = document.getElementById('yt-player-wrap');
    if (frameBox) frameBox.innerHTML = ''; // stop audio playback when closed
  }

  function renderModalBody() {
    const pack = MODULE_VIDEOS[currentMod];
    const vid = pack.videos[currentIdx];
    const titleEl = document.getElementById('yt-modal-title');
    const tabsEl = document.getElementById('yt-modal-tabs');
    const wrapEl = document.getElementById('yt-player-wrap');
    const infoEl = document.getElementById('yt-modal-info');
    if (!titleEl || !tabsEl || !wrapEl || !infoEl) return;

    titleEl.textContent = pack.title;

    tabsEl.innerHTML = pack.videos
      .map(
        (v, i) => `
      <button class="yt-switch-tab ${i === currentIdx ? 'active' : ''}" data-yt-switch="${i}" type="button">
        ${i + 1}. ${v.label}
      </button>`
      )
      .join('');

    tabsEl.querySelectorAll('[data-yt-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentIdx = parseInt(btn.getAttribute('data-yt-switch'), 10);
        renderModalBody();
      });
    });

    const isFileProtocol = window.location.protocol === 'file:';
    const embedSrc = `https://www.youtube.com/embed/${vid.id}?rel=0&modestbranding=1`;
    const watchUrl = `https://www.youtube.com/watch?v=${vid.id}`;

    wrapEl.innerHTML = `
      <div class="yt-aspect">
        <iframe
          src="${embedSrc}"
          title="${vid.label}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      </div>
      ${
        isFileProtocol
          ? `<div class="tip-box tip-rose" style="margin-top:10px;">
              ⚠️ Kamu membuka halaman lewat <code>file://</code>. Jika pemutar YouTube menolak embed lokal (Error 153), buka lewat <code>http://localhost:8765</code> atau klik tombol <strong>"Buka Langsung"</strong> di bawah.
            </div>`
          : ''
      }`;

    infoEl.innerHTML = `
      <div>
        <strong>${vid.label}</strong> &bull; <span class="muted-text">Channel: ${vid.channel}</span>
        <p style="margin:4px 0 0; font-size:0.9rem; color:#475569;">${vid.desc}</p>
      </div>
      <a class="btn btn-sm btn-secondary" href="${watchUrl}" target="_blank" rel="noopener noreferrer">Buka di Tab Baru ↗</a>`;
  }

  function bindEvents(root = document) {
    root.querySelectorAll('[data-open-yt]').forEach((btn) => {
      if (btn.dataset.ytBound === '1') return;
      btn.dataset.ytBound = '1';
      btn.addEventListener('click', () => {
        const mod = btn.getAttribute('data-open-yt');
        const idx = parseInt(btn.getAttribute('data-yt-idx') || '0', 10);
        openModal(mod, idx);
      });
    });
  }

  function init() {
    const closeBtn = document.getElementById('yt-modal-close');
    const backdrop = document.getElementById('yt-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
    bindEvents(document);
  }

  global.MatdisVideo = {
    MODULE_VIDEOS,
    renderBannerStrip,
    openModal,
    closeModal,
    bindEvents,
    init
  };
})(window);
