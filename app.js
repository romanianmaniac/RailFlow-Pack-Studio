import {
  CLASSES,
  DEFAULT_CONFIG,
  DEFAULT_RAIL_CONFIG,
  PRESETS,
  SIDE_LABELS,
  STYLE_LABELS,
  autoMapBones,
  buildProject,
  buildRailProject,
  computeLayout,
  createUuids,
  fileBytes,
  fileText,
  geometryBoneNames,
  geometryStats,
  inferDoorSide,
  makeZip,
  parseGeoJsonText,
  previewBoneTransforms,
  railPreviewTransforms,
  requiredBones,
} from './studio.js';
import { ModelRenderer3D } from './render3d.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const state = {
  mode: 'vehicle',
  config: { ...DEFAULT_CONFIG },
  railConfig: {
    ...DEFAULT_RAIL_CONFIG,
    coreLabel: DEFAULT_CONFIG.coreLabel,
    coreMajor: DEFAULT_CONFIG.coreMajor,
    coreMinor: DEFAULT_CONFIG.coreMinor,
    corePatch: DEFAULT_CONFIG.corePatch,
  },
  uuids: createUuids(),
  project: null,
  uploadedModel: null,
  uploadedTexture: null,
  modelSeq: 0,
  textureSeq: 0,
  mapping: {},
  selectedPath: null,
  previewUrl: null,
  anim: { mode: 'auto', phase: 'open', progress: 0, wait: 0, last: 0 },
  articulation: 0,
  pantUp: 1,
  railYaw: 0,
  railPitch: 0,
  refreshQueued: false,
  guideStep: 0,
  guideOpen: false,
  boneMapKey: '',
  renderGeometryKey: '',
  textureKey: '',
};

const GUIDE_STEPS = [
  {
    tab: 'builder',
    target: null,
    title: 'Соберём готовый пак за 5 шагов',
    html: `<p>Это ручной компилятор RailFlow: вы приносите свою <code>.geo.json</code> модель, настраиваете двери, хитбокс, гармошку или секции — и получаете готовые behavior pack и resource pack.</p>
      <div class="guide-tip">Всё работает офлайн на телефоне и компьютере. Звуки и остальные ассеты авторы потом просто докидывают в пак. Вверху можно переключиться на режим «Рельсы / путь».</div>`,
  },
  {
    tab: 'builder',
    target: '#cardModel',
    title: '1. Загрузите модель и проверьте кости',
    html: `<p>Нажмите <b>«Модель Bedrock (.geo.json)»</b> и выберите свою модель (можно сразу и текстуру <code>.png</code>). Габариты подставятся из её bounding box.</p>
      <p>В блоке <b>«Кости анимации модели»</b> студия сама найдёт кости по именам <code>door_rN_a/b</code>, <code>wheel_fl/fr/bl/br</code>, <code>pole_l/r</code>, <code>articulation</code>. Если в вашей модели имена другие — выберите нужные кости в выпадающих списках.</p>
      <p>Если все дверные кости модели лежат на одном борту (как у Tatra KT4SU или LiAZ-5292), студия сама переключит поле <b>«Борт»</b> на нужный — правый или левый, чтобы не осталось несопоставленных костей.</p>
      <div class="guide-tip">Без загрузки модели студия сделает автоматическую заготовку — удобно, чтобы сначала проверить пак в игре.</div>`,
  },
  {
    tab: 'builder',
    target: '#cardDoors',
    title: '2. Конфигурация дверей',
    html: `<p>Двери задаются строкой: <code>1-2-1</code> — один проём спереди, два в середине, один сзади (как у LiAZ 4292). Для ширмовых: <code>2+2-2+2</code> — два проёма, в каждом четыре ширмы (2 левые + 2 правые).</p>
      <ul>
        <li><b>Тире</b> разделяет дверные проёмы.</li>
        <li><b>Плюс</b> разделяет стороны проёма; <code>1+1</code> — две ширмы, <code>2+2</code> — четыре.</li>
        <li>Ниже выберите стиль (планетарные, ширмовые, сдвижные, plug), борт и ширину проёма.</li>
      </ul>`,
  },
  {
    tab: 'preview',
    target: '#cardPreview',
    title: '3. 3D-превью: анимации, гармошка и рельсы',
    html: `<p>Справа — ваша модель в той же ориентации, что и в игре: нос вперёд, правый борт с дверями справа; двери, колёса и штанги анимируются по тем же формулам, что уйдут в пак. Потяните модель мышью/пальцем, чтобы осмотреть её, колесо/щипок — масштаб.</p>
      <ul>
        <li><b>Пауза / Открыть / Закрыть</b> и ползунок — проверить анимацию дверей.</li>
        <li>Для сочленённого автобуса появится ползунок <b>«Гармошка»</b>.</li>
        <li>В режиме <b>«Рельсы / путь»</b> ползунки <b>«Поворот» и «Наклон»</b> гнут цепь звеньев, а столбы и провода КС едут вместе с ней.</li>
      </ul>`,
  },
  {
    tab: 'files',
    target: '#cardFiles',
    title: '4. Готовый BP + RP',
    html: `<p>Справа собраны все файлы пака: манифесты, сущности, модель, анимации, текстура, иконка, <code>readme.txt</code> и готовый <code>scripts/main.js</code>.</p>
      <ol>
        <li>Нажмите <b>«Скачать .mcaddon»</b>.</li>
        <li>Включите в мире <b>RailFlow Core</b> и скачанный пак (behavior + resource).</li>
        <li>Выберите транспорт через <code>/function rf_spawn</code> или проверьте <code>test_ground</code>; свой путь появится в списке вида пути.</li>
      </ol>
      <div class="guide-tip">Если игра не видит переустановленный пак — нажмите «Новые UUID» и скачайте архив заново.</div>`,
  },
];

