import {
  CLASSES,
  DEFAULT_CONFIG,
  PRESETS,
  buildProject,
  busLeafPolygon,
  computeLayout,
  createUuids,
  fileBytes,
  fileText,
  makeZip,
  trainDoorLeaves,
} from './studio.js';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const STYLE_LABELS = {
  folding: 'Складные (folding)',
  swinging: 'Планетарные (swinging)',
  sliding: 'Сдвижные (sliding)',
  plug: 'Прислонно-сдвижные (plug)',
};
const SIDE_LABELS = { right: 'Правый', left: 'Левый', both: 'Оба (рельсовый)' };

const state = {
  config: { ...DEFAULT_CONFIG },
  uuids: createUuids(),
  project: null,
  selectedPath: null,
  previewUrl: null,
  guideStep: 0,
  guideOpen: false,
  anim: {
    mode: 'auto',
    phase: 'open',
    progress: 0,
    wait: 0,
    last: 0,
  },
  lastRefresh: 0,
  refreshQueued: false,
};

const GUIDE_STEPS = [
  {
    tab: 'builder',
    target: null,
    title: 'Соберём готовый пак за 5 шагов',
    html: `<p>Студия сама напишет <code>scripts/main.js</code>, сущности, модель-заготовку, текстуру, иконку и манифесты. Вам остаётся выбрать класс транспорта, размеры, коллизию и двери.</p>
      <p>В конце скачаете готовый <code>.mcaddon</code> и сразу поставите его в Minecraft.</p>
      <div class="guide-tip">Всё работает офлайн на телефоне и компьютере. В верхней панели кнопка «Гайд» всегда откроет эту инструкцию снова.</div>`,
  },
  {
    tab: 'builder',
    target: '#cardVehicle',
    title: '1. Класс, имя и ID',
    html: `<p>Нажмите пресет <b>Автобус / Троллейбус / Трамвай / Поезд</b> или выберите класс вручную — подставятся разумные габариты и физика.</p>
      <ul>
        <li><b>Имя транспорта</b> — то, что вы увидите в меню выпуска.</li>
        <li><b>ID</b> — уникальный <code>namespace:name</code> строчными латинскими буквами, например <code>mypack:mybus</code>.</li>
        <li>Цвета кузова и дверей сразу попадут в текстуру и иконку пака.</li>
      </ul>`,
  },
  {
    tab: 'builder',
    target: '#cardCollision',
    title: '2. Габариты и коллизия',
    html: `<p>Введите реальную длину, ширину и высоту в блоках (1 блок = 1 метр).</p>
      <p>Ниже — <b>хитбокс Minecraft</b>: <code>collision_box</code> задаёт ширину и высоту, а его след всегда квадратный. Кнопка <b>«= габаритам»</b> подставит ширину и высоту модели.</p>
      <div class="guide-tip">Красный пунктир в превью — это хитбокс. Длина для физики RailFlow берётся из габаритов отдельно.</div>`,
  },
  {
    tab: 'preview',
    target: '#cardPreview',
    title: '3. Двери и превью',
    html: `<p>В разделе «Двери» выберите количество, стиль (<code>folding</code>, <code>swinging</code>, <code>sliding</code>, <code>plug</code>) и борт. Превью справа повторяет формулы общей анимации RailFlow Core.</p>
      <ul>
        <li>Нажмите <b>Пауза</b>, чтобы остановить автоматическое открытие/закрытие.</li>
        <li><b>Открыть</b> / <b>Закрыть</b> или ползунок показывают любой момент анимации.</li>
        <li>Ниже — вид спереди: габарит модели и хитбокс.</li>
        <li>У троллейбуса появится блок «Штанги», у автобуса — общий звук LiAZ из Core.</li>
      </ul>`,
  },
  {
    tab: 'files',
    target: '#cardFiles',
    title: '4. Готовый пак и установка',
    html: `<p>Справа собраны все файлы: манифесты BP/RP, сущности, геометрия, текстура, иконка, <code>readme.txt</code> и готовый <code>scripts/main.js</code>. Любой файл можно посмотреть, скопировать или скачать отдельно.</p>
      <ol>
        <li>Нажмите <b>«Скачать .mcaddon»</b>.</li>
        <li>Включите в мире <b>RailFlow Core</b> и скачанный пак (и behavior, и resource).</li>
        <li>Вызовите <code>/function rf_spawn</code> и выберите транспорт или проверьте через <code>/function test_ground</code>.</li>
      </ol>
      <div class="guide-tip">Если игра не видит переустановленный пак — нажмите «Новые UUID» и скачайте архив заново. Модель-заготовку потом можно заменить своей, сохранив ID и имена костей.</div>`,
  },
];

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2300);
}

