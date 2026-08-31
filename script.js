/* ==========================================================================
   SAMUEL PERCUSSION BRAND — CORE JAVASCRIPT ENGINE
   Brand Tagline: ONE WORLD. MANY RHYTHMS.
   ========================================================================== */

// --- Global Brand Configuration ---
const BRAND_CONFIG = {
  name: 'Samuel',
  whatsappNumber: '8056651623',
  officialEmail: 'jaiganesh73812@gmail.com',
  youtubeUrl: 'https://youtube.com/@sampeterofficial640?si=H1KLw57p3JPIPyFt',
  youtubeHandle: 'sampeterofficial640',
  instagramUrl: 'https://www.instagram.com/samuelpeter_m3?igsi=NGM0bDY0aTBxOTlh',
  defaultFeaturedVideoId: 'GfLP71iUDK0', // Initial featured video
  // Curated Fallback Library of Samuel's Real Videos
  initialVideos: [
    {
      id: 'GfLP71iUDK0',
      title: 'Appadi Podu Solo on Roland SPD-20 Patch 🥁🔥',
      category: 'performance',
      categoryLabel: 'Performance',
      desc: 'High-energy live percussion performance showcasing dynamic tone layering, rapid hand speed, and signature folk rhythm patterns.'
    },
    {
      id: '4wmJNR2ywOo',
      title: 'Roland SPD-20 Duggi Patch (Fusion Beats) 🔥',
      category: 'electronic',
      categoryLabel: 'Electronic Percussion',
      desc: 'In-depth demonstration of tuned electronic percussion patches engineered specifically for live concerts, fusion beats, and studio dynamics.'
    },
    {
      id: '0fadQBgPrxk',
      title: "This Groove Shouldn't Be Possible 🥁",
      category: 'shorts',
      categoryLabel: 'Reels & Shorts',
      desc: 'Fast-paced short-form breakdown of lightning fast stick rebound and subdivision control on electronic pads.'
    },
    {
      id: 'q0Fq0OQ3gnI',
      title: 'Interlude = Absolute Fire! 🔥 | Kodambakkam Area',
      category: 'fills',
      categoryLabel: 'Drum Fills & Solos',
      desc: 'Demonstrating expressive dynamics, swell accents, rapid stick rolls, and responsive playing in a live percussion session.'
    },
    {
      id: '2Errg_i9BxM',
      title: 'Kathoram Lolakku Drum Cover on Roland SPD-20',
      category: 'performance',
      categoryLabel: 'Performance',
      desc: 'Re-imagining classic Tamil film rhythms with heavy percussion grooves, fast roll fills, and hybrid acoustic-electric elements.'
    },
    {
      id: 'LwcAxYatW6A',
      title: 'Ranjithame | Epic Drum Cover & Tone Edits 🥁',
      category: 'educational',
      categoryLabel: 'Tutorials & Patches',
      desc: 'Full breakdown and performance featuring custom tone edits, dynamic velocity curves, and hybrid percussion arrangement on Roland SPD-20.'
    }
  ]
};

// ==========================================================================
// 1. AUTOMATIC YOUTUBE LATEST VIDEO SYNCHRONIZATION
// ==========================================================================
async function syncLatestYouTubeVideos() {
  try {
    // Attempt live RSS fetch for @sampeterofficial640 via public RSS-to-JSON bridge
    const rssFeedUrl = `https://www.youtube.com/feeds/videos.xml?user=${BRAND_CONFIG.youtubeHandle}`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssFeedUrl)}`;
    
    const response = await fetch(apiUrl, { cache: 'no-cache' });
    if (!response.ok) return;
    
    const data = await response.json();
    if (data && data.items && data.items.length > 0) {
      // Extract latest video ID from URL
      const latestItem = data.items[0];
      const match = latestItem.link.match(/v=([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        const latestId = match[1];
        BRAND_CONFIG.defaultFeaturedVideoId = latestId;
        
        // Update Featured Poster if not playing
        const posterImg = document.querySelector('#featuredVideoPoster img');
        if (posterImg) {
          posterImg.src = `https://img.youtube.com/vi/${latestId}/maxresdefault.jpg`;
          posterImg.onerror = function() {
            this.src = `https://img.youtube.com/vi/${latestId}/hqdefault.jpg`;
          };
        }
      }

      // Prepend any new videos to the Content Grid if not already rendered
      renderDynamicYouTubeGrid(data.items);
    }
  } catch (err) {
    // Gracefully fallback to curated verified video library
    console.log('Using verified local video catalogue for Samuel Peter.');
  }
}