const renderer = new ModelRenderer3D($('#view3d'));
if (!renderer.ok) $('#webglFallback').hidden = false;

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2300);
}

function numRound(v, d = 2) {
  const k = 10 ** d;
  return Math.round(v * k) / k;
}

function isCheckbox(el) { return el.type === 'checkbox'; }

function setFieldValue(attr, field, value) {
  for (const el of $$(`[${attr}="${field}"]`)) {
    if (isCheckbox(el)) el.checked = Boolean(value);
    else el.value = value ?? '';
  }
}

function applyVehicleConfigToInputs() {
  const seen = new Set();
  for (const el of $$('[data-field]')) {
    const key = el.dataset.field;
    if (seen.has(key)) continue;
    seen.add(key);
    setFieldValue('data-field', key, state.config[key]);
  }
}
function applyRailConfigToInputs() {
  const seen = new Set();
  for (const el of $$('[data-rail-field]')) {
    const key = el.dataset.railField;
    if (seen.has(key)) continue;
    seen.add(key);
    setFieldValue('data-rail-field', key, state.railConfig[key]);
  }
}

function syncClassUI() {
  const cls = CLASSES[state.config.vehicleClass] ? state.config.vehicleClass : 'bus';
  const meta = CLASSES[cls];
  const styleSel = $('[data-field="doorStyle"]');
  const sideSel = $('[data-field="doorSide"]');
  const style = meta.doorStyles.includes(state.config.doorStyle) ? state.config.doorStyle : meta.doorStyles[0];
  state.config.doorStyle = style;
  styleSel.innerHTML = meta.doorStyles.map((s) => `<option value="${s}">${STYLE_LABELS[s]}</option>`).join('');
  styleSel.value = style;
  const side = meta.doorSides.includes(state.config.doorSide) ? state.config.doorSide : meta.doorSides[0];
  state.config.doorSide = side;
  sideSel.innerHTML = meta.doorSides.map((s) => `<option value="${s}">${SIDE_LABELS[s]}</option>`).join('');
  sideSel.value = side;
  for (const el of $$('[data-classes]')) {
    el.hidden = !el.dataset.classes.split(/\s+/).includes(cls);
  }
  const ed4m = cls === 'train' && state.config.consistMode === 'ed4m';
  for (const el of $$('[data-ed4m]')) el.hidden = !ed4m;
  for (const el of $$('[data-styles]')) {
    el.hidden = !el.dataset.styles.split(/\s+/).includes(state.config.doorStyle);
  }
  const accent = /^#[0-9a-f]{6}$/i.test(state.config.accentColor) ? state.config.accentColor : '#f2c14e';
  $('#legendDoor').style.background = accent;
  const activeCfg = state.mode === 'rail' ? state.railConfig : state.config;
  $('#coreBadge').textContent = `Core ${activeCfg.coreLabel || `${activeCfg.coreMajor}.${activeCfg.coreMinor}.${activeCfg.corePatch}`}`;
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
  for (const e of project.errors) items.push({ kind: 'error', text: e });
  for (const w of project.warnings) items.push({ kind: 'warn', text: w });
  if (items.length === 0) items.push({ kind: 'ok', text: 'Проверки пройдены: пак можно скачивать и импортировать в Minecraft.' });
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
    btn.title = blocked ? 'Сначала исправьте ошибки' : '';
  }
  $('#zipName').textContent = blocked ? 'Скачивание недоступно, пока есть ошибки.' : `Архив: ${project.zipName} (BP + RP внутри, .mcaddon)`;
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
    state.previewUrl = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
    img.src = state.previewUrl;
    img.hidden = false;
    pre.textContent = `PNG-изображение, ${bytes.length} байт (${formatBytes(bytes.length)}).`;
    copy.disabled = true;
  } else {
    img.hidden = true;
    img.removeAttribute('src');
    pre.textContent = fileText(file);
    copy.disabled = false;
  }
}

