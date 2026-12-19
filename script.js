(() => {
  'use strict';

  const CURRENCIES = {
    NGN: { symbol: '₦', rate: 1 },
    USD: { symbol: '$', rate: 1 / 1550 },
    GBP: { symbol: '£', rate: 1 / 1960 }
  };

  const HORIZONS = [
    {
      id: 'lagos',
      name: 'Lagos Coastal',
      copy: 'Private Ilashe beachfront pavilions and golden-hour lagoon charters minutes from Victoria Island.',
      transfer: '25 min private boat from Ikoyi',
      fromNGN: 1450000,
      img: './assets/stay-01.webp'
    },
    {
      id: 'zanzibar',
      name: 'Zanzibar',
      copy: 'Coral-stone cliff villas and barefoot wellness retreats set along warm turquoise Indian Ocean reefs.',
      transfer: '45 min coastal transfer from ZNZ',
      fromNGN: 1920000,
      img: './assets/stay-03.webp'
    },
    {
      id: 'capetown',
      name: 'Cape Town',
      copy: 'Cantilevered Clifton ocean residences and tranquil mountain vineyard suites beneath the Twelve Apostles.',
      transfer: '30 min private chauffeur from CPT',
      fromNGN: 2650000,
      img: './assets/stay-05.webp'
    },
    {
      id: 'dubai',
      name: 'Dubai',
      copy: 'Pale-marble Palm Jumeirah beachfront homes and crewed superyachts cruising calm gulf waters.',
      transfer: '35 min transfer from DXB',
      fromNGN: 3400000,
      img: './assets/stay-07.webp'
    },
    {
      id: 'amalfi',
      name: 'Amalfi Coast',
      copy: 'Terraced whitewashed Positano cliffside estates and classic mahogany cruisers anchored in cobalt coves.',
      transfer: '40 min tender from Naples',
      fromNGN: 3950000,
      img: './assets/stay-09.webp'
    }
  ];

  const STAYS = [
    {
      id: 'kr-ilashe-villa',
      name: 'Ilashe Palm Residence',
      dest: 'lagos',
      destLabel: 'Lagos Coastal',
      type: 'villa',
      guests: 10,
      beds: '5 suites',
      rateNGN: 1850000,
      feeNGN: 220000,
      img: './assets/stay-01.webp',
      access: 'Private Atlantic beach + boat jetty',
      included: 'Chef, boat captain, round-trip Ikoyi launch',
      desc: 'Modernist palm-framed beachfront villa with pale limestone infinity pool opening onto private Ilashe sands.'
    },
    {
      id: 'kr-lagoon-yacht',
      name: 'M/Y Eko Sovereign 68',
      dest: 'lagos',
      destLabel: 'Lagos Coastal',
      type: 'yacht',
      guests: 12,
      beds: '3 cabins',
      rateNGN: 2200000,
      feeNGN: 180000,
      img: './assets/stay-02.webp',
      access: 'Private Victoria Island teak dock',
      included: 'Captain, 2 deck crew, sunset catering',
      desc: 'Sleek 68ft white motor yacht berthed along the lagoon for private weekend cruises and sunset moorings.'
    },
    {
      id: 'kr-znz-cliff',
      name: 'Mnemba Coral House',
      dest: 'zanzibar',
      destLabel: 'Zanzibar',
      type: 'villa',
      guests: 8,
      beds: '4 suites',
      rateNGN: 2450000,
      feeNGN: 310000,
      img: './assets/stay-03.webp',
      access: 'Direct reef steps + cliffside pool',
      included: 'Private butler, coastal chef, airport transfer',
      desc: 'Hand-laid coral-stone cliff residence pairing shaded timber pavilions with an endless turquoise ocean horizon.'
    },
    {
      id: 'kr-znz-retreat',
      name: 'Kendwa Tide Pavilion',
      dest: 'zanzibar',
      destLabel: 'Zanzibar',
      type: 'retreat',
      guests: 4,
      beds: '2 suites',
      rateNGN: 1920000,
      feeNGN: 210000,
      img: './assets/stay-04.webp',
      access: 'Direct white-sand lagoon frontage',
      included: 'Daily breakfast, yoga pavilion, spa credit',
      desc: 'Secluded thatched timber wellness sanctuary nestled inside swaying palms beside crystal-clear shallows.'
    },
    {
      id: 'kr-clifton-villa',
      name: 'Clifton Crest Glass Villa',
      dest: 'capetown',
      destLabel: 'Cape Town',
      type: 'villa',
      guests: 10,
      beds: '5 suites',
      rateNGN: 3350000,
      feeNGN: 350000,
      img: './assets/stay-05.webp',
      access: 'Private cove trail + heated lap pool',
      included: 'Chauffeur, concierge host, wine cellar curation',
      desc: 'Cantilevered glass-and-limestone cliff residence framing the Atlantic horizon and Twelve Apostles at golden dusk.'
    },
    {
      id: 'kr-cape-retreat',
      name: 'Constantia Ridge Sanctuary',
      dest: 'capetown',
      destLabel: 'Cape Town',
      type: 'retreat',
      guests: 6,
      beds: '3 suites',
      rateNGN: 2650000,
      feeNGN: 260000,
      img: './assets/stay-06.webp',
      access: 'Private vineyard deck + trailhead',
      included: 'Estate tasting, morning hearth breakfast',
      desc: 'Minimalist mountain and vineyard retreat built from warm timber decking, stone hearths, and sweeping ridge views.'
    },
    {
      id: 'kr-palm-villa',
      name: 'Palm Frond Marble Villa',
      dest: 'dubai',
      destLabel: 'Dubai',
      type: 'villa',
      guests: 12,
      beds: '6 suites',
      rateNGN: 4200000,
      feeNGN: 420000,
      img: './assets/stay-07.webp',
      access: 'Private Palm Jumeirah shoreline',
      included: 'Butler team, chauffeur SUV, beachfront deck',
      desc: 'Contemporary beachfront sanctuary finished in cool pale marble beside a mirror-calm gulf infinity pool.'
    },
    {
      id: 'kr-dubai-yacht',
      name: 'M/Y Gulf Meridian 85',
      dest: 'dubai',
      destLabel: 'Dubai',
      type: 'yacht',
      guests: 14,
      beds: '4 cabins',
      rateNGN: 3400000,
      feeNGN: 380000,
      img: './assets/stay-08.webp',
      access: 'Dubai Harbour private berth',
      included: 'Full crew of 4, fuel allowance, galley chef',
      desc: '85ft tri-deck motor yacht built for twilight skyline passages and calm Arabian Gulf anchorages.'
    },
    {
      id: 'kr-amalfi-villa',
      name: 'Villa Pergola Positano',
      dest: 'amalfi',
      destLabel: 'Amalfi Coast',
      type: 'villa',
      guests: 8,
      beds: '4 suites',
      rateNGN: 4650000,
      feeNGN: 480000,
      img: './assets/stay-09.webp',
      access: 'Cliff elevator + Tyrrhenian pool terrace',
      included: 'Private cook, boat transfer from Naples',
      desc: 'Whitewashed terraced estate wrapped in bougainvillea pergolas overlooking Positano cliffs and open blue sea.'
    },
    {
      id: 'kr-amalfi-yacht',
      name: 'M/Y Capri Classic 52',
      dest: 'amalfi',
      destLabel: 'Amalfi Coast',
      type: 'yacht',
      guests: 8,
      beds: '2 cabins',
      rateNGN: 3950000,
      feeNGN: 360000,
      img: './assets/stay-10.webp',
      access: 'Amalfi & Capri cove mooring',
      included: 'Skipper, steward, Prosecco & linen service',
      desc: 'Classic Italian mahogany-and-white cruiser tailored for slow cove swims beneath sheer limestone cliffs.'
    },
    {
      id: 'kr-znz-cat',
      name: 'S/Y Pemba Lagoon Cat',
      dest: 'zanzibar',
      destLabel: 'Zanzibar',
      type: 'yacht',
      guests: 8,
      beds: '4 cabins',
      rateNGN: 2780000,
      feeNGN: 290000,
      img: './assets/stay-11.webp',
      access: 'Anchor anywhere across Pemba & Stone Town',
      included: 'Skipper, dive guide, fresh seafood chef',
      desc: 'Expansive private sailing catamaran featuring a shaded teak foredeck lounge suspended above crystal shallows.'
    },
    {
      id: 'kr-ikoyi-retreat',
      name: 'Ikoyi Sanctuary Pavilion',
      dest: 'lagos',
      destLabel: 'Lagos Coastal',
      type: 'retreat',
      guests: 6,
      beds: '3 suites',
      rateNGN: 1450000,
      feeNGN: 165000,
      img: './assets/stay-12.webp',
      access: 'Private waterfront garden & plunge pool',
      included: 'House manager, morning table, spa setup',
      desc: 'Architectural timber-slat pavilion tucked inside tropical palms with a quiet limestone plunge pool on the lagoon.'
    }
  ];

  // Default upcoming 4-night dates
  function toISO(d) {
    return d.toISOString().slice(0, 10);
  }
  const initIn = new Date();
  initIn.setDate(initIn.getDate() + 14);
  const initOut = new Date(initIn);
  initOut.setDate(initOut.getDate() + 4);

  function loadBookings() {
    try {
      const raw = localStorage.getItem('kora_bookings_v1');
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }
  function saveBookings(list) {
    try { localStorage.setItem('kora_bookings_v1', JSON.stringify(list)); } catch (_) {}
  }

  const state = {
    currency: 'NGN',
    dest: 'all',
    type: 'all',
    checkin: toISO(initIn),
    checkout: toISO(initOut),
    guests: 4,
    activeStayId: null,
    activeChapterDest: 'lagos',
    bookings: loadBookings()
  };

  function calcNights() {
    const a = new Date(state.checkin + 'T00:00:00');
    const b = new Date(state.checkout + 'T00:00:00');
    const diff = Math.round((b - a) / 86400000);
    return Number.isFinite(diff) && diff >= 1 ? diff : 1;
  }

  function formatMoney(ngn) {
    const cfg = CURRENCIES[state.currency];
    return cfg.symbol + Math.round(ngn * cfg.rate).toLocaleString('en-US');
  }

  let toastTimer = null;
  function notify(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2500);
  }

  // Header scroll state & mobile drawer
  const siteHeader = document.getElementById('site-header');
  function syncHeader() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Section 1: 320vh Archway Portal Zoom
  const heroSection = document.getElementById('hero');
  const portalArch = document.getElementById('portal-arch');
  const portalHorizon = document.getElementById('portal-horizon');
  const portalIntro = document.getElementById('portal-intro');
  const portalChapter = document.getElementById('portal-chapter');
  const portalChTitle = document.getElementById('portal-ch-title');
  const portalChCopy = document.getElementById('portal-ch-copy');
  const portalChRate = document.getElementById('portal-ch-rate');
  const portalChFill = document.getElementById('portal-ch-fill');

  let curPortalIdx = -1;
  function updatePortalScroll() {
    if (window.innerWidth <= 900 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      portalIntro.hidden = false;
      portalChapter.hidden = true;
      return;
    }
    const rect = heroSection.getBoundingClientRect();
    const travel = Math.max(1, heroSection.offsetHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, -rect.top / travel));

    const zoomP = Math.max(0, Math.min(1, p / 0.72));
    const eased = zoomP * zoomP * (3 - 2 * zoomP);
    const archScale = 1 + eased * 2.4;
    const archOpacity = zoomP < 0.72 ? 1 : Math.max(0, 1 - (zoomP - 0.72) / 0.28);
    portalArch.style.transform = `translate3d(0, 0, 0) scale(${archScale.toFixed(3)})`;
    portalArch.style.opacity = archOpacity.toFixed(3);

    const horScale = 1 + p * 0.14;
    portalHorizon.style.transform = `translate3d(0, 0, 0) scale(${horScale.toFixed(3)})`;

    if (p < 0.24) {
      portalIntro.hidden = false;
      portalChapter.hidden = true;
      curPortalIdx = -1;
    } else {
      portalIntro.hidden = true;
      portalChapter.hidden = false;
      const idx = Math.min(HORIZONS.length - 1, Math.floor(((p - 0.24) / 0.76) * HORIZONS.length));
      if (idx !== curPortalIdx) {
        curPortalIdx = idx;
        const h = HORIZONS[idx];
        portalChTitle.textContent = h.name;
        portalChCopy.textContent = h.copy;
        portalChRate.textContent = `From ${formatMoney(h.fromNGN)} / night`;
        portalChFill.style.width = `${((idx + 1) / HORIZONS.length) * 100}%`;
        state.activeChapterDest = h.id;
      }
    }
  }

  document.getElementById('portal-ch-btn').addEventListener('click', () => {
    setDestFilter(state.activeChapterDest);
    document.getElementById('stays').scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelectorAll('[data-dest-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setDestFilter(btn.dataset.destJump);
      document.getElementById('stays').scrollIntoView({ behavior: 'smooth' });
    });
  });

  let scrollRaf = false;
  window.addEventListener('scroll', () => {
    if (!scrollRaf) {
      scrollRaf = true;
      requestAnimationFrame(() => {
        scrollRaf = false;
        updatePortalScroll();
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updatePortalScroll, { passive: true });

  // Section 2: Interactive Five-Horizon Slider
  const hViewport = document.getElementById('horizons-viewport');
  const hTrack = document.getElementById('horizons-track');
  const hCounter = document.getElementById('horizons-counter');
  const hProgress = document.getElementById('horizons-progress');
  const hThumb = document.getElementById('horizons-thumb');

  let hCur = 0;
  let hTarget = 0;
  let hRaf = null;
  let hSuppressUntil = 0;

  function hMaxShift() {
    return Math.max(0, hTrack.scrollWidth - hViewport.clientWidth);
  }
  function syncHorizonsUI(x, ms) {
    const p = ms > 0 ? Math.max(0, Math.min(1, x / ms)) : 0;
    hThumb.style.left = `${(p * 60).toFixed(2)}%`;
    hProgress.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    const idx = Math.min(HORIZONS.length, Math.max(1, Math.round(p * (HORIZONS.length - 1)) + 1));
    hCounter.textContent = `${String(idx).padStart(2, '0')} / 0${HORIZONS.length}`;
  }
  function stepHorizons() {
    hRaf = null;
    if (window.innerWidth <= 900) return;
    const ms = hMaxShift();
    hTarget = Math.max(0, Math.min(ms, hTarget));
    hCur += (hTarget - hCur) * 0.16;
    if (Math.abs(hTarget - hCur) < 0.4) hCur = hTarget;
    hTrack.style.transform = `translate3d(${(-hCur).toFixed(1)}px, 0, 0)`;
    syncHorizonsUI(hCur, ms);
    if (Math.abs(hTarget - hCur) >= 0.4) hRaf = requestAnimationFrame(stepHorizons);
  }
  function kickHorizons() {
    if (hRaf === null) hRaf = requestAnimationFrame(stepHorizons);
  }

  function renderHorizons() {
    hTrack.innerHTML = HORIZONS.map((h) => `
      <article class="horizon-card">
        <div class="horizon-img"><img src="${h.img}" alt="${h.name}" draggable="false"></div>
        <div class="horizon-body">
          <h3>${h.name}</h3>
          <p>${h.copy}</p>
          <p>${h.transfer}</p>
          <div class="horizon-meta">
            <span class="tabular-val">From ${formatMoney(h.fromNGN)}</span>
            <button type="button" class="horizon-jump" data-h-jump="${h.id}">View stays</button>
          </div>
        </div>
      </article>
    `).join('');

    hTrack.querySelectorAll('[data-h-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (performance.now() < hSuppressUntil) return;
        setDestFilter(btn.dataset.hJump);
        document.getElementById('stays').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  document.getElementById('horizons-prev').addEventListener('click', () => {
    if (window.innerWidth <= 900) hTrack.scrollBy({ left: -314, behavior: 'smooth' });
    else { hTarget = Math.max(0, hTarget - 384); kickHorizons(); }
  });
  document.getElementById('horizons-next').addEventListener('click', () => {
    if (window.innerWidth <= 900) hTrack.scrollBy({ left: 314, behavior: 'smooth' });
    else { hTarget = Math.min(hMaxShift(), hTarget + 384); kickHorizons(); }
  });
  hProgress.addEventListener('click', (e) => {
    const r = hProgress.getBoundingClientRect();
    const f = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    if (window.innerWidth <= 900) {
      const ms = Math.max(0, hTrack.scrollWidth - hTrack.clientWidth);
      hTrack.scrollTo({ left: f * ms, behavior: 'smooth' });
    } else {
      hTarget = f * hMaxShift();
      kickHorizons();
    }
  });

  let hDrag = null;
  hViewport.addEventListener('pointerdown', (e) => {
    if (window.innerWidth <= 900 || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target.closest('button')) return;
    hDrag = { x: e.clientX, start: hTarget, moved: false, lx: e.clientX, v: 0, tm: performance.now() };
  });
  window.addEventListener('pointermove', (e) => {
    if (!hDrag) return;
    const dx = e.clientX - hDrag.x;
    if (!hDrag.moved && Math.abs(dx) > 6) {
      hDrag.moved = true;
      hViewport.classList.add('is-dragging');
    }
    if (hDrag.moved) {
      const now = performance.now();
      hDrag.v = (e.clientX - hDrag.lx) / Math.max(1, now - hDrag.tm);
      hDrag.lx = e.clientX;
      hDrag.tm = now;
      hTarget = Math.max(0, Math.min(hMaxShift(), hDrag.start - dx * 1.15));
      kickHorizons();
    }
  });
  window.addEventListener('pointerup', () => {
    if (!hDrag) return;
    if (hDrag.moved) {
      hTarget = Math.max(0, Math.min(hMaxShift(), hTarget - hDrag.v * 200));
      hSuppressUntil = performance.now() + 90;
      kickHorizons();
    }
    hDrag = null;
    hViewport.classList.remove('is-dragging');
  });
  hTrack.addEventListener('scroll', () => {
    if (window.innerWidth <= 900) {
      const ms = Math.max(0, hTrack.scrollWidth - hTrack.clientWidth);
      syncHorizonsUI(hTrack.scrollLeft, ms);
    }
  }, { passive: true });

  // Section 3: Booking Bar & 12-Property Catalog
  const checkinEl = document.getElementById('checkin-date');
  const checkoutEl = document.getElementById('checkout-date');
  const nightsEl = document.getElementById('nights-display');
  const guestCountEl = document.getElementById('guest-count');
  const staysGrid = document.getElementById('stays-grid');
  const staysSummary = document.getElementById('stays-summary');
  const staysEmpty = document.getElementById('stays-empty');

  checkinEl.value = state.checkin;
  checkoutEl.value = state.checkout;

  function setDestFilter(dest) {
    state.dest = dest;
    document.querySelectorAll('input[name="dest-filter"]').forEach((r) => { r.checked = r.value === dest; });
    renderStays();
  }

  function renderStays() {
    const nights = calcNights();
    nightsEl.textContent = `${nights} ${nights === 1 ? 'night' : 'nights'}`;
    guestCountEl.textContent = String(state.guests);

    const list = STAYS.filter((s) => {
      if (state.dest !== 'all' && s.dest !== state.dest) return false;
      if (state.type !== 'all' && s.type !== state.type) return false;
      if (s.guests < state.guests) return false;
      return true;
    });

    staysSummary.textContent = `${list.length} ${list.length === 1 ? 'stay' : 'stays'} available · ${nights} ${nights === 1 ? 'night' : 'nights'} · ${state.guests} ${state.guests === 1 ? 'guest' : 'guests'}`;
    staysEmpty.hidden = list.length > 0;

    staysGrid.innerHTML = list.map((s) => {
      const estTotal = s.rateNGN * nights;
      return `
        <article class="stay-card">
          <div class="stay-media" data-open-stay="${s.id}">
            <img src="${s.img}" alt="${s.name}" loading="lazy">
          </div>
          <div class="stay-body">
            <div class="stay-top">
              <h3>${s.name}</h3>
              <span class="stay-rate tabular-val">${formatMoney(s.rateNGN)} / nt</span>
            </div>
            <p class="stay-loc">${s.destLabel} · ${s.beds} · Up to ${s.guests} guests</p>
            <div class="stay-quote tabular-val">
              <span>${nights} ${nights === 1 ? 'night' : 'nights'} base</span>
              <strong>${formatMoney(estTotal)}</strong>
            </div>
            <button type="button" class="stay-btn" data-open-stay="${s.id}">Inspect &amp; reserve</button>
          </div>
        </article>
      `;
    }).join('');

    staysGrid.querySelectorAll('[data-open-stay]').forEach((el) => {
      el.addEventListener('click', () => openDossier(el.dataset.openStay));
    });
  }

  checkinEl.addEventListener('change', (e) => {
    state.checkin = e.target.value;
    if (state.checkout <= state.checkin) {
      const d = new Date(state.checkin + 'T00:00:00');
      d.setDate(d.getDate() + 1);
      state.checkout = toISO(d);
      checkoutEl.value = state.checkout;
    }
    renderStays();
    if (state.activeStayId) syncDossierQuote();
  });

  checkoutEl.addEventListener('change', (e) => {
    if (e.target.value <= state.checkin) {
      const d = new Date(state.checkin + 'T00:00:00');
      d.setDate(d.getDate() + 1);
      state.checkout = toISO(d);
      checkoutEl.value = state.checkout;
    } else {
      state.checkout = e.target.value;
    }
    renderStays();
    if (state.activeStayId) syncDossierQuote();
  });

  document.getElementById('guest-dec').addEventListener('click', () => {
    state.guests = Math.max(1, state.guests - 1);
    renderStays();
  });
  document.getElementById('guest-inc').addEventListener('click', () => {
    state.guests = Math.min(14, state.guests + 1);
    renderStays();
  });

  document.querySelectorAll('input[name="dest-filter"]').forEach((r) => {
    r.addEventListener('change', (e) => { state.dest = e.target.value; renderStays(); });
  });
  document.querySelectorAll('input[name="type-filter"]').forEach((r) => {
    r.addEventListener('change', (e) => { state.type = e.target.value; renderStays(); });
  });
  document.getElementById('reset-stays-btn').addEventListener('click', () => {
    state.dest = 'all';
    state.type = 'all';
    state.guests = 2;
    document.querySelectorAll('input[name="dest-filter"]').forEach((r) => { r.checked = r.value === 'all'; });
    document.querySelectorAll('input[name="type-filter"]').forEach((r) => { r.checked = r.value === 'all'; });
    renderStays();
  });

  function syncCurrency(curr) {
    state.currency = curr;
    document.querySelectorAll('input[name="currency"], input[name="currency-mobile"]').forEach((r) => { r.checked = r.value === curr; });
    renderHorizons();
    renderStays();
    renderTrips();
    if (curPortalIdx >= 0) {
      portalChRate.textContent = `From ${formatMoney(HORIZONS[curPortalIdx].fromNGN)} / night`;
    }
    if (state.activeStayId) syncDossierQuote();
  }
  document.querySelectorAll('input[name="currency"], input[name="currency-mobile"]').forEach((r) => {
    r.addEventListener('change', (e) => syncCurrency(e.target.value));
  });

  // Drawers (Dossier & My Trips)
  const dossierDrawer = document.getElementById('dossier-drawer');
  const tripsDrawer = document.getElementById('trips-drawer');
  const scrim = document.getElementById('drawer-scrim');

  function closeAllDrawers() {
    dossierDrawer.classList.remove('is-open');
    dossierDrawer.setAttribute('aria-hidden', 'true');
    tripsDrawer.classList.remove('is-open');
    tripsDrawer.setAttribute('aria-hidden', 'true');
    scrim.hidden = true;
    document.body.style.overflow = '';
    state.activeStayId = null;
  }

  function syncDossierQuote() {
    const s = STAYS.find((x) => x.id === state.activeStayId);
    if (!s) return;
    const nights = calcNights();
    const base = s.rateNGN * nights;
    const tax = Math.round(base * 0.08);
    const total = base + s.feeNGN + tax;
    document.getElementById('dos-nightly-label').textContent = `${formatMoney(s.rateNGN)} x ${nights} ${nights === 1 ? 'night' : 'nights'}`;
    document.getElementById('dos-base-cost').textContent = formatMoney(base);
    document.getElementById('dos-fee-cost').textContent = formatMoney(s.feeNGN);
    document.getElementById('dos-tax-cost').textContent = formatMoney(tax);
    document.getElementById('dos-total-cost').textContent = formatMoney(total);
  }

  function openDossier(id) {
    const s = STAYS.find((x) => x.id === id);
    if (!s) return;
    state.activeStayId = id;
    document.getElementById('res-status').textContent = '';
    document.getElementById('dos-title').textContent = s.name;
    document.getElementById('dos-img').src = s.img;
    document.getElementById('dos-img').alt = s.name;
    document.getElementById('dos-location').textContent = `${s.destLabel} · ${s.beds}`;
    document.getElementById('dos-desc').textContent = s.desc;
    document.getElementById('dos-capacity').textContent = `Up to ${s.guests} guests`;
    document.getElementById('dos-access').textContent = s.access;
    document.getElementById('dos-included').textContent = s.included;
    syncDossierQuote();
    scrim.hidden = false;
    dossierDrawer.classList.add('is-open');
    dossierDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  document.getElementById('reserve-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const s = STAYS.find((x) => x.id === state.activeStayId);
    const status = document.getElementById('res-status');
    const name = document.getElementById('res-name').value.trim();
    const emailEl = document.getElementById('res-email');
    if (!s) return;
    if (!name || !emailEl.validity.valid) {
      status.textContent = 'Enter lead guest name and a valid email to confirm.';
      return;
    }
    const nights = calcNights();
    const base = s.rateNGN * nights;
    const totalNGN = base + s.feeNGN + Math.round(base * 0.08);
    const code = `KRA-${Math.floor(100000 + Math.random() * 899999)}`;
    state.bookings.unshift({
      code,
      stayName: s.name,
      destLabel: s.destLabel,
      checkin: state.checkin,
      checkout: state.checkout,
      guests: state.guests,
      totalNGN
    });
    saveBookings(state.bookings);
    renderTrips();
    status.textContent = `Reservation confirmed (${code}) for ${name}. Concierge itinerary saved to My Trips.`;
    document.getElementById('res-name').value = '';
    emailEl.value = '';
    notify(`Reservation ${code} confirmed`);
  });

  function renderTrips() {
    document.querySelectorAll('[data-trip-count]').forEach((el) => { el.textContent = String(state.bookings.length); });
    const listEl = document.getElementById('trips-list');
    if (!state.bookings.length) {
      listEl.innerHTML = '<p class="dos-desc">No confirmed reservations yet. Inspect any villa, yacht, or retreat to calculate rates and hold dates.</p>';
      return;
    }
    listEl.innerHTML = state.bookings.map((b, idx) => `
      <div class="trip-card">
        <div class="trip-card-top">
          <strong>${b.stayName}</strong>
          <span class="trip-code tabular-val">${b.code}</span>
        </div>
        <p>${b.destLabel} · ${b.guests} ${b.guests === 1 ? 'guest' : 'guests'}</p>
        <p class="tabular-val">${b.checkin} to ${b.checkout} · ${formatMoney(b.totalNGN)}</p>
        <button type="button" class="trip-cancel" data-cancel-idx="${idx}">Cancel reservation</button>
      </div>
    `).join('');
    listEl.querySelectorAll('[data-cancel-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bookings.splice(Number(btn.dataset.cancelIdx), 1);
        saveBookings(state.bookings);
        renderTrips();
        notify('Reservation removed');
      });
    });
  }

  document.getElementById('open-trips').addEventListener('click', () => {
    renderTrips();
    scrim.hidden = false;
    tripsDrawer.classList.add('is-open');
    tripsDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('close-dossier').addEventListener('click', closeAllDrawers);
  document.getElementById('close-trips').addEventListener('click', closeAllDrawers);
  scrim.addEventListener('click', closeAllDrawers);

  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const status = document.getElementById('newsletter-status');
    if (!email.value || !email.validity.valid) {
      status.textContent = 'Enter a valid email address.';
      return;
    }
    status.textContent = 'Subscribed to Kóra Escapes seasonal dispatches.';
    email.value = '';
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDrawers();
  });

  // Fitted Footer Wordmark
  const wordmarkEl = document.getElementById('giant-wordmark');
  function sizeFooterWord() {
    if (!wordmarkEl || !wordmarkEl.parentElement) return;
    const m = document.createElement('div');
    m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:600 100px/0.88 Fraunces,serif;letter-spacing:0.06em';
    m.textContent = 'KÓRA ESCAPES';
    document.body.append(m);
    const ratio = m.getBoundingClientRect().width / 100;
    m.remove();
    const cs = getComputedStyle(wordmarkEl.parentElement);
    const avail = wordmarkEl.parentElement.clientWidth - parseFloat(cs.paddingLeft || '0') - parseFloat(cs.paddingRight || '0');
    const fit = (Math.max(180, avail) * 0.94) / Math.max(1, ratio);
    wordmarkEl.style.fontSize = `${Math.max(24, Math.min(fit, 165))}px`;
  }
  sizeFooterWord();
  document.fonts.ready.then(sizeFooterWord);
  window.addEventListener('resize', sizeFooterWord, { passive: true });

  // Boot
  renderHorizons();
  renderStays();
  renderTrips();
  updatePortalScroll();
})();