function renderDynamicYouTubeGrid(liveItems) {
  const contentGrid = document.getElementById('contentGrid');
  if (!contentGrid || !liveItems) return;

  // Track existing IDs
  const existingCards = contentGrid.querySelectorAll('.content-card');
  const existingIds = new Set();
  existingCards.forEach(card => {
    const btn = card.querySelector('button[onclick*="openVideoPlayer"]');
    if (btn) {
      const match = btn.getAttribute('onclick').match(/openVideoPlayer\('([^']+)'\)/);
      if (match) existingIds.add(match[1]);
    }
  });

  // Inject any newly uploaded videos at the very top of the grid
  liveItems.forEach(item => {
    const match = item.link.match(/v=([a-zA-Z0-9_-]+)/);
    if (match && match[1] && !existingIds.has(match[1])) {
      const vidId = match[1];
      const newCard = document.createElement('div');
      newCard.className = 'content-card';
      newCard.setAttribute('data-category', 'performance');
      newCard.innerHTML = `
        <div class="content-thumb" onclick="openVideoPlayer('${vidId}')">
          <img src="https://img.youtube.com/vi/${vidId}/maxresdefault.jpg" onerror="this.src='https://img.youtube.com/vi/${vidId}/hqdefault.jpg'" alt="${item.title}">
          <div class="content-play-overlay">
            <div class="play-circle">▶</div>
          </div>
        </div>
        <div class="content-body">
          <span class="content-category" style="color: var(--gold-highlight);">★ LATEST RELEASE</span>
          <h4 class="content-title">${item.title}</h4>
          <p class="content-desc">Newly uploaded performance from Samuel's official YouTube channel.</p>
          <div style="margin-top:auto; display:flex; justify-content:space-between; align-items:center;">
            <button class="btn btn-gold btn-sm" onclick="openVideoPlayer('${vidId}')">Play Video ▶</button>
            <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="mono-tag">YouTube ↗</a>
          </div>
        </div>
      `;
      contentGrid.insertBefore(newCard, contentGrid.firstChild);
      existingIds.add(vidId);
    }
  });
}


// ==========================================================================
// 2. WEB AUDIO API SYNTHESIZER & 8-PAD ELECTRONIC ENGINE (MOBILE TOUCH-OPTIMIZED)
// ==========================================================================
let audioCtx = null;
let analyser = null;
let visualizerCanvas = null;
let canvasCtx = null;
let animationFrameId = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    
    // Setup Real-Time Frequency/Waveform Analyser
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.connect(audioCtx.destination);
    
    initVisualizer();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Global iOS & Android Audio Unlocker
function unlockAudioOnMobile() {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}
window.addEventListener('touchstart', unlockAudioOnMobile, { passive: true, once: true });
window.addEventListener('click', unlockAudioOnMobile, { passive: true, once: true });

// Synthesize High-Impact Drum Hits in Real Time
function playSynthesizedSound(type) {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  if (type === 'kick') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
    gain.gain.setValueAtTime(1.0, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(gain);
    gain.connect(analyser);
    osc.start(now);
    osc.stop(now + 0.27);
  }
  else if (type === 'sub808') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.5);
    gain.gain.setValueAtTime(1.0, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc.connect(gain);
    gain.connect(analyser);
    osc.start(now);
    osc.stop(now + 0.62);
  }
  else if (type === 'snare') {
    const bufferSize = ctx.sampleRate * 0.2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.value = 1000;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.85, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(analyser);

    const toneOsc = ctx.createOscillator();
    const toneGain = ctx.createGain();
    toneOsc.type = 'triangle';
    toneOsc.frequency.setValueAtTime(220, now);
    toneOsc.frequency.exponentialRampToValueAtTime(80, now + 0.1);
    toneGain.gain.setValueAtTime(0.55, now);
    toneGain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    toneOsc.connect(toneGain);
    toneGain.connect(analyser);

    noise.start(now);
    toneOsc.start(now);
    noise.stop(now + 0.21);
    toneOsc.stop(now + 0.11);
  }
  else if (type === 'rimshot') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);
    gain.gain.setValueAtTime(0.9, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(analyser);
    osc.start(now);
    osc.stop(now + 0.1);
  }
  else if (type === 'hihat') {
    const bufferSize = ctx.sampleRate * 0.08;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.9;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7500;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.65, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(analyser);
    source.start(now);
    source.stop(now + 0.08);
  }
  else if (type === 'tom') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.24);
    gain.gain.setValueAtTime(0.9, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(analyser);
    osc.start(now);
    osc.stop(now + 0.29);
  }
  else if (type === 'shaker') {
    const bufferSize = ctx.sampleRate * 0.1;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 3500;
    filter.Q.value = 2.0;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(analyser);
    source.start(now);
    source.stop(now + 0.1);
  }
  else if (type === 'fx') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.2);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.2);
    gain.gain.setValueAtTime(0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(analyser);
    osc.start(now);
    osc.stop(now + 0.23);
  }
}