function renderStats(project) {
  if (project.mode === 'rail') {
    const c = project.config;
    const bones = project.geometryStats?.bones ?? 0;
    $('#stats').innerHTML = [
      ['режим', 'вид пути'],
      ['стиль', c.railStyle === 'tram' ? 'трамвайный' : 'ж/д'],
      ['звеньев', `${c.links} × ${c.linkLength} бл.`],
      ['КС', c.catenary ? 'есть' : 'нет'],
      ['столбы', c.poles],
      ['кость/куб', `${bones} / ${project.geometryStats?.cubes ?? 0}`],
      ['ID', c.id],
    ].map(([k, v]) => `<span>${k}: <b>${escapeHtml(String(v))}</b></span>`).join('');
    return;
  }
  const cfg = project.config;
  const meta = CLASSES[cfg.vehicleClass];
  const items = [
    ['класс', meta.label],
    ['модель', project.modelUploaded ? 'загруженная' : 'заготовка'],
    ['габарит', `${cfg.length} × ${cfg.width} × ${cfg.height} бл.`],
    ['хитбокс', `${cfg.collisionWidth} × ${cfg.collisionHeight} бл.`],
    ['двери', `${cfg.doorConfig} · ${cfg.doorStyle}`],
    ['тики', `${cfg.openTicks} / ${cfg.closeTicks}`],
    ['скорость', `${cfg.maxSpeedKmh} км/ч`],
    [cfg.standIn ? 'проезд' : 'места', cfg.standIn ? 'стоя' : 'сидя'],
  ];
  if (cfg.articulated) items.push(['гармошка', 'сочленённый']);
  if (meta.trolley) items.push(['штанги', `reach ${cfg.trolleyReach} · КС ${cfg.wireHeight}`]);
  if (!meta.road) items.push(['секции', cfg.sections]);
  items.push(['ID', cfg.id]);
  $('#stats').innerHTML = items.map(([k, v]) => `<span>${k}: <b>${escapeHtml(String(v))}</b></span>`).join('');
}

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function renderBoneMap(project) {
  const box = $('#boneMap');
  if (!project || project.mode === 'rail') {
    box.innerHTML = '';
    return;
  }
  const boneNames = geometryBoneNames(project.geometry);
  const key = boneNames.join('|') + '::' + project.requiredBones.map((r) => r.logical + ':' + (project.mapping[r.logical] || '')).join('|');
  if (key === state.boneMapKey) return;
  state.boneMapKey = key;
  box.innerHTML = '';
  if (!state.uploadedModel) {
    const p = document.createElement('div');
    p.className = 'bone-map-empty';
    p.textContent = 'Используется автоматическая заготовка — все кости уже на месте. Загрузите .geo.json, чтобы сопоставить свои кости.';
    box.appendChild(p);
  }
  const groups = new Map();
  for (const req of project.requiredBones) {
    if (!groups.has(req.group)) groups.set(req.group, []);
    groups.get(req.group).push(req);
  }
  for (const [group, rows] of groups) {
    const heading = document.createElement('div');
    heading.className = 'bone-group';
    heading.textContent = group;
    box.appendChild(heading);
    for (const row of rows) {
      const wrap = document.createElement('div');
      const mapped = project.mapping[row.logical] || '';
      wrap.className = `bone-row${!mapped && !row.optional ? ' missing' : ''}`;
      const label = document.createElement('label');
      label.textContent = row.label;
      label.title = row.logical;
      const select = document.createElement('select');
      const empty = document.createElement('option');
      empty.value = '';
      empty.textContent = row.optional ? '— не двигать —' : '— не сопоставлена —';
      select.appendChild(empty);
      for (const name of boneNames) {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        select.appendChild(opt);
      }
      select.value = mapped;
      if (select.value !== mapped) select.value = '';
      select.addEventListener('change', () => {
        state.mapping[row.logical] = select.value;
        refresh();
      });
      wrap.appendChild(label);
      wrap.appendChild(select);
      box.appendChild(wrap);
    }
  }
}

function setRendererTexture(bytes, key) {
  if (!renderer.ok || key === state.textureKey) return;
  state.textureKey = key;
  renderer.setTextureBytes(bytes).catch(() => {});
}

function updateRendererForProject(project) {
  if (!renderer.ok) return;
  if (project.mode === 'rail') {
    const c = project.config;
    const key = `rail:${c.railStyle}:${c.linkLength}:${c.links}:${c.catenary}:${c.poles}`;
    renderer.setGeometry(project.geometry, key);
    renderer.setCollisionBox(null);
    const tex = project.files.find((f) => f.kind === 'binary' && f.rel.includes('textures/entity/'));
    if (tex) setRendererTexture(fileBytes(tex), `rail:${project.folder}:${c.railStyle}`);
    return;
  }
  const cfg = project.config;
  const key = project.modelUploaded
    ? `upload:${state.uploadedModel.id}`
    : `placeholder:${cfg.vehicleClass}:${cfg.doorStyle}:${cfg.doorConfig}:${cfg.aperture}:${cfg.fold}:${cfg.length}:${cfg.width}:${cfg.height}:${cfg.floorHeight}:${cfg.wheelbase}:${cfg.trackWidth}:${cfg.wheelRadius}:${cfg.articulated}:${cfg.trolleyReach}:${cfg.height}`;
  renderer.setGeometry(project.geometry, key);
  renderer.setCollisionBox(cfg.collisionWidth, cfg.collisionHeight);
  const tex = project.files.find((f) => f.kind === 'binary' && f.rel.includes('textures/entity/'));
  const texKey = state.uploadedTexture ? `upload:${state.uploadedTexture.id}` : `gen:${cfg.bodyColor}:${cfg.accentColor}`;
  if (tex) setRendererTexture(fileBytes(tex), texKey);
}

