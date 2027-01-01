{
  const $ = id => document.getElementById(id);
  const all = window.PROJECTS, by = Object.fromEntries(all.map(p => [p.slug, p]));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const name = p => esc(p.title).replace(' · ', '\u00a0· ').replace('×', '<span class="x">×</span>'); // a line never starts with the dot

  // All work
  $('list').innerHTML = all.map(p => `<a class="row" href="#${p.slug}" data-cat="${esc(p.category)}"><h3>${name(p)}</h3><p>${esc(p.summary)}</p><span>${esc(p.category)}</span></a>`).join('');
  const cats = ['All', 'Websites', 'Apps', 'AI agents', 'Interactive', 'Education', 'Studio tools', 'Creative projects'];
  $('filters').innerHTML = cats.map(c => `<button type="button" data-c="${c}">${c}</button>`).join('');
  const filter = c => {
    let n = 0;
    for (const r of $('list').children) { r.hidden = c !== 'All' && r.dataset.cat !== c; n += !r.hidden; }
    for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.c === c);
    $('count').textContent = `${n} ${n === 1 ? 'project' : 'projects'}`;
  };
  $('filters').addEventListener('click', e => e.target.dataset.c && filter(e.target.dataset.c));
  filter('All');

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
      <div class="acts">${p.chat ? `<button class="btn" type="button" data-abby>${esc(p.chat)}</button>` : ''}${p.link ? `<a class="btn" href="${esc(p.link.href)}">${esc(p.link.label)}</a>` : ''}${p.more ? `<a class="btn" href="#${p.more.slug}">${esc(p.more.label)}</a>` : ''}<a class="quiet" href="#${after.slug}">Next project</a></div></div>`;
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

  const copy = $('copy');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('contact@YasmineHass.com'); copy.textContent = 'Copied'; }
    catch { copy.textContent = 'Press and hold the address to copy'; }
  });
}