function isBinaryCheckbox(el) {
  return el.type === 'checkbox';
}

function setInputValue(field, value) {
  for (const el of $$(`[data-field="${field}"]`)) {
    if (isBinaryCheckbox(el)) el.checked = Boolean(value);
    else el.value = value ?? '';
  }
}

function applyConfigToInputs() {
  const seen = new Set();
  for (const el of $$('[data-field]')) {
    const key = el.dataset.field;
    if (!seen.has(key)) {
      setInputValue(key, state.config[key]);
      seen.add(key);
    }
  }
}

function syncClassUI() {
  const cls = CLASSES[state.config.vehicleClass] ? state.config.vehicleClass : 'bus';
  const meta = CLASSES[cls];
  const styleSel = $('[data-field="doorStyle"]');
  const sideSel = $('[data-field="doorSide"]');
  const style = meta.doorStyles.includes(state.config.doorStyle)
    ? state.config.doorStyle
    : meta.doorStyles[0];
  state.config.doorStyle = style;
  styleSel.innerHTML = meta.doorStyles
    .map((s) => `<option value="${s}">${STYLE_LABELS[s]}</option>`)
    .join('');
  styleSel.value = style;

  const side = meta.doorSides.includes(state.config.doorSide)
    ? state.config.doorSide
    : meta.doorSides[0];
  state.config.doorSide = side;
  sideSel.innerHTML = meta.doorSides
    .map((s) => `<option value="${s}">${SIDE_LABELS[s]}</option>`)
    .join('');
  sideSel.value = side;

  const countEl = $('[data-field="doorCount"]');
  countEl.max = String(meta.road ? 6 : 4);
  if (!meta.road && state.config.soundsMode === 'liaz_core') state.config.soundsMode = 'none';
  if (meta.trolley || !meta.road) state.config.soundsMode = 'none';

  for (const el of $$('[data-classes]')) {
    const classes = el.dataset.classes.split(/\s+/);
    const visible = classes.includes(cls);
    el.hidden = !visible;
  }

  const color = /^#[0-9a-f]{6}$/i.test(state.config.accentColor)
    ? state.config.accentColor
    : '#f2c14e';
  $('#legendDoor').style.background = color;
  $('#coreBadge').textContent = `Core ${state.config.coreLabel || `${state.config.coreMajor}.${state.config.coreMinor}.${state.config.corePatch}`}`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} Б`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} МБ`;
}

function renderStatus(project) {
  const box = $('#statusBox');
  box.innerHTML = '';
  const items = [];
  for (const error of project.errors) items.push({ kind: 'error', text: error });
  for (const warning of project.warnings) items.push({ kind: 'warn', text: warning });
  if (items.length === 0) {
    items.push({ kind: 'ok', text: 'Проверки пройдены: пак можно скачивать и импортировать в Minecraft.' });
  }
  for (const item of items) {
    const div = document.createElement('div');
    div.className = `status-item ${item.kind}`;
    div.textContent = item.text;
    box.appendChild(div);
  }
  const blocked = project.errors.length > 0;
  for (const id of ['#downloadZip', '#downloadZipTop']) {
    const btn = $(id);
    btn.disabled = blocked;
    btn.title = blocked ? 'Сначала исправьте ошибки в параметрах' : '';
  }
  $('#zipName').textContent = blocked
    ? 'Скачивание недоступно, пока есть ошибки.'
    : `Архив: ${project.zipName} (BP + RP внутри, формат .mcaddon)`;
  $('#fileCount').textContent = `${project.files.length} файлов`;
}