// Trigger Drum Pad with Instant Visual State
function triggerPadSound(soundType, padElement) {
  playSynthesizedSound(soundType);

  if (padElement) {
    padElement.classList.add('hit');
    setTimeout(() => {
      padElement.classList.remove('hit');
    }, 140);
  }
}

// Keyboard Hotkey Listener
window.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  const padMap = {
    'Q': 'kick',
    'W': 'sub808',
    'E': 'snare',
    'R': 'rimshot',
    'A': 'hihat',
    'S': 'tom',
    'D': 'shaker',
    'F': 'fx'
  };

  if (padMap[key] && !e.target.matches('input, textarea, select')) {
    const padElement = document.querySelector(`.drum-pad[data-key="${key}"]`);
    triggerPadSound(padMap[key], padElement);
  }
});

// Canvas Waveform Visualizer
function initVisualizer() {
  visualizerCanvas = document.getElementById('audioVisualizerCanvas');
  if (!visualizerCanvas) return;
  canvasCtx = visualizerCanvas.getContext('2d');

  function resizeCanvas() {
    if (visualizerCanvas.parentElement) {
      visualizerCanvas.width = visualizerCanvas.parentElement.clientWidth;
      visualizerCanvas.height = visualizerCanvas.parentElement.clientHeight;
    }
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);

  function draw() {
    animationFrameId = requestAnimationFrame(draw);
    analyser.getByteFrequencyData(dataArray);

    canvasCtx.fillStyle = '#08080c';
    canvasCtx.fillRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);

    const barWidth = (visualizerCanvas.width / bufferLength) * 2.5;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
      const barHeight = (dataArray[i] / 255) * visualizerCanvas.height * 0.85;

      const grad = canvasCtx.createLinearGradient(0, visualizerCanvas.height, 0, 0);
      grad.addColorStop(0, '#8a6d25');
      grad.addColorStop(0.5, '#dfba6a');
      grad.addColorStop(1, '#f8e49b');

      canvasCtx.fillStyle = grad;
      canvasCtx.fillRect(x, visualizerCanvas.height - barHeight, barWidth - 1, barHeight);

      x += barWidth + 1;
    }
  }
  draw();
}


