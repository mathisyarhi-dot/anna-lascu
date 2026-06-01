/* ============================================================
   Anna Lascu — Interactions partagées
   Header, menu mobile, langue, reveal, galerie + filtres + lightbox,
   formulaires, badge "ouvert", et panneau Tweaks (vanilla).
   ============================================================ */
(function () {
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const T = () => window.AL_I18N;

  /* ---------- Header scroll ---------- */
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger'), mm = $('.mobile-menu');
  if (burger && mm) {
    const toggle = (open) => {
      const o = open ?? !mm.classList.contains('open');
      mm.classList.toggle('open', o); burger.classList.toggle('active', o);
      document.body.classList.toggle('menu-open', o);
      burger.setAttribute('aria-expanded', o);
    };
    burger.addEventListener('click', () => toggle());
    $$('.mobile-menu a').forEach(a => a.addEventListener('click', () => toggle(false)));
  }

  /* ---------- Language dropdown ---------- */
  $$('.lang').forEach(lang => {
    const btn = $('.lang-btn', lang);
    if (btn) btn.addEventListener('click', e => { e.stopPropagation(); lang.classList.toggle('open'); });
  });
  document.addEventListener('click', () => $$('.lang').forEach(l => l.classList.remove('open')));

  /* ---------- Reveal on scroll ---------- */
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }) : null;
  function observeReveals() { $$('.reveal:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in')); }
  observeReveals();

  /* ---------- "Ouvert maintenant" (7h–21h tous les jours) ---------- */
  function updateOpen() {
    const h = new Date().getHours();
    const open = h >= 7 && h < 21;
    $$('[data-open-badge]').forEach(b => { b.style.display = open ? '' : 'none'; });
  }
  updateOpen();

  /* ============================================================
     GALERIE
     ============================================================ */
  const GAL = window.AL_GALLERY || [];
  const HUES = window.AL_CAT_HUE || {};
  const CAT_KEYS = ['anniv','mariage','bapteme','baby','number','bento','theme','cupcakes','macarons'];
  const CAT_I18N = {
    anniv:'filt.anniv', mariage:'filt.mariage', bapteme:'filt.bapteme', baby:'filt.baby',
    number:'filt.number', bento:'filt.bento', theme:'filt.theme', cupcakes:'filt.cupcakes', macarons:'filt.macarons',
  };
  let activeFilters = new Set();

  function itemTitle(it) { const l = T() ? T().getLang() : 'fr'; return it[l] || it.fr; }
  function catLabel(c) { return T() ? T().t(CAT_I18N[c]) : c; }

  function phMarkup(it, ratio) {
    const hue = HUES[it.cats[0]] || 252;
    const r = ratio || it.r || 1.15;
    const tag = catLabel(it.cats[0]);
    // img: si it.img défini -> vraie photo
    const photo = it.img ? `--img:url('${it.img}')` : '';
    const cls = it.img ? 'ph has-photo' : 'ph';
    return `<div class="${cls}" data-slot="gal-${it.id}" style="--blue-h:${hue}; aspect-ratio: 1 / ${r}; ${photo}" data-ph="photo — ${itemTitle(it).toLowerCase()}">
        <span class="ph-tag">${tag}</span>
      </div>`;
  }

  /* --- Masonry gallery page --- */
  const galMount = $('[data-gallery]');
  function renderGallery() {
    if (!galMount) return;
    galMount.innerHTML = GAL.map(it => {
      const show = activeFilters.size === 0 || it.cats.some(c => activeFilters.has(c));
      return `<figure class="tile${show ? '' : ' is-hidden'}" data-id="${it.id}" data-cats="${it.cats.join(' ')}">
        ${phMarkup(it)}
        <figcaption class="tile-cap">${itemTitle(it)}<span>${it.cats.map(catLabel).join(' · ')}</span></figcaption>
      </figure>`;
    }).join('');
    bindTiles();
    const empty = $('[data-gallery-empty]');
    if (empty) { const any = GAL.some(it => activeFilters.size === 0 || it.cats.some(c => activeFilters.has(c))); empty.style.display = any ? 'none' : 'block'; }
  }

  /* --- Filter chips --- */
  const filtersMount = $('[data-filters]');
  function renderFilters() {
    if (!filtersMount) return;
    const counts = {}; CAT_KEYS.forEach(c => counts[c] = GAL.filter(it => it.cats.includes(c)).length);
    const allChip = `<button class="chip" data-filter="" aria-pressed="${activeFilters.size===0}">${T()?T().t('gal.all'):'Tout'}</button>`;
    const chips = CAT_KEYS.map(c =>
      `<button class="chip" data-filter="${c}" aria-pressed="${activeFilters.has(c)}">${catLabel(c)} <span class="count">${counts[c]}</span></button>`
    ).join('');
    filtersMount.innerHTML = allChip + chips;
    $$('.chip', filtersMount).forEach(chip => chip.addEventListener('click', () => {
      const f = chip.getAttribute('data-filter');
      if (!f) activeFilters.clear();
      else { activeFilters.has(f) ? activeFilters.delete(f) : activeFilters.add(f); }
      renderFilters(); renderGallery(); hydratePhotos();
    }));
  }

  /* --- Featured rail (home) --- */
  const railMount = $('[data-featured-rail]');
  function renderRail() {
    if (!railMount) return;
    railMount.innerHTML = GAL.filter(it => it.feat).map(it =>
      `<figure class="fcard tile" data-id="${it.id}">${phMarkup(it, 1.25)}
        <figcaption class="tile-cap">${itemTitle(it)}<span>${it.cats.map(catLabel).join(' · ')}</span></figcaption>
      </figure>`).join('');
    bindTiles();
  }

  /* --- Category card placeholders (home) --- */
  function renderCatCards() {
    $$('[data-catcard]').forEach(card => {
      const hue = card.getAttribute('data-hue') || 252;
      const ph = $('.ph', card);
      if (ph) { ph.style.setProperty('--blue-h', hue); ph.setAttribute('data-ph', 'photo — ' + (card.getAttribute('data-ph') || '')); }
    });
  }

  /* ---------- Lightbox ---------- */
  let lb, lbList = [], lbIndex = 0;
  function ensureLB() {
    if (lb) return;
    lb = document.createElement('div'); lb.className = 'lightbox';
    lb.innerHTML = `<button class="lb-close" aria-label="Fermer">×</button>
      <button class="lb-nav lb-prev" aria-label="Précédent">‹</button>
      <button class="lb-nav lb-next" aria-label="Suivant">›</button>
      <div class="lb-inner"><div class="ph lb-img"></div><div class="lb-cap"></div></div>`;
    document.body.appendChild(lb);
    $('.lb-close', lb).addEventListener('click', closeLB);
    $('.lb-prev', lb).addEventListener('click', e => { e.stopPropagation(); navLB(-1); });
    $('.lb-next', lb).addEventListener('click', e => { e.stopPropagation(); navLB(1); });
    lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowLeft') navLB(-1); if (e.key === 'ArrowRight') navLB(1);
    });
  }
  function openLB(id) {
    ensureLB();
    lbList = GAL.filter(it => activeFilters.size === 0 || it.cats.some(c => activeFilters.has(c)));
    if (!galMount) lbList = GAL.filter(it => it.feat).length ? GAL : GAL; // fallback all
    lbIndex = Math.max(0, lbList.findIndex(it => it.id === id));
    paintLB(); lb.classList.add('open'); document.body.style.overflow = 'hidden';
  }
  function paintLB() {
    const it = lbList[lbIndex]; if (!it) return;
    const img = $('.lb-img', lb), cap = $('.lb-cap', lb);
    const hue = HUES[it.cats[0]] || 252;
    img.style.setProperty('--blue-h', hue);
    if (it.img) { img.classList.add('has-photo'); img.style.setProperty('--img', `url('${it.img}')`); img.removeAttribute('data-ph'); }
    else if (photos['gal-' + it.id]) { img.classList.add('has-photo'); img.style.setProperty('--img', 'url(' + photos['gal-' + it.id] + ')'); img.removeAttribute('data-ph'); }
    else { img.classList.remove('has-photo'); img.setAttribute('data-ph', 'photo — ' + itemTitle(it).toLowerCase()); }
    cap.innerHTML = `${itemTitle(it)}<small>${it.cats.map(catLabel).join(' · ')}</small>`;
  }
  function navLB(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; paintLB(); }
  function closeLB() { lb.classList.remove('open'); document.body.style.overflow = ''; }

  function bindTiles() {
    $$('.tile[data-id]').forEach(t => {
      if (t._bound) return; t._bound = true;
      t.addEventListener('click', () => openLB(parseInt(t.getAttribute('data-id'), 10)));
    });
  }

  /* ---------- Forms ---------- */
  $$('form[data-contact]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ok = $('.form-ok', form.closest('.form-card') || document) || $('.form-ok');
      if (ok) { ok.classList.add('show'); ok.scrollIntoView ? null : null; }
      form.reset();
      if (ok) ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => ok && ok.classList.remove('show'), 6000);
    });
  });

  /* ============================================================
     TWEAKS (vanilla, partagé entre les pages)
     ============================================================ */
  const TW_STORE = 'al_tweaks';
  const TW_DEFAULTS = { blue: 'azur', accent: 'blush', font: 'cormorant', density: 'equilibre', corners: 'doux' };
  const BLUES = {
    azur:   { h:244, c:0.062 }, ciel: { h:230, c:0.066 }, perv: { h:266, c:0.056 },
    celadon:{ h:212, c:0.046 }, ardoise: { h:248, c:0.030 },
  };
  const ACCENTS = { blush:30, caramel:62, rose:12, sauge:150 };
  const FONTS = {
    cormorant: "'Cormorant Garamond', Georgia, serif",
    marcellus: "'Marcellus', Georgia, serif",
    playfair:  "'Playfair Display', Georgia, serif",
  };
  const DENS = { aere:2, equilibre:3, dense:4 };

  function loadTweaks() { try { return Object.assign({}, TW_DEFAULTS, JSON.parse(localStorage.getItem(TW_STORE) || '{}')); } catch { return { ...TW_DEFAULTS }; } }
  function saveTweaks(t) { localStorage.setItem(TW_STORE, JSON.stringify(t)); }
  let tw = loadTweaks();

  function applyTweaks() {
    const root = document.documentElement;
    const b = BLUES[tw.blue] || BLUES.perv;
    root.style.setProperty('--blue-h', b.h); root.style.setProperty('--blue-c', b.c);
    root.style.setProperty('--accent-h', ACCENTS[tw.accent] || 38);
    root.style.setProperty('--font-display', FONTS[tw.font] || FONTS.cormorant);
    root.setAttribute('data-corners', tw.corners === 'net' ? 'net' : 'doux');
    applyDensity();
  }
  function applyDensity() {
    const root = document.documentElement;
    const want = DENS[tw.density] || 3;
    const w = window.innerWidth;
    const cols = w < 620 ? 2 : (w < 900 ? Math.min(2, want) : want);
    root.style.setProperty('--gal-cols', cols);
  }
  window.addEventListener('resize', applyDensity, { passive: true });
  applyTweaks();

  /* --- Build panel --- */
  function blueSwatch(k) { const b = BLUES[k]; return `oklch(0.70 ${b.c} ${b.h})`; }
  function accentSwatch(k) { return `oklch(0.78 0.075 ${ACCENTS[k]})`; }

  function buildPanel() {
    if ($('#tw-panel')) return;
    const p = document.createElement('div'); p.id = 'tw-panel';
    p.innerHTML = `
      <div class="tw-head" data-tw-drag>
        <b>Réglages</b>
        <button data-tw-close aria-label="Fermer">×</button>
      </div>
      <div class="tw-body">
        <div class="tw-sec">Bleu signature</div>
        <div class="tw-swatches" data-tw="blue">
          ${Object.keys(BLUES).map(k => `<button class="tw-swatch" data-val="${k}" title="${k}" style="background:${blueSwatch(k)}" aria-pressed="${tw.blue===k}"></button>`).join('')}
        </div>
        <div class="tw-sec">Touche d'accent</div>
        <div class="tw-swatches" data-tw="accent">
          ${Object.keys(ACCENTS).map(k => `<button class="tw-swatch" data-val="${k}" title="${k}" style="background:${accentSwatch(k)}" aria-pressed="${tw.accent===k}"></button>`).join('')}
        </div>
        <div class="tw-sec">Police des titres</div>
        <div class="tw-seg" data-tw="font">
          <button data-val="cormorant" aria-pressed="${tw.font==='cormorant'}" style="font-family:'Cormorant Garamond',serif">Cormorant</button>
          <button data-val="marcellus" aria-pressed="${tw.font==='marcellus'}" style="font-family:'Marcellus',serif">Marcellus</button>
          <button data-val="playfair" aria-pressed="${tw.font==='playfair'}" style="font-family:'Playfair Display',serif">Playfair</button>
        </div>
        <div class="tw-sec">Densité de la galerie</div>
        <div class="tw-seg" data-tw="density">
          <button data-val="aere" aria-pressed="${tw.density==='aere'}">Aéré</button>
          <button data-val="equilibre" aria-pressed="${tw.density==='equilibre'}">Équilibré</button>
          <button data-val="dense" aria-pressed="${tw.density==='dense'}">Dense</button>
        </div>
        <div class="tw-sec">Arrondis</div>
        <div class="tw-seg" data-tw="corners">
          <button data-val="doux" aria-pressed="${tw.corners==='doux'}">Doux</button>
          <button data-val="net" aria-pressed="${tw.corners==='net'}">Net</button>
        </div>
        <p class="tw-foot">Vos réglages sont mémorisés et suivent la navigation entre les pages.</p>
      </div>`;
    document.body.appendChild(p);

    p.addEventListener('click', e => {
      const swatch = e.target.closest('[data-val]');
      if (!swatch) return;
      const group = swatch.parentElement.getAttribute('data-tw');
      const val = swatch.getAttribute('data-val');
      tw[group] = val; saveTweaks(tw); applyTweaks();
      $$('[data-tw="' + group + '"] [data-val]', p).forEach(b => b.setAttribute('aria-pressed', b === swatch));
      if (group === 'density') applyDensity();
    });
    $('[data-tw-close]', p).addEventListener('click', () => { setPanel(false); window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); });

    // drag
    const head = $('[data-tw-drag]', p); let dragging = false, sx, sy, ox, oy;
    head.addEventListener('mousedown', e => {
      if (e.target.closest('[data-tw-close]')) return;
      dragging = true; sx = e.clientX; sy = e.clientY; const r = p.getBoundingClientRect(); ox = r.left; oy = r.top;
      p.style.right = 'auto'; p.style.bottom = 'auto'; p.style.left = ox + 'px'; p.style.top = oy + 'px';
      e.preventDefault();
    });
    window.addEventListener('mousemove', e => { if (!dragging) return; p.style.left = (ox + e.clientX - sx) + 'px'; p.style.top = (oy + e.clientY - sy) + 'px'; });
    window.addEventListener('mouseup', () => dragging = false);
  }
  function setPanel(open) { const p = $('#tw-panel'); if (p) p.classList.toggle('show', open); }

  // Host protocol
  window.addEventListener('message', e => {
    const ty = e && e.data && e.data.type;
    if (ty === '__activate_edit_mode') { buildPanel(); setPanel(true); }
    else if (ty === '__deactivate_edit_mode') { setPanel(false); }
  });
  try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (e) {}

  /* ============================================================
     IMPORT DE PHOTOS AU CLIC (maquette → vraies photos)
     Les photos sont compressées puis mémorisées dans le navigateur.
     ============================================================ */
  const PHOTO_STORE = 'al_photos';
  let photos = {}; try { photos = JSON.parse(localStorage.getItem(PHOTO_STORE) || '{}'); } catch (e) {}
  function savePhotos() { try { localStorage.setItem(PHOTO_STORE, JSON.stringify(photos)); } catch (e) { alert('Espace de stockage plein : cette photo n’a pas pu être enregistrée.'); } }
  let fileInput;
  function fileToDataURL(file, cb) {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = function () {
      const max = 1280; let w = img.naturalWidth, h = img.naturalHeight;
      const s = Math.min(1, max / Math.max(w, h)); w = Math.round(w * s); h = Math.round(h * s);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
      cb(c.toDataURL('image/jpeg', 0.82));
    };
    img.src = url;
  }
  function pickFor(key) {
    if (!fileInput) { fileInput = document.createElement('input'); fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.style.display = 'none'; document.body.appendChild(fileInput); }
    fileInput.value = '';
    fileInput.onchange = function () {
      const f = fileInput.files && fileInput.files[0]; if (!f) return;
      fileToDataURL(f, function (d) { photos[key] = d; savePhotos(); applyPhoto(key, d); if (lb && lb.classList.contains('open')) paintLB(); });
    };
    fileInput.click();
  }
  function applyPhoto(key, d) {
    document.querySelectorAll('[data-slot="' + CSS.escape(key) + '"]').forEach(ph => { ph.classList.add('has-photo'); ph.style.setProperty('--img', 'url(' + d + ')'); });
  }
  function hydratePhotos() {
    $$('.ph').forEach(ph => {
      if (ph.closest('.lightbox')) return;
      let key = ph.getAttribute('data-slot');
      if (!key) { key = 'ph:' + (ph.getAttribute('data-ph') || 'x').trim(); ph.setAttribute('data-slot', key); }
      if (photos[key]) { ph.classList.add('has-photo'); ph.style.setProperty('--img', 'url(' + photos[key] + ')'); }
      if (!ph.querySelector('.ph-import')) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ph-import';
        b.setAttribute('aria-label', 'Importer une photo');
        b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v8M8 12h8" stroke-linecap="round"/></svg><span>photo</span>';
        b.addEventListener('click', function (e) { e.stopPropagation(); pickFor(ph.getAttribute('data-slot')); });
        ph.appendChild(b);
      }
    });
  }

  /* ---------- Re-render on language change ---------- */
  window.addEventListener('langchange', () => { renderFilters(); renderGallery(); renderRail(); renderCatCards(); hydratePhotos(); if (lb && lb.classList.contains('open')) paintLB(); });

  /* ---------- Init ---------- */
  renderFilters(); renderGallery(); renderRail(); renderCatCards(); hydratePhotos();
  // reveal for any late content
  setTimeout(observeReveals, 50);
})();
