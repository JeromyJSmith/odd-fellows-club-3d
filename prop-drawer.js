// Width preference belongs to this browser, never to a saved venue layout.
export function setupPropDrawer(drawer) {
  const grip = drawer.querySelector('#prop-grip');
  const fit = drawer.querySelector('#prop-fit');
  const body = drawer.querySelector('.dbody');
  const pane = drawer.querySelector('#rtab-pane-props');
  const host = drawer.querySelector('#prop-cards');
  const pager = drawer.querySelector('#prop-pages');
  const prev = pager.querySelector('button:first-child');
  const next = pager.querySelector('button:last-child');
  const key = 'lodge-props-width-v1';
  let width = 0, index = 0, perPage = 1;
  try { width = Number(localStorage.getItem(key)) || 0; } catch {}
  const clamp = w => Math.round(Math.max(300, Math.min(w, innerWidth - 270)));
  function layout() {
    const props = pane.classList.contains('on');
    const cards = host.querySelectorAll('.prop-card');
    const maxRows = Math.max(1, Math.floor((innerHeight - 215) / 82));
    const fitCols = Math.max(5, Math.ceil(Math.max(cards.length,36) / maxRows));
    const w = clamp(width || (props ? Math.min(900, 25 + 104 * fitCols) : 332));
    drawer.style.setProperty('--panel-width', w + 'px');
    document.body.style.setProperty('--drawer-width', w + 'px');
    grip.setAttribute('aria-valuemax',clamp(innerWidth));
    grip.setAttribute('aria-valuenow',w);
    fit.hidden = !props;
    fit.textContent = width ? 'Fit all' : 'Compact';
    if (!props || !host.clientWidth) return;
    // Measure after wrapping filters. Paging keeps every drag handle fully visible.
    const available = body.getBoundingClientRect().bottom - host.getBoundingClientRect().top - body.scrollTop - 14;
    const cols = Math.max(1, Math.floor((host.clientWidth + 5) / 99));
    const rows = Math.max(1, Math.floor((available + 5) / 80));
    perPage = cols * rows;
    index = Math.floor(Math.min(index, Math.max(0,cards.length-1)) / perPage) * perPage;
    pager.hidden = cards.length <= perPage;
    prev.disabled = !index;
    next.disabled = index + perPage >= cards.length;
    pager.querySelector('output').textContent = (1 + index/perPage) + ' / ' + Math.ceil(cards.length/perPage);
    cards.forEach((card,i)=>card.hidden = i < index || i >= index + perPage);
    const used = Math.max(1,Math.min(rows,Math.ceil(cards.length / cols)));
    host.style.setProperty('--cols',cols);
    host.style.setProperty('--row', Math.max(64,Math.min(132, Math.floor((available+5) / used) - 5)) + 'px');
  }
  function save(w) {
    width = w ? clamp(w) : 0;
    try { localStorage.setItem(key,String(width)); } catch {}
    layout();
  }
  prev.onclick = () => { index -= perPage; layout(); };
  next.onclick = () => { index += perPage; layout(); };
  fit.onclick = () => save(width ? 0 : 332);
  grip.ondblclick = () => save(0);
  let start;
  grip.onpointerdown = e => {
    if(e.button !== 0) return;
    e.preventDefault();
    grip.setPointerCapture(e.pointerId);
    start = e.clientX + drawer.offsetWidth;
  };
  grip.onpointermove = e => {
    if (!grip.hasPointerCapture(e.pointerId)) return;
    width = clamp(start - e.clientX);
    layout();
  };
  grip.onlostpointercapture = () => save(width);
  grip.onkeydown = e => {
    const target = {ArrowLeft:drawer.offsetWidth+36,ArrowRight:drawer.offsetWidth-36,Home:300,End:innerWidth,Enter:0}[e.key];
    if (target !== undefined) { e.preventDefault(); save(target); }
  };
  const observer = new ResizeObserver(layout);
  for (const el of [body,pane.querySelector('.prop-cats')]) observer.observe(el);
  new MutationObserver(layout).observe(pane,{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',layout);
  layout();
  return () => { index = 0; body.scrollTop = 0; layout(); };
}

// A separate window has its own viewport and cannot share pointer capture.
// Let the browser carry the card identifier across windows via native drag.
export function connectDetachedProps(panel) {
  const source = window.opener?.document.querySelector('#drawer-right');
  if (!source) return;
  const reset = setupPropDrawer(panel);
  const get = sel => panel.querySelector(sel);
  const original = sel => source.querySelector(sel);
  const sync = () => {
    const host = get('#prop-cards');
    host.replaceChildren(...[...original('#prop-cards').childNodes].map(n=>n.cloneNode(true)));
    for (const card of host.querySelectorAll('.prop-card')) {
      card.draggable = true;
      card.title = 'Drag to the designer window to place';
      card.ondragstart = e => {
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('application/x-lodge-prop',card.dataset.propSku || card.dataset.uploadId);
      };
      const del = card.querySelector('.pdel');
      if (del) del.onclick = () => original('[data-upload-id="'+CSS.escape(card.dataset.uploadId)+'"] .pdel')?.click();
    }
    reset();
  };
  const watch = new MutationObserver(sync);
  watch.observe(original('#prop-cards'),{childList:true});
  window.addEventListener('pagehide',()=>watch.disconnect(),{once:true});
  get('#prop-search').value = original('#prop-search').value;
  get('#prop-search').oninput = e => {
    original('#prop-search').value = e.target.value;
    original('#prop-search').dispatchEvent(new Event('input'));
  };
  for (const b of panel.querySelectorAll('[data-pcat]')) {
    const sel = '[data-pcat="'+b.dataset.pcat+'"]';
    b.classList.toggle('on',original(sel).classList.contains('on'));
    b.onclick = () => {
      original(sel).click();
      panel.querySelectorAll('[data-pcat]').forEach(el=>el.classList.toggle('on',el===b));
    };
  }
  get('#prop-upload-btn').onclick = () => get('#prop-upload-input').click();
  get('#prop-upload-input').onchange = e => {
    original('#prop-upload-input').files=e.target.files;
    original('#prop-upload-input').dispatchEvent(new Event('change'));
    e.target.value='';
  };
  for (const b of panel.querySelectorAll('[data-rtab]')) b.onclick = () => {
    panel.querySelectorAll('[data-rtab]').forEach(el=>el.classList.toggle('on',el===b));
    panel.querySelectorAll('.rtab-pane').forEach(el=>el.classList.toggle('on',el.id==='rtab-pane-'+b.dataset.rtab));
  };
  sync();
}