function renderFileList(project) {
  const list = $('#fileList');
  list.innerHTML = '';
  if (!state.selectedPath || !project.files.some((f) => f.path === state.selectedPath)) {
    const preferred = project.files.find((f) => f.rel === 'scripts/main.js') ?? project.files[0];
    state.selectedPath = preferred ? preferred.path : null;
  }
  for (const file of project.files) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `file-tab${file.kind === 'binary' ? ' binary' : ''}${file.path === state.selectedPath ? ' active' : ''}`;
    btn.textContent = `${file.pack.toUpperCase()} · ${file.rel}`;
    btn.title = file.path;
    btn.addEventListener('click', () => {
      state.selectedPath = file.path;
      renderFileList(project);
      renderSelectedFile(project);
    });
    list.appendChild(btn);
  }
}

function renderSelectedFile(project) {
  const file = project.files.find((f) => f.path === state.selectedPath);
  const pre = $('#filePreview');
  const img = $('#binaryPreview');
  const copy = $('#copyFile');
  if (state.previewUrl) {
    URL.revokeObjectURL(state.previewUrl);
    state.previewUrl = null;
  }
  if (!file) {
    $('#selectedPath').textContent = '—';
    pre.textContent = '—';
    img.hidden = true;
    copy.disabled = true;
    return;
  }
  $('#selectedPath').textContent = file.path;
  if (file.kind === 'binary') {
    const bytes = fileBytes(file);
    const blob = new Blob([bytes], { type: 'image/png' });
    state.previewUrl = URL.createObjectURL(blob);
    img.src = state.previewUrl;
    img.hidden = false;
    pre.textContent = `PNG-изображение, ${bytes.length} байт (${formatBytes(bytes.length)}).\nСкачайте файл или посмотрите превью выше.`;
    copy.disabled = true;
  } else {
    img.hidden = true;
    img.removeAttribute('src');
    pre.textContent = fileText(file);
    copy.disabled = false;
  }
}

function renderStats(project) {
  const cfg = project.config;
  const meta = CLASSES[cfg.vehicleClass];
  const items = [
    ['класс', meta.label],
    ['габарит', `${cfg.length} × ${cfg.width} × ${cfg.height} бл.`],
    ['хитбокс', `${cfg.collisionWidth} × ${cfg.collisionHeight} бл.`],
    ['двери', `${cfg.doorCount} · ${cfg.doorStyle}`],
    ['тики', `${cfg.openTicks} / ${cfg.closeTicks}`],
    ['скорость', `${cfg.maxSpeedKmh} км/ч`],
    [cfg.standIn ? 'проезд' : 'места', cfg.standIn ? 'стоя (walk-in)' : 'сидя (rideable)'],
    ['ID', cfg.id],
  ];
  if (meta.trolley) items.push(['штанги', `reach ${cfg.trolleyReach} · КС ${cfg.wireHeight}`]);
  if (!meta.road) items.push(['состав', `${cfg.cars} ваг.`]);
  $('#stats').innerHTML = items
    .map(([k, v]) => `<span>${k}: <b>${escapeHtml(String(v))}</b></span>`)
    .join('');
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function refresh() {
  syncClassUI();
  const project = buildProject(state.config, state.uuids);
  state.project = project;
  renderStatus(project);
  renderStats(project);
  renderFileList(project);
  renderSelectedFile(project);
  drawPreview(project, state.anim.progress);
  const ticks = $('#animTicks');
  ticks.textContent = `открытие ${project.config.openTicks} тик · закрытие ${project.config.closeTicks} тик`;
}

function scheduleRefresh() {
  if (state.refreshQueued) return;
  state.refreshQueued = true;
  requestAnimationFrame(() => {
    state.refreshQueued = false;
    refresh();
  });
}

// ---------------------------------------------------------------------------
// Canvas previews
// ---------------------------------------------------------------------------

function setupCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, '#0c151e');
  gradient.addColorStop(1, '#0a1118');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(88, 214, 194, 0.055)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }
  return ctx;
}

function drawPreview(project, progress) {
  if (!project) return;
  const cfg = project.config;
  const layout = computeLayout(cfg);
  drawTop(cfg, layout, progress);
  drawFront(cfg, layout);
  $('#animReadout').textContent = `${Math.round(progress * 100)}%`;
}

function fillRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawTop(cfg, layout, open) {
  const canvas = $('#topCanvas');
  const ctx = setupCanvas(canvas);
  const W = canvas.width;
  const H = canvas.height;
  const meta = layout.meta;
  const bodyColor = cfg.bodyColor;
  const accent = cfg.accentColor;

  const halfX = Math.max(
    cfg.width / 2 + 0.45,
    meta.trolley ? cfg.wireSpacing / 2 + 0.5 : 0,
  );
  const minZ = -cfg.length / 2 - 0.5;
  let maxZ = cfg.length / 2 + 0.5;
  if (meta.trolley) maxZ = Math.max(maxZ, cfg.trolleyReach + 0.5);
  const centerZ = (minZ + maxZ) / 2;
  const zSpan = maxZ - minZ;
  const scale = Math.min((W - 86) / (halfX * 2), (H - 112) / zSpan);
  const cx = W / 2;
  const cy = H / 2 + 10;
  const map = (x, z) => [cx - x * scale, cy + (z - centerZ) * scale];

  ctx.save();
  ctx.fillStyle = 'rgba(232, 241, 250, 0.82)';
  ctx.font = '600 12px ui-monospace, Menlo, monospace';
  ctx.fillText('ВИД СВЕРХУ · ПЕРЕД СВЕРХУ', 16, 24);
  ctx.fillStyle = 'rgba(147, 169, 190, 0.9)';
  ctx.font = '11px ui-monospace, Menlo, monospace';
  ctx.fillText(`двери ${cfg.doorCount} · ${cfg.doorStyle} · открытие ${Math.round(open * 100)}%`, 16, 41);

  // Trolley contact wires behind the bus.
  if (meta.trolley) {
    ctx.strokeStyle = 'rgba(143, 183, 216, 0.75)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    for (const side of [-1, 1]) {
      const x = side * cfg.wireSpacing / 2;
      const a = map(x, minZ);
      const b = map(x, maxZ);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  // Body rectangle.
  const bodyCorners = [
    [-cfg.width / 2, -cfg.length / 2],
    [cfg.width / 2, -cfg.length / 2],
    [cfg.width / 2, cfg.length / 2],
    [-cfg.width / 2, cfg.length / 2],
  ].map(([x, z]) => map(x, z));
  ctx.beginPath();
  ctx.moveTo(bodyCorners[0][0], bodyCorners[0][1]);
  for (let i = 1; i < bodyCorners.length; i++) ctx.lineTo(bodyCorners[i][0], bodyCorners[i][1]);
  ctx.closePath();
  ctx.fillStyle = bodyColor;
  ctx.globalAlpha = 0.92;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#dce8f4';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Roof highlight / front marker.
  const front = map(0, -cfg.length / 2 + 0.45);
  ctx.fillStyle = 'rgba(232, 241, 250, 0.55)';
  ctx.beginPath();
  ctx.arc(front[0], front[1], 3, 0, Math.PI * 2);
  ctx.fill();
  const frontLabel = map(0, -cfg.length / 2 - 0.2);
  ctx.fillStyle = 'rgba(147, 169, 190, 0.95)';
  ctx.font = '600 10px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ПЕРЕД', frontLabel[0], Math.max(58, frontLabel[1]));

  // Wheels / bogies.
  ctx.fillStyle = '#151c24';
  ctx.strokeStyle = '#526170';
  ctx.lineWidth = 1;
  if (meta.road) {
    for (const xSign of [-1, 1]) {
      for (const zSign of [-1, 1]) {
        const x = xSign * cfg.trackWidth / 2;
        const z = zSign * cfg.wheelbase / 2;
        const p0 = map(x - 0.16, z - 0.52);
        const p1 = map(x + 0.16, z + 0.52);
        const rx = Math.min(p0[0], p1[0]);
        const ry = Math.min(p0[1], p1[1]);
        const rw = Math.abs(p1[0] - p0[0]);
        const rh = Math.abs(p1[1] - p0[1]);
        fillRoundedRect(ctx, rx, ry, Math.max(4, rw), Math.max(8, rh), 3);
        ctx.fill();
        ctx.stroke();
      }
    }
  } else {
    for (const z of [-cfg.length * 0.27, cfg.length * 0.27]) {
      const p0 = map(-cfg.width * 0.38, z - 2.2);
      const p1 = map(cfg.width * 0.38, z + 2.2);
      const rx = Math.min(p0[0], p1[0]);
      const ry = Math.min(p0[1], p1[1]);
      const rw = Math.abs(p1[0] - p0[0]);
      const rh = Math.abs(p1[1] - p0[1]);
      fillRoundedRect(ctx, rx, ry, rw, rh, 4);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Door leaves from the exact core animation formulas.
  const doorPolygons = [];
  if (meta.road) {
    for (const door of layout.roadDoors) doorPolygons.push(busLeafPolygon(cfg, door, open));
  } else {
    for (const leaf of trainDoorLeaves(cfg, layout, open)) doorPolygons.push(leaf.corners);
  }
  for (const poly of doorPolygons) {
    ctx.beginPath();
    poly.forEach(([x, z], i) => {
      const [sx, sy] = map(x, z);
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    });
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.strokeStyle = '#0c131a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Collision box (Minecraft footprint is width × width, centered on origin).
  const cw = cfg.collisionWidth;
  const colCorners = [
    [-cw / 2, -cw / 2],
    [cw / 2, -cw / 2],
    [cw / 2, cw / 2],
    [-cw / 2, cw / 2],
  ].map(([x, z]) => map(x, z));
  ctx.beginPath();
  ctx.moveTo(colCorners[0][0], colCorners[0][1]);
  for (let i = 1; i < colCorners.length; i++) ctx.lineTo(colCorners[i][0], colCorners[i][1]);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255, 93, 93, 0.12)';
  ctx.fill();
  ctx.strokeStyle = '#ff5d5d';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 5]);
  ctx.stroke();
  ctx.setLineDash([]);
  const colLabel = map(cw / 2, -cw / 2);
  ctx.fillStyle = '#ff9a9a';
  ctx.font = '600 10px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`хитбокс ${round2(cw)}×${round2(cfg.collisionHeight)}`, colLabel[0] + 52, colLabel[1] - 5);

  // Dimension legend at the bottom.
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(147, 169, 190, 0.95)';
  ctx.font = '600 11px ui-monospace, Menlo, monospace';
  ctx.fillText(`длина ${round2(cfg.length)} · ширина ${round2(cfg.width)} · высота ${round2(cfg.height)}`, 16, H - 16);

  // Poles drawn on top of roof when trolleybus (shows reach vs Mount).
  if (layout.poles) {
    const p = layout.poles;
    ctx.strokeStyle = 'rgba(232, 241, 250, 0.9)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const side of ['left', 'right']) {
      const base = p[side];
      const a = map(base.x, base.z);
      const b = map(base.x, p.zTip);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
  }
  ctx.restore();
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function drawFront(cfg, layout) {
  const canvas = $('#frontCanvas');
  const ctx = setupCanvas(canvas);
  const W = canvas.width;
  const H = canvas.height;
  const bodyColor = cfg.bodyColor;
  const modelW = cfg.width;
  const modelH = cfg.height;
  const scale = Math.min((W - 96) / Math.max(modelW, cfg.collisionWidth), (H - 86) / Math.max(modelH, cfg.collisionHeight));
  const groundY = H - 42;
  const cx = W / 2;
  const mapX = (x) => cx - x * scale;
  const mapY = (y) => groundY - y * scale;

  ctx.save();
  ctx.fillStyle = 'rgba(232, 241, 250, 0.82)';
  ctx.font = '600 12px ui-monospace, Menlo, monospace';
  ctx.fillText('ВИД СПЕРЕДИ · ГАБАРИТ И ХИТБОКС', 16, 24);

  // Ground.
  ctx.strokeStyle = 'rgba(147, 169, 190, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, groundY + 0.5);
  ctx.lineTo(W - 24, groundY + 0.5);
  ctx.stroke();

  // Model silhouette.
  const x0 = mapX(cfg.width / 2);
  const x1 = mapX(-cfg.width / 2);
  const y0 = mapY(modelH);
  const y1 = mapY(0);
  ctx.fillStyle = bodyColor;
  ctx.globalAlpha = 0.88;
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#dce8f4';
  ctx.lineWidth = 2;
  ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);

  // Window band.
  const wy0 = mapY(modelH * 0.8);
  const wy1 = mapY(modelH * 0.56);
  ctx.fillStyle = 'rgba(34, 48, 64, 0.92)';
  ctx.fillRect(mapX(modelW * 0.42), wy0, (mapX(-modelW * 0.42) - mapX(modelW * 0.42)), wy1 - wy0);
  ctx.strokeStyle = 'rgba(220, 232, 244, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(mapX(modelW * 0.42), wy0, (mapX(-modelW * 0.42) - mapX(modelW * 0.42)), wy1 - wy0);

  // Wheels.
  if (CLASSES[cfg.vehicleClass].road) {
    const wheelH = cfg.wheelRadius * 2 * scale;
    ctx.fillStyle = '#171d24';
    for (const side of [-1, 1]) {
      const wx = mapX(side * cfg.trackWidth / 2);
      const w = Math.max(6, 0.26 * scale);
      ctx.fillRect(wx - w / 2, groundY - wheelH, w, wheelH);
    }
  }
  // Headlights.
  ctx.fillStyle = '#ffe89a';
  for (const side of [-1, 1]) {
    const lx = mapX(side * modelW * 0.34);
    const ly = mapY(Math.max(0.35, modelH * 0.18));
    ctx.beginPath();
    ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Collision box.
  const c0 = mapX(cfg.collisionWidth / 2);
  const c1 = mapX(-cfg.collisionWidth / 2);
  const cy0 = mapY(cfg.collisionHeight);
  const cy1 = mapY(0);
  ctx.fillStyle = 'rgba(255, 93, 93, 0.12)';
  ctx.fillRect(c0, cy0, c1 - c0, cy1 - cy0);
  ctx.strokeStyle = '#ff5d5d';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 5]);
  ctx.strokeRect(c0, cy0, c1 - c0, cy1 - cy0);
  ctx.setLineDash([]);

  ctx.fillStyle = 'rgba(255, 154, 154, 0.95)';
  ctx.font = '600 11px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`хитбокс: ${round2(cfg.collisionWidth)} × ${round2(cfg.collisionHeight)}`, 16, H - 14);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(147, 169, 190, 0.95)';
  ctx.fillText(`модель: ${round2(cfg.width)} × ${round2(cfg.height)}`, W - 16, H - 14);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Animation loop