// ==========================================================================
// 3. WORLD DRUMMING TRADITIONS DATA & INTERACTIVE SEQUENCER
// ==========================================================================
const RHYTHM_TRADITIONS = [
  {
    title: 'Indian Konnakol & Adi Tala',
    origin: 'South Indian Carnatic Tradition',
    meter: 'METER: 8 BEATS (ADI TALA)',
    bpm: 'BPM: 110',
    context: 'Konnakol is the ancient art of vocalizing percussion syllables within strict mathematical structures. It trains absolute metric clarity, subdivision precision, and lightning-fast rhythmic computation without physical strain.',
    syllables: 'THA - KA - DHI - MI | THA - KA - JU - NU',
    pattern: [1, 0, 1, 0, 1, 0, 1, 0]
  },
  {
    title: 'Afro-Cuban Son Clave (3:2)',
    origin: 'Afro-Cuban & Caribbean Roots',
    meter: 'METER: 4/4 SYNCOPATED',
    bpm: 'BPM: 115',
    context: 'The fundamental rhythmic keystone of Afro-Cuban music, Salsa, and Latin Jazz. It acts as an asymmetrical timeline that organizes all percussion, basslines, and brass melodies across bars.',
    syllables: 'ONE - . - AND - . - FOUR | . - TWO - THREE - .',
    pattern: [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0]
  },
  {
    title: 'Middle Eastern Maqsum',
    origin: 'Arabic & Mediterranean Traditions',
    meter: 'METER: 4/4 IQA’AT',
    bpm: 'BPM: 100',
    context: 'The most ubiquitous rhythmic cycle in Arabic music, performed on Darbuka, Riq, and Frame Drums using combinations of deep low tones (Dum) and crisp edge snaps (Tak).',
    syllables: 'DUM - TAK - . - TAK | DUM - . - TAK - .',
    pattern: [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0]
  },
  {
    title: 'Brazilian Samba Batucada',
    origin: 'Rio de Janeiro Street Carnival',
    meter: 'METER: 2/4 HIGH ENERGY',
    bpm: 'BPM: 128',
    context: 'A polyrhythmic powerhouse characterized by shifting Surdo accents and complex syncopations played on Caixa, Repinique, and Pandeiro that propel dancers with relentless forward momentum.',
    syllables: 'SURDO LOW - . | SURDO HIGH - ACCENT',
    pattern: [0, 1, 1, 0, 1, 1, 0, 1]
  },
  {
    title: 'Modern Hybrid Electronic (7/8)',
    origin: 'Contemporary Progressive Fusion',
    meter: 'METER: 7/8 (2+2+3)',
    bpm: 'BPM: 132',
    context: 'Blending acoustic multipad triggers with irregular odd meters. Combines a 2+2+3 subdivision with layered 808 sub drops and acoustic hi-hat polyrhythms.',
    syllables: '1 - 2 | 1 - 2 | 1 - 2 - 3',
    pattern: [1, 0, 1, 0, 1, 0, 0]
  }
];

let activeRhythmIndex = 0;
let isRhythmPlaying = false;
let rhythmInterval = null;
let currentBeatStep = 0;

function selectRhythm(index) {
  activeRhythmIndex = index;
  const data = RHYTHM_TRADITIONS[index];

  const titleEl = document.getElementById('rhythmTitle');
  const originEl = document.getElementById('rhythmOrigin');
  const sigEl = document.getElementById('rhythmTimeSig');
  const bpmEl = document.getElementById('rhythmBpm');
  const contextEl = document.getElementById('rhythmContext');
  const syllEl = document.getElementById('rhythmSyllables');

  if (titleEl) titleEl.innerText = data.title;
  if (originEl) originEl.innerText = data.origin;
  if (sigEl) sigEl.innerText = data.meter;
  if (bpmEl) bpmEl.innerText = data.bpm;
  if (contextEl) contextEl.innerText = data.context;
  if (syllEl) syllEl.innerText = data.syllables;

  const barsContainer = document.getElementById('rhythmBeatBars');
  if (barsContainer) {
    barsContainer.innerHTML = '';
    data.pattern.forEach((hit, i) => {
      const cell = document.createElement('div');
      cell.className = 'beat-cell' + (hit ? ' active-hit' : '');
      cell.id = `beat-cell-${i}`;
      barsContainer.appendChild(cell);
    });
  }

  const tabButtons = document.querySelectorAll('.rhythm-tab-btn');
  tabButtons.forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
    btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });

  if (isRhythmPlaying) {
    stopRhythmPlayback();
    startRhythmPlayback();
  }
}

function toggleRhythmPlayback() {
  if (isRhythmPlaying) {
    stopRhythmPlayback();
  } else {
    startRhythmPlayback();
  }
}

function startRhythmPlayback() {
  getAudioContext();
  isRhythmPlaying = true;
  currentBeatStep = 0;
  
  const playText = document.getElementById('rhythmPlayText');
  if (playText) playText.innerText = 'Pause Audio Pattern';

  const data = RHYTHM_TRADITIONS[activeRhythmIndex];
  const tempoBpm = parseInt(data.bpm.replace(/\D/g, '')) || 110;
  const stepTimeMs = (60 / tempoBpm / 2) * 1000;

  rhythmInterval = setInterval(() => {
    const allCells = document.querySelectorAll('.beat-cell');
    allCells.forEach(cell => cell.style.transform = '');

    const currentCell = document.getElementById(`beat-cell-${currentBeatStep}`);
    if (currentCell) {
      currentCell.style.transform = 'scaleY(1.7)';
      currentCell.style.background = '#f8e49b';
    }

    if (data.pattern[currentBeatStep] === 1) {
      playSynthesizedSound(activeRhythmIndex === 0 ? 'tom' : (activeRhythmIndex === 1 ? 'shaker' : 'kick'));
    }

    currentBeatStep = (currentBeatStep + 1) % data.pattern.length;
  }, stepTimeMs);
}

