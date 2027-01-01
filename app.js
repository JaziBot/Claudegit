{
  const $ = id => document.getElementById(id);
  const all = window.PROJECTS, by = Object.fromEntries(all.map(p => [p.slug, p]));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const name = p => esc(p.title).replace(' · ', '\u00a0· ').replace('×', '<span class="x">×</span>'); // a line never starts with the dot

  // Everything I've built: a card file that spins. The cards are made from projects.js
  const STOCK = { Branding: 'c-white', Websites: 'c-peri', Apps: 'c-sky', 'AI agents': 'c-ink', Interactive: 'c-tiff', Education: 'c-white', 'Studio tools': 'c-silver', 'Creative projects': 'c-blue' };
  const linkTo = p => p.ask ? `<button type="button" data-ask="${p.slug}">Request to see it</button>` : p.chat ? `<button type="button" data-talk>${esc(p.chat)}</button>`
    : p.link || p.more ? `<a href="${esc((p.link || by[p.more.slug].link).href)}">${esc(p.linkText)}</a>` : esc(p.linkText);
  const rolo = $('rolo'), deck = $('deck'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const cards = all.map(p => {
    const el = document.createElement('article');
    el.className = `rc ${STOCK[p.category]}${p.cover ? '' : ' plain'}`; el.setAttribute('aria-label', p.title);
    el.innerHTML = `<button class="tab" type="button">${esc(p.tab)}</button><div class="face">${p.cover ? `<a class="pic${p.cover.at ? ' whole' : ''}${p.cover.fit ? ' fit' : ''}" href="#${p.slug}" tabindex="-1" aria-hidden="true"><picture>${p.cover.phone ? `<source media="(max-width:679px)" srcset="${esc(p.cover.phone)}">` : ''}<img src="${esc(p.cover.src)}" alt="" draggable="false" loading="lazy"${p.cover.at ? ` style="object-position:${p.cover.at}"` : ''}></picture></a>` : ''}
      <div class="txt"><h3>${name(p).replace('\u00a0· ', '<br>')}</h3><p>${esc(p.summary)}</p>
      <dl><div><dt>Link</dt><dd>${linkTo(p)}</dd></div><div><dt>Status</dt><dd class="st ${p.status.toLowerCase().replace(' ', '-')}">${esc(p.status)}</dd></div></dl>
      <a class="go" href="#${p.slug}">${p.ask ? 'About this project' : 'See the project'}</a></div></div>`;
    deck.append(el);
    return { p, el, face: el.children[1], tab: el.firstChild };
  });
  const pile = [1, 2, 3].map(() => deck.appendChild(Object.assign(document.createElement('i'), { className: 'pile' })));

  let on = cards, pos = 0, speed = 0, goal = null, raf = 0, last = 0, held = false, cols = 3, step = 10;
  const wrap = (x, n) => ((x % n) + n) % n;
  const lay = () => { // tabs sit in columns, so every name can be read at once
    const wide = innerWidth > 820, n = on.length;
    cols = Math.min(wide ? 6 : 3, Math.max(n, wide ? 4 : 2)); step = wide ? 10.4 : 10.8;
    on.forEach((c, i) => { c.tab.style.left = `${i % cols * 100 / cols}%`; c.tab.style.width = `calc(${100 / cols}% - 4px)`; });
    rolo.style.setProperty('--fan', `${Math.round(step * (n - 1))}px`);
  };
  const draw = () => {
    const n = on.length, front = wrap(Math.round(pos), n);
    on.forEach((c, i) => {
      const d = wrap(i - pos, n), f = n > 1 && d > n - 1 ? n - d : 0, s = c.el.style; // f: how far the front card has flipped forward
      let t, o = 1, z = 300 - Math.ceil(d), dark = Math.min(.1, d * .012);
      if (f && f < .86) { const a = 98 * Math.pow(f / .86, 1.25); t = `perspective(3000px) rotateX(${-a}deg)`; z = 400; o = f > .74 ? (.86 - f) / .12 : 1; dark = Math.min(.34, a / 250); c.el.classList.toggle('over', a > 90); }
      else { const b = f ? n - 1 : d; if (f) { o = (f - .86) / .14; z = 300 - n; } t = `translateY(${-b * step}px) scale(${1 - Math.min(b * step, 190) * .00052})`; c.el.classList.remove('over'); }
      s.transform = t; s.opacity = o; s.zIndex = z; s.setProperty('--dark', dark);
      const is = i === front; if (c.is !== is) { c.is = is; c.face.inert = !is; c.tab.setAttribute('aria-current', is); }
    });
    pile.forEach((e, k) => { e.style.transform = `perspective(3000px) rotateX(${-(93.6 + k * 2.4)}deg)`; e.style.zIndex = 290 - n - k; e.hidden = n < k + 2; });
    rolo.style.setProperty('--turn', `${(pos * 23).toFixed(2)}px`);
    $('where').textContent = `${front + 1} of ${n}`;
  };
  const tick = now => {
    const dt = Math.min(40, now - last) / 1000; last = now;
    if (held) { raf = 0; return; }
    if (goal !== null) { // glide to a chosen card
      const k = Math.min(1, (now - goal.t) / goal.ms), e = 1 - Math.pow(1 - k, 3);
      pos = goal.a + (goal.b - goal.a) * e; if (k === 1) { pos = wrap(Math.round(goal.b), on.length); goal = null; speed = 0; draw(); raf = 0; return; }
    } else { // coast, then settle on the nearest card
      speed *= Math.exp(-2.6 * dt); pos += speed * dt;
      if (Math.abs(speed) < 2.4) { const b = Math.round(pos + speed * .18); glide(b, 260 + 240 * Math.abs(b - pos)); }
    }
    draw(); raf = requestAnimationFrame(tick);
  };
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const glide = (b, ms) => {
    if (calm.matches) { goal = null; speed = 0; pos = wrap(Math.round(b), on.length); return draw(); }
    goal = { a: pos, b, ms, t: performance.now() }; run();
  };
  const go = by => glide(Math.round(goal ? goal.b : pos) + by, 520);
  const spinTo = p => {
    let i = on.findIndex(c => c.p === p); if (i < 0) { filter('All'); i = on.findIndex(c => c.p === p); }
    const n = on.length; let d = wrap(i - pos, n); if (d > n / 2) d -= n;
    if (Math.abs(d) > .01) glide(pos + d, Math.min(1500, 420 + Math.abs(d) * 110));
  };

  // Hands on: drag the cards or a knob. A sideways swipe turns the cards on a phone, so the page still scrolls up and down
  const grab = (el, per, tap) => {
    let id = null, x, y, lx, ly, moved, v, t;
    el.addEventListener('pointerdown', e => { if (e.button) return; id = e.pointerId; x = lx = e.clientX; y = ly = e.clientY; moved = false; v = 0; t = e.timeStamp; });
    addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      if (!moved) { if (Math.hypot(e.clientX - x, e.clientY - y) < 7) return; moved = held = true; goal = null; speed = 0; lx = e.clientX; ly = e.clientY; rolo.classList.add('held'); }
      const dx = e.clientX - lx, dy = e.clientY - ly, by = ((Math.abs(dx) > Math.abs(dy) ? -dx : dy)) / per, dt = Math.max(1, e.timeStamp - t) / 1000;
      pos += by; v = v * .7 + by / dt * .3; lx = e.clientX; ly = e.clientY; t = e.timeStamp; draw();
    });
    const end = e => {
      if (e.pointerId !== id) return; id = null; rolo.classList.remove('held');
      if (!moved) return; held = false; speed = e.timeStamp - t > 90 ? 0 : Math.max(-26, Math.min(26, v)); run();
      const stop = c => { c.preventDefault(); c.stopPropagation(); }; addEventListener('click', stop, true); setTimeout(() => removeEventListener('click', stop, true), 60);
    };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    if (tap) el.addEventListener('click', tap);
  };
  grab(deck, 120); grab($('prev'), 30, () => go(-1)); grab($('next'), 30, () => go(1));
  deck.addEventListener('click', e => { if (e.target.closest('[data-talk]')) { const c = $('abby-circle'); c ? c.click() : location.href = 'https://bookabby.com/contact#chat-with-abby'; } });
  deck.addEventListener('dragstart', e => e.preventDefault());
  deck.addEventListener('click', e => { const t = e.target.closest('.tab'), c = t && cards.find(c => c.tab === t); if (c) c.is ? location.hash = c.p.slug : spinTo(c.p); });
  rolo.addEventListener('keydown', e => { const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (by) { e.preventDefault(); go(by); } });

  const cats = ['All', 'Branding', 'Websites', 'Apps', 'AI agents', 'Interactive', 'Education', 'Studio tools', 'Creative projects'];
  $('filters').innerHTML = cats.map(c => `<button type="button" data-c="${c}">${c}</button>`).join('');
  const filter = k => {
    on = cards.filter(c => k === 'All' || c.p.category === k);
    for (const c of cards) c.el.hidden = !on.includes(c);
    for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.c === k);
    rolo.classList.toggle('one', on.length === 1);
    goal = null; speed = 0; pos = 0; lay(); draw();
    $('count').textContent = `${on.length} ${on.length === 1 ? 'project' : 'projects'}`;
  };
  $('filters').addEventListener('click', e => { if (!e.target.dataset.c) return; filter(e.target.dataset.c); if (on.length > 1 && !calm.matches) { pos = -1; glide(0, 620); } });
  filter('All'); addEventListener('resize', () => { lay(); draw(); });
  // One spin the first time it comes into view, to show that it turns
  if (!calm.matches && 'IntersectionObserver' in window) {
    const see = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; see.disconnect(); if (!goal && !held && pos === 0) { pos = -5; glide(0, 1700); } }, { threshold: .45 });
    see.observe(deck);
  }

  // Project page. Each project has its own address, such as #bookabby
  const box = $('detail'); let from = null, next = '';
  const pic = (i, first) => `<figure${i.h > i.w * 1.2 ? ' class="tall"' : i.h > i.w * .8 ? ' class="square"' : ''}><img src="${esc(i.src)}" width="${i.w}" height="${i.h}" alt="${esc(i.alt)}"${first ? '' : ' loading="lazy"'}>${i.note ? `<figcaption>${esc(i.note)}</figcaption>` : ''}</figure>`;
  const open = p => {
    const after = all[(all.indexOf(p) + 1) % all.length];
    box.innerHTML = `<div class="close"><button type="button" data-x aria-label="Close project">×</button></div><div class="page">
      <p class="kind">${esc(p.category)}, ${esc(p.status.toLowerCase())}</p><h2 id="d-title" tabindex="-1">${name(p)}</h2><p class="lead">${esc(p.summary)}</p>
      ${p.cover ? pic(p.cover, true) : ''}
      <h3>About this project</h3><p class="body">${esc(p.need)}</p><p class="body" style="margin-top:14px">My role: ${esc(p.role.toLowerCase())}</p>
      ${p.built ? `<h3>What I built</h3><ul>${p.built.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
      ${p.film ? `<figure class="tall film"><video controls playsinline preload="none" src="${esc(p.film.src)}" poster="${esc(p.film.poster)}" width="${p.film.w}" height="${p.film.h}" aria-label="${esc(p.film.label)}"></video><figcaption>${esc(p.film.note)}</figcaption></figure>` : ''}
      ${(p.screens || []).map(s => pic(s)).join('')}
      <div class="acts">${p.chat ? `<button class="btn" type="button" data-abby>${esc(p.chat)}</button>` : ''}${p.ask ? `<button class="btn" type="button" data-ask="${p.slug}">Request to see it</button>` : ""}${p.link ? `<a class="btn" href="${esc(p.link.href)}">${esc(p.link.label)}</a>` : ''}${p.more ? `<a class="quiet" href="#${p.more.slug}">${esc(p.more.label)}</a>` : ''}<a class="quiet" href="#${after.slug}">Next project</a></div></div>`;
    spinTo(p);
    if (!box.open) { from = document.activeElement; box.showModal(); document.body.classList.add('locked'); }
    box.scrollTop = 0; $('d-title').focus({ preventScroll: true });
  };
  const route = () => {
    const p = by[location.hash.slice(1)];
    if (p) return open(p);
    if (box.open) { next = location.hash.slice(1); box.close(); }
  };
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-x]')) box.close(); });
  box.addEventListener('close', () => {
    box.querySelector('video')?.pause();
    document.body.classList.remove('locked');
    const to = next && $(next); next = '';
    if (to) return to.scrollIntoView();
    if (by[location.hash.slice(1)]) location.hash = 'portfolio'; // no element has this id, so the page stays where it was
    from?.focus({ preventScroll: true });
  });
  // Opening the same project twice leaves the hash unchanged, so handle the click too
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'), p = a && by[a.hash.slice(1)]; if (p && location.hash === a.hash) { e.preventDefault(); open(p); } });
  addEventListener('hashchange', route); route();

  // Private projects: a visitor asks, Yasmine answers by email
  const ask = $('ask'), form = $('askform'), say = form.querySelector('.say'), send = form.querySelector('.btn'); let want = null, askedFrom = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ask]'); if (!b) return;
    want = by[b.dataset.ask]; askedFrom = b; form.classList.remove('sent'); say.textContent = ''; send.disabled = false; send.textContent = 'Send request';
    $('a-title').innerHTML = `Request to see ${name(want).replace('\u00a0· ', ', ')}`; ask.showModal(); document.body.classList.add('locked'); form.elements.name.focus();
  });
  ask.addEventListener('click', e => { if (e.target === ask || e.target.closest('[data-x]')) ask.close(); });
  ask.addEventListener('close', () => { if (!box.open) document.body.classList.remove('locked'); askedFrom?.focus({ preventScroll: true }); });
  form.addEventListener('submit', async e => {
    e.preventDefault(); const f = form.elements, who = f.name.value.trim(), mail = f.email.value.trim();
    if (!who) { say.textContent = 'Please enter your name.'; return f.name.focus(); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { say.textContent = 'Please check your email address.'; return f.email.focus(); }
    send.disabled = true; send.textContent = 'Sending…'; say.textContent = '';
    const data = new FormData(form); data.append('project', want.title);
    let ok = false; try { const r = await fetch('request.php', { method: 'POST', body: data }); ok = r.ok && (await r.json()).ok === true; } catch { }
    send.disabled = false; send.textContent = 'Send request';
    if (ok) { form.classList.add('sent'); f.note.value = ''; say.textContent = `Thank you, ${who}. Your request is on its way to Yasmine. If she can share it, she’ll write to you at ${mail}.`; return; }
    const text = `Project: ${want.title}\nName: ${who}\nEmail: ${mail}\n\n${f.note.value.trim()}`;
    say.innerHTML = `That didn’t go through. <a href="mailto:contact@YasmineHass.com?subject=${encodeURIComponent('Request to see ' + want.title)}&body=${encodeURIComponent(text)}">Send it by email instead</a>`;
  });

  // Hire me: the same idea, for new work
  const hire = $('hire'), hf = $('hireform'), hs = hf.querySelector('.say'), hb = hf.querySelector('.btn'); let hiredFrom = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-hire]'); if (!b) return;
    e.preventDefault(); hiredFrom = b; hf.classList.remove('sent'); hs.textContent = ''; hire.showModal(); document.body.classList.add('locked'); hf.elements.name.focus();
  });
  hire.addEventListener('click', e => { if (e.target === hire || e.target.closest('[data-x]')) hire.close(); });
  hire.addEventListener('close', () => { document.body.classList.remove('locked'); hiredFrom?.focus({ preventScroll: true }); });
  hf.addEventListener('input', () => { if (!hf.classList.contains('sent')) hs.textContent = ''; });
  hf.addEventListener('submit', async e => {
    e.preventDefault(); const f = hf.elements, who = f.name.value.trim(), mail = f.email.value.trim(), idea = f.note.value.trim();
    if (!who) { hs.textContent = 'Please enter your name.'; return f.name.focus(); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { hs.textContent = 'Please check your email address.'; return f.email.focus(); }
    if (!idea) { hs.textContent = 'Please tell me a little about your idea.'; return f.note.focus(); }
    const make = [...hf.querySelectorAll('[name=make]:checked')].map(c => c.value).join(', ') || 'Not chosen';
    hb.disabled = true; hb.textContent = 'Sending…'; hs.textContent = '';
    const data = new FormData(); for (const [k, v] of Object.entries({ kind: 'hire', name: who, email: mail, project: make, note: idea, website: f.website.value })) data.append(k, v);
    let ok = false; try { const r = await fetch('request.php', { method: 'POST', body: data }); ok = r.ok && (await r.json()).ok === true; } catch { }
    hb.disabled = false; hb.textContent = 'Send';
    if (ok) { hf.classList.add('sent'); hf.reset(); hs.textContent = `Thank you, ${who}. Your idea is on its way to Yasmine. She’ll write to you at ${mail}.`; return; }
    hs.innerHTML = `That didn’t go through. <a href="mailto:contact@YasmineHass.com?subject=${encodeURIComponent('Project inquiry from ' + who)}&body=${encodeURIComponent(`${idea}\n\nMaking: ${make}\nName: ${who}\nEmail: ${mail}`)}">Send it by email instead</a>`;
  });

  const copy = $('copy');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('contact@YasmineHass.com'); copy.textContent = 'Copied'; }
    catch { copy.textContent = 'Press and hold the address to copy'; }
  });
}