function refresh() {
  syncClassUI();
  if (state.mode === 'rail') {
    const project = buildRailProject(state.railConfig, state.uuids);
    state.project = project;
    renderStatus(project);
    renderFileList(project);
    renderSelectedFile(project);
    renderStats(project);
    $('#boneMap').innerHTML = '';
    $('#frontWrap').hidden = true;
    $('#previewTitle').textContent = '3D-превью рельсов';
    $('#animReadout').textContent = `${state.railYaw}° / ${state.railPitch}°`;
    $('#animTicks').textContent = `звено ${project.config.linkLength} бл. · ${project.config.links} звеньев`;
    updateRendererForProject(project);
  } else {
    const project = buildProject(state.config, state.uuids, {
      modelGeometry: state.uploadedModel?.geometry,
      modelTexture: state.uploadedTexture?.bytes,
      mapping: state.mapping,
    });
    state.project = project;
    state.mapping = { ...project.mapping };
    renderStatus(project);
    renderFileList(project);
    renderSelectedFile(project);
    renderStats(project);
    renderBoneMap(project);
    $('#frontWrap').hidden = false;
    $('#previewTitle').textContent = project.config.articulated ? '3D-превью · гармошка и двери' : '3D-превью модели и дверей';
    if (!project.animationFiles.wheels) $('#animReadout').textContent = `${Math.round(state.anim.progress * 100)}%`;
    $('#animTicks').textContent = `открытие ${project.config.openTicks} тик · закрытие ${project.config.closeTicks} тик`;
    updateRendererForProject(project);
    drawFront(project.config, project.layout);
  }
  const ed4mActive = state.mode === 'vehicle' && state.project?.config?.consistMode === 'ed4m' && state.project?.config?.vehicleClass === 'train';
  $('#ed4mControls').hidden = !ed4mActive;
  if (ed4mActive) {
    $('#ed4mReadout').textContent = 'Пг · Мп · Пп · 4 хитбокса/вагон';
    $('#pantToggle').textContent = `Токоприёмник: ${state.pantUp ? 'поднят' : 'опущен'}`;
    drawConsistPreview(state.project);
    drawZoneMap(state.project.config);
  }
  $('#articulationControls').hidden = !(state.mode === 'vehicle' && state.project?.config?.articulated);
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
// 2D front collision canvas
// ---------------------------------------------------------------------------

function setup2d(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#0c151e');
  g.addColorStop(1, '#0a1118');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(88, 214, 194, 0.055)';
  for (let x = 0; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); ctx.stroke(); }
  return ctx;
}

function drawFront(cfg, layout) {
  const canvas = $('#frontCanvas');
  const ctx = setup2d(canvas);
  const W = canvas.width;
  const H = canvas.height;
  const modelW = cfg.width;
  const modelH = cfg.height;
  const scale = Math.min((W - 96) / Math.max(modelW, cfg.collisionWidth, 0.5), (H - 86) / Math.max(modelH, cfg.collisionHeight, 0.5));
  const groundY = H - 42;
  const cx = W / 2;
  const mapX = (x) => cx - x * scale;
  const mapY = (y) => groundY - y * scale;
  ctx.save();
  ctx.fillStyle = 'rgba(232, 241, 250, 0.82)';
  ctx.font = '600 12px ui-monospace, Menlo, monospace';
  ctx.fillText('ВИД СПЕРЕДИ · ГАБАРИТ И ХИТБОКС', 16, 24);
  ctx.strokeStyle = 'rgba(147, 169, 190, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(24, groundY + 0.5); ctx.lineTo(W - 24, groundY + 0.5); ctx.stroke();
  const x0 = mapX(modelW / 2), x1 = mapX(-modelW / 2);
  const y0 = mapY(modelH), y1 = mapY(0);
  ctx.fillStyle = cfg.bodyColor;
  ctx.globalAlpha = 0.88;
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#dce8f4';
  ctx.lineWidth = 2;
  ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
  const wy0 = mapY(modelH * 0.8), wy1 = mapY(modelH * 0.56);
  ctx.fillStyle = 'rgba(34, 48, 64, 0.92)';
  ctx.fillRect(mapX(modelW * 0.42), wy0, mapX(-modelW * 0.42) - mapX(modelW * 0.42), wy1 - wy0);
  if (CLASSES[cfg.vehicleClass].road) {
    const wheelH = Math.min(y1 - y0, cfg.wheelRadius * 2 * scale);
    ctx.fillStyle = '#171d24';
    for (const side of [-1, 1]) {
      const wx = mapX(side * cfg.trackWidth / 2);
      const w = Math.max(6, 0.26 * scale);
      ctx.fillRect(wx - w / 2, groundY - wheelH, w, wheelH);
    }
  }
  const c0 = mapX(cfg.collisionWidth / 2), c1 = mapX(-cfg.collisionWidth / 2);
  const cy0 = mapY(cfg.collisionHeight), cy1 = mapY(0);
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
  ctx.fillText(`хитбокс: ${numRound(cfg.collisionWidth)} × ${numRound(cfg.collisionHeight)}`, 16, H - 14);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(147, 169, 190, 0.95)';
  ctx.fillText(`модель: ${numRound(cfg.width)} × ${numRound(cfg.height)}`, W - 16, H - 14);
  ctx.restore();
}