// ---------------------------------------------------------------------------

function animate(now) {
  if (!state.anim.last) state.anim.last = now;
  const dt = Math.min(0.06, (now - state.anim.last) / 1000);
  state.anim.last = now;
  const project = state.project;
  if (project) {
    const cfg = project.config;
    const openDur = Math.max(0.1, cfg.openTicks / 20);
    const closeDur = Math.max(0.1, cfg.closeTicks / 20);
    const anim = state.anim;
    if (anim.mode === 'auto') {
      if (anim.phase === 'open') {
        anim.progress = Math.min(1, anim.progress + dt / openDur);
        if (anim.progress >= 1) {
          anim.phase = 'holdOpen';
          anim.wait = 0.65;
        }
      } else if (anim.phase === 'holdOpen') {
        anim.wait -= dt;
        if (anim.wait <= 0) anim.phase = 'close';
      } else if (anim.phase === 'close') {
        anim.progress = Math.max(0, anim.progress - dt / closeDur);
        if (anim.progress <= 0) {
          anim.phase = 'holdClose';
          anim.wait = 0.45;
        }
      } else if (anim.phase === 'holdClose') {
        anim.wait -= dt;
        if (anim.wait <= 0) anim.phase = 'open';
      }
      $('#doorSlider').value = String(Math.round(anim.progress * 1000));
    } else if (anim.mode === 'open') {
      anim.progress = Math.min(1, anim.progress + dt / openDur);
      $('#doorSlider').value = String(Math.round(anim.progress * 1000));
      if (anim.progress >= 1) anim.mode = 'paused';
    } else if (anim.mode === 'close') {
      anim.progress = Math.max(0, anim.progress - dt / closeDur);
      $('#doorSlider').value = String(Math.round(anim.progress * 1000));
      if (anim.progress <= 0) anim.mode = 'paused';
    }
    drawPreview(project, anim.progress);
  }
  requestAnimationFrame(animate);
}

