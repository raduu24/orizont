(() => {
  'use strict';
  const cfg = window.ORIZONT;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const button = (cls, label, icon) => {
    const node = el('button', cls);
    node.type = 'button';
    node.setAttribute('aria-label', label);
    if (icon) node.innerHTML = glyph(icon);
    return node;
  };
  const icons = {
    prev: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
    next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    close: '<path d="M5 5l14 14M5 19 19 5"/>',
    expand: '<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
    vertical: '<path d="m9 7-5 5 5 5m6-10 5 5-5 5"/>',
    orizontal: '<path d="m7 9 5-5 5 5M7 15l5 5 5-5"/>',
    tranzitie: '<circle cx="12" cy="12" r="8"/><path fill="currentColor" d="M12 4a8 8 0 0 0 0 16Z"/>',
    progresiv: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
    lupa: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5M8 10.5h5m-2.5-2.5v5"/>',
    Munte: '<path d="M1 19 10 5l9 14M6.5 10.5l4 2.5 2-4m2.5 3.5L18 9l5 10H1"/><circle cx="17.5" cy="4.5" r="1.5"/>',
    Mare: '<path d="M1 12q2.75 3 5.5 0t5.5 0 5.5 0 5.5 0M1 17q2.75 3 5.5 0t5.5 0 5.5 0 5.5 0M6 9a6 6 0 0 1 12 0"/>',
    'Oraș': '<path d="M1 20h22M3 20V10h5v10m0-14h8v14m-8-10V6l4-3 4 3m0 7h5v7m-11 0v-4h4v4m-2-10v2"/>'
  };
  const glyph = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || '') + '</svg>';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = n => String(n).padStart(2, '0');
  const fullName = m => [m.nume, m.prenume].filter(Boolean).join(' ');
  const author = w => {
    const member = cfg.echipa.find(m => m.cod === w.autoare);
    return member ? fullName(member) : (w.autoare || '').trim();
  };
  const details = [cfg.facultate, cfg.master, cfg.an && 'Anul ' + cfg.an, cfg.grupa && 'Grupa ' + cfg.grupa, cfg.seria && 'Seria ' + cfg.seria];
  const photo = (w, lazy = true) => {
    const img = el('img', 'original');
    img.alt = w.alt || w.titlu;
    img.width = w.latime;
    img.height = w.inaltime;
    img.draggable = false;
    img.decoding = 'async';
    if (lazy) img.loading = 'lazy';
    else img.fetchPriority = 'high';
    img.src = w.original;
    return img;
  };

  const mast = $('.masthead');
  const menu = $('.menu');
  const setMenu = open => {
    mast.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Închide meniul' : 'Meniu');
  };
  menu.onclick = () => setMenu(!mast.classList.contains('open'));
  document.addEventListener('click', e => {
    if (!e.target.closest('.menu')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mast.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  mast.addEventListener('focusout', e => {
    if (e.relatedTarget && !mast.contains(e.relatedTarget)) setMenu(false);
  });
  matchMedia('(min-width: 700px)').addEventListener('change', () => setMenu(false));
  for (const name of ['prev', 'next', 'close']) {
    $$('.round.' + name).forEach(n => { n.innerHTML = glyph(name); });
  }

  const covers = cfg.coperte.map(id => cfg.lucrari.find(w => w.id === id)).filter(Boolean);
  if (!covers.length) covers.push(cfg.lucrari[0]);
  const scene = $('.scenery');
  const hero = $('.hero');
  const isGallery = !!$('.works');
  const drawCover = (work, first) => {
    const img = photo(work, false);
    img.style.objectPosition = work.pozitie || 'center';
    if (first) img.classList.add('visible');
    img.setAttribute('aria-hidden', true);
    img.alt = '';
    scene.append(img);
    return img;
  };
  drawCover(isGallery ? covers[0] : covers[1] || covers[0], true);

  const swipe = (zone, onSwipe) => {
    let touch;
    zone.addEventListener('touchstart', e => {
      touch = e.touches.length === 1 && !e.target.closest('button,.interaction,a') ? e.touches[0] : null;
    }, { passive: true });
    zone.addEventListener('touchend', e => {
      if (!touch) return;
      const end = e.changedTouches[0], dx = end.clientX - touch.clientX;
      if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY) * 1.8) onSwipe(dx > 0 ? -1 : 1);
      touch = null;
    }, { passive: true });
    zone.addEventListener('touchcancel', () => { touch = null; });
  };
  const wireNavigation = (root, step) => {
    $('.prev', root).onclick = () => step(-1);
    $('.next', root).onclick = () => step(1);
    root.addEventListener('keydown', e => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        step(e.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    swipe(root, step);
  };
  let ticking = false;
  const paintScroll = () => {
    ticking = false;
    const y = Math.max(0, window.scrollY);
    mast.classList.toggle('lifted', y > 8);
    if (y < hero.offsetHeight + mast.offsetHeight) scene.style.transform = 'translateY(' + (reduced.matches ? 0 : y * 0.13) + 'px)';
    if (!isGallery) return;
    const key = $('#despre-proiect').getBoundingClientRect().top <= Math.max(window.innerHeight * .42, mast.offsetHeight + 20)
      || (y + window.innerHeight >= document.documentElement.scrollHeight - 3) ? '#despre-proiect'
      : $('#galerie').getBoundingClientRect().top <= mast.offsetHeight + 30 ? '#galerie' : '';
    for (const link of $$('nav a')) {
      if (link.hash && link.hash === key) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const onScroll = () => {
    if (!ticking) requestAnimationFrame(paintScroll);
    ticking = true;
  };
  addEventListener('scroll', onScroll, {passive: true});
  addEventListener('resize', onScroll);
  reduced.addEventListener('change', onScroll);
  onScroll();

  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      entrance.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -3% 0px'});
  const animate = node => {
    node.classList.add('reveal');
    entrance.observe(node);
  };
  if (!isGallery) {
    $('.university').textContent = cfg.universitate;
    cfg.echipa.forEach(m => {
      const row = el('article','member');
      row.id = m.cod;
      const heading = el('h3');
      heading.append(el('span', '', m.nume), document.createTextNode(' '), el('em', '', m.prenume));
      row.append(heading);
      const info = el('div', 'details');
      for (const line of details.slice(0,2).filter(Boolean)) info.append(el('p', '', line));
      info.append(el('p','study',details.slice(2).filter(Boolean).join('  ·  ')));
      row.append(info);
      const works = cfg.lucrari.filter(w => author(w) === fullName(m));
      if (works.length) {
        const links = el('div', 'by-author');
        works.forEach(w => {
          const a = el('a');
          a.href = 'index.html#lucrare-' + w.id;
          a.append(photo(w), el('span','',w.titlu));
          links.append(a);
        });
        row.append(links);
      }
      $('.members').append(row);
      animate(row);
    });
    return;
  }

  let coverIndex = 0;
  $('.total').textContent = pad(covers.length);
  const progress = () => {
    $('.current').textContent = pad(coverIndex + 1);
    $('.track span').style.transform = 'scaleX(' + (coverIndex + 1) / covers.length + ')';
    $('.hero [role=status]').textContent = covers[coverIndex].titlu + ', ' + (coverIndex + 1) + ' din ' + covers.length;
  };
  progress();
  const coverImages = [$('.original', scene)];
  wireNavigation(hero, step => {
    coverIndex = (coverIndex + step + covers.length) % covers.length;
    const next = coverImages[coverIndex] ||= drawCover(covers[coverIndex], false);
    const swap = () => {
      if (next !== coverImages[coverIndex]) return;
      coverImages.forEach(img => img.classList.toggle('visible', img === next));
    };
    if (next.complete) swap();
    else next.onload = swap;
    progress();
  });
  if (covers.length < 2) {
    $('.switches').hidden = true;
    $('.progress').hidden = true;
  }
  cfg.echipa.forEach(m => {
    const item = el('li');
    const link = el('a','',fullName(m));
    link.href = 'despre.html#' + m.cod;
    item.append(link);
    $('.credits ul').append(item);
  });
  [cfg.universitate, ...details.slice(0,2), details.slice(2).filter(Boolean).join(', ')].filter(Boolean)
    .forEach(line => $('.school').append(el('p','',line)));
  animate($('.project-grid'));

  // O imagine editată intră în pagină numai după încărcare reușită.
  const availability = new Map();
  function hasEdit(work) {
    if (!work.editata || work.editata === work.original) return Promise.resolve(false);
    if (!availability.has(work.editata)) {
      availability.set(work.editata, new Promise(resolve => {
        const check = new Image();
        check.onload = () => resolve(check.naturalWidth > 0);
        check.onerror = () => resolve(false);
        check.src = work.editata;
      }));
    }
    return availability.get(work.editata);
  }
  const readiness = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (isIntersecting) {
        readiness.unobserve(target);
        target.prepare();
      }
    });
  }, {rootMargin: '480px'});
  const positions = new Map();
  const modeNames = {
    vertical: 'Separator vertical', orizontal: 'Separator orizontal', lupa: 'Lupă',
    tranzitie: 'Tranziție', progresiv: 'Dezvăluire progresivă'
  };
  function compare(frame, work, inViewer) {
    const mode = modeNames[work.efect] ? work.efect : 'vertical';
    const lens = mode === 'lupa', flip = mode === 'tranzitie';
    const horizontal = mode === 'orizontal', radial = mode === 'progresiv';
    const state = positions.get(work.id) || {x: 50, y: 50, solo: '', active: false};
    positions.set(work.id, state);
    const after = el('img', 'after');
    after.src = work.editata;
    after.alt = '';
    after.draggable = false;
    const surface = el('div','interaction');
    const handle = el('span','handle');
    handle.innerHTML = glyph(mode);
    const line = el('span','line');
    line.append(handle);
    surface.append(line);
    const beforeTag = button('label before-label', 'Înainte');
    const afterTag = button('label after-label', 'După');
    beforeTag.textContent = 'Înainte';
    afterTag.textContent = 'După';
    frame.classList.add('paired', mode);
    frame.append(after, surface, beforeTag, afterTag);
    surface.tabIndex = 0;
    surface.setAttribute('role', flip ? 'button' : 'slider');
    surface.setAttribute('aria-label', (flip ? 'Varianta editată' : modeNames[mode]) + ' · ' + work.titlu);
    if (!flip) {
      surface.setAttribute('aria-orientation', horizontal ? 'vertical' : 'horizontal');
      surface.setAttribute('aria-valuemin', '0');
      surface.setAttribute('aria-valuemax', '100');
    }
    const render = () => {
      const {x,y,solo} = state;
      const val = Math.round(horizontal ? y : x);
      frame.style.setProperty('--x', x + '%');
      frame.style.setProperty('--y', y + '%');
      frame.style.setProperty('--radius', (x * .72) + '%');
      frame.dataset.solo = solo;
      beforeTag.setAttribute('aria-pressed', solo === 'before' || (flip && !solo));
      afterTag.setAttribute('aria-pressed', solo === 'after');
      if (flip) surface.setAttribute('aria-pressed', solo === 'after');
      else {
        surface.setAttribute('aria-valuenow', val);
        const part = lens ? 'X ' + Math.round(x) + '%, Y ' + Math.round(y) + '%' : val + '%';
        surface.setAttribute('aria-valuetext', solo ? (solo === 'before' ? 'Înainte' : 'După') : part);
      }
    };
    frame.sync = render;
    render();
    let demo;
    function interact() {
      state.active = true;
      if (demo) { demo.cancel(); demo = null; }
    }
    if (!inViewer && !state.active && !reduced.matches && (horizontal || mode === 'vertical')) {
      const show = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        show.disconnect();
        if (state.active || reduced.matches || !frame.animate) return;
        const key = horizontal ? '--y' : '--x';
        if (window.CSS?.registerProperty) demo = frame.animate(
          [{[key]:'50%'},{[key]:'42%'},{[key]:'50%'}],
          {duration:1050, easing:'ease-in-out', delay:240}
        );
      }, {threshold: .28});
      show.observe(frame);
    }
    function select(side) {
      interact();
      state.solo = !flip && state.solo === side ? '' : side;
      render();
    }
    beforeTag.onclick = () => select('before');
    afterTag.onclick = () => select('after');
    const toggle = () => select(state.solo === 'after' ? 'before' : 'after');
    const clamp = n => Math.max(0, Math.min(100,n));
    const point = e => {
      const r = (radial && !state.solo ? line : surface).getBoundingClientRect();
      state.solo = '';
      state.x = clamp(100*(e.clientX-r.left)/r.width);
      if (horizontal || lens) state.y = clamp(100*(e.clientY-r.top)/r.height);
      render();
    };
    let id = null;
    if (flip) surface.onclick = toggle;
    else {
      surface.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        interact();
        id = e.pointerId;
        surface.setPointerCapture(id);
        point(e);
      };
      surface.onpointermove = e => {
        if (id === e.pointerId || (lens && !state.solo && e.pointerType === 'mouse')) {
          interact();
          point(e);
        }
      };
      surface.onlostpointercapture = () => { id = null; };
    }
    surface.onkeydown = e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!e.repeat) flip ? toggle() : select('after');
        return;
      }
      if (flip || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)) return;
      e.preventDefault();
      interact();
      state.solo = '';
      const axis = horizontal || (lens && ['ArrowDown','ArrowUp'].includes(e.key)) ? 'y' : 'x';
      const positive = e.key === 'ArrowRight' || e.key === 'ArrowDown';
      state[axis] = e.key === 'Home' ? 0 : e.key === 'End' ? 100 : clamp(state[axis] + (positive ? 1 : -1) * (e.shiftKey ? 10 : 2));
      render();
    };
  }
  const viewer = $('.viewer');
  const stage = $('.stage');
  let current = 0;
  let visible = cfg.lucrari;
  const frames = new Map();
  function makeFrame(w, inViewer = false) {
    const frame = el('div', 'frame');
    const base = photo(w, !inViewer);
    frame.style.setProperty('--ratio', w.latime / w.inaltime);
    frame.append(base);
    let expand;
    if (!inViewer) {
      frames.set(w.id, frame);
      expand = button('expand round', 'Ecran complet · ' + w.titlu, 'expand');
      expand.onclick = () => openViewer(w);
      frame.append(expand);
      base.onclick = () => openViewer(w);
    }
    frame.prepare = async () => {
      if (await hasEdit(w) && frame.isConnected) {
        base.onclick = null;
        compare(frame, w, inViewer);
        if (expand) frame.append(expand);
      }
    };
    if (!inViewer) readiness.observe(frame);
    return frame;
  }
  function display(step) {
    current = (current + step + visible.length) % visible.length;
    const w = visible[current];
    $('#viewerTitle').textContent = w.titlu;
    $('.viewer-count').textContent = pad(current + 1) + ' / ' + pad(visible.length);
    const frame = makeFrame(w,true);
    stage.replaceChildren(frame);
    frame.prepare();
    $('.viewer-controls').hidden = visible.length < 2;
  }
  function openViewer(work) {
    current = visible.indexOf(work);
    if (current < 0) return;
    display(0);
    viewer.showModal();
    document.documentElement.classList.add('locked');
  }
  $('.close',viewer).onclick = () => viewer.close();
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('locked');
    stage.replaceChildren();
    frames.forEach(frame => frame.sync?.());
  });
  viewer.addEventListener('click', e => {
    if (e.target === stage || e.target === viewer) viewer.close();
  });
  wireNavigation(viewer, display);

  function caption(w) {
    const block = el('div','caption');
    const type = el('p', 'eyebrow kind');
    if (icons[w.categorie]) type.innerHTML = glyph(w.categorie);
    type.append(document.createTextNode(w.categorie));
    block.append(type, el('h3','',w.titlu));
    const text = w.descriere?.trim() || w.legenda?.trim();
    if (text) block.append(el('p','description', text));
    const techniques = Array.isArray(w.tehnici) ? w.tehnici.filter(t => t.trim()).join(' · ') : w.tehnici;
    if (techniques?.trim()) {
      const row = el('div','techniques');
      row.append(el('h4','eyebrow','Tehnici de prelucrare'), el('p','',techniques));
      block.append(row);
    }
    if (author(w)) block.append(el('p','author', author(w)));
    return block;
  }
  const articles = cfg.lucrari.map(w => {
    const wide = w.latime >= w.inaltime;
    const article = el('article','work ' + (wide ? 'wide' : 'portrait'));
    article.id = 'lucrare-' + w.id;
    article.append(makeFrame(w), caption(w));
    $('.works').append(article);
    animate(article);
    return article;
  });
  const filters = $('.filters');
  const categories = ['Toate', ...new Set(cfg.lucrari.map(w => w.categorie).filter(Boolean))];
  function filter(category, scroll) {
    visible = cfg.lucrari.filter(w => category === 'Toate' || w.categorie === category);
    let portraitCount = 0;
    articles.forEach((card, i) => {
      card.hidden = !visible.includes(cfg.lucrari[i]);
      if (!card.hidden && card.classList.contains('portrait')) card.classList.toggle('reverse', (portraitCount++ % 2) === 1);
    });
    $$('button',filters).forEach(btn => btn.setAttribute('aria-pressed', btn.textContent === category));
    $('.gallery-head [role=status]').textContent = visible.length + ' fotografii';
    if (scroll && location.hash.startsWith('#lucrare-')) history.replaceState(null, '', '#galerie');
    onScroll();
  }
  categories.forEach(cat => {
    const b = el('button', 'filter', cat);
    b.type = 'button';
    b.onclick = () => filter(cat,true);
    filters.append(b);
  });
  filter('Toate',false);
  function syncHash() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.classList.contains('work')) return;
    if (target.hidden) filter('Toate',false);
    target.scrollIntoView({block:'start', behavior:'instant'});
  }
  addEventListener('hashchange', syncHash);
  syncHash();
})();