// Live consist strip for ED4M: shows the exact formation the studio writes to
// scripts/main.js for the chosen number of cars.
function drawConsistPreview(project) {
  const box = $('#consistPreview');
  if (!box) return;
  const total = project.config.cars;
  const consist = project.definition?.consists?.[String(total)];
  if (!consist) { box.innerHTML = ''; return; }
  const kindOf = (id) => id.endsWith('_head') ? 'head' : id.endsWith('_motor') ? 'motor' : id.endsWith('_trailer') ? 'trailer' : '';
  const label = { head: 'Пг', motor: 'Мп', trailer: 'Пп' };
  const rev = new Set(consist.reversed || []);
  const pant = new Set(consist.pantographs || []);
  const cars = consist.cars.map((id, i) => {
    const kind = kindOf(id);
    let text = label[kind] || '?';
    if (kind === 'motor') text = rev.has(i) ? 'Мп^' : '^Мп';
    else if (rev.has(i)) text = `${label[kind]}↺`;
    const cls = ['cp-car', kind, rev.has(i) ? 'rev' : '', pant.has(i) ? 'pant' : ''].join(' ');
    return `<span class="${cls}" title="вагон ${i + 1}${rev.has(i) ? ' · развёрнут на 180°' : ''}${pant.has(i) ? ' · токоприёмник поднят' : ''}">${text}</span>`;
  });
  const trailers = consist.cars.some((id) => id.endsWith('_trailer'));
  box.innerHTML = `<div class="cp-head"><b>Состав ${total} вагонов</b><span>${trailers ? 'прицепные Пп есть' : 'без прицепных'} · Мп^ развёрнут · ^Мп обычный</span></div><div class="cp-strip">${cars.join('<i class="cp-couple"></i>')}</div><div class="cp-meta">reversed: [${(consist.reversed || []).join(', ') || '—'}] · pantographs: [${(consist.pantographs || []).join(', ') || '—'}] · заводские схемы: 4 / 6 / 8 / 9 / 10 / 11</div>`;
}

// Top-down doorway hitbox diagram for the ED4M consist mode.
function drawZoneMap(cfg) {
  const canvas = $('#zoneMap');
  if (!canvas) return;
  const ctx = setup2d(canvas);
  const W = canvas.width;
  const H = canvas.height;
  const rows = [
    { label: 'Пг', name: 'головной', length: cfg.trainEd4mHeadLength, pos: cfg.trainEd4mHeadPos, neg: cfg.trainEd4mHeadNeg },
    { label: 'Мп', name: 'моторный', length: cfg.trainEd4mMotorLength, pos: cfg.trainEd4mMotorPos, neg: cfg.trainEd4mMotorNeg },
    { label: 'Пп', name: 'прицепной', length: cfg.trainEd4mTrailerLength, pos: cfg.trainEd4mTrailerPos, neg: cfg.trainEd4mTrailerNeg },
  ];
  const left = 126;
  const right = W - 24;
  const maxLen = Math.max(...rows.map((r) => r.length), 1);
  const scale = (right - left - 46) / (maxLen + 1);
  const half = Math.max(0.1, cfg.trainEd4mHalfZone);
  const rowH = 74;
  const bodyH = 34;
  rows.forEach((row, i) => {
    const y = 12 + i * rowH;
    const cy = y + 24;
    const lengthPx = row.length * scale;
    const mid = left + 22 + (right - left - 46) / 2;
    const x0 = mid - lengthPx / 2;
    // row label
    ctx.fillStyle = 'rgba(232, 241, 250, 0.92)';
    ctx.font = '700 17px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${row.label} · ${row.name}`, 14, y + 20);
    ctx.fillStyle = 'rgba(143, 164, 184, 0.95)';
    ctx.font = '11px ui-monospace, Menlo, monospace';
    ctx.fillText(`${row.length.toFixed(2)} бл.`, 14, y + 38);
    // car shell
    const bodyGrad = ctx.createLinearGradient(0, cy - bodyH / 2, 0, cy + bodyH / 2);
    bodyGrad.addColorStop(0, 'rgba(34, 54, 72, 0.95)');
    bodyGrad.addColorStop(1, 'rgba(20, 34, 48, 0.95)');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(x0, cy - bodyH / 2, lengthPx, bodyH);
    ctx.strokeStyle = 'rgba(120, 168, 198, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x0 + 0.5, cy - bodyH / 2 + 0.5, lengthPx - 1, bodyH - 1);
    // nose direction arrow + centre marker
    ctx.fillStyle = 'rgba(88, 214, 194, 0.95)';
    ctx.font = '600 10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('+Z нос →', mid, cy + 4);
    ctx.fillStyle = 'rgba(242, 193, 78, 0.95)';
    ctx.fillText('центр (не вход)', mid, cy + 54 > y + rowH - 3 ? cy + bodyH / 2 + 26 : cy + bodyH / 2 + 26);
    // 4 doorway hitboxes: left flank (top), right flank (bottom), two vestibules each
    for (const z of [row.pos, row.neg]) {
      const cx = mid + z * scale;
      const w = Math.max(10, half * 2 * scale);
      for (const side of ['left', 'right']) {
        const hy = side === 'left' ? cy - bodyH / 2 - 13 : cy + bodyH / 2 + 3;
        ctx.fillStyle = 'rgba(255, 107, 107, 0.30)';
        ctx.fillRect(cx - w / 2, hy, w, 10);
        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx - w / 2 + 0.5, hy + 0.5, w - 1, 9);
        ctx.fillStyle = 'rgba(255, 168, 168, 0.96)';
        ctx.font = '600 11px ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        const label = `${z > 0 ? '+' : '−'}${Math.abs(z).toFixed(2)}`;
        ctx.fillText(label, cx, side === 'left' ? hy - 3 : hy + 21);
      }
    }
    ctx.fillStyle = 'rgba(255, 154, 154, 0.9)';
    ctx.font = '600 11px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('4 хитбокса', W - 14, y + 38);
  });
  ctx.fillStyle = 'rgba(143, 164, 184, 0.9)';
  ctx.font = '11px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('Вид сверху · сверху левый борт (+X), снизу правый борт (−X) · вход у двери ставит в тамбур (z зоны)', 14, H - 12);
}