// ---------------------------------------------------------------------------
// Wiring
// ---------------------------------------------------------------------------

function applyPreset(key) {
  const preset = PRESETS[key];
  if (!preset) return;
  const preserved = {
    author: state.config.author,
    license: state.config.license,
    coreLabel: state.config.coreLabel,
    coreMajor: state.config.coreMajor,
    coreMinor: state.config.coreMinor,
    corePatch: state.config.corePatch,
    soundsMode: key === 'bus' ? state.config.soundsMode : 'none',
  };
  state.config = { ...DEFAULT_CONFIG, ...preset, ...preserved, vehicleClass: key };
  applyConfigToInputs();
  syncClassUI();
  refresh();
  toast(`Пресет «${CLASSES[key].label}» загружен`);
}

function wireEvents() {
  for (const el of $$('[data-field]')) {
    const handler = () => {
      const key = el.dataset.field;
      if (isBinaryCheckbox(el)) state.config[key] = el.checked;
      else state.config[key] = el.value;
      // The same field can appear in road and rail cards; keep both controls
      // in sync without touching the one the user is currently typing in.
      for (const other of $$(`[data-field="${key}"]`)) {
        if (other === el) continue;
        if (isBinaryCheckbox(other)) other.checked = Boolean(state.config[key]);
        else other.value = state.config[key] ?? '';
      }
      scheduleRefresh();
    };
    el.addEventListener('input', handler);
    el.addEventListener('change', handler);
  }

  for (const btn of $$('[data-preset]')) {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  }

  for (const tab of $$('[data-tab]')) {
    tab.addEventListener('click', () => setTab(tab.dataset.tab));
  }

  $('#guideBtn').addEventListener('click', () => openGuide(0));
  $('#guideClose').addEventListener('click', closeGuide);
  $('#guidePrev').addEventListener('click', () => goGuide(state.guideStep - 1));
  $('#guideNext').addEventListener('click', () => {
    if (state.guideStep >= GUIDE_STEPS.length - 1) closeGuide();
    else goGuide(state.guideStep + 1);
  });
  $('#guideModal').addEventListener('click', (event) => {
    if (event.target === $('#guideModal')) closeGuide();
  });
  window.addEventListener('keydown', (event) => {
    if (!state.guideOpen) return;
    if (event.key === 'Escape') closeGuide();
    if (event.key === 'ArrowLeft') goGuide(state.guideStep - 1);
    if (event.key === 'ArrowRight') {
      if (state.guideStep >= GUIDE_STEPS.length - 1) closeGuide();
      else goGuide(state.guideStep + 1);
    }
  });

  $('#matchCollision').addEventListener('click', () => {
    state.config.collisionWidth = state.config.width;
    state.config.collisionHeight = state.config.height;
    setInputValue('collisionWidth', state.config.collisionWidth);
    setInputValue('collisionHeight', state.config.collisionHeight);
    refresh();
    toast('Хитбокс приравнен к габаритам');
  });

  $('#doorPlay').addEventListener('click', () => {
    const anim = state.anim;
    if (anim.mode === 'auto') {
      anim.mode = 'paused';
      $('#doorPlay').textContent = 'Пуск';
    } else {
      anim.mode = 'auto';
      anim.phase = anim.progress >= 1 ? 'holdOpen' : 'open';
      anim.wait = 0.2;
      $('#doorPlay').textContent = 'Пауза';
    }
  });
  $('#doorOpen').addEventListener('click', () => {
    state.anim.mode = 'open';
    $('#doorPlay').textContent = 'Пуск';
  });
  $('#doorClose').addEventListener('click', () => {
    state.anim.mode = 'close';
    $('#doorPlay').textContent = 'Пуск';
  });
  $('#doorSlider').addEventListener('input', (event) => {
    state.anim.mode = 'paused';
    state.anim.progress = Number(event.target.value) / 1000;
    $('#doorPlay').textContent = 'Пуск';
    if (state.project) drawPreview(state.project, state.anim.progress);
  });

  $('#downloadZip').addEventListener('click', downloadZip);
  $('#downloadZipTop').addEventListener('click', downloadZip);
  $('#newUuids').addEventListener('click', () => {
    state.uuids = createUuids();
    refresh();
    toast('UUID обновлены — архив будет воспринят как новый пак');
  });
  $('#copyFile').addEventListener('click', async () => {
    if (!state.project) return;
    const file = state.project.files.find((f) => f.path === state.selectedPath);
    if (!file || file.kind === 'binary') return;
    try {
      await navigator.clipboard.writeText(fileText(file));
      toast('Файл скопирован');
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('#filePreview'));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      toast('Скопируйте выделенный текст вручную');
    }
  });
  $('#downloadFile').addEventListener('click', () => {
    if (!state.project) return;
    const file = state.project.files.find((f) => f.path === state.selectedPath);
    if (!file) return;
    const bytes = fileBytes(file);
    const blob = new Blob([bytes], {
      type: file.kind === 'binary' ? 'image/png' : 'text/plain;charset=utf-8',
    });
    triggerDownload(blob, file.rel.split('/').pop());
  });
}