function stopRhythmPlayback() {
  isRhythmPlaying = false;
  clearInterval(rhythmInterval);
  const playText = document.getElementById('rhythmPlayText');
  if (playText) playText.innerText = 'Play Audio Pattern';
  
  const allCells = document.querySelectorAll('.beat-cell');
  allCells.forEach(cell => cell.style.transform = '');
}


// ==========================================================================
// 4. CONTENT FILTERING
// ==========================================================================
function filterContent(category, btnElement) {
  const cards = document.querySelectorAll('.content-card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');

  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
      card.style.opacity = '1';
    } else {
      card.style.display = 'none';
      card.style.opacity = '0';
    }
  });
}


// ==========================================================================
// 5. FIRST-LAYER OVERLAY & CINEMATIC VIDEO PLAYER ENGINE
// ==========================================================================
let activePlayingVideoId = null;

function getYouTubeEmbedUrl(videoId) {
  const isHttp = window.location.protocol.startsWith('http') && window.location.origin;
  const originParam = isHttp ? `&origin=${encodeURIComponent(window.location.origin)}` : '';
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&modestbranding=1${originParam}`;
}

function stopAllPlayingVideos() {
  // Clear modal iframe to stop audio immediately
  const modalContainer = document.getElementById('modalVideoIframeContainer');
  if (modalContainer) {
    modalContainer.innerHTML = '';
  }

  // Restore any featured section poster
  const featuredPoster = document.getElementById('featuredVideoPoster');
  const featuredContainer = document.getElementById('featuredVideoIframeContainer');
  if (featuredPoster && featuredContainer && featuredContainer.style.display !== 'none') {
    featuredContainer.innerHTML = '';
    featuredContainer.style.display = 'none';
    featuredPoster.style.display = 'block';
  }

  activePlayingVideoId = null;
}

function openVideoPlayer(youtubeId, title, category) {
  const videoId = (youtubeId || BRAND_CONFIG.defaultFeaturedVideoId).trim();
  if (!videoId) return;

  // 1. Immediately stop any currently playing video & audio
  stopAllPlayingVideos();
  activePlayingVideoId = videoId;

  // 2. Populate Modal elements (Top Layer / First Layer)
  const modal = document.getElementById('videoPlayerModal');
  const container = document.getElementById('modalVideoIframeContainer');
  const titleEl = document.getElementById('modalVideoTitle');
  const categoryEl = document.getElementById('modalVideoCategory');
  const youtubeLink = document.getElementById('modalDirectYoutubeLink');

  if (titleEl && title) titleEl.textContent = title;
  if (categoryEl && category) categoryEl.textContent = category.toUpperCase();
  if (youtubeLink) youtubeLink.href = `https://www.youtube.com/watch?v=${videoId}`;

  const embedUrl = getYouTubeEmbedUrl(videoId);

  if (container) {
    container.innerHTML = `
      <iframe 
        width="100%" 
        height="100%" 
        src="${embedUrl}" 
        title="${title || 'Samuel Percussion Video'}" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerpolicy="strict-origin-when-cross-origin" 
        allowfullscreen
        style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;">
      </iframe>
    `;
  }

  // 3. Display modal overlay (First Layer) over dim website (Second Layer)
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeVideoPlayerModal() {
  const modal = document.getElementById('videoPlayerModal');
  // Immediately stop video & audio
  stopAllPlayingVideos();
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function playFeaturedVideo() {
  // Open directly in the top-layer cinematic player
  openVideoPlayer(BRAND_CONFIG.defaultFeaturedVideoId, 'Featured Performance on Roland SPD-20', 'Featured Performance');
}

// Global keyboard escape listener for video modal
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeVideoPlayerModal();
    if (typeof closeClassModal === 'function') closeClassModal();
    if (typeof closeSpecsModal === 'function') closeSpecsModal();
  }
});


// ==========================================================================
// 6. CLASS ENQUIRY & WHATSAPP / EMAIL ENGINE
// ==========================================================================
function openClassModal(presetModule) {
  const modal = document.getElementById('classModal');
  if (presetModule) {
    const select = document.getElementById('modalModuleSelect');
    if (select) {
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value.toLowerCase().includes(presetModule.toLowerCase())) {
          select.selectedIndex = i;
          break;
        }
      }
    }
  }
  if (modal) modal.classList.add('open');
}