// ---------------------------------------------------------------------------
// Animation loop + 3D render
// ---------------------------------------------------------------------------

function animate(now) {
  if (!state.anim.last) state.anim.last = now;
  const dt = Math.min(0.06, (now - state.anim.last) / 1000);
  state.anim.last = now;
  const project = state.project;
  if (project && renderer.ok) {
    if (project.mode === 'rail') {
      const transforms = railPreviewTransforms(project.config, state.railYaw, state.railPitch);
      renderer.render(transforms, null);
    } else {
      const cfg = project.config;
      const openDur = Math.max(0.1, cfg.openTicks / 20);
      const closeDur = Math.max(0.1, cfg.closeTicks / 20);
      const anim = state.anim;
      if (anim.mode === 'auto') {
        if (anim.phase === 'open') {
          anim.progress = Math.min(1, anim.progress + dt / openDur);
          if (anim.progress >= 1) { anim.phase = 'holdOpen'; anim.wait = 0.65; }
        } else if (anim.phase === 'holdOpen') {
          anim.wait -= dt; if (anim.wait <= 0) anim.phase = 'close';
        } else if (anim.phase === 'close') {
          anim.progress = Math.max(0, anim.progress - dt / closeDur);
          if (anim.progress <= 0) { anim.phase = 'holdClose'; anim.wait = 0.45; }
        } else {
          anim.wait -= dt; if (anim.wait <= 0) anim.phase = 'open';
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
      const transforms = previewBoneTransforms(cfg, project.layout, project.mapping, anim.progress, state.articulation, state.pantUp);
      renderer.render(transforms, { width: cfg.collisionWidth, height: cfg.collisionHeight });
      $('#animReadout').textContent = `${Math.round(anim.progress * 100)}%`;
    }
  }
  requestAnimationFrame(animate);
}

function setTab(name) {
  for (const t of $$('[data-tab]')) t.classList.toggle('active', t.dataset.tab === name);
  for (const panel of $$('.panel')) panel.classList.toggle('active', panel.id === `panel-${name}`);
}

function setMode(mode) {
  state.mode = mode === 'rail' ? 'rail' : 'vehicle';
  for (const b of $$('[data-mode]')) b.classList.toggle('active', b.dataset.mode === state.mode);
  $('#vehicleForm').hidden = state.mode !== 'vehicle';
  $('#railForm').hidden = state.mode !== 'rail';
  $('#doorControls').hidden = state.mode !== 'vehicle';
  $('#railControls').hidden = state.mode !== 'rail';
  $('#frontWrap').hidden = state.mode === 'rail';
  $('#modeHint').textContent = state.mode === 'rail'
    ? 'Цепь звеньев, КС и столбы как у трамвайных путей Core; крутите поворот и наклон в 3D-превью'
    : 'Загрузите .geo.json — анимации дверей и гарнитура пойдут по его костям';
  state.selectedPath = null;
  refresh();
}

// ---------------------------------------------------------------------------
// Upload + events
// ---------------------------------------------------------------------------

function applyModelDimensions() {
  const stats = state.uploadedModel?.stats;
  if (!stats?.bounds) return;
  const [sx, sy, sz] = stats.bounds.size;
  const length = Math.max(1, numRound(sz));
  const width = Math.max(0.5, numRound(sx));
  const height = Math.max(0.5, numRound(sy));
  state.config.length = length;
  state.config.width = width;
  state.config.height = height;
  state.config.collisionWidth = width;
  state.config.collisionHeight = height;
  setFieldValue('data-field', 'length', length);
  setFieldValue('data-field', 'width', width);
  setFieldValue('data-field', 'height', height);
  setFieldValue('data-field', 'collisionWidth', width);
  setFieldValue('data-field', 'collisionHeight', height);
  refresh();
}

function wireEvents() {
  for (const el of $$('[data-field]')) {
    const handler = () => {
      const key = el.dataset.field;
      state.config[key] = isCheckbox(el) ? el.checked : el.value;
      for (const other of $$(`[data-field="${key}"]`)) {
        if (other === el) continue;
        if (isCheckbox(other)) other.checked = Boolean(state.config[key]);
        else other.value = state.config[key] ?? '';
      }
      // When switching style set a sensible door config if current doesn't fit.
      if (key === 'doorStyle' && state.mode === 'vehicle') {
        const folding = String(state.config.doorStyle) === 'folding';
        const hasPlus = String(state.config.doorConfig || '').includes('+');
        if (folding && !hasPlus) {
          state.config.doorConfig = '2+2-2+2';
          setFieldValue('data-field', 'doorConfig', state.config.doorConfig);
        } else if (!folding && hasPlus) {
          state.config.doorConfig = '1-2-1';
          setFieldValue('data-field', 'doorConfig', state.config.doorConfig);
        }
      }
      if (key === 'consistMode' && state.mode === 'vehicle' && String(state.config.consistMode) === 'ed4m') {
        // ED4M is always a train with plug doors on both flanks and walk-in
        // saloon. Sync the dependent fields so the user does not have to.
        state.config.vehicleClass = 'train';
        state.config.doorStyle = 'plug';
        state.config.doorSide = 'both';
        state.config.standIn = true;
        state.config.doorConfig = '2-2';
        state.pantUp = 1;
        for (const [f, v] of Object.entries({
          vehicleClass: 'train',
          doorStyle: 'plug',
          doorSide: 'both',
          standIn: true,
          doorConfig: '2-2',
        })) setFieldValue('data-field', f, v);
      }
      scheduleRefresh();
    };
    el.addEventListener('input', handler);
    el.addEventListener('change', handler);
  }
  for (const el of $$('[data-rail-field]')) {
    const handler = () => {
      const key = el.dataset.railField;
      state.railConfig[key] = isCheckbox(el) ? el.checked : el.value;
      scheduleRefresh();
    };
    el.addEventListener('input', handler);
    el.addEventListener('change', handler);
  }
  for (const btn of $$('[data-preset]')) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset;
      const preset = PRESETS[key];
      if (!preset) return;
      state.config = {
        ...DEFAULT_CONFIG,
        ...preset,
        vehicleClass: key,
        consistMode: 'sections',
        author: state.config.author,
        license: state.config.license,
        coreLabel: state.config.coreLabel,
        coreMajor: state.config.coreMajor,
        coreMinor: state.config.coreMinor,
        corePatch: state.config.corePatch,
        soundsMode: key === 'bus' ? state.config.soundsMode : 'none',
      };
      state.pantUp = 1;
      applyVehicleConfigToInputs();
      syncClassUI();
      refresh();
      toast(`Пресет «${CLASSES[key].label}» загружен`);
    });
  }
  for (const btn of $$('[data-door-example]')) {
    btn.addEventListener('click', () => {
      const example = btn.dataset.doorExample;
      state.config.doorConfig = example;
      setFieldValue('data-field', 'doorConfig', example);
      if (example.includes('+')) {
        const meta = CLASSES[state.config.vehicleClass];
        if (meta.doorStyles.includes('folding')) {
          state.config.doorStyle = 'folding';
          setFieldValue('data-field', 'doorStyle', 'folding');
        }
      }
      syncClassUI();
      refresh();
    });
  }
  for (const btn of $$('[data-mode]')) btn.addEventListener('click', () => setMode(btn.dataset.mode));
  for (const tab of $$('[data-tab]')) tab.addEventListener('click', () => setTab(tab.dataset.tab));

  $('#matchCollision').addEventListener('click', () => {
    state.config.collisionWidth = state.config.width;
    state.config.collisionHeight = state.config.height;
    setFieldValue('data-field', 'collisionWidth', state.config.collisionWidth);
    setFieldValue('data-field', 'collisionHeight', state.config.collisionHeight);
    refresh();
    toast('Хитбокс приравнен к габаритам');
  });
  $('#applyModelDims').addEventListener('click', () => {
    if (!state.uploadedModel) return;
    applyModelDimensions();
    toast('Габариты взяты из bounding box модели');
  });
  $('#clearModel').addEventListener('click', () => {
    state.uploadedModel = null;
    state.mapping = {};
    state.boneMapKey = '';
    $('#modelFile').value = '';
    $('#modelInfo').textContent = 'Модель не загружена — используется автоматическая заготовка.';
    $('#applyModelDims').disabled = true;
    $('#clearModel').disabled = true;
    refresh();
  });
  $('#modelFile').addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseGeoJsonText(text);
    if (!parsed.ok) {
      $('#modelInfo').textContent = `Ошибка: ${parsed.error}`;
      toast('Не удалось прочитать .geo.json');
      return;
    }
    state.modelSeq += 1;
    state.uploadedModel = {
      id: state.modelSeq,
      geometry: parsed.geometry,
      stats: parsed.stats,
      fileName: file.name,
    };
    state.mapping = {};
    state.boneMapKey = '';
    const st = parsed.stats;
    $('#modelInfo').textContent = `Загружено: ${file.name} · костей ${st.bones}, кубов ${st.cubes}, полигонов ${st.polys}${st.bounds ? ` · ${numRound(st.bounds.size[0])}×${numRound(st.bounds.size[1])}×${numRound(st.bounds.size[2])} бл.` : ''}`;
    $('#applyModelDims').disabled = false;
    $('#clearModel').disabled = false;
    // A one-sided prototype (Tatra, LiAZ, ...) only carries door bones on its
    // real flank. Pick it automatically so a fresh "both" tram preset does
    // not leave half the door bones unmapped and fold the wrong side.
    const inferredSide = inferDoorSide(parsed.geometry);
    if (inferredSide && state.config.doorSide !== inferredSide) {
      state.config.doorSide = inferredSide;
      setFieldValue('data-field', 'doorSide', inferredSide);
    }
    applyModelDimensions();
    toast('Модель загружена — кости сопоставлены');
  });
  $('#textureFile').addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const bytes = new Uint8Array(await file.arrayBuffer());
    state.textureSeq += 1;
    state.uploadedTexture = { id: state.textureSeq, bytes, fileName: file.name };
    state.textureKey = '';
    $('#textureInfo').textContent = `Загружено: ${file.name} (${formatBytes(bytes.length)})`;
    refresh();
    toast('Текстура загружена');
  });

  $('#resetCamera').addEventListener('click', () => {
    renderer.resetCamera();
    toast('Камера сброшена');
  });
  const canvas = $('#view3d');
  const pointers = new Map();
  let pinchStart = null;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStart = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom: renderer.zoom };
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2 && pinchStart) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      renderer.zoom = Math.max(0.35, Math.min(3.2, pinchStart.zoom * (dist / Math.max(1, pinchStart.dist))));
    } else if (pointers.size === 1) {
      renderer.orbit(e.clientX - prev.x, e.clientY - prev.y);
    }
  });
  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    renderer.zoomBy(e.deltaY > 0 ? 0.9 : 1.1);
  }, { passive: false });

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
  $('#doorOpen').addEventListener('click', () => { state.anim.mode = 'open'; $('#doorPlay').textContent = 'Пуск'; });
  $('#doorClose').addEventListener('click', () => { state.anim.mode = 'close'; $('#doorPlay').textContent = 'Пуск'; });
  $('#pantToggle').addEventListener('click', () => {
    state.pantUp = state.pantUp ? 0 : 1;
    $('#pantToggle').textContent = `Токоприёмник: ${state.pantUp ? 'поднят' : 'опущен'}`;
    toast(state.pantUp ? 'Токоприёмник поднят' : 'Токоприёмник опущен');
  });
  $('#doorSlider').addEventListener('input', (e) => {
    state.anim.mode = 'paused';
    state.anim.progress = Number(e.target.value) / 1000;
    $('#doorPlay').textContent = 'Пуск';
  });
  $('#artSlider').addEventListener('input', (e) => {
    state.articulation = Number(e.target.value);
    $('#artReadout').textContent = `${state.articulation}°`;
  });
  $('#railYaw').addEventListener('input', (e) => {
    state.railYaw = Number(e.target.value);
    $('#railYawReadout').textContent = `${state.railYaw}°`;
    $('#animReadout').textContent = `${state.railYaw}° / ${state.railPitch}°`;
  });
  $('#railPitch').addEventListener('input', (e) => {
    state.railPitch = Number(e.target.value);
    $('#railPitchReadout').textContent = `${state.railPitch}°`;
    $('#animReadout').textContent = `${state.railYaw}° / ${state.railPitch}°`;
  });

  $('#downloadZip').addEventListener('click', downloadZip);
  $('#downloadZipTop').addEventListener('click', downloadZip);
  $('#newUuids').addEventListener('click', () => {
    state.uuids = createUuids();
    refresh();
    toast('UUID обновлены — архив будет воспринят как новый пак');
  });
  $('#copyFile').addEventListener('click', async () => {
    const file = state.project?.files.find((f) => f.path === state.selectedPath);
    if (!file || file.kind === 'binary') return;
    try {
      await navigator.clipboard.writeText(fileText(file));
      toast('Файл скопирован');
    } catch {
      toast('Не удалось скопировать автоматически');
    }
  });
  $('#downloadFile').addEventListener('click', () => {
    const file = state.project?.files.find((f) => f.path === state.selectedPath);
    if (!file) return;
    const bytes = fileBytes(file);
    triggerDownload(new Blob([bytes], { type: file.kind === 'binary' ? 'image/png' : 'text/plain;charset=utf-8' }), file.rel.split('/').pop());
  });

  // Guide.
  $('#guideBtn').addEventListener('click', () => openGuide(0));
  $('#guideClose').addEventListener('click', closeGuide);
  $('#guidePrev').addEventListener('click', () => goGuide(state.guideStep - 1));
  $('#guideNext').addEventListener('click', () => {
    if (state.guideStep >= GUIDE_STEPS.length - 1) closeGuide();
    else goGuide(state.guideStep + 1);
  });
  $('#guideModal').addEventListener('click', (e) => { if (e.target === $('#guideModal')) closeGuide(); });
  window.addEventListener('keydown', (e) => {
    if (!state.guideOpen) return;
    if (e.key === 'Escape') closeGuide();
    if (e.key === 'ArrowLeft') goGuide(state.guideStep - 1);
    if (e.key === 'ArrowRight') {
      if (state.guideStep >= GUIDE_STEPS.length - 1) closeGuide();
      else goGuide(state.guideStep + 1);
    }
  });
  window.addEventListener('resize', () => { if (state.project) updateRendererForProject(state.project); });
}