function setTab(name) {
  for (const t of $$('[data-tab]')) {
    t.classList.toggle('active', t.dataset.tab === name);
  }
  for (const panel of $$('.panel')) {
    panel.classList.toggle('active', panel.id === `panel-${name}`);
  }
}

function highlightGuideTarget(targetSelector) {
  for (const el of $$('.guide-highlight')) el.classList.remove('guide-highlight');
  if (!targetSelector) return;
  const target = $(targetSelector);
  if (!target) return;
  target.classList.add('guide-highlight');
  requestAnimationFrame(() => {
    const mobile = window.matchMedia('(max-width: 960px)').matches;
    target.scrollIntoView({ behavior: 'smooth', block: mobile ? 'start' : 'center' });
  });
}

function showGuideStep(step) {
  state.guideStep = Math.max(0, Math.min(GUIDE_STEPS.length - 1, step));
  const info = GUIDE_STEPS[state.guideStep];
  const last = state.guideStep === GUIDE_STEPS.length - 1;
  $('#guideStep').textContent = `Шаг ${state.guideStep + 1} из ${GUIDE_STEPS.length}`;
  $('#guideTitle').textContent = info.title;
  $('#guideBody').innerHTML = info.html;
  $('#guidePrev').disabled = state.guideStep === 0;
  $('#guidePrev').hidden = state.guideStep === 0;
  $('#guideNext').textContent = last ? 'Готово' : state.guideStep === 0 ? 'Начать' : 'Далее';
  const dots = $('#guideDots');
  dots.innerHTML = '';
  GUIDE_STEPS.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `guide-dot${i === state.guideStep ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Шаг ${i + 1}`);
    dot.addEventListener('click', () => goGuide(i));
    dots.appendChild(dot);
  });
  if (info.tab) setTab(info.tab);
  highlightGuideTarget(info.target);
}