function closeClassModal() {
  const modal = document.getElementById('classModal');
  if (modal) modal.classList.remove('open');
}

function openSpecsModal() {
  const modal = document.getElementById('specsModal');
  if (modal) modal.classList.add('open');
}

function closeSpecsModal() {
  const modal = document.getElementById('specsModal');
  if (modal) modal.classList.remove('open');
}

function closeModalOnBackdrop(event, modalId) {
  if (event.target.id === modalId) {
    document.getElementById(modalId).classList.remove('open');
    if (modalId === 'videoPlayerModal') {
      closeVideoPlayerModal();
    }
  }
}

// Modal Class Form Submission -> WhatsApp
function handleModalClassSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('modalStudentName').value;
  const phone = document.getElementById('modalStudentPhone').value;
  const module = document.getElementById('modalModuleSelect').value;
  const level = document.getElementById('modalSkillLevel').value;
  const notes = document.getElementById('modalNotes').value;

  const text = `*New Percussion Class Enquiry* 🥁
----------------------------------
👤 *Name:* ${name}
📞 *Contact:* ${phone}
🎯 *Focus Module:* ${module}
📊 *Level:* ${level}
💬 *Goals:* ${notes || 'Ready to start learning!'}
----------------------------------
_Sent via SamuelPercussion.com_`;

  const waUrl = `https://wa.me/91${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
  closeClassModal();
}

// Main Contact Form Submission -> WhatsApp
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const phone = document.getElementById('contactPhone').value;
  const type = document.getElementById('contactType').value;
  const exp = document.getElementById('contactExperience').value;
  const msg = document.getElementById('contactMessage').value;

  const text = `*New Inquiry via SamuelPercussion.com*
----------------------------------
👤 *Name:* ${name}
📞 *Phone/WhatsApp:* ${phone}
🎯 *Inquiry Type:* ${type}
📊 *Background:* ${exp}
💬 *Message:* ${msg}
----------------------------------`;

  const waUrl = `https://wa.me/91${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
}


// ==========================================================================
// 7. FAQ ACCORDION ENGINE
// ==========================================================================
function toggleFaq(faqElement) {
  const allFaqs = document.querySelectorAll('.faq-item');
  allFaqs.forEach(item => {
    if (item !== faqElement) {
      item.classList.remove('open');
    }
  });
  faqElement.classList.toggle('open');
}


// ==========================================================================
// 8. DYNAMIC NAVIGATION ACTIVE MARKER & MOBILE DRAWER
// ==========================================================================
const siteHeader = document.getElementById('siteHeader');
const mobileToggle = document.getElementById('mobileToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const navLinks = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');
const trackedSections = document.querySelectorAll('section[id]');

function setActiveNav(targetHref) {
  navLinks.forEach(link => {
    if (link.getAttribute('href') === targetHref) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  mobileLinks.forEach(link => {
    if (link.getAttribute('href') === targetHref) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Click listener to immediately move the active marker
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      setActiveNav(href);
    }
  });
});

// ScrollSpy via IntersectionObserver
const observerOptions = {
  root: null,
  rootMargin: '-20% 0px -60% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const sectionId = entry.target.getAttribute('id');
      if (sectionId) {
        setActiveNav(`#${sectionId}`);
      }
    }
  });
}, observerOptions);

trackedSections.forEach(section => {
  sectionObserver.observe(section);
});

// Header scroll elevation
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
}, { passive: true });

function toggleMobileMenu() {
  if (mobileDrawer) {
    mobileDrawer.classList.toggle('open');
  }
}

if (mobileToggle) {
  mobileToggle.addEventListener('click', toggleMobileMenu);
}

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      setActiveNav(href);
    }
    if (mobileDrawer) mobileDrawer.classList.remove('open');
  });
});


// ==========================================================================
// 9. INITIALIZATION & LIVE SYNC
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  selectRhythm(0);

  // Sync latest video uploads from YouTube channel
  syncLatestYouTubeVideos();

  const heroVideo = document.getElementById('heroVideo');
  const heroPoster = document.getElementById('heroPoster');

  if (heroVideo) {
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        if (heroPoster) {
          heroPoster.style.display = 'block';
        }
      });
    }
  }
});