function highlightGuideTarget(selector) {
  for (const el of $$('.guide-highlight')) el.classList.remove('guide-highlight');
  if (!selector) return;
  const target = $(selector);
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
  $('#guidePrev').hidden = state.guideStep === 0;
  $('#guidePrev').disabled = state.guideStep === 0;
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
function goGuide(step) { showGuideStep(step); }
function openGuide(step = 0) {
  state.guideOpen = true;
  $('#guideModal').hidden = false;
  showGuideStep(step);
}
function closeGuide() {
  state.guideOpen = false;
  $('#guideModal').hidden = true;
  for (const el of $$('.guide-highlight')) el.classList.remove('guide-highlight');
  try { localStorage.setItem('rfps-guide-v1', '1'); } catch {}
}
function maybeOpenFirstGuide() {
  let seen = true;
  try { seen = localStorage.getItem('rfps-guide-v1') === '1'; } catch { seen = false; }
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
  if (project.errors.length > 0) { toast('Сначала исправьте ошибки в параметрах'); return; }
  triggerDownload(new Blob([makeZip(project)], { type: 'application/zip' }), project.zipName);
  toast(`Собран ${project.zipName}`);
}

function boot() {
  applyVehicleConfigToInputs();
  applyRailConfigToInputs();
  wireEvents();
  syncClassUI();
  refresh();
  maybeOpenFirstGuide();
  requestAnimationFrame(animate);
}
boot();