function goGuide(step) {
  showGuideStep(step);
}

function openGuide(step = 0) {
  state.guideOpen = true;
  $('#guideModal').hidden = false;
  document.body.classList.add('guide-open');
  showGuideStep(step);
}

function closeGuide() {
  state.guideOpen = false;
  $('#guideModal').hidden = true;
  document.body.classList.remove('guide-open');
  for (const el of $$('.guide-highlight')) el.classList.remove('guide-highlight');
  try {
    localStorage.setItem('rfps-guide-v1', '1');
  } catch {
    // Private mode or file:// restrictions: the guide still opens from the button.
  }
}

function maybeOpenFirstGuide() {
  let seen = true;
  try {
    seen = localStorage.getItem('rfps-guide-v1') === '1';
  } catch {
    seen = false;
  }
  if (!seen) setTimeout(() => openGuide(0), 350);
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function downloadZip() {
  const project = state.project;
  if (!project) return;
  if (project.errors.length > 0) {
    toast('Сначала исправьте ошибки в параметрах');
    return;
  }
  const zip = makeZip(project);
  triggerDownload(new Blob([zip], { type: 'application/zip' }), project.zipName);
  toast(`Собран ${project.zipName}`);
}

function boot() {
  applyConfigToInputs();
  wireEvents();
  syncClassUI();
  refresh();
  maybeOpenFirstGuide();
  requestAnimationFrame(animate);
}

boot();
