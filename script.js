/* ============ ONYRA — логика сайта ============ */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite = /[?&]lite\b/.test(location.search); // тестовый режим без стопки и слоёв
  if (lite) document.documentElement.classList.add('lite');
  const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  /* ---------- Данные, которые не зависят от языка ---------- */
  const CALC_PRICES = [1500, 9000, 9000, 6000, 3000, 800, 30000, 4000];
  const BODY_K = [1, 1.2, 1.45];
  const WORKS = [
    { car: 'PORSCHE 911', img: 'work-porsche' },
    { car: 'MERCEDES-AMG G 63', img: 'work-gclass' },
    { car: 'BMW M5', img: 'work-m5' },
    { car: 'AUDI RS 6', img: 'work-rs6' },
    { car: 'FERRARI ROMA', img: 'work-ferrari' }
  ];
  const BA_SETS = {
    body: ['img/after.webp', 'img/before.webp'],
    light: ['img/after-headlight.webp', 'img/before-headlight.webp']
  };
  const SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];

  /* ---------- Состояние ---------- */
  const state = { lang: 'uk', body: 0, picked: new Set([1, 2]), total: 0, gift: 5000, slot: null };
  try { const s = localStorage.getItem('onyra-lang'); if (s === 'en' || s === 'uk') state.lang = s; } catch (e) {}
  let D = I18N[state.lang];

  /* ---------- Разбивка заголовков на слова и буквы ---------- */
  function splitWords(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
  }
  function splitChars(el) {
    const txt = el.textContent.trim();
    el.innerHTML = [...txt].map((c, i) => `<span class="ch" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  }
  $$('[data-chars]').forEach(splitChars);

  /* ---------- Отрисовка блоков из данных ---------- */
  const R = {
    services: () => D.services.map((s, i) => `
      <article class="svc" data-observe style="--i:${i}">
        <div class="svc__media img-reveal" data-reveal><img src="img/${s.img}.webp" alt="${s.name}" loading="lazy"></div>
        <div class="svc__info">
          <span class="svc__num">0${i + 1} / 03</span>
          <span class="svc__big" data-text="${s.en}">${s.en}</span>
          <h3 class="svc__name" data-reveal>${s.name}</h3>
          <p data-reveal style="--d:.08s">${s.text}</p>
          <div class="tags" data-reveal style="--d:.16s">${s.tags.map(t => `<span>${t}</span>`).join('')}</div>
          <a href="#packages" class="btn btn--ghost btn--small" data-reveal style="--d:.24s">${D['services.more']} →</a>
        </div>
      </article>`).join(''),

    layers: () => D.layers.map((l, i) => `
      <li class="lyr">
        <span class="lyr__num">0${i + 1}</span>
        <div class="lyr__body">
          <h3 class="lyr__name">${l.name} <small>${l.th}</small></h3>
          <p class="lyr__text">${l.text}</p>
        </div>
      </li>`).join(''),

    packages: () => D.packages.map((p, i) => `
      <article class="pkg ${p.popular ? 'pkg--popular' : ''}" data-reveal style="--d:${i * .12}s">
        <div class="pkg__bg"><img src="img/${p.img}.webp" alt="" loading="lazy"></div>
        ${p.popular ? `<span class="pkg__badge">${D['packages.popular']}</span>` : ''}
        <h3 class="pkg__name">${p.name}</h3>
        <p class="pkg__title">${p.title}</p>
        <p class="pkg__price"><small>${D['packages.from']}</small>${fmt(p.price)} ₴</p>
        <ul>${p.items.map(x => `<li>${x}</li>`).join('')}</ul>
        <a href="#booking" class="btn ${p.popular ? 'btn--light' : 'btn--ghost'} btn--block" data-pkg="${i}">${D['packages.btn']}</a>
      </article>`).join(''),

    bodies: () => D.bodies.map((b, i) => `<button type="button" data-body="${i}" class="${i === state.body ? 'is-active' : ''}">${b}</button>`).join(''),

    calcServices: () => D.calcServices.map((s, i) => `
      <label class="opt">
        <input type="checkbox" value="${i}" ${state.picked.has(i) ? 'checked' : ''}>
        <span class="opt__box"></span>
        <span class="opt__name">${s}</span>
        <span class="opt__price" data-price="${i}"></span>
      </label>`).join(''),

    works: () => WORKS.map((w, i) => `
      <article class="work" data-reveal style="--d:${Math.min(i, 3) * .1}s">
        <div class="work__img"><img src="img/${w.img}.webp" alt="${w.car}" loading="lazy" draggable="false"><span class="work__n">0${i + 1}</span></div>
        <h3>${w.car}</h3>
        <p>${D.works[i]}</p>
      </article>`).join(''),

    reviews: () => D.reviews.map((r, i) => `
      <article class="review" data-reveal style="--d:${(i % 2) * .1}s">
        <div class="review__stars">★★★★★</div>
        <blockquote>«${r.text}»</blockquote>
        <div class="review__who"><span class="review__ava">${r.name[0]}</span><div><b>${r.name}</b><span>${r.car}</span></div></div>
      </article>`).join(''),

    faq: () => D.faq.map((q, i) => `
      <div class="qa ${i === 0 ? 'is-open' : ''}" data-reveal style="--d:${i * .06}s">
        <button type="button" class="qa__q" aria-expanded="${i === 0}"><span>${q[0]}</span><span class="qa__icon"></span></button>
        <div class="qa__a"><div><p>${q[1]}</p></div></div>
      </div>`).join(''),

    bodySelect: () => D.bodies.map((b, i) => `<option value="${i}">${b}</option>`).join(''),

    serviceSelect: () => [
      `<option value="consult">${D['form.consult']}</option>`,
      ...D.packages.map((p, i) => `<option value="pkg-${i}">${p.name === p.title ? p.name : p.name + ' — ' + p.title}</option>`),
      ...D.calcServices.map((s, i) => `<option value="svc-${i}">${s}</option>`),
      `<option value="gift">${D['gift.service']}</option>`
    ].join('')
  };

  /* ---------- Переключение языка ---------- */
  function applyLang(lang) {
    state.lang = lang; D = I18N[lang];
    document.documentElement.lang = lang === 'uk' ? 'uk' : 'en';
    document.title = D['meta.title'];
    try { localStorage.setItem('onyra-lang', lang); } catch (e) {}
    $$('.lang button').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));

    // Сохраняем выбор в форме, чтобы он не сбросился при смене языка
    const form = $('.form');
    const keep = { body: form.body.value, service: form.service.value };

    $$('[data-i18n]').forEach(el => {
      const v = D[el.dataset.i18n];
      if (v == null) return;
      el.textContent = v;
      if (el.hasAttribute('data-split')) splitWords(el);
    });
    $$('[data-i18n-ph]').forEach(el => { el.placeholder = D[el.dataset.i18nPh]; });
    $$('[data-render]').forEach(el => { el.innerHTML = R[el.dataset.render](); });

    if (keep.body) form.body.value = keep.body;
    if (keep.service) form.service.value = keep.service;
    buildSelects();

    $$('[data-reveal], [data-split], [data-observe]').forEach(el => io.observe(el));
    watchImages();
    updateCalc(true);
    updateWorks();
  }

  /* ---------- Появление при прокрутке ---------- */
  // Анимация блока стартует только когда его фото уже загружены, иначе фото «выскакивает» без анимации
  function whenImagesReady(el, cb) {
    const imgs = $$('img', el);
    let done = false;
    // Старт анимации — через 2 кадра, чтобы браузер успел нарисовать «закрытое» состояние
    const finish = () => { if (done) return; done = true; requestAnimationFrame(() => requestAnimationFrame(cb)); };
    if (!imgs.length) return finish();
    // Ждём, пока фото не только скачается, но и будет распаковано браузером (decode)
    const ready = imgs.map(i => {
      i.loading = 'eager';
      const loaded = i.complete ? Promise.resolve() : new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); });
      return loaded.then(() => (i.decode ? i.decode().catch(() => {}) : null));
    });
    Promise.all(ready).then(finish);
    setTimeout(finish, 4000); // на очень медленном интернете не ждём вечно
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      whenImagesReady(el, () => {
        el.classList.add('in');
        $$('[data-count]', el).forEach(countUp);
        if (el.classList.contains('ba')) baHint();
      });
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  io.observe($('.footer__giant'));

  // Фото начинают скачиваться заранее — за ~1.5 экрана до того, как до них долистают
  const preIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.loading = 'eager'; preIO.unobserve(e.target); } });
  }, { rootMargin: '1400px 0px' });
  const watchImages = () => $$('img[loading="lazy"]').forEach(i => preIO.observe(i));

  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const to = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0), dur = 1800, t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 4);
      el.textContent = dec ? (to * k).toFixed(dec) : fmt(to * k);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Заставка ---------- */
  function preload() {
    const pre = $('.preloader'), num = $('.preloader__count span'), bar = $('.preloader__bar span');
    const dur = reduced ? 1 : 1500, t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 3);
      num.textContent = Math.round(k * 100); bar.style.transform = `scaleX(${k})`;
      if (p < 1) return requestAnimationFrame(step);
      pre.classList.add('is-done');
      document.body.classList.remove('is-loading');
      setTimeout(() => $('.hero').classList.add('in'), 250);
      setTimeout(() => pre.remove(), 1200);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Шапка: прячется при прокрутке вниз ---------- */
  const header = $('.header');
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    header.classList.toggle('is-hidden', y > 500 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });

  /* ---------- Эффекты, привязанные к прокрутке ---------- */
  // 1) Стопка услуг: когда следующая карточка наезжает, текущая уходит назад (--q 0…1).
  // 2) «Шари захисту»: пока сцена прилипла, --p 0…1 разводит пластины.
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const layersSec = $('.layers'), plates = $$('.plate'), layersCount = $('.layers__count');
  let lastLayer = -1;
  // Высота экрана «без прыжков»: на телефоне панель браузера прячется при прокрутке
  // и innerHeight меняется — из-за этого всё дёргалось. Берём новую высоту только при смене ширины (поворот).
  let VH = innerHeight, lastW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; VH = innerHeight; } });
  if (layersSec && 'IntersectionObserver' in window) {
    new IntersectionObserver(e => { layersSec.classList.toggle('is-near', e[0].isIntersecting); fxRequest(); },
      { rootMargin: '100% 0px' }).observe(layersSec);
  } else if (layersSec) layersSec.classList.add('is-near');
  function scrollFx() {
    if (reduced || lite) return;
    // Считаем только когда блок рядом с экраном — на главном экране ничего лишнего не делаем
    const list = $('.services__list'), lr = list && list.getBoundingClientRect();
    if (lr && lr.top < VH * 1.5 && lr.bottom > -VH * .5) {
      const cards = $$('.svc');
      const ls = getComputedStyle(list);
      const sTop = parseFloat(ls.getPropertyValue('--stack-top')) || 96, sGap = parseFloat(ls.getPropertyValue('--stack-gap')) || 18;
      // Если карточка выше экрана (маленький телефон), прилипаем ниже нуля, чтобы её низ с кнопкой был виден
      const tops = cards.map((card, i) => Math.round(Math.min(sTop + i * sGap, VH - card.offsetHeight - 16 + i * sGap)));
      cards.forEach((card, i) => { if (card.style.top !== tops[i] + 'px') card.style.top = tops[i] + 'px'; });
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        let q = 0;
        if (next) {
          const h = card.offsetHeight, gap = tops[i + 1] - tops[i];
          q = clamp((tops[i] + h - next.getBoundingClientRect().top) / (h - gap));
        }
        const v = q.toFixed(3);
        if (card.style.getPropertyValue('--q') !== v) card.style.setProperty('--q', v);
        card.classList.toggle('is-under', q > 0);
      });
    }

    if (!layersSec) return;
    const r = layersSec.getBoundingClientRect();
    if ((r.top > VH * 1.2 || r.bottom < -VH * .2) && lastLayer !== -1) return;
    const pinH = layersSec.firstElementChild.offsetHeight;
    const p = clamp(-r.top / (r.height - pinH));
    layersSec.style.setProperty('--p', p.toFixed(4));
    // Раскрытие: с 4% до 54% пути расстояние между слоями растёт до максимума
    const open = easeOut(clamp((p - .04) / .5));
    const gapZ = 10 + open * Math.min(95, innerWidth * .15, VH * .11);
    const active = clamp(Math.floor((p - .06) / .22), 0, 3);
    plates.forEach((pl, i) => {
      const lift = (i === active && open > .5) ? 26 * open : 0;
      pl.style.setProperty('--z', ((3 - i) * gapZ + lift).toFixed(1) + 'px');
      pl.classList.toggle('is-active', i === active);
    });
    layersSec.classList.toggle('is-open', open > .5);
    const items = $$('.lyr');
    if (active !== lastLayer || !items.some(li => li.classList.contains('is-active'))) {
      lastLayer = active;
      items.forEach((li, i) => li.classList.toggle('is-active', i === active));
      layersCount.textContent = '0' + (active + 1);
    }
  }
  let fxTick = false;
  const fxRequest = () => { if (!fxTick) { fxTick = true; requestAnimationFrame(() => { fxTick = false; scrollFx(); }); } };
  addEventListener('scroll', fxRequest, { passive: true });
  addEventListener('resize', fxRequest);

  /* ---------- Мобильное меню ---------- */
  const burger = $('.burger');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    $('.menu').setAttribute('aria-hidden', !open);
  }
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- До / после ---------- */
  const ba = $('.ba'), baRange = $('.ba__range');
  const setPos = v => ba.style.setProperty('--pos', v + '%');
  baRange.addEventListener('input', () => setPos(baRange.value));
  function baHint() {
    if (reduced) return;
    const keys = [[0, 50], [500, 22], [1100, 78], [1600, 50]], t0 = performance.now();
    const step = t => {
      const e = t - t0;
      let i = keys.findIndex(k => k[0] > e); if (i === -1) { setPos(50); baRange.value = 50; return; }
      const [ta, va] = keys[i - 1], [tb, vb] = keys[i], p = (e - ta) / (tb - ta), k = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setPos(va + (vb - va) * k);
      requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), 600);
  }
  $$('.tab').forEach(tab => tab.addEventListener('click', () => {
    if (tab.classList.contains('is-active')) return;
    $$('.tab').forEach(t => t.classList.toggle('is-active', t === tab));
    ba.classList.add('is-switching');
    setTimeout(() => {
      const [a, b] = BA_SETS[tab.dataset.ba];
      $('.ba__after').src = a; $('.ba__before').src = b;
      setPos(50); baRange.value = 50;
      setTimeout(() => ba.classList.remove('is-switching'), 80);
    }, 350);
  }));

  /* ---------- Калькулятор ---------- */
  const totalEl = $('[data-total]');
  function priceOf(i) { return Math.round(CALC_PRICES[i] * BODY_K[state.body] / 100) * 100; }
  function updateCalc(instant) {
    $$('[data-price]').forEach(el => { el.textContent = fmt(priceOf(+el.dataset.price)) + ' ₴'; });
    const list = [...state.picked].sort((a, b) => a - b);
    const sum = list.reduce((s, i) => s + priceOf(i), 0);
    $('[data-chosen]').innerHTML = list.length
      ? list.map(i => `<li><span>${D.calcServices[i]}</span><span>${fmt(priceOf(i))} ₴</span></li>`).join('')
      : `<li class="empty">${D['calc.empty']}</li>`;
    tween(state.total, sum, instant);
    state.total = sum;
  }
  let tweenId;
  function tween(from, to, instant) {
    cancelAnimationFrame(tweenId);
    if (instant || reduced) { totalEl.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 600;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 3);
      totalEl.textContent = fmt(from + (to - from) * k);
      if (p < 1) tweenId = requestAnimationFrame(step);
    };
    tweenId = requestAnimationFrame(step);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-body]');
    if (!b) return;
    state.body = +b.dataset.body;
    $$('[data-body]').forEach(x => x.classList.toggle('is-active', x === b));
    $('.form').body.value = state.body;
    syncSelects();
    updateCalc();
  });
  document.addEventListener('change', e => {
    if (!e.target.matches('.opt input')) return;
    const i = +e.target.value;
    e.target.checked ? state.picked.add(i) : state.picked.delete(i);
    updateCalc();
  });

  /* ---------- Кнопки, которые заполняют форму ---------- */
  const form = $('.form'), F = form.elements;
  document.addEventListener('click', e => {
    const pkg = e.target.closest('[data-pkg]');
    if (pkg) form.service.value = 'pkg-' + pkg.dataset.pkg;
    if (e.target.closest('[data-calc-book]')) {
      const list = [...state.picked].sort((a, b) => a - b);
      if (list.length) form.service.value = 'svc-' + list[0];
      form.body.value = state.body;
      form.comment.value = list.map(i => D.calcServices[i]).join(', ') + (list.length ? ` — ≈ ${fmt(state.total)} ₴` : '');
    }
    if (e.target.closest('[data-gift-book]')) {
      form.service.value = 'gift';
      form.comment.value = `${D['gift.service']}: ${fmt(state.gift)} ₴`;
    }
    syncSelects(); autoGrow();
  });

  /* ---------- Галерея работ ---------- */
  const track = $('.works__track');
  const stepW = () => { const c = $('.work', track); return c ? c.offsetWidth + 16 : 300; };
  function updateWorks() {
    const max = track.scrollWidth - track.clientWidth;
    const idx = Math.min(WORKS.length - 1, Math.round(track.scrollLeft / stepW()));
    $('[data-works-cur]').textContent = String(idx + 1).padStart(2, '0');
    $('[data-works-total]').textContent = String(WORKS.length).padStart(2, '0');
    const p = max > 0 ? track.scrollLeft / max : 0;
    $('.works__progress span').style.width = (20 + p * 80) + '%';
  }
  track.addEventListener('scroll', () => requestAnimationFrame(updateWorks), { passive: true });
  $('[data-works-prev]').addEventListener('click', () => track.scrollBy({ left: -stepW(), behavior: 'smooth' }));
  $('[data-works-next]').addEventListener('click', () => track.scrollBy({ left: stepW(), behavior: 'smooth' }));
  // Перетаскивание мышкой
  let drag = null;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, s: track.scrollLeft, moved: false }; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) { drag.moved = true; track.classList.add('is-drag'); }
    track.scrollLeft = drag.s - dx;
  });
  addEventListener('pointerup', () => {
    if (!drag) return;
    const moved = drag.moved; drag = null; track.classList.remove('is-drag');
    if (moved) { const i = Math.round(track.scrollLeft / stepW()); track.scrollTo({ left: i * stepW(), behavior: 'smooth' }); }
  });

  /* ---------- Подарочный сертификат ---------- */
  const gcard = $('.gcard'), stage = $('.gift__stage');
  gcard.addEventListener('click', () => gcard.classList.toggle('is-flipped'));
  $$('[data-gift]').forEach(c => c.addEventListener('click', () => {
    state.gift = +c.dataset.gift;
    $$('[data-gift]').forEach(x => x.classList.toggle('is-active', x === c));
    $('[data-gift-amount]').textContent = fmt(state.gift);
    $('.gcard__code').textContent = `ON-${state.gift}-XXXX`;
    gcard.classList.add('is-flipped');
  }));
  if (matchMedia('(hover: hover)').matches && !reduced) {
    stage.addEventListener('mousemove', e => {
      const r = gcard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gcard.style.setProperty('--ry', (x * 16).toFixed(2) + 'deg');
      gcard.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg');
    });
    stage.addEventListener('mouseleave', () => { gcard.style.setProperty('--ry', '0deg'); gcard.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- Частые вопросы ---------- */
  document.addEventListener('click', e => {
    const q = e.target.closest('.qa__q');
    if (!q) return;
    const item = q.parentElement, open = !item.classList.contains('is-open');
    $$('.qa').forEach(x => { x.classList.remove('is-open'); $('.qa__q', x).setAttribute('aria-expanded', 'false'); });
    if (open) { item.classList.add('is-open'); q.setAttribute('aria-expanded', 'true'); }
  });

  /* ---------- Красивые выпадающие списки вместо стандартных ---------- */
  // Настоящий <select> остаётся (в нём хранится значение), а пользователь видит свой список
  function buildSelects() {
    $$('.form select').forEach(sel => {
      let dd = sel.closest('.dd');
      if (!dd) {
        dd = document.createElement('div'); dd.className = 'dd';
        sel.parentNode.insertBefore(dd, sel); dd.appendChild(sel);
        sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
        dd.insertAdjacentHTML('beforeend', '<button type="button" class="dd__btn" aria-haspopup="listbox" aria-expanded="false"><span class="dd__val"></span><i class="dd__arrow"></i></button><ul class="dd__list" role="listbox"></ul>');
      }
      $('.dd__list', dd).innerHTML = [...sel.options].map(o => `<li class="dd__opt" role="option" data-v="${o.value}">${o.textContent}</li>`).join('');
    });
    syncSelects();
  }
  function syncSelects() {
    $$('.dd').forEach(dd => {
      const sel = $('select', dd);
      $('.dd__val', dd).textContent = sel.selectedOptions[0] ? sel.selectedOptions[0].textContent : '';
      $$('.dd__opt', dd).forEach(o => { const on = o.dataset.v === sel.value; o.classList.toggle('is-sel', on); o.setAttribute('aria-selected', on); });
    });
  }
  function closeDD(except) {
    $$('.dd.is-open').forEach(dd => { if (dd !== except) { dd.classList.remove('is-open'); $('.dd__btn', dd).setAttribute('aria-expanded', 'false'); } });
  }
  function onBodyPicked(sel) {
    if (sel.name !== 'body') return;
    state.body = +sel.value;
    $$('[data-body]').forEach(x => x.classList.toggle('is-active', +x.dataset.body === state.body));
    updateCalc();
  }
  document.addEventListener('click', e => {
    const btn = e.target.closest('.dd__btn'), opt = e.target.closest('.dd__opt');
    if (opt) {
      const dd = opt.closest('.dd'), sel = $('select', dd);
      sel.value = opt.dataset.v;
      onBodyPicked(sel); syncSelects(); closeDD(); $('.dd__btn', dd).focus();
      return;
    }
    if (btn) {
      const dd = btn.closest('.dd'), open = !dd.classList.contains('is-open');
      closeDD(dd); dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open);
      const cur = $('.dd__opt.is-sel', dd); if (open && cur) cur.scrollIntoView({ block: 'nearest' });
      return;
    }
    closeDD();
  });
  // Стрелки вверх/вниз меняют выбор в списке
  document.addEventListener('keydown', e => {
    const dd = e.target.closest && e.target.closest('.dd');
    if (!dd || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const sel = $('select', dd), n = sel.options.length;
    sel.selectedIndex = (sel.selectedIndex + (e.key === 'ArrowDown' ? 1 : -1) + n) % n;
    onBodyPicked(sel); syncSelects();
  });

  /* ---------- Комментарий растёт по мере набора текста ---------- */
  const comment = form.comment;
  function autoGrow() { comment.style.height = 'auto'; comment.style.height = comment.scrollHeight + 'px'; }
  comment.addEventListener('input', autoGrow);

  /* ---------- Форма записи ---------- */
  const slotsEl = $('[data-slots]'), dateInput = form.date;
  const today = new Date(), iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  dateInput.min = iso(today);
  function renderSlots() {
    // Недоступны только часы, которые сегодня уже прошли
    const isToday = dateInput.value === iso(today), nowH = today.getHours();
    slotsEl.innerHTML = SLOTS.map((t, i) => {
      const busy = isToday && parseInt(t) <= nowH;
      return `<button type="button" class="slot ${state.slot === t && !busy ? 'is-active' : ''}" data-slot="${t}" ${busy ? 'disabled' : ''}>${t}</button>`;
    }).join('');
    if (state.slot && !$(`.slot.is-active`, slotsEl)) state.slot = null;
  }
  renderSlots();
  dateInput.addEventListener('change', () => { renderSlots(); dateInput.closest('.field').classList.remove('has-error'); });
  slotsEl.addEventListener('click', e => {
    const s = e.target.closest('.slot'); if (!s || s.disabled) return;
    state.slot = s.dataset.slot;
    $$('.slot', slotsEl).forEach(x => x.classList.toggle('is-active', x === s));
    slotsEl.closest('.field').classList.remove('has-error');
  });
  $$('input', form).forEach(i => i.addEventListener('input', () => i.closest('.field').classList.remove('has-error')));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const err = (el, bad) => { el.closest('.field').classList.toggle('has-error', bad); return bad; };
    const bad = [
      err(F.name, F.name.value.trim().length < 2),
      err(form.phone, form.phone.value.replace(/\D/g, '').length < 10),
      err(dateInput, !dateInput.value),
      err(slotsEl, !state.slot)
    ];
    if (bad.some(Boolean)) { $('.has-error', form).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }

    const L = k => D[k];
    const dateStr = new Date(dateInput.value + 'T00:00').toLocaleDateString(state.lang === 'uk' ? 'uk-UA' : 'en-GB', { day: 'numeric', month: 'long', weekday: 'short' });
    const lines = [
      L('msg.hello'), '',
      `${L('form.name')}: ${F.name.value.trim()}`,
      `${L('form.phone')}: ${form.phone.value.trim()}`,
      form.car.value.trim() ? `${L('form.car')}: ${form.car.value.trim()} (${form.body.selectedOptions[0].text})` : null,
      `${L('form.service')}: ${form.service.selectedOptions[0].text}`,
      `${L('form.date')}: ${dateStr}, ${state.slot}`,
      form.comment.value.trim() ? `${L('form.comment')}: ${form.comment.value.trim()}` : null
    ].filter(x => x !== null).join('\n');
    const msg = encodeURIComponent(lines);
    $('[data-msg]').textContent = lines;
    $('[data-share="tg"]').href = `https://t.me/share/url?url=${encodeURIComponent('ONYRA')}&text=${msg}`;
    $('[data-share="wa"]').href = `https://wa.me/?text=${msg}`;
    openModal();
  });

  const modal = $('.modal');
  function openModal() { modal.hidden = false; document.body.classList.add('modal-open'); $('.modal__close').focus(); }
  function closeModal() { modal.hidden = true; document.body.classList.remove('modal-open'); }
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); setMenu(false); closeDD(); } });

  /* ---------- Карта (Leaflet + обычная карта OpenStreetMap) ---------- */
  function initMap() {
    const el = $('#map');
    if (!el || !window.L) return;
    const pos = [50.4662, 30.5146];
    const map = L.map(el, { center: pos, zoom: 16, scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    const icon = L.divIcon({ className: 'onyra-pin', iconSize: [0, 0], html: '<span class="map__dot"></span><span class="map__pin"><span class="logo__mark">O</span>ONYRA</span>' });
    L.marker(pos, { icon, keyboard: false }).addTo(map);
    // Колесо мыши масштабирует карту только после клика по ней, чтобы не мешать прокрутке страницы
    map.on('click', () => map.scrollWheelZoom.enable());
    map.on('mouseout', () => map.scrollWheelZoom.disable());
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { setTimeout(() => map.invalidateSize(), 300); o.disconnect(); } }).observe(el);
  }
  initMap();

  /* ---------- Старт ---------- */
  $$('.lang button').forEach(b => b.addEventListener('click', () => { applyLang(b.dataset.lang); scrollFx(); }));
  $('[data-year]').textContent = new Date().getFullYear();
  applyLang(state.lang);
  onScroll();
  scrollFx();
  preload();
})();
