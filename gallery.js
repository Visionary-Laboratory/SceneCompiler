(() => {
  const cases = window.SceneCompilerCases || [];
  const byId = new Map(cases.map(item => [item.id, item]));

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(className, text, handler) {
    const node = element('button', className, text);
    node.type = 'button';
    node.addEventListener('click', handler);
    return node;
  }

  function setPressed(target, buttons) {
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === target));
  }

  const clips = [
    {id:5728, slug:'orientation', name:'Relative direction', times:'1 s, 82 s, and 96 s', poster:3},
    {id:899, slug:'counting', name:'Tables and chairs', times:'53 s, 83 s, and 98 s', poster:0},
    {id:2993, slug:'distance', name:'Distance across a room', times:'38.5 s, 89 s, and 128 s', poster:0},
    {id:938, slug:'classroom', name:'Dense seating', times:'52.5 s, 104.5 s, and 137 s', poster:0},
  ];
  const clipIndex = document.getElementById('clip-index');
  const video = document.getElementById('video-player');
  const companion = document.getElementById('clip-view');
  const clipButtons = [];
  for (const clip of clips) {
    const item = byId.get(clip.id);
    if (!item) continue;
    const preview = item.frames[clip.poster];
    const pick = button('clip-button', '', () => {
      if (pick.getAttribute('aria-pressed') === 'true') return;
      video.pause();
      video.poster = preview.src;
      video.src = 'assets/clips/' + clip.slug + '.mp4';
      video.setAttribute('aria-label', 'Original video excerpts for ' + clip.name.toLowerCase());
      video.load();
      document.getElementById('clip-description').textContent = 'ReVSI #' + item.id + ' · excerpts around ' + clip.times;
      const first = item.views[0];
      companion.src = first.src;
      companion.alt = 'Archived reconstruction for ReVSI case ' + item.id;
      document.getElementById('clip-view-label').textContent = viewLabel(first.id);
      setPressed(pick, clipButtons);
    });
    const image = element('img');
    image.src = preview.src;
    image.alt = '';
    image.loading = 'lazy';
    pick.append(image, element('span', '', clip.name));
    clipButtons.push(pick);
    clipIndex.append(pick);
  }
  if (clipButtons.length) {
    setPressed(clipButtons[0], clipButtons);
    clipIndex.hidden = false;
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return mins ? mins + ':' + String(rest.toFixed(rest % 1 ? 1 : 0)).padStart(rest % 1 ? 4 : 2, '0') : seconds + ' s';
  }

  function viewLabel(id) {
    if (id === 'top') return 'Overhead';
    return id.replace(/^(\w+)-(\d+)$/, (_, angle, degrees) => angle.charAt(0).toUpperCase() + angle.slice(1) + ' ' + Number(degrees) + '°');
  }

  function mediaPanel(title, items, describe, accessibleName) {
    const panel = element('figure', 'evidence-card');
    panel.append(element('h4', 'evidence-title', title));
    const picture = element('a', 'evidence-picture');
    picture.target = '_blank';
    picture.rel = 'noopener';
    const image = element('img');
    image.draggable = false;
    picture.append(image);
    const caption = element('figcaption', 'evidence-caption');
    const strip = element('div', 'evidence-strip');
    strip.setAttribute('role', 'group');
    strip.setAttribute('aria-label', accessibleName);
    const cuts = items.map((item, index) => {
      const meta = describe(item);
      const option = button('evidence-pick', '', () => show(index));
      const tiny = element('img');
      tiny.src = item.src;
      tiny.alt = '';
      tiny.loading = 'lazy';
      option.append(tiny, element('span', '', meta.short));
      option.setAttribute('aria-label', meta.long);
      strip.append(option);
      return option;
    });
    function show(index) {
      const item = items[index];
      const meta = describe(item);
      picture.href = item.src;
      picture.setAttribute('aria-label', meta.long + ' (full size)');
      image.src = item.src;
      image.alt = meta.long;
      caption.textContent = meta.long;
      setPressed(cuts[index], cuts);
      const selected = cuts[index];
      const delta = selected.getBoundingClientRect().right - strip.getBoundingClientRect().right;
      if (delta > 0) strip.scrollLeft += delta + 6;
      else if (selected.getBoundingClientRect().left < strip.getBoundingClientRect().left) strip.scrollLeft = selected.offsetLeft - cuts[0].offsetLeft;
    }
    show(0);
    panel.append(picture, caption, strip);
    return {panel, show};
  }

  const detail = document.getElementById('case-detail');
  const list = document.getElementById('case-list');
  const filter = document.getElementById('case-filter');
  const modal = document.querySelector('#case-modal');
  const dots = document.querySelector('#dots');
  const previous = document.querySelector('#previous-case');
  const next = document.querySelector('#next-case');
  const position = document.querySelector('#case-position');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelector('#close-case').onclick = () => modal.close();
  modal.onclick = e => { if (e.target === modal) modal.close(); };

  function showCase(item) {
    modal.showModal();
    modal.scrollTop = 0;
    const badge = element('p', 'case-tag', 'ReVSI #' + item.id + ' · ' + item.category);
    const heading = element('h3', 'case-title', item.title);
    const question = element('p', 'case-question', item.question);
    const options = element('p', 'case-options', item.options.join('  ·  '));
    options.hidden = !item.options.length;
    const observations = mediaPanel('Source observations', item.frames, frame => {
      const t = formatTime(frame.time);
      return {short:t, long:'Original frame at ' + frame.time + ' s' + (frame.objects.length ? ' · ' + frame.objects.join(', ') : '')};
    }, 'Source frame thumbnails');
    const reconstruction = mediaPanel('Rendered views', item.views, view => ({
      short:viewLabel(view.id),
      long:viewLabel(view.id) + (view.selected ? ' · selected view' : ' · candidate view'),
    }), 'Rendered view thumbnails');
    const panels = element('div', 'evidence-grid');
    panels.append(observations.panel, reconstruction.panel);
    const answers = element('dl', 'case-answers');
    for (const [label, value, klass] of [
      ['Direct video QA · 1 FPS', item.direct, ''],
      ['SceneCompiler', item.ours, item.matches ? 'matched' : ''],
      ['Ground truth', item.truth, ''],
    ]) {
      const cell = element('div', klass);
      cell.append(element('dt', '', label), element('dd', '', value));
      answers.append(cell);
    }
    const insight = element('p', 'case-note', item.note);
    detail.replaceChildren(badge,heading,question,options,answers,panels,insight);
    if (item.steps.length) {
      const trace = element('div', 'qa-trace');
      const header = element('h4', 'evidence-title', 'Recorded QA rounds');
      const summary = element('p', 'trace-status');
      summary.setAttribute('role', 'status');
      const controls = element('div', 'trace-controls');
      controls.setAttribute('role', 'group');
      controls.setAttribute('aria-label', 'QA rounds');
      function showRound(round, index) {
        setPressed(roundButtons[index], roundButtons);
        const outcome = round.needs_more ? 'Requested another view.' : 'Answered ' + item.ours + '.';
        summary.textContent = round.view_ids.length + (round.view_ids.length === 1 ? ' view' : ' views') + ' · ' +
          round.view_ids.map(viewLabel).join(', ') + '. ' + outcome;
        const image = item.views.findIndex(view => view.id === round.view_ids.at(-1));
        if (image >= 0) reconstruction.show(image);
      }
      const roundButtons = item.steps.map((round, index) => button('trace-button', String(round.step), () => showRound(round, index)));
      controls.append(...roundButtons);
      trace.append(header, controls, summary);
      detail.append(trace);
      showRound(item.steps[0], 0);
    } else {
      detail.append(element('p', 'trace-unavailable', 'Archived views. Per-round QA order was not recorded.'));
    }
  }

  let page = 0;
  function pitch() {
    return list.children.length > 1 ? list.children[1].offsetLeft - list.children[0].offsetLeft : list.clientWidth;
  }
  function go(index) {
    list.scrollTo({left:index * pitch(), behavior:reduced.matches ? 'instant' : 'smooth'});
  }
  function sync() {
    const stride = pitch();
    if (!stride) return;
    const last = Math.round((list.scrollWidth - list.clientWidth) / stride);
    page = Math.max(0,Math.min(last,Math.round(list.scrollLeft / stride)));
    previous.disabled = page === 0;
    next.disabled = page === last;
    const count = list.children.length;
    const visible = Math.min(count,Math.max(1,Math.round(list.clientWidth / stride)));
    const label = (page+1) + (visible > 1 ? '–' + (page+visible) : '') + ' / ' + count;
    if (position.textContent !== label) position.textContent = label;
    if (dots.children.length !== last+1) {
      dots.replaceChildren();
      for (let i=0;i<=last;i++) {
        const dot = button('', '', () => go(i));
        dot.setAttribute('aria-label', 'Show case ' + (i+1));
        dots.append(dot);
      }
    }
    setPressed(dots.children[page], dots.children);
  }
  previous.onclick = () => go(page-1);
  next.onclick = () => go(page+1);
  list.addEventListener('scroll', sync, {passive:true});
  new ResizeObserver(sync).observe(list);

  function showList() {
    const available = cases.filter(item => filter.value === 'all' || item.category === filter.value);
    list.replaceChildren(...available.map(item => {
      const card = button('qa-card', '', () => showCase(item));
      const photo = element('img');
      photo.alt = '';
      photo.loading = 'lazy';
      photo.src = item.frames[item.id === 5728 ? 3 : 0].src;
      const title = element('span','qa-label',item.category);
      const question = element('span','qa-question',item.question);
      card.append(photo, title, question);
      for (const [name, value] of [['Direct video (1 FPS)', item.direct], ['SceneCompiler', item.ours], ['Ground truth', item.truth]]) {
        const line = element('span','qa-row',name);
        line.append(element('b','',value));
        card.append(line);
      }
      card.append(element('span','qa-open','View evidence'));
      return card;
    }));
    list.scrollLeft = 0;
    sync();
  }

  if (cases.length) {
    for (const name of ['All question types', ...new Set(cases.map(item => item.category))]) {
      const option = element('option', '', name);
      option.value = name === 'All question types' ? 'all' : name;
      filter.append(option);
    }
    filter.addEventListener('change', showList);

    showList();
  }

  const rooms = document.querySelector('#rooms');
  const spin = document.querySelector('#spin');
  const still = document.querySelector('#still');
  const viewers = [];
  let spinning = !reduced.matches;
  let current;
  function selectRoom(card, item) {
    if (card === current) return;
    current = card;
    for (const tile of rooms.children) {
      tile.querySelector('button').setAttribute('aria-pressed', String(tile === card));
    }
    document.querySelector('.question').replaceChildren(element('span', '', 'ReVSI #' + item.id), item.question);
    const answers = document.querySelector('.answers');
    answers.replaceChildren();
    for (const [label, value] of [['Direct video (1 FPS)', item.direct], ['SceneCompiler', item.ours], ['Ground truth', item.truth]]) {
      const line = element('span','',label + ' ');
      line.append(element('b','',value));
      answers.append(line);
    }
    document.querySelector('.strip').replaceChildren(...item.frames.map((frame,i) => {
      const img = element('img');
      img.alt = 'Source frame at ' + formatTime(frame.time);
      img.src = frame.src;
      img.loading = 'lazy';
      const pick = button('', '', () => {
        still.querySelector('img').src = frame.src;
        still.querySelector('img').alt = img.alt;
        still.showModal();
      });
      pick.append(img);
      return pick;
    }));
  }
  function rotateAll(on) {
    spinning = on;
    for (const view of viewers) view.autoRotate = on;
    spin.textContent = on ? 'Pause all' : 'Rotate all';
  }
  spin.onclick = () => rotateAll(!spinning);
  for (const preset of document.querySelectorAll('[data-orbit]')) {
    preset.onclick = () => {
      rotateAll(false);
      for (const view of viewers) {
        view.resetTurntableRotation?.(0);
        view.cameraOrbit = preset.dataset.orbit;
      }
    };
  }
  for (const [id,name] of [[899,'Tables and chairs'],[2993,'Room distance'],[938,'Classroom seating'],[5728,'Relative direction']]) {
    const item = byId.get(id);
    const tile = element('div','room');
    const stage = element('div','model-stage');
    const preview = element('img');
    preview.src = item.views[0].src;
    preview.alt = name;
    const view = element('model-viewer','model-loading');
    view.setAttribute('alt',name);
    view.setAttribute('camera-controls','');
    view.setAttribute('touch-action','pan-y');
    view.setAttribute('camera-orbit','30deg 36deg auto');
    view.setAttribute('interaction-prompt','none');
    view.setAttribute('auto-rotate-delay','0');
    view.setAttribute('rotation-per-second','8deg');
    view.setAttribute('exposure','0.82');
    const pick = button('pick-room',name,()=>selectRoom(tile,item));
    stage.append(preview,view);
    tile.append(stage,pick);
    rooms.append(tile);
    viewers.push(view);
    if (!current) selectRoom(tile,item);
    stage.onpointerdown = () => {
      selectRoom(tile,item);
      view.autoRotate = false;
      if (!viewers.some(v=>v.autoRotate)) rotateAll(false);
    };
    view.addEventListener('load', () => {
      preview.hidden = true;
      view.classList.remove('model-loading');
      spin.hidden = false;
      const colors = {white:[.44,.41,.62,1], chair:[.03,.86,.68,1], table:[1,.32,.09,1]};
      colors.label_0 = colors.table;
      colors.label_1 = colors.chair;
      colors[id === 938 ? 'label_2' : 'label_3'] = colors.white;
      for (const m of view.model.materials) {
        if (colors[m.name]) m.pbrMetallicRoughness.setBaseColorFactor(colors[m.name]);
      }
      view.autoRotate = spinning;
    }, {once:true});
    view.dataset.id = id;
  }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const script = element('script');
    script.src = 'assets/vendor/model-viewer.min.js';
    script.onload = () => {
      for (const view of viewers) {
        const base = 'assets/cases/' + view.dataset.id + '/scene';
        if (location.protocol === 'file:') {
          const data = element('script');
          data.src = base + '-data.js';
          data.onload = () => view.src = view.dataset.id === '899' ? window.SceneCompilerCountingModel : window['room' + view.dataset.id];
          document.head.append(data);
        } else view.src = base + '.glb';
      }
    };
    document.head.append(script);
  }, {rootMargin:'400px'});
  observer.observe(rooms);
})();
