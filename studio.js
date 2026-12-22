/**
 * RailFlow Pack Studio — pure generator for browser and tests.
 *
 * No DOM, no imports: plain ES module JavaScript shared by the GitHub Pages
 * site and vitest. The page renders a WebGL preview and downloads the files
 * assembled here. A user may upload a Bedrock .geo.json model; animations are
 * then written against its real bones (with a simple mapping table).
 */

export const CORE_INFO = {
  label: '1.0-2749',
  triple: [1, 10, 189],
  bpUuid: '37a3ecef-6585-41bb-9419-9847695ceb53',
  rpUuid: '911e0b2b-3513-482b-af09-ec55ad35b125',
};

export const MINECRAFT_ENGINE = [1, 21, 114];
export const PACK_VERSION = [1, 0, 1];

export const CLASSES = {
  bus: {
    label: 'Автобус',
    category: 'Автобусы',
    road: true,
    trolley: false,
    doorStyles: ['swinging', 'folding', 'sliding', 'plug'],
    doorSides: ['right', 'left'],
  },
  trolleybus: {
    label: 'Троллейбус',
    category: 'Троллейбусы',
    road: true,
    trolley: true,
    doorStyles: ['folding', 'swinging', 'sliding', 'plug'],
    doorSides: ['right', 'left'],
  },
  tram: {
    label: 'Трамвай',
    category: 'Трамваи',
    road: false,
    trolley: false,
    doorStyles: ['folding', 'sliding', 'plug'],
    doorSides: ['both', 'left', 'right'],
  },
  train: {
    label: 'Поезд',
    category: 'Поезда',
    road: false,
    trolley: false,
    doorStyles: ['sliding', 'plug'],
    doorSides: ['both', 'left', 'right'],
  },
};

const BASE_CONFIG = {
  packName: 'Мой транспорт - RailFlow',
  name: 'Мой автобус',
  id: 'mypack:mybus',
  author: 'RailFlow',
  license: 'Free, not for sale',
  vehicleClass: 'bus',
  bodyColor: '#2f6f8f',
  accentColor: '#f2c14e',
  length: 11.5,
  width: 2.5,
  height: 3.1,
  collisionWidth: 2.5,
  collisionHeight: 3.1,
  standIn: true,
  articulated: false,
  sections: 'single',
  floorHeight: 0.55,
  wheelbase: 5.7,
  trackWidth: 2.2,
  wheelRadius: 0.5,
  centreOfMass: 1.35,
  maxSteerDegrees: 40,
  rollDegreesPerG: 8,
  gripG: 1.05,
  massKg: 12000,
  enginePowerKw: 120,
  maxDriveForceN: 18000,
  brakeForceN: 60000,
  dragArea: 5.5,
  rollingResistance: 0.014,
  pitchDegreesPerG: 2,
  maxSpeedKmh: 70,
  accel: 1.3,
  brake: 4.8,
  cars: 1,
  consistMode: 'sections',
  trainEd4mHeadLength: 22.38,
  trainEd4mMotorLength: 23.35,
  trainEd4mTrailerLength: 23.33,
  trainEd4mTravel: 0.598,
  trainEd4mPlug: 0.057,
  trainEd4mHalfZone: 0.75,
  trainEd4mHeadPos: 5.81,
  trainEd4mHeadNeg: -8.87,
  trainEd4mMotorPos: 9.31,
  trainEd4mMotorNeg: -9.31,
  trainEd4mTrailerPos: 9.31,
  trainEd4mTrailerNeg: -9.31,
  curveSpeedFactor: 0.7,
  doorConfig: '1-2-1',
  doorStyle: 'swinging',
  doorSide: 'right',
  aperture: 1.2,
  reach: 0.2,
  fold: 0.9,
  inward: true,
  openTicks: 24,
  closeTicks: 24,
  trolleyReach: 6,
  wireHeight: 5.75,
  wireSpacing: 1,
  soundsMode: 'none',
  coreLabel: CORE_INFO.label,
  coreMajor: CORE_INFO.triple[0],
  coreMinor: CORE_INFO.triple[1],
  corePatch: CORE_INFO.triple[2],
};

export const DEFAULT_CONFIG = Object.freeze({ ...BASE_CONFIG });

export const PRESETS = {
  bus: {
    packName: 'Мой автобус - RailFlow',
    name: 'Мой автобус',
    id: 'mypack:mybus',
    vehicleClass: 'bus',
    bodyColor: '#2f6f8f',
    accentColor: '#f2c14e',
    length: 11.5,
    width: 2.5,
    height: 3.1,
    collisionWidth: 2.5,
    collisionHeight: 3.1,
    floorHeight: 0.55,
    wheelbase: 5.7,
    trackWidth: 2.2,
    massKg: 12000,
    enginePowerKw: 120,
    maxDriveForceN: 18000,
    brakeForceN: 60000,
    maxSpeedKmh: 70,
    accel: 1.3,
    brake: 4.8,
    doorConfig: '1-2-1',
    doorStyle: 'swinging',
    doorSide: 'right',
    aperture: 1.15,
    reach: 0.2,
    fold: 0.9,
    inward: true,
    openTicks: 24,
    closeTicks: 24,
  },
  trolleybus: {
    packName: 'Мой троллейбус - RailFlow',
    name: 'Мой троллейбус',
    id: 'mypack:mytrolley',
    vehicleClass: 'trolleybus',
    bodyColor: '#3c7a5a',
    accentColor: '#f4d35e',
    length: 11.9,
    width: 2.5,
    height: 3.25,
    collisionWidth: 2.5,
    collisionHeight: 3.3,
    articulated: false,
    floorHeight: 0.75,
    wheelbase: 6.2,
    trackWidth: 2.2,
    massKg: 14000,
    enginePowerKw: 115,
    maxDriveForceN: 22000,
    brakeForceN: 65000,
    maxSpeedKmh: 70,
    accel: 1.4,
    brake: 4.8,
    doorConfig: '1+1-2+2-2+2',
    doorStyle: 'folding',
    doorSide: 'right',
    aperture: 1.2,
    reach: 0,
    fold: 1,
    inward: true,
    openTicks: 24,
    closeTicks: 24,
    trolleyReach: 6,
    wireHeight: 5.75,
    wireSpacing: 1,
  },
  tram: {
    packName: 'Мой трамвай - RailFlow',
    name: 'Мой трамвай',
    id: 'mypack:mytram',
    vehicleClass: 'tram',
    bodyColor: '#b23a3a',
    accentColor: '#f1e3b5',
    length: 15,
    width: 2.5,
    height: 3.3,
    collisionWidth: 2.5,
    collisionHeight: 3.3,
    standIn: true,
    floorHeight: 0.85,
    cars: 2,
    sections: 'front_rear',
    maxSpeedKmh: 60,
    accel: 1.2,
    brake: 1.1,
    curveSpeedFactor: 0.35,
    doorConfig: '2+2-2+2',
    doorStyle: 'folding',
    doorSide: 'both',
    aperture: 1.3,
    reach: 0,
    fold: 1,
    inward: true,
    openTicks: 24,
    closeTicks: 24,
  },
  train: {
    packName: 'Мой поезд - RailFlow',
    name: 'Мой поезд',
    id: 'mypack:mytrain',
    vehicleClass: 'train',
    bodyColor: '#4c6c8a',
    accentColor: '#f2c14e',
    length: 18,
    width: 2.7,
    height: 3.6,
    collisionWidth: 2.7,
    collisionHeight: 3.6,
    standIn: true,
    floorHeight: 0.9,
    cars: 4,
    consistMode: 'sections',
    sections: 'front_middle_rear',
    maxSpeedKmh: 90,
    accel: 1.2,
    brake: 1.3,
    curveSpeedFactor: 0.7,
    doorConfig: '1-2-1',
    doorStyle: 'plug',
    doorSide: 'both',
    aperture: 1.4,
    reach: 0.16,
    fold: 1,
    inward: true,
    openTicks: 20,
    closeTicks: 20,
  },
};

const NUMERIC_FIELDS = [
  'length', 'width', 'height', 'collisionWidth', 'collisionHeight',
  'floorHeight', 'wheelbase', 'trackWidth', 'wheelRadius', 'centreOfMass',
  'maxSteerDegrees', 'rollDegreesPerG', 'gripG', 'massKg', 'enginePowerKw',
  'maxDriveForceN', 'brakeForceN', 'dragArea', 'rollingResistance',
  'pitchDegreesPerG', 'maxSpeedKmh', 'accel', 'brake', 'cars',
  'trainEd4mHeadLength', 'trainEd4mMotorLength', 'trainEd4mTrailerLength',
  'trainEd4mTravel', 'trainEd4mPlug', 'trainEd4mHalfZone',
  'trainEd4mHeadPos', 'trainEd4mHeadNeg', 'trainEd4mMotorPos',
  'trainEd4mMotorNeg', 'trainEd4mTrailerPos', 'trainEd4mTrailerNeg',
  'curveSpeedFactor', 'aperture', 'reach', 'fold', 'openTicks', 'closeTicks',
  'trolleyReach', 'wireHeight', 'wireSpacing', 'coreMajor', 'coreMinor',
  'corePatch',
];

const ID_RE = /^[a-z_][a-z0-9_]*:[a-z_][a-z0-9_]*$/;
const ID_HALF_RE = /^[a-z_][a-z0-9_]*$/;

function clamp(value, lo, hi) {
  return Math.max(lo, Math.min(hi, value));
}
function numOr(value, fallback) {
  const n = typeof value === 'string' ? Number(value.replace(',', '.')) : Number(value);
  return Number.isFinite(n) ? n : fallback;
}
function round(value, digits = 3) {
  const k = 10 ** digits;
  return Math.round(value * k) / k;
}

export const STYLE_LABELS = {
  folding: 'Ширмовые / складные (folding)',
  swinging: 'Планетарные (swinging)',
  sliding: 'Сдвижные (sliding)',
  plug: 'Прислонно-сдвижные (plug)',
};
export const SIDE_LABELS = { right: 'Правый', left: 'Левый', both: 'Оба борта' };

/**
 * Parse the door configuration string.
 *
 * Non-folding: `1-2-1` — one leaf in the front doorway, two in the middle,
 * one in the rear (LiAZ 4292). Each number is 1 or 2 leaves.
 *
 * Folding (ширмовые): `2+2-2+2` — each hyphen segment is a doorway, each
 * `A+B` is A panels folding to one jamb and B panels to the other; `2+2` is
 * four panels (two left, two right). One or two panels per side are supported,
 * separated by `-`.
 */
export function parseDoorConfig(raw, style = 'swinging', vehicleClass = 'bus') {
  const meta = CLASSES[vehicleClass] ?? CLASSES.bus;
  const errors = [];
  const text = String(raw ?? '').replace(/\s+/g, '').replace(/,/g, '-');
  if (!text) {
    return { ok: false, errors: ['Конфигурация дверей пустая: введите, например, 1-2-1 или 2+2-2+2.'], doorways: [] };
  }
  const segments = text.split('-').filter((s) => s.length > 0);
  if (segments.length === 0) {
    errors.push('Конфигурация дверей пустая.');
  }
  if (segments.length > 6) {
    errors.push('Слишком много проёмов: максимум 6 (каждый проём — свойство railflow:bus_door_N).');
  }
  const doorways = [];
  const folding = style === 'folding';
  segments.slice(0, 6).forEach((segment, index) => {
    if (folding) {
      const match = /^([1-2])\+([1-2])$/.exec(segment);
      if (!match) {
        errors.push(`Проём ${index + 1} («${segment}»): для ширмовых дверей формат «левые+правые», по 1 или 2 ширмы с каждой стороны, например 2+2.`);
        return;
      }
      doorways.push({
        index,
        number: index + 1,
        segment,
        style,
        panelsA: Number(match[1]),
        panelsB: Number(match[2]),
        totalPanels: Number(match[1]) + Number(match[2]),
      });
    } else {
      const match = /^([1-2])$/.exec(segment);
      if (!match) {
        errors.push(`Проём ${index + 1} («${segment}»): для ${STYLE_LABELS[style] ?? style} в проёме 1 или 2 створки; формат 1-2-1.`);
        return;
      }
      doorways.push({
        index,
        number: index + 1,
        segment,
        style,
        leaves: Number(match[1]),
        totalPanels: Number(match[1]),
      });
    }
  });
  return { ok: errors.length === 0, errors, doorways, folding, raw: text, meta };
}

export function fallbackDoorConfig(style = 'swinging', vehicleClass = 'bus') {
  const meta = CLASSES[vehicleClass] ?? CLASSES.bus;
  if (style === 'folding') return '2+2';
  return '1-2-1';
}

export function normalizeConfig(raw = {}) {
  const merged = { ...BASE_CONFIG, ...raw };
  const config = { ...merged };
  for (const key of NUMERIC_FIELDS) {
    config[key] = numOr(merged[key], BASE_CONFIG[key]);
  }
  config.vehicleClass = CLASSES[merged.vehicleClass] ? merged.vehicleClass : 'bus';
  const meta = CLASSES[config.vehicleClass];
  config.consistMode =
    config.vehicleClass === 'train' && merged.consistMode === 'ed4m'
      ? 'ed4m'
      : 'sections';
  if (config.consistMode === 'ed4m') {
    // ED4M mode has its own plug-sliding kinematics, both flanks and walk-in
    // saloon; the generic door fields are kept out of the way.
    config.doorStyle = 'plug';
    config.doorSide = 'both';
    config.standIn = true;
    if (!config.sections || config.sections === 'single') config.sections = 'front_middle_rear';
  }
  config.name = String(merged.name ?? '').trim() || BASE_CONFIG.name;
  config.packName = String(merged.packName ?? '').trim() || `${config.name} - RailFlow`;
  config.id = String(merged.id ?? '').trim().toLowerCase();
  config.author = String(merged.author ?? '').trim() || 'RailFlow';
  config.license = String(merged.license ?? '').trim() || 'Free, not for sale';
  config.bodyColor = /^#[0-9a-fA-F]{6}$/.test(String(merged.bodyColor))
    ? String(merged.bodyColor)
    : BASE_CONFIG.bodyColor;
  config.accentColor = /^#[0-9a-fA-F]{6}$/.test(String(merged.accentColor))
    ? String(merged.accentColor)
    : BASE_CONFIG.accentColor;
  config.standIn = Boolean(merged.standIn);
  config.articulated = meta.road ? Boolean(merged.articulated) : false;
  if (!['single', 'front_rear', 'front_middle_rear'].includes(merged.sections)) {
    config.sections = meta.road ? 'single' : (config.vehicleClass === 'tram' ? 'front_rear' : 'front_middle_rear');
  } else {
    config.sections = meta.road ? 'single' : merged.sections;
  }
  if (!meta.doorStyles.includes(config.doorStyle)) config.doorStyle = meta.doorStyles[0];
  if (!meta.doorSides.includes(config.doorSide)) {
    config.doorSide = meta.road ? 'right' : 'both';
  }
  config.doorConfig = String(merged.doorConfig ?? fallbackDoorConfig(config.doorStyle, config.vehicleClass)).trim();
  if (config.consistMode === 'ed4m' && (!config.doorConfig || config.doorConfig.includes('+'))) {
    config.doorConfig = '2-2';
  }
  config.aperture = clamp(config.aperture, 0.3, 8);
  config.fold = clamp(config.fold, 0, 1);
  config.reach = (config.doorStyle === 'swinging' || config.doorStyle === 'plug')
    ? clamp(config.reach, 0.05, 8)
    : 0;
  config.inward = (config.doorStyle === 'folding' || config.doorStyle === 'swinging')
    ? Boolean(merged.inward)
    : false;
  config.openTicks = Math.max(1, Math.round(config.openTicks));
  config.closeTicks = Math.max(1, Math.round(config.closeTicks));
  config.cars = Math.round(clamp(config.cars, 1, 32));
  config.coreMajor = Math.round(config.coreMajor);
  config.coreMinor = Math.round(config.coreMinor);
  config.corePatch = Math.round(config.corePatch);
  if (config.vehicleClass === 'bus' && merged.soundsMode === 'liaz_core') {
    config.soundsMode = 'liaz_core';
  } else if (!['none', 'liaz_core'].includes(merged.soundsMode)) {
    config.soundsMode = 'none';
  } else {
    config.soundsMode = merged.soundsMode === 'liaz_core' && meta.road && !meta.trolley
      ? 'liaz_core'
      : 'none';
  }

  const errors = [];
  const warnings = [];
  if (!ID_RE.test(config.id)) {
    errors.push('ID должен быть вида namespace:name строчными латинскими буквами: например mypack:mybus.');
  } else {
    const [ns, local] = config.id.split(':');
    if (!ID_HALF_RE.test(ns) || !ID_HALF_RE.test(local)) {
      errors.push('Обе половины ID должны начинаться с буквы или _ и содержать только a-z, 0-9 и _.');
    }
  }
  if (config.name.length > 48) warnings.push('Имя транспорта длиннее 48 символов — в меню может обрезаться.');
  if (config.packName.length > 60) warnings.push('Имя пака длиннее 60 символов — в списке будет тесно.');
  if (!(config.length > 0)) errors.push('Длина должна быть больше 0.');
  if (!(config.width > 0)) errors.push('Ширина должна быть больше 0.');
  if (!(config.height > 0)) errors.push('Высота должна быть больше 0.');
  if (config.collisionWidth <= 0 || config.collisionHeight <= 0) {
    errors.push('Ширина и высота хитбокса должны быть больше 0.');
  }
  if (config.standIn && !(config.floorHeight > 0 && config.floorHeight < config.height)) {
    errors.push('Высота пола для проезда стоя должна быть больше 0 и меньше высоты транспорта.');
  }
  if (!(config.maxSpeedKmh > 0)) errors.push('Макс. скорость должна быть больше 0.');
  if (!(config.accel > 0)) errors.push('Разгон должен быть больше 0.');
  if (!(config.brake > 0)) errors.push('Торможение должно быть больше 0.');
  if (meta.road) {
    if (!(config.wheelbase >= 0.5 && config.wheelbase <= 24)) errors.push('База колёс должна быть 0.5…24 блока.');
    if (!(config.wheelbase < config.length)) errors.push('База колёс должна быть меньше длины кузова.');
    if (!(config.trackWidth > 0 && config.trackWidth <= config.width)) {
      errors.push('Колея должна быть больше 0 и не шире кузова.');
    }
    if (!(config.wheelRadius > 0 && config.wheelRadius * 2 < config.height)) {
      errors.push('Радиус колеса должен быть больше 0 и меньше половины высоты.');
    }
    if (!(config.massKg >= 100 && config.massKg <= 60000)) errors.push('Масса должна быть 100…60000 кг.');
    if (!(config.enginePowerKw >= 0.1 && config.enginePowerKw <= 3000)) errors.push('Мощность должна быть 0.1…3000 кВт.');
    if (!(config.maxDriveForceN >= 100 && config.maxDriveForceN <= 300000)) errors.push('Сила тяги должна быть 100…300000 Н.');
    if (!(config.brakeForceN >= 100 && config.brakeForceN <= 400000)) errors.push('Сила тормозов должна быть 100…400000 Н.');
    if (!(config.maxSteerDegrees > 0 && config.maxSteerDegrees <= 60)) errors.push('Максимальный поворот колёс должен быть 1…60°.');
    if (!(config.rollDegreesPerG >= 0 && config.rollDegreesPerG <= 15)) errors.push('Крен на g должен быть 0…15°.');
    if (!(config.gripG > 0 && config.gripG <= 4)) errors.push('Сцепление (gripG) должно быть 0.1…4.');
    if (config.gripG > 2) warnings.push('gripG больше 2 — нереалистично высокое сцепление.');
    if (meta.trolley) {
      if (!(config.trolleyReach > 0.5 && config.trolleyReach <= 16)) errors.push('Вылет штанги должен быть 0.5…16 блоков назад от центра.');
      if (!(config.wireHeight > 1 && config.wireHeight <= 12)) errors.push('Высота контактного провода должна быть 1…12 блоков.');
      if (!(config.wireSpacing > 0 && config.wireSpacing <= 4)) errors.push('Расстояние между проводами должно быть 0…4 блока.');
      if (config.wireHeight <= config.height) warnings.push('Провод ниже крыши — штангам придётся опускаться, а не подниматься.');
    }
  } else {
    if (!(config.curveSpeedFactor > 0 && config.curveSpeedFactor <= 1)) errors.push('Множитель скорости в кривых должен быть 0…1.');
    if (!(config.cars >= 1 && config.cars <= 32)) errors.push('Вагонов в составе должно быть 1…32.');
  }
  if (config.vehicleClass === 'tram' && config.sections === 'front_middle_rear' && config.cars < 3) {
    warnings.push('Для секций front+middle+rear лучше указать минимум 3 вагона.');
  }
  if (config.consistMode === 'ed4m') {
    for (const [key, label] of [
      ['trainEd4mHeadLength', 'Длина головного Пг'],
      ['trainEd4mMotorLength', 'Длина моторного Мп'],
      ['trainEd4mTrailerLength', 'Длина прицепного Пп'],
      ['trainEd4mTravel', 'Ход створки ED4M'],
    ]) {
      if (!(config[key] > 0)) errors.push(`${label} должна быть больше 0.`);
    }
    if (!(config.trainEd4mPlug >= 0 && config.trainEd4mPlug <= 4)) {
      errors.push('Вынос створки ED4M должен быть 0…4 блока.');
    }
    if (!(config.trainEd4mHalfZone > 0 && config.trainEd4mHalfZone <= 8)) {
      errors.push('Полудлина хитбокса двери должна быть 0…8 блоков.');
    }
    for (const key of ['trainEd4mHeadPos', 'trainEd4mHeadNeg', 'trainEd4mMotorPos', 'trainEd4mMotorNeg', 'trainEd4mTrailerPos', 'trainEd4mTrailerNeg']) {
      if (!(Math.abs(config[key]) <= 32)) errors.push('Координата тамбура должна быть в пределах ±32 блоков.');
    }
  }
  if (!(config.coreMajor >= 0 && config.coreMajor <= 255) ||
      !(config.coreMinor >= 0 && config.coreMinor <= 255) ||
      !(config.corePatch >= 0 && config.corePatch <= 255)) {
    errors.push('Версия Core в манифесте должна состоять из чисел 0…255.');
  }
  const parsed = parseDoorConfig(config.doorConfig, config.doorStyle, config.vehicleClass);
  errors.push(...parsed.errors);
  if (parsed.ok) {
    const totalPanels = parsed.doorways.reduce((sum, d) => sum + d.totalPanels, 0);
    const units = countUnits(parsed.doorways, config);
    if (units > 16) warnings.push('Очень много створок/блоков дверей — проверьте, что модель содержит нужные кости.');
    if (totalPanels > 16) warnings.push('Больше 16 ширм/створок — проверьте конфигурацию.');
  }
  config.doorCount = parsed.ok ? parsed.doorways.length : 0;
  config.doorUnits = parsed.ok ? countUnits(parsed.doorways, config) : 0;
  return { config, errors, warnings, parsed };
}

function countUnits(doorways, cfg) {
  const meta = CLASSES[cfg.vehicleClass];
  const flanks = meta.road ? [cfg.doorSide] : (cfg.doorSide === 'both' ? ['left', 'right'] : [cfg.doorSide]);
  let perFlank = 0;
  for (const d of doorways) {
    if (cfg.doorStyle === 'folding') perFlank += 2;
    else perFlank += d.leaves ?? 1;
  }
  return perFlank * flanks.length;
}

export function createUuids() {
  const gen = () => {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (let i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  };
  return { bpHeader: gen(), bpData: gen(), bpScript: gen(), rpHeader: gen(), rpResource: gen() };
}

/**
 * Shared layout for placeholder geometry, animation expressions and the 3D
 * preview. Units are the things the Studio animates:
 *  - non-folding: one leaf = one nested bone pair `door_rN_a` (arm/hinge) and
 *    `door_rN_b` (leaf);
 *  - folding: one side of a doorway = one unit; `2+2` gives two units with two
 *    panels each (`door_rN_a` outer panel, `door_rN_b` inner panel), `1+1`
 *    gives two units with one panel each (`door_rN_a` only).
 */
export function computeLayout(cfg) {
  const meta = CLASSES[cfg.vehicleClass] ?? CLASSES.bus;
  let parsed = parseDoorConfig(cfg.doorConfig, cfg.doorStyle, cfg.vehicleClass);
  if (!parsed.ok) {
    parsed = parseDoorConfig(fallbackDoorConfig(cfg.doorStyle, cfg.vehicleClass), cfg.doorStyle, cfg.vehicleClass);
  }
  const folding = cfg.doorStyle === 'folding';
  const bodyBottom = meta.road
    ? Math.max(0.25, cfg.floorHeight - 0.2)
    : Math.max(0.35, Math.min(0.6, cfg.height * 0.15));
  const halfW = cfg.width / 2;
  const halfL = cfg.length / 2;
  const doorMargin = Math.min(cfg.length * 0.16, 1.3);
  const span = Math.max(0, cfg.length - 2 * doorMargin);
  const doorZs = parsed.doorways.map((_, i) => {
    const t = parsed.doorways.length === 1 ? 0.5 : i / (parsed.doorways.length - 1);
    return round(-halfL + doorMargin + span * t, 3);
  });
  const flanks = meta.road
    ? [cfg.doorSide]
    : (cfg.doorSide === 'both' ? ['left', 'right'] : [cfg.doorSide]);
  const units = [];
  const doorways = [];
  let unitIndex = 0;
  for (const flank of flanks) {
    const sideX = flank === 'left' ? halfW : -halfW;
    const xIn = flank === 'left' ? -1 : 1;
    const sideSign = flank === 'right' ? 1 : -1;
    parsed.doorways.forEach((doorway, dIndex) => {
      const zc = doorZs[dIndex];
      if (!meta.road) {
        if (!doorways[dIndex]) {
          doorways[dIndex] = {
            index: dIndex,
            number: doorway.number,
            zCenter: zc,
            totalPanels: doorway.totalPanels,
            left: undefined,
            right: undefined,
          };
        }
      }
      if (folding) {
        const sides = [doorway.panelsA, doorway.panelsB];
        sides.forEach((panels, groupIndex) => {
          unitIndex += 1;
          const hingeDir = groupIndex === 0 ? 1 : -1;
          const zHinge = groupIndex === 0 ? zc - cfg.aperture / 2 : zc + cfg.aperture / 2;
          const sideWidth = cfg.aperture / 2;
          const leafWidth = sideWidth / panels;
          const zJunction = zHinge + hingeDir * leafWidth;
          units.push({
            index: unitIndex,
            doorwayIndex: dIndex,
            doorwayNumber: dIndex + 1,
            style: cfg.doorStyle,
            folding: true,
            panels,
            groupIndex,
            flank,
            side: flank,
            sideX,
            xIn,
            sideSign,
            zCenter: zc,
            zHinge,
            zJunction,
            leafWidth,
            hingeDir,
            zMin: Math.min(zHinge, zHinge + hingeDir * sideWidth),
            zMax: Math.max(zHinge, zHinge + hingeDir * sideWidth),
            variable: meta.road ? `v.rf_bd${dIndex + 1}` : `v.rf_door_${flank}`,
            logicalOuter: `door_r${unitIndex}_a`,
            logicalInner: `door_r${unitIndex}_b`,
            needsInner: panels >= 2,
            defaultOuter: `door_r${unitIndex}_a`,
            defaultInner: `door_r${unitIndex}_b`,
          });
        });
      } else {
        const leaves = doorway.leaves ?? 1;
        for (let i = 0; i < leaves; i++) {
          unitIndex += 1;
          const leafWidth = cfg.aperture / leaves;
          let hingeDir = 1;
          let zHinge = zc - cfg.aperture / 2;
          if (leaves === 2 && i === 1) {
            hingeDir = -1;
            zHinge = zc + cfg.aperture / 2;
          }
          const zCenter = zHinge + hingeDir * leafWidth / 2;
          units.push({
            index: unitIndex,
            doorwayIndex: dIndex,
            doorwayNumber: dIndex + 1,
            style: cfg.doorStyle,
            folding: false,
            panels: 1,
            groupIndex: i,
            leafIndex: i,
            flank,
            side: flank,
            sideX,
            xIn,
            sideSign,
            zCenterDoor: zc,
            zCenter,
            zHinge,
            leafWidth,
            hingeDir,
            zMin: Math.min(zHinge, zHinge + hingeDir * leafWidth),
            zMax: Math.max(zHinge, zHinge + hingeDir * leafWidth),
            variable: meta.road ? `v.rf_bd${dIndex + 1}` : `v.rf_door_${flank}`,
            logicalOuter: `door_r${unitIndex}_a`,
            logicalInner: `door_r${unitIndex}_b`,
            needsInner: true,
            defaultOuter: `door_r${unitIndex}_a`,
            defaultInner: `door_r${unitIndex}_b`,
          });
        }
      }
      if (meta.road) {
        doorways[dIndex] = {
          index: dIndex,
          number: doorway.number,
          zCenter: zc,
          segment: doorway.segment,
          totalPanels: doorway.totalPanels,
        };
      } else {
        doorways[dIndex][flank] = zc;
      }
    });
  }
  const poles = meta.trolley
    ? (() => {
        const zMount = round(-Math.min(1.2, cfg.length * 0.08), 3);
        const zTip = round(cfg.trolleyReach, 3);
        const x = round(cfg.width * 0.12, 3);
        const y = round(cfg.height + 0.04, 3);
        return {
          zMount, zTip, y,
          left: { x, y, z: zMount },
          right: { x: -x, y, z: zMount },
        };
      })()
    : null;
  return {
    meta, parsed, folding, bodyBottom, halfW, halfL, doorMargin, doorZs, doorways, units, poles, flanks,
  };
}

/** Logical bones required for animation and preview mapping. */
export function requiredBones(cfg, layout) {
  const meta = layout.meta;
  if (cfg.consistMode === 'ed4m' && !meta.road) {
    return [
      { logical: 'ed4m_door_left_p', defaultName: 'door_left_p', kind: 'door', group: 'Двери ED4M · левый борт', label: 'Левая сторона — створка +Z (door_left_p)', optional: false },
      { logical: 'ed4m_door_left_n', defaultName: 'door_left_n', kind: 'door', group: 'Двери ED4M · левый борт', label: 'Левая сторона — створка −Z (door_left_n)', optional: false },
      { logical: 'ed4m_door_right_p', defaultName: 'door_right_p', kind: 'door', group: 'Двери ED4M · правый борт', label: 'Правая сторона — створка +Z (door_right_p)', optional: false },
      { logical: 'ed4m_door_right_n', defaultName: 'door_right_n', kind: 'door', group: 'Двери ED4M · правый борт', label: 'Правая сторона — створка −Z (door_right_n)', optional: false },
      { logical: 'ed4m_pantograph', defaultName: 'pantograph', kind: 'pantograph', group: 'Токоприёмник', label: 'Токоприёмник — складывание (pantograph)', optional: true },
      { logical: 'ed4m_bogie_f', defaultName: 'bogie_f', kind: 'wheel', group: 'Тележки и колёса', label: 'Передняя тележка (bogie_f)', optional: true },
      { logical: 'ed4m_bogie_r', defaultName: 'bogie_r', kind: 'wheel', group: 'Тележки и колёса', label: 'Задняя тележка (bogie_r)', optional: true },
      { logical: 'ed4m_wheel_1', defaultName: 'wheel_1', kind: 'wheel', group: 'Тележки и колёса', label: 'Колесо 1 (wheel_1)', optional: true },
      { logical: 'ed4m_wheel_2', defaultName: 'wheel_2', kind: 'wheel', group: 'Тележки и колёса', label: 'Колесо 2 (wheel_2)', optional: true },
      { logical: 'ed4m_wheel_3', defaultName: 'wheel_3', kind: 'wheel', group: 'Тележки и колёса', label: 'Колесо 3 (wheel_3)', optional: true },
      { logical: 'ed4m_wheel_4', defaultName: 'wheel_4', kind: 'wheel', group: 'Тележки и колёса', label: 'Колесо 4 (wheel_4)', optional: true },
    ];
  }
  const list = [];
  for (const unit of layout.units) {
    const label = `двер${unit.doorwayNumber} · ${unit.folding ? (unit.groupIndex === 0 ? 'A' : 'B') : 'створка ' + (unit.leafIndex + 1)}`;
    list.push({
      logical: unit.logicalOuter,
      defaultName: unit.defaultOuter,
      kind: 'door',
      group: `Двери`,
      label: `${label} — рычаг/петля`,
      optional: false,
      unit,
    });
    if (unit.needsInner) {
      list.push({
        logical: unit.logicalInner,
        defaultName: unit.defaultInner,
        kind: 'door',
        group: `Двери`,
        label: `${label} — полотно/внутренняя ширма`,
        optional: false,
        unit,
      });
    }
  }
  if (meta.road) {
    for (const [logical, label] of [
      ['wheel_fl', 'Переднее левое колесо'],
      ['wheel_fr', 'Переднее правое колесо'],
      ['wheel_bl', 'Заднее левое колесо'],
      ['wheel_br', 'Заднее правое колесо'],
    ]) {
      list.push({ logical, defaultName: logical, kind: 'wheel', group: 'Колёса', label, optional: true });
    }
  }
  if (meta.trolley) {
    for (const [logical, label] of [
      ['pole_l', 'Левая штанга — поворот'],
      ['pole_l_arm', 'Левая штанга — наклон'],
      ['pole_r', 'Правая штанга — поворот'],
      ['pole_r_arm', 'Правая штанга — наклон'],
    ]) {
      list.push({ logical, defaultName: logical, kind: 'pole', group: 'Штанги', label, optional: true });
    }
  }
  if (cfg.articulated) {
    list.push({
      logical: 'articulation',
      defaultName: 'articulation',
      kind: 'articulation',
      group: 'Гармошка',
      label: 'Кость гармошки / прицепа',
      optional: false,
    });
  }
  return list;
}

export function autoMapBones(cfg, layout, boneNames) {
  const names = new Set(boneNames ?? []);
  const mapping = {};
  for (const item of requiredBones(cfg, layout)) {
    if (names.has(item.defaultName)) mapping[item.logical] = item.defaultName;
    else if (names.has(item.logical)) mapping[item.logical] = item.logical;
    else mapping[item.logical] = '';
  }
  return mapping;
}

function mergeMapping(required, modelBones, rawMapping) {
  const names = new Set(modelBones ?? []);
  const mapping = {};
  for (const item of required) {
    const candidate = rawMapping && typeof rawMapping[item.logical] === 'string'
      ? rawMapping[item.logical]
      : '';
    if (candidate && names.has(candidate)) mapping[item.logical] = candidate;
    else if (names.has(item.defaultName)) mapping[item.logical] = item.defaultName;
    else if (names.has(item.logical)) mapping[item.logical] = item.logical;
    else mapping[item.logical] = '';
  }
  return mapping;
}

/** Numeric motion of one door unit at progress 0..1 (used by preview). */
export function unitMotion(cfg, layout, unit, open) {
  const p = clamp(open, 0, 1);
  const meta = layout.meta;
  if (unit.folding) {
    const inwardSign = cfg.inward ? 1 : -1;
    const outerAngle = 90 * unit.xIn * unit.hingeDir * inwardSign * cfg.fold;
    // The inner leaf folds back relative to its hinge. It must follow the
    // hinge direction too: A leaves (+hinge) fold one way, B leaves (-hinge)
    // the other, exactly like the real Tatra / ZiU folding kinematics.
    const innerAngle = -2 * outerAngle;
    return {
      outer: { rotY: p * outerAngle, posX: 0, posZ: 0 },
      inner: unit.needsInner ? { rotY: p * innerAngle } : null,
    };
  }
  const sign = unit.sideSign;
  const swing = cfg.doorStyle === 'swinging' ? 1 : 0;
  const sliding = cfg.doorStyle === 'sliding' ? 1 : 0;
  const plug = cfg.doorStyle === 'plug' ? 1 : 0;
  const swingDir = 1 - 2 * (cfg.inward ? 1 : 0);
  const hinge = unit.hingeDir;
  const reach = meta.road ? cfg.reach : cfg.reach;
  const outerRot = p * hinge * (-60 * sign * swingDir) * swing;
  const innerRot = p * hinge * (150 * sign * swingDir) * swing;
  const posX = -sign * reach * p * swing * swingDir - sign * reach * clamp(p * 4, 0, 1) * plug;
  const posZ = unit.leafWidth * p * (sliding + plug) * hinge;
  return {
    outer: { rotY: outerRot, posX: posX * 16, posZ: posZ * 16 },
    inner: { rotY: innerRot },
  };
}

/** Build expressions for a unit; coefficients come from the same formulas as unitMotion. */
function unitExpressions(cfg, layout, unit) {
  const v = unit.variable;
  const meta = layout.meta;
  if (unit.folding) {
    const inwardSign = cfg.inward ? 1 : -1;
    const outerAngle = 90 * unit.xIn * unit.hingeDir * inwardSign * cfg.fold;
    const innerAngle = -2 * outerAngle;
    const outer = { rotation: [0, `${v} * ${round(outerAngle, 3)}`, 0] };
    const inner = unit.needsInner ? { rotation: [0, `${v} * ${round(innerAngle, 3)}`, 0] } : null;
    return { outer, inner };
  }
  const sign = unit.sideSign;
  const swing = cfg.doorStyle === 'swinging' ? 1 : 0;
  const sliding = cfg.doorStyle === 'sliding' ? 1 : 0;
  const plug = cfg.doorStyle === 'plug' ? 1 : 0;
  const swingDir = 1 - 2 * (cfg.inward ? 1 : 0);
  const hinge = unit.hingeDir;
  const reach = cfg.reach;
  const outerRot = hinge * (-60 * sign * swingDir) * swing;
  const innerRot = hinge * (150 * sign * swingDir) * swing;
  const posXTerms = [];
  if (swing) posXTerms.push(`${v} * ${round(-16 * sign * reach * swingDir, 3)}`);
  if (plug) posXTerms.push(`math.clamp(${v} * 4, 0, 1) * ${round(-16 * sign * reach, 3)}`);
  const posXExpr = posXTerms.length === 0 ? '0' : posXTerms.join(' + ');
  const posZCoef = round(16 * unit.leafWidth * (sliding + plug) * hinge, 3);
  const posZExpr = posZCoef === 0 ? '0' : `${v} * ${posZCoef}`;
  const outer = { rotation: [0, `${v} * ${round(outerRot, 3)}`, 0] };
  if (posXTerms.length > 0 || posZCoef !== 0) outer.position = [posXExpr, 0, posZExpr];
  const inner = { rotation: [0, `${v} * ${round(innerRot, 3)}`, 0] };
  return { outer, inner };
}

export function buildDoorsAnimation(cfg, layout, mapping) {
  const meta = layout.meta;
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  if (cfg.consistMode === 'ed4m' && !meta.road) {
    const bones = {};
    const put = (logical, bone) => {
      const name = mapping[logical];
      if (name) bones[name] = bone;
    };
    put('ed4m_door_left_p', { position: ['16 * v.rf_out_l', 0, '16 * v.rf_slide_l'] });
    put('ed4m_door_left_n', { position: ['16 * v.rf_out_l', 0, '-16 * v.rf_slide_l'] });
    put('ed4m_door_right_p', { position: ['-16 * v.rf_out_r', 0, '16 * v.rf_slide_r'] });
    put('ed4m_door_right_n', { position: ['-16 * v.rf_out_r', 0, '-16 * v.rf_slide_r'] });
    return {
      format_version: '1.10.0',
      animations: {
        [`animation.${ns}.${local}.doors`]: { loop: true, bones },
      },
    };
  }
  const bones = {};
  for (const unit of layout.units) {
    const exp = unitExpressions(cfg, layout, unit);
    const outerName = mapping[unit.logicalOuter];
    if (outerName) bones[outerName] = exp.outer;
    if (exp.inner) {
      const innerName = mapping[unit.logicalInner];
      if (innerName) bones[innerName] = exp.inner;
    }
  }
  if (meta.trolley) {
    const map = (logical) => mapping[logical] || '';
    const l = map('pole_l');
    const la = map('pole_l_arm');
    const r = map('pole_r');
    const ra = map('pole_r_arm');
    if (l) bones[l] = { rotation: [0, 'v.rf_tly_l', 0] };
    if (la) bones[la] = { rotation: ['-v.rf_tlp_l', 0, 0] };
    if (r) bones[r] = { rotation: [0, 'v.rf_tly_r', 0] };
    if (ra) bones[ra] = { rotation: ['-v.rf_tlp_r', 0, 0] };
  }
  if (cfg.articulated) {
    const art = mapping.articulation;
    if (art) bones[art] = { rotation: [0, 'v.rf_art', 0] };
  }
  return {
    format_version: '1.10.0',
    animations: {
      [`animation.${ns}.${local}.doors`]: { loop: true, bones },
    },
  };
}

export function buildWheelsAnimation(cfg, layout, mapping) {
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  if (cfg.consistMode === 'ed4m' && !layout.meta.road) {
    const bones = {};
    for (const bogie of ['ed4m_bogie_f', 'ed4m_bogie_r']) {
      const name = mapping[bogie];
      if (name) bones[name] = { rotation: [0, 'v.rf_bogie_yaw', 0] };
    }
    for (const n of [1, 2, 3, 4]) {
      const name = mapping[`ed4m_wheel_${n}`];
      if (name) bones[name] = { rotation: ['v.rf_wheel_spin', 0, 0] };
    }
    if (Object.keys(bones).length === 0) return null;
    return {
      format_version: '1.10.0',
      animations: {
        [`animation.${ns}.${local}.wheels`]: { loop: true, bones },
      },
    };
  }
  if (!layout.meta.road) return null;
  const bones = {};
  for (const logical of ['wheel_fl', 'wheel_fr', 'wheel_bl', 'wheel_br']) {
    const actual = mapping[logical];
    if (!actual) continue;
    const steer = logical === 'wheel_fl' || logical === 'wheel_fr';
    bones[actual] = { rotation: ['v.rf_spin', steer ? '-v.rf_steer' : 0, 0] };
  }
  if (Object.keys(bones).length === 0) return null;
  return {
    format_version: '1.10.0',
    animations: {
      [`animation.${ns}.${local}.wheels`]: { loop: true, bones },
    },
  };
}

// ---------------------------------------------------------------------------
// Geometry parsing, bounds and upload sanitising
// ---------------------------------------------------------------------------

export function geometryMain(geometry) {
  if (!geometry || !Array.isArray(geometry['minecraft:geometry'])) return null;
  return geometry['minecraft:geometry'][0] ?? null;
}

export function geometryBoneNames(geometry) {
  const main = geometryMain(geometry);
  if (!main || !Array.isArray(main.bones)) return [];
  return main.bones.map((b) => b.name).filter((n) => typeof n === 'string');
}

/**
 * Guess which flank an uploaded model's doors sit on. RailFlow/Bedrock models
 * are authored with the nose at -Z: right side = -X, left side = +X. Only a
 * model whose door bones (or door meshes, when a pivot is centred) are all on
 * one flank returns that side; mixed/centred returns null.
 */
export function inferDoorSide(geometry) {
  const main = geometryMain(geometry);
  if (!main || !Array.isArray(main.bones)) return null;
  let left = 0, right = 0;
  for (const bone of main.bones) {
    const name = typeof bone?.name === 'string' ? bone.name : '';
    if (!/^door/i.test(name)) continue;
    let x = Array.isArray(bone.pivot) ? Number(bone.pivot[0]) : NaN;
    if ((!Number.isFinite(x) || Math.abs(x) < 1) && Array.isArray(bone.poly_mesh?.positions)) {
      const positions = bone.poly_mesh.positions;
      let sum = 0, count = 0;
      for (const p of positions) {
        if (Array.isArray(p) && Number.isFinite(Number(p[0]))) { sum += Number(p[0]); count += 1; }
      }
      if (count > 0) x = sum / count;
    }
    if (!Number.isFinite(x) || Math.abs(x) < 1) continue;
    if (x < 0) right += 1; else left += 1;
  }
  if (right > 0 && left === 0) return 'right';
  if (left > 0 && right === 0) return 'left';
  return null;
}

export function geometryStats(geometry) {
  const main = geometryMain(geometry);
  if (!main) return null;
  const bones = Array.isArray(main.bones) ? main.bones : [];
  let cubes = 0;
  let polys = 0;
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (const bone of bones) {
    if (Array.isArray(bone.cubes)) cubes += bone.cubes.length;
    for (const cube of bone.cubes ?? []) {
      const o = cube.origin ?? [0, 0, 0];
      const s = cube.size ?? [0, 0, 0];
      for (const sx of [o[0], o[0] + s[0]]) {
        for (const sy of [o[1], o[1] + s[1]]) {
          for (const sz of [o[2], o[2] + s[2]]) {
            minX = Math.min(minX, sx); maxX = Math.max(maxX, sx);
            minY = Math.min(minY, sy); maxY = Math.max(maxY, sy);
            minZ = Math.min(minZ, sz); maxZ = Math.max(maxZ, sz);
          }
        }
      }
    }
    const pm = bone.poly_mesh;
    if (pm && Array.isArray(pm.positions)) {
      polys += Array.isArray(pm.polys) ? pm.polys.length : 0;
      for (const p of pm.positions) {
        minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]);
        minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]);
        minZ = Math.min(minZ, p[2]); maxZ = Math.max(maxZ, p[2]);
      }
    }
  }
  const hasBounds = Number.isFinite(minX);
  return {
    bones: bones.length,
    cubes,
    polys,
    identifier: main.description?.identifier ?? '',
    textureWidth: main.description?.texture_width ?? 64,
    textureHeight: main.description?.texture_height ?? 64,
    bounds: hasBounds ? {
      min: [minX, minY, minZ],
      max: [maxX, maxY, maxZ],
      size: [(maxX - minX) / 16, (maxY - minY) / 16, (maxZ - minZ) / 16],
    } : null,
  };
}

export function parseGeoJsonText(text) {
  try {
    const data = JSON.parse(text);
    const main = geometryMain(data);
    if (!main || !Array.isArray(main.bones)) {
      return { ok: false, error: 'В файле нет minecraft:geometry[0].bones — это не модель Bedrock .geo.json.' };
    }
    return { ok: true, geometry: data, stats: geometryStats(data) };
  } catch (error) {
    return { ok: false, error: `Не удалось разобрать JSON модели: ${error.message}` };
  }
}

export function sanitizeGeometry(geometry, cfg) {
  const geoId = `geometry.${cfg.id.replace(':', '.')}`;
  const list = geometry['minecraft:geometry'];
  const first = list[0];
  return {
    ...geometry,
    'minecraft:geometry': [
      {
        ...first,
        description: {
          ...(first.description ?? {}),
          identifier: geoId,
        },
      },
      ...list.slice(1),
    ],
  };
}

// ---------------------------------------------------------------------------
// Procedural texture / icon PNG writer (no DOM/canvas)
// ---------------------------------------------------------------------------

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
}
function mixRgb(a, b, t) {
  return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)];
}
function rgbaAt(x, y, cfg) {
  const body = hexToRgb(cfg.bodyColor);
  const accent = hexToRgb(cfg.accentColor);
  const windowCol = [34, 48, 64];
  const dark = [27, 30, 36];
  if (x < 32 && y < 32) {
    const shade = y < 5 ? 1.18 : y > 26 ? 0.82 : 1;
    const c = body.map((v) => clamp(Math.round(v * shade), 0, 255));
    if (y === 4) return [...mixRgb(c, [255, 255, 255], 0.25), 255];
    return [...c, 255];
  }
  if (x >= 32 && y < 32) {
    const lx = x - 32;
    if (y < 4 || y > 27) return [...mixRgb(body, [0, 0, 0], 0.25), 255];
    if (lx % 16 === 0 || lx === 31) return [...mixRgb(windowCol, [255, 255, 255], 0.35), 255];
    if (y === 5) return [...mixRgb(windowCol, [255, 255, 255], 0.25), 255];
    return [...windowCol, 255];
  }
  if (x < 32 && y >= 32) {
    const lx = x;
    const ly = y - 32;
    if (lx < 2 || lx > 29 || ly < 2 || ly > 29) return [...mixRgb(accent, [0, 0, 0], 0.38), 255];
    if (ly > 18 && ly < 26) return [...mixRgb(windowCol, accent, 0.15), 255];
    if (ly === 10) return [...mixRgb(accent, [255, 255, 255], 0.35), 255];
    return [...accent, 255];
  }
  const lx = x - 32;
  const ly = y - 32;
  if ((lx - 16) ** 2 + (ly - 16) ** 2 < 16 && lx > 8 && lx < 24 && ly > 8 && ly < 24) {
    return [...mixRgb(dark, [160, 166, 176], 0.45), 255];
  }
  return [...dark, 255];
}

function crc32Table() {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
}
const CRC_TABLE = crc32Table();
export function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function adler32(bytes) {
  let a = 1, b = 0;
  for (let i = 0; i < bytes.length; i++) {
    a = (a + bytes[i]) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}
function concatBytes(parts) {
  const length = parts.reduce((sum, p) => sum + p.length, 0);
  const out = new Uint8Array(length);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}
function u32be(value) {
  return new Uint8Array([(value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255]);
}
function pngChunk(type, data) {
  const name = new TextEncoder().encode(type);
  return concatBytes([u32be(data.length), name, data, u32be(crc32(concatBytes([name, data])))]);
}
export function encodePng(width, height, rgba) {
  const raw = new Uint8Array(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    raw[y * (1 + width * 4)] = 0;
    raw.set(rgba.subarray(y * width * 4, (y + 1) * width * 4), y * (1 + width * 4) + 1);
  }
  const blocks = [];
  let pos = 0;
  while (pos < raw.length) {
    const size = Math.min(65535, raw.length - pos);
    const last = pos + size >= raw.length ? 1 : 0;
    blocks.push(new Uint8Array([last, size & 255, (size >>> 8) & 255, ~size & 255, (~size >>> 8) & 255]));
    blocks.push(raw.subarray(pos, pos + size));
    pos += size;
  }
  const zlib = concatBytes([new Uint8Array([0x78, 0x01]), ...blocks, u32be(adler32(raw))]);
  const ihdr = concatBytes([u32be(width), u32be(height), new Uint8Array([8, 6, 0, 0, 0])]);
  return concatBytes([
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib),
    pngChunk('IEND', new Uint8Array()),
  ]);
}

export function buildTexturePng(cfg) {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [r, g, b, a] = rgbaAt(x, y, cfg);
      const off = (y * size + x) * 4;
      data[off] = r; data[off + 1] = g; data[off + 2] = b; data[off + 3] = a;
    }
  }
  return encodePng(size, size, data);
}

function putRect(data, size, x0, y0, w, h, rgb) {
  const x1 = clamp(Math.round(x0), 0, size);
  const y1 = clamp(Math.round(y0), 0, size);
  const x2 = clamp(Math.round(x0 + w), 0, size);
  const y2 = clamp(Math.round(y0 + h), 0, size);
  for (let y = y1; y < y2; y++) {
    for (let x = x1; x < x2; x++) {
      const off = (y * size + x) * 4;
      data[off] = rgb[0]; data[off + 1] = rgb[1]; data[off + 2] = rgb[2]; data[off + 3] = 255;
    }
  }
}
function putCircle(data, size, cx, cy, r, rgb) {
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      if ((x - cx) ** 2 + (y - cy) ** 2 > r * r) continue;
      const off = (y * size + x) * 4;
      data[off] = rgb[0]; data[off + 1] = rgb[1]; data[off + 2] = rgb[2]; data[off + 3] = 255;
    }
  }
}

export function buildIconPng(cfg) {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  const bg = [24, 32, 42];
  const grid = [34, 48, 62];
  const body = hexToRgb(cfg.bodyColor);
  const accent = hexToRgb(cfg.accentColor);
  const windowCol = [40, 58, 78];
  const dark = [20, 23, 28];
  putRect(data, size, 0, 0, size, size, bg);
  for (let y = 0; y < size; y += 16) putRect(data, size, 0, y, size, 1, grid);
  for (let x = 0; x < size; x += 16) putRect(data, size, x, 0, 1, size, grid);
  const cls = cfg.vehicleClass;
  const isRail = cls === 'tram' || cls === 'train';
  if (isRail) {
    putRect(data, size, 18, 104, 92, 4, dark);
    putRect(data, size, 18, 113, 92, 4, dark);
    for (let x = 22; x < 108; x += 14) putRect(data, size, x, 108, 5, 5, [95, 74, 52]);
  } else {
    putRect(data, size, 10, 101, 108, 10, [75, 85, 96]);
    for (let x = 22; x < 100; x += 24) putRect(data, size, x, 103, 12, 2, [200, 200, 200]);
  }
  if (cls === 'trolleybus') {
    putRect(data, size, 38, 14, 3, 34, [215, 220, 225]);
    putRect(data, size, 86, 14, 3, 34, [215, 220, 225]);
    putRect(data, size, 20, 12, 88, 2, [130, 140, 150]);
  }
  if (cls === 'tram') {
    putRect(data, size, 62, 18, 3, 26, [215, 220, 225]);
    putRect(data, size, 47, 18, 33, 3, [215, 220, 225]);
  }
  putRect(data, size, 22, 36, 84, 58, body);
  putRect(data, size, 28, 44, 72, 24, windowCol);
  putRect(data, size, 34, 48, 25, 16, [62, 88, 115]);
  putRect(data, size, 69, 48, 25, 16, [62, 88, 115]);
  putRect(data, size, 22, 76, 84, 7, accent);
  putRect(data, size, 30, 86, 14, 6, [255, 228, 150]);
  putRect(data, size, 84, 86, 14, 6, [255, 228, 150]);
  putRect(data, size, 24, 92, 80, 4, mixRgb(body, [0, 0, 0], 0.35));
  putRect(data, size, 30, 92, 15, 12, dark);
  putRect(data, size, 83, 92, 15, 12, dark);
  putCircle(data, size, 37, 98, 4, [130, 138, 148]);
  putCircle(data, size, 91, 98, 4, [130, 138, 148]);
  putCircle(data, size, 32, 83, 2, [255, 240, 190]);
  putCircle(data, size, 96, 83, 2, [255, 240, 190]);
  return encodePng(size, size, data);
}

// ---------------------------------------------------------------------------
// JSON with Bedrock float literals
// ---------------------------------------------------------------------------

class FloatLit {
  constructor(value) { this.value = value; }
}
function F(value) { return new FloatLit(value); }

export function jsonText(value, indent = 0) {
  if (value instanceof FloatLit) {
    return Number.isInteger(value.value) ? `${value.value}.0` : String(value.value);
  }
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : '0';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'string') return JSON.stringify(value);
  const pad = '  '.repeat(indent);
  const childPad = '  '.repeat(indent + 1);
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    const short = value.every((v) => !(v && typeof v === 'object'));
    if (short && value.length <= 8) return `[${value.map((v) => jsonText(v, 0)).join(', ')}]`;
    return `[\n${value.map((v) => `${childPad}${jsonText(v, indent + 1)}`).join(',\n')}\n${pad}]`;
  }
  const keys = Object.keys(value).filter((k) => value[k] !== undefined);
  if (keys.length === 0) return '{}';
  return `{\n${keys.map((k) => `${childPad}${JSON.stringify(k)}: ${jsonText(value[k], indent + 1)}`).join(',\n')}\n${pad}}`;
}

function floatProp(min, max, fallback = 0) {
  return { type: 'float', range: [F(min), F(max)], default: F(fallback), client_sync: true };
}
function boolProp(fallback = false) {
  return { type: 'bool', default: Boolean(fallback), client_sync: true };
}

// ---------------------------------------------------------------------------
// Placeholder geometry (used until a real .geo.json is uploaded)
// ---------------------------------------------------------------------------

const FACE_UVS = {
  body: [0, 0, 32, 32],
  window: [32, 0, 32, 32],
  door: [0, 32, 32, 32],
  dark: [32, 32, 32, 32],
};
function cube(origin, size, region = 'body') {
  const [u, v, w, h] = FACE_UVS[region];
  const uv = {};
  for (const face of ['north', 'south', 'east', 'west', 'up', 'down']) {
    uv[face] = { uv: [u, v], uv_size: [w, h] };
  }
  return { origin: origin.map((n) => round(n, 2)), size: size.map((n) => round(n, 2)), uv };
}

export function buildPlaceholderGeometry(cfg, layout = computeLayout(cfg)) {
  const meta = layout.meta;
  const W = cfg.width;
  const L = cfg.length;
  const H = cfg.height;
  const bottom = layout.bodyBottom;
  const bodyCubes = [];
  bodyCubes.push(cube([-W * 8, bottom * 16, -L * 8], [W * 16, (H - bottom) * 16, L * 16], 'body'));
  if (L > 2.2) {
    const winY0 = (H * 0.56) * 16;
    const winH = (H * 0.24) * 16;
    const winZ0 = (-L / 2 + 0.35) * 16;
    const winLen = (L - 0.7) * 16;
    bodyCubes.push(cube([W * 8, winY0, winZ0], [0.8, winH, winLen], 'window'));
    bodyCubes.push(cube([-W * 8 - 0.8, winY0, winZ0], [0.8, winH, winLen], 'window'));
  }
  if (meta.road) {
    bodyCubes.push(cube([-W * 6, Math.max(0.1, bottom - 0.16) * 16, -L * 7], [W * 12, 0.16 * 16, L * 14], 'dark'));
  } else {
    for (const z of [-L * 0.27, L * 0.27]) {
      bodyCubes.push(cube([-W * 6, 0.08 * 16, z * 16 - 2.2 * 16], [W * 12, 0.38 * 16, 4.4 * 16], 'dark'));
    }
  }
  const bones = [
    { name: 'root', pivot: [0, 0, 0] },
    { name: 'body', parent: 'root', pivot: [0, 0, 0], cubes: bodyCubes },
  ];
  const doorY0 = (bottom + 0.04) * 16;
  const doorTop = (H - 0.08) * 16;
  const doorH = Math.max(1, doorTop - doorY0);
  const doorMidY = (doorY0 + doorTop) / 2;

  if (meta.road) {
    for (const [name, xSign] of [['wheel_fl', 1], ['wheel_fr', -1], ['wheel_bl', 1], ['wheel_br', -1]]) {
      const front = name.includes('_f') ? -1 : 1;
      const wx = (xSign * cfg.trackWidth / 2) * 16;
      const wz = (front * cfg.wheelbase / 2) * 16;
      const wy = cfg.wheelRadius * 16;
      const thick = Math.max(3, Math.min(0.32 * 16, cfg.width * 1.2));
      const diam = cfg.wheelRadius * 2 * 16;
      bones.push({
        name,
        parent: 'root',
        pivot: [round(wx, 2), round(wy, 2), round(wz, 2)],
        cubes: [cube([wx - thick / 2, wy - diam / 2, wz - diam / 2], [thick, diam, diam], 'dark')],
      });
    }
  }
  for (const unit of layout.units) {
    const sidePx = unit.sideX * 16;
    const x0 = unit.side === 'left' ? sidePx : sidePx - 1.2;
    if (unit.folding) {
      const z0 = unit.zHinge * 16;
      const z1 = unit.zJunction * 16;
      const length = Math.abs(z1 - z0);
      const outerCube = cube([x0, doorY0, Math.min(z0, z1)], [1.2, doorH, length], 'door');
      bones.push({
        name: unit.logicalOuter,
        parent: 'body',
        pivot: [round(sidePx, 2), round(doorMidY, 2), round(z0, 2)],
        cubes: [outerCube],
      });
      if (unit.panels >= 2) {
        const z2 = z1 + unit.hingeDir * unit.leafWidth * 16;
        const innerCube = cube([x0, doorY0, Math.min(z1, z2)], [1.2, doorH, Math.abs(z2 - z1)], 'door');
        bones.push({
          name: unit.logicalInner,
          parent: unit.logicalOuter,
          pivot: [round(sidePx, 2), round(doorMidY, 2), round(z1, 2)],
          cubes: [innerCube],
        });
      } else if (unit.needsInner) {
        bones.push({ name: unit.logicalInner, parent: unit.logicalOuter, pivot: [round(sidePx, 2), round(doorMidY, 2), round(z1, 2)] });
      }
    } else {
      const hingePx = unit.zHinge * 16;
      const zA = Math.min(unit.zMin, unit.zMax) * 16;
      const zB = Math.max(unit.zMin, unit.zMax) * 16;
      const centerPx = unit.zCenter * 16;
      const leafCube = cube([x0, doorY0, zA], [1.2, doorH, zB - zA], 'door');
      bones.push({
        name: unit.logicalOuter,
        parent: 'body',
        pivot: [round(sidePx, 2), round(doorMidY, 2), round(hingePx, 2)],
      });
      bones.push({
        name: unit.logicalInner,
        parent: unit.logicalOuter,
        pivot: [round(sidePx, 2), round(doorMidY, 2), round(centerPx, 2)],
        cubes: [leafCube],
      });
    }
  }
  if (cfg.articulated) {
    bones.push({ name: 'articulation', parent: 'body', pivot: [0, 0, 0] });
  }
  if (layout.poles) {
    const poleLen = Math.max(0.5, layout.poles.zTip - layout.poles.zMount);
    for (const side of ['left', 'right']) {
      const base = layout.poles[side];
      const px = base.x * 16;
      const py = base.y * 16;
      const pz = base.z * 16;
      const name = `pole_${side[0]}`;
      const arm = `${name}_arm`;
      bones.push({ name, parent: 'body', pivot: [round(px, 2), round(py, 2), round(pz, 2)] });
      bones.push({
        name: arm,
        parent: name,
        pivot: [round(px, 2), round(py, 2), round(pz, 2)],
        cubes: [cube([px - 0.6, py - 0.6, pz], [1.2, 1.2, poleLen * 16], 'window')],
      });
    }
  }
  return {
    format_version: '1.12.0',
    'minecraft:geometry': [
      {
        description: {
          identifier: `geometry.${cfg.id.replace(':', '.')}`,
          texture_width: 64,
          texture_height: 64,
          visible_bounds_width: round(Math.max(cfg.width, cfg.length) + 2, 1),
          visible_bounds_height: round(cfg.height + 2, 1),
          visible_bounds_offset: [0, round(cfg.height / 2, 1), 0],
        },
        bones,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Entity / client / script / manifest builders
// ---------------------------------------------------------------------------

function buildBusDefinition(cfg, layout) {
  const meta = layout.meta;
  const parsed = layout.parsed;
  const doorwayCount = Math.max(1, parsed.doorways.length || 1);
  const sounds = cfg.soundsMode === 'liaz_core'
    ? {
        run: { accel: 'liazbus_a', brake: 'liazbus_b', coast: 'liazbus_n', sampleTicks: 40 },
        doorOpen: 'liazbus.door_open',
        doorClose: 'liazbus.door_close',
      }
    : undefined;
  const trolley = meta.trolley && layout.poles
    ? {
        left: { x: round(layout.poles.left.x, 4), y: round(layout.poles.left.y, 4), z: round(layout.poles.left.z, 4) },
        right: { x: round(layout.poles.right.x, 4), y: round(layout.poles.right.y, 4), z: round(layout.poles.right.z, 4) },
        reach: round(cfg.trolleyReach, 3),
        wireHeight: round(cfg.wireHeight, 3),
        wireSpacing: round(cfg.wireSpacing, 3),
        nativePitch: 0,
        loweredPitch: 0,
      }
    : undefined;
  return {
    id: cfg.id,
    name: cfg.name,
    category: meta.category,
    entityType: cfg.id,
    length: round(cfg.length, 3),
    width: round(cfg.width, 3),
    height: round(cfg.height, 3),
    maxSpeedKmh: round(cfg.maxSpeedKmh, 2),
    accel: round(cfg.accel, 3),
    brake: round(cfg.brake, 3),
    spec: {
      wheelbase: round(cfg.wheelbase, 3),
      trackWidth: round(cfg.trackWidth, 3),
      centreOfMass: round(cfg.centreOfMass, 3),
      wheelRadius: round(cfg.wheelRadius, 3),
      maxSteerDegrees: round(cfg.maxSteerDegrees, 2),
      rollDegreesPerG: round(cfg.rollDegreesPerG, 2),
      gripG: round(cfg.gripG, 3),
      massKg: Math.round(cfg.massKg),
      enginePowerKw: round(cfg.enginePowerKw, 2),
      maxDriveForceN: Math.round(cfg.maxDriveForceN),
      brakeForceN: Math.round(cfg.brakeForceN),
      dragArea: round(cfg.dragArea, 3),
      rollingResistance: round(cfg.rollingResistance, 4),
      pitchDegreesPerG: round(cfg.pitchDegreesPerG, 2),
    },
    doors: {
      count: doorwayCount,
      style: cfg.doorStyle,
      openTicks: cfg.openTicks,
      closeTicks: cfg.closeTicks,
      aperture: round(cfg.aperture, 3),
      reach: round(cfg.reach, 3),
      inward: cfg.inward,
      fold: round(cfg.fold, 3),
      hinges: Array.from({ length: doorwayCount }, () => 1),
    },
    doorSide: cfg.doorSide,
    ...(cfg.standIn ? { standIn: true, floorHeight: round(cfg.floorHeight, 3) } : {}),
    ...(cfg.articulated ? { articulated: true } : {}),
    ...(trolley ? { trolley } : {}),
    ...(sounds ? { sounds } : {}),
  };
}

const ED4M_SCHEMES = {
  4: ['head', 'motor', 'motor', 'head'],
  6: ['head', 'motor', 'trailer', 'motor', 'motor', 'head'],
  8: ['head', 'motor', 'trailer', 'motor', 'motor', 'trailer', 'motor', 'head'],
  9: ['head', 'motor', 'motor', 'trailer', 'motor', 'trailer', 'trailer', 'motor', 'head'],
  10: ['head', 'motor', 'trailer', 'motor', 'motor', 'trailer', 'motor', 'trailer', 'motor', 'head'],
  11: ['head', 'motor', 'trailer', 'motor', 'motor', 'trailer', 'motor', 'trailer', 'trailer', 'motor', 'head'],
};

/** ED4M role entity ids: namespace:local_head / _motor / _trailer. */
export function ed4mRoleIds(cfg) {
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  return {
    head: `${ns}:${local}_head`,
    motor: `${ns}:${local}_motor`,
    trailer: `${ns}:${local}_trailer`,
  };
}

/**
 * ED4M formation: rear driving car reversed; motor cars in the front half
 * reversed so their pantograph (at +Z) faces the middle (`Мп^`), rear-half
 * motor cars normal (`^Мп`). Every motor car raises its own pantograph.
 */
export function ed4mFormation(cfg, kinds) {
  const ids = ed4mRoleIds(cfg);
  const lengths = {
    head: round(cfg.trainEd4mHeadLength, 3),
    motor: round(cfg.trainEd4mMotorLength, 3),
    trailer: round(cfg.trainEd4mTrailerLength, 3),
  };
  const total = kinds.length;
  const reversed = [];
  const pantographs = [];
  if (total > 1) reversed.push(total - 1);
  kinds.forEach((kind, index) => {
    if (kind !== 'motor') return;
    pantographs.push(index);
    if (index < total / 2) reversed.push(index);
  });
  return {
    cars: kinds.map((k) => ids[k]),
    carLengths: kinds.map((k) => lengths[k]),
    reversed: [...new Set(reversed)].sort((a, b) => a - b),
    pantographs,
  };
}

/** All formations 1…32: factory schemes 4/6/8/9/10/11, fallbacks for the rest. */
export function ed4mConsists(cfg) {
  const out = {};
  for (let total = 1; total <= 32; total++) {
    let kinds = ED4M_SCHEMES[total] ? [...ED4M_SCHEMES[total]] : null;
    if (!kinds) {
      if (total === 1) kinds = ['head'];
      else if (total === 2) kinds = ['head', 'head'];
      else {
        kinds = ['head'];
        for (let i = 0; i < total - 2; i++) kinds.push(i % 2 === 0 ? 'motor' : 'trailer');
        kinds.push('head');
      }
    }
    out[String(total)] = ed4mFormation(cfg, kinds);
  }
  return out;
}

/** Four doorway hitboxes per ED4M car type (left/right at both vestibules). */
export function ed4mBoardingZones(cfg) {
  const ids = ed4mRoleIds(cfg);
  const halfLength = round(cfg.trainEd4mHalfZone, 3);
  const make = (positiveZ, negativeZ) => [
    { side: 'left', z: round(positiveZ, 3), halfLength },
    { side: 'left', z: round(negativeZ, 3), halfLength },
    { side: 'right', z: round(positiveZ, 3), halfLength },
    { side: 'right', z: round(negativeZ, 3), halfLength },
  ];
  return {
    [ids.head]: make(cfg.trainEd4mHeadPos, cfg.trainEd4mHeadNeg),
    [ids.motor]: make(cfg.trainEd4mMotorPos, cfg.trainEd4mMotorNeg),
    [ids.trailer]: make(cfg.trainEd4mTrailerPos, cfg.trainEd4mTrailerNeg),
  };
}

/** Entity roles for a train/tram consist: single, front+rear or front+middle+rear. */
export function sectionRoles(cfg) {
  const meta = CLASSES[cfg.vehicleClass];
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  if (meta.road) return [{ suffix: '', role: 'single', id: cfg.id }];
  if (cfg.consistMode === 'ed4m') {
    const ids = ed4mRoleIds(cfg);
    return [
      { suffix: '_head', role: 'head', id: ids.head },
      { suffix: '_motor', role: 'motor', id: ids.motor },
      { suffix: '_trailer', role: 'trailer', id: ids.trailer },
    ];
  }
  if (cfg.sections === 'front_rear') {
    return [
      { suffix: '_front', role: 'front', id: `${ns}:${local}_front` },
      { suffix: '_rear', role: 'rear', id: `${ns}:${local}_rear` },
    ];
  }
  if (cfg.sections === 'front_middle_rear') {
    return [
      { suffix: '_front', role: 'front', id: `${ns}:${local}_front` },
      { suffix: '_middle', role: 'middle', id: `${ns}:${local}_middle` },
      { suffix: '_rear', role: 'rear', id: `${ns}:${local}_rear` },
    ];
  }
  return [{ suffix: '', role: 'single', id: cfg.id }];
}

function buildTrainDefinition(cfg, layout) {
  const meta = layout.meta;
  const parsed = layout.parsed;
  if (cfg.consistMode === 'ed4m') {
    const roles = sectionRoles(cfg);
    const headLength = round(cfg.trainEd4mHeadLength, 3);
    const motorLength = round(cfg.trainEd4mMotorLength, 3);
    const trailerLength = round(cfg.trainEd4mTrailerLength, 3);
    return {
      id: cfg.id,
      name: cfg.name,
      category: meta.category,
      entityType: roles[0].id,
      carEntities: roles.map((r) => r.id),
      carLength: motorLength,
      carLengths: [headLength, motorLength, trailerLength],
      consists: ed4mConsists(cfg),
      boardingZones: ed4mBoardingZones(cfg),
      carWidth: round(cfg.width, 3),
      carHeight: round(cfg.height, 3),
      cars: Math.round(clamp(cfg.cars, 1, 32)),
      maxSpeedKmh: round(cfg.maxSpeedKmh, 2),
      accel: round(cfg.accel, 3),
      brake: round(cfg.brake, 3),
      curveSpeedFactor: round(cfg.curveSpeedFactor, 3),
      doors: {
        count: 2,
        side: 'both',
        style: 'plug',
        travel: round(cfg.trainEd4mTravel, 3),
        plugDepth: round(cfg.trainEd4mPlug, 3),
        openTicks: cfg.openTicks,
        closeTicks: cfg.closeTicks,
      },
      ...(cfg.standIn ? { standIn: true } : {}),
    };
  }
  const doorwayCount = Math.max(1, parsed.doorways.length || 1);
  const roles = sectionRoles(cfg);
  const multiple = roles.length > 1;
  const cars = !multiple ? cfg.cars : cfg.sections === 'front_rear' ? 2 : Math.max(3, cfg.cars);
  return {
    id: cfg.id,
    name: cfg.name,
    category: meta.category,
    entityType: multiple ? roles[0].id : cfg.id,
    ...(multiple
      ? {
          carEntities: roles.map((r) => r.id),
          carLengths: roles.map(() => round(cfg.length, 3)),
        }
      : {}),
    carLength: round(cfg.length, 3),
    carWidth: round(cfg.width, 3),
    carHeight: round(cfg.height, 3),
    cars,
    maxSpeedKmh: round(cfg.maxSpeedKmh, 2),
    accel: round(cfg.accel, 3),
    brake: round(cfg.brake, 3),
    curveSpeedFactor: round(cfg.curveSpeedFactor, 3),
    doors: {
      count: doorwayCount,
      side: cfg.doorSide,
      style: cfg.doorStyle === 'folding' ? 'sliding' : cfg.doorStyle,
      travel: round(cfg.doorStyle === 'sliding' ? cfg.aperture / 2 : 0, 3),
      plugDepth: cfg.doorStyle === 'plug' ? round(cfg.reach, 3) : 0,
      openTicks: cfg.openTicks,
      closeTicks: cfg.closeTicks,
    },
    ...(cfg.standIn ? { standIn: true } : {}),
  };
}

function seatPositions(cfg) {
  const rows = Math.max(1, Math.min(5, Math.floor((cfg.length - 1.5) / 1.6)));
  const seats = [];
  for (let r = 0; r < rows; r++) {
    const z = round(-cfg.length / 2 + 1.2 + (r * Math.max(0.8, cfg.length - 2.4)) / Math.max(1, rows - 1 || 1), 2);
    for (const x of [-round(cfg.width * 0.22, 2), round(cfg.width * 0.22, 2)]) {
      seats.push({ x, y: 0.55, z });
    }
  }
  return seats.slice(0, 10);
}

function controlComponents(cfg, family) {
  const seats = seatPositions(cfg);
  return {
    'minecraft:type_family': { family: [family, 'railflow'] },
    'minecraft:collision_box': {
      width: round(cfg.collisionWidth, 3),
      height: round(cfg.collisionHeight, 3),
    },
    'minecraft:physics': { has_gravity: false, has_collision: false },
    'minecraft:pushable': { is_pushable: false, is_pushable_by_piston: false },
    'minecraft:knockback_resistance': { value: 1.0 },
    'minecraft:fire_immune': true,
    'minecraft:damage_sensor': { triggers: [{ cause: 'all', deals_damage: 'no' }] },
    'minecraft:health': { value: 1, max: 1 },
    'minecraft:nameable': {},
    'minecraft:conditional_bandwidth_optimization': {
      default_values: {
        max_optimized_distance: 0,
        max_dropped_ticks: 0,
        use_motion_prediction_hints: true,
      },
    },
    ...(cfg.standIn
      ? {}
      : {
          'minecraft:rideable': {
            seat_count: seats.length,
            family_types: ['player'],
            interact_text: 'action.railflow.board',
            pull_in_entities: false,
            seats: seats.map((s) => ({ position: [s.x, s.y, s.z] })),
          },
        }),
  };
}

const BUS_DOOR_STYLE_CODE = { folding: 0, swinging: 1, sliding: 2, plug: 3 };

function buildBusBehaviorEntity(cfg, layout, identifier = cfg.id) {
  const parsed = layout.parsed;
  const count = Math.max(1, parsed.doorways.length || 1);
  const props = {};
  for (let i = 0; i < Math.min(count, 6); i++) {
    props[`railflow:bus_door_${i + 1}`] = floatProp(0, 1);
    props[`railflow:bus_hinge_${i + 1}`] = floatProp(-1, 1, 1);
  }
  props['railflow:door_style'] = floatProp(0, 3, BUS_DOOR_STYLE_CODE[cfg.doorStyle] ?? 0);
  props['railflow:door_aperture'] = floatProp(0, 8, round(cfg.aperture, 3));
  props['railflow:door_reach'] = floatProp(0, 8, round(cfg.reach, 3));
  props['railflow:door_fold'] = floatProp(0, 1, round(cfg.fold, 3));
  props['railflow:door_inward'] = floatProp(0, 1, cfg.inward ? 1 : 0);
  props['railflow:steer'] = floatProp(-60, 60);
  props['railflow:wheel_hz'] = floatProp(0, 20);
  props['railflow:pitch'] = floatProp(-90, 90);
  props['railflow:dive'] = floatProp(-15, 15);
  props['railflow:roll'] = floatProp(-45, 45);
  props['railflow:speed'] = floatProp(0, 100);
  props['railflow:lights'] = boolProp(false);
  props['railflow:brake'] = boolProp(false);
  props['railflow:indicator'] = floatProp(-1, 1);
  props['railflow:trolley_l_yaw'] = floatProp(-180, 180);
  props['railflow:trolley_l_pitch'] = floatProp(-180, 180);
  props['railflow:trolley_r_yaw'] = floatProp(-180, 180);
  props['railflow:trolley_r_pitch'] = floatProp(-180, 180);
  if (cfg.articulated) props['railflow:articulation'] = floatProp(-45, 45);
  return {
    format_version: '1.21.50',
    'minecraft:entity': {
      description: { identifier, is_spawnable: false, is_summonable: true, properties: props },
      components: controlComponents(cfg, 'railflow_bus'),
      events: {},
    },
  };
}

function buildBusPreAnimation(cfg, doorwayCount) {
  const count = Math.max(1, Math.min(doorwayCount, 6));
  const lines = [];
  for (let i = 1; i <= count; i++) {
    lines.push(`v.rf_bd${i} = v.rf_bd${i} ?? 0;`);
    lines.push(`v.rf_bh${i} = q.property('railflow:bus_hinge_${i}');`);
  }
  lines.push('v.rf_pitch = v.rf_pitch ?? 0;');
  lines.push('v.rf_dive = v.rf_dive ?? 0;');
  lines.push('v.rf_roll = v.rf_roll ?? 0;');
  lines.push('v.rf_steer = v.rf_steer ?? 0;');
  lines.push('v.rf_wheel = v.rf_wheel ?? 0;');
  lines.push('v.rf_tly_l = v.rf_tly_l ?? 0;');
  lines.push('v.rf_tlp_l = v.rf_tlp_l ?? 0;');
  lines.push('v.rf_tly_r = v.rf_tly_r ?? 0;');
  lines.push('v.rf_tlp_r = v.rf_tlp_r ?? 0;');
  if (cfg.articulated) lines.push('v.rf_art = v.rf_art ?? 0;');
  for (let i = 1; i <= count; i++) {
    lines.push(`v.rf_bd${i} = math.lerp(v.rf_bd${i}, q.property('railflow:bus_door_${i}'), math.min(1, q.delta_time * 8));`);
  }
  lines.push("v.rf_pitch = math.lerp(v.rf_pitch, q.property('railflow:pitch'), math.min(1, q.delta_time * 6));");
  lines.push("v.rf_roll = math.lerp(v.rf_roll, q.property('railflow:roll'), math.min(1, q.delta_time * 6));");
  lines.push("v.rf_dive = math.lerp(v.rf_dive, q.property('railflow:dive'), math.min(1, q.delta_time * 4));");
  lines.push("v.rf_steer = math.lerp(v.rf_steer, q.property('railflow:steer'), math.min(1, q.delta_time * 10));");
  lines.push("v.rf_tly_l = math.lerp(v.rf_tly_l, q.property('railflow:trolley_l_yaw'), math.min(1, q.delta_time * 6));");
  lines.push("v.rf_tlp_l = math.lerp(v.rf_tlp_l, q.property('railflow:trolley_l_pitch'), math.min(1, q.delta_time * 6));");
  lines.push("v.rf_tly_r = math.lerp(v.rf_tly_r, q.property('railflow:trolley_r_yaw'), math.min(1, q.delta_time * 6));");
  lines.push("v.rf_tlp_r = math.lerp(v.rf_tlp_r, q.property('railflow:trolley_r_pitch'), math.min(1, q.delta_time * 6));");
  if (cfg.articulated) lines.push("v.rf_art = math.lerp(v.rf_art, q.property('railflow:articulation'), math.min(1, q.delta_time * 6));");
  lines.push("v.rf_wheel = math.mod(v.rf_wheel + q.delta_time * q.property('railflow:wheel_hz'), 1);");
  lines.push('v.rf_spin = 360 * v.rf_wheel;');
  return lines;
}

const TRAIN_PRE_ANIMATION = [
  'v.rf_door_left = v.rf_door_left ?? 0;',
  'v.rf_door_right = v.rf_door_right ?? 0;',
  'v.rf_pitch = v.rf_pitch ?? 0;',
  'v.rf_roll = v.rf_roll ?? 0;',
  "v.rf_door_left = math.lerp(v.rf_door_left, q.property('railflow:door_left'), math.min(1, q.delta_time * 8));",
  "v.rf_door_right = math.lerp(v.rf_door_right, q.property('railflow:door_right'), math.min(1, q.delta_time * 8));",
  "v.rf_pitch = math.lerp(v.rf_pitch, q.property('railflow:pitch'), math.min(1, q.delta_time * 6));",
  "v.rf_roll = math.lerp(v.rf_roll, q.property('railflow:roll'), math.min(1, q.delta_time * 6));",
  "v.rf_travel = q.property('railflow:door_travel');",
  "v.rf_plug = q.property('railflow:door_plug');",
  'v.rf_phase = v.rf_plug > 0 ? 0.3 : 0;',
  "v.rf_out_l = v.rf_plug * math.clamp(v.rf_door_left / math.max(v.rf_phase, 0.001), 0, 1);",
  "v.rf_slide_l = v.rf_travel * math.clamp((v.rf_door_left - v.rf_phase) / math.max(1 - v.rf_phase, 0.001), 0, 1);",
  "v.rf_out_r = v.rf_plug * math.clamp(v.rf_door_right / math.max(v.rf_phase, 0.001), 0, 1);",
  "v.rf_slide_r = v.rf_travel * math.clamp((v.rf_door_right - v.rf_phase) / math.max(1 - v.rf_phase, 0.001), 0, 1);",
  'v.rf_lat_phase = v.rf_lat_phase ?? 0;',
  'v.rf_roll_phase = v.rf_roll_phase ?? 0;',
  'v.rf_sway_lat_amp = v.rf_sway_lat_amp ?? 0;',
  'v.rf_sway_roll_amp = v.rf_sway_roll_amp ?? 0;',
  "v.rf_sway_lat_amp = math.lerp(v.rf_sway_lat_amp, q.property('railflow:sway_lateral'), math.min(1, q.delta_time * 6));",
  "v.rf_sway_roll_amp = math.lerp(v.rf_sway_roll_amp, q.property('railflow:sway_roll'), math.min(1, q.delta_time * 6));",
  "v.rf_lat_phase = math.mod(v.rf_lat_phase + q.delta_time * q.property('railflow:sway_lateral_hz'), 1);",
  "v.rf_roll_phase = math.mod(v.rf_roll_phase + q.delta_time * q.property('railflow:sway_roll_hz'), 1);",
  "v.rf_lat_u = 1 - 2 * math.mod(v.rf_lat_phase + q.property('railflow:sway_phase'), 1);",
  "v.rf_roll_sway_u = 1 - 2 * math.mod(v.rf_roll_phase + q.property('railflow:sway_phase'), 1);",
  'v.rf_lat = v.rf_sway_lat_amp * 4 * v.rf_lat_u * (1 - math.max(v.rf_lat_u, -v.rf_lat_u));',
  'v.rf_roll_sway = v.rf_sway_roll_amp * 4 * v.rf_roll_sway_u * (1 - math.max(v.rf_roll_sway_u, -v.rf_roll_sway_u));',
];

function buildTrainBehaviorEntity(cfg, layout, identifier = cfg.id, role = null) {
  const ed4m = cfg.consistMode === 'ed4m';
  const props = {
    'railflow:door_left': floatProp(0, 1),
    'railflow:door_right': floatProp(0, 1),
    'railflow:door_travel': floatProp(0, 8, round(ed4m ? cfg.trainEd4mTravel : cfg.aperture / 2, 3)),
    'railflow:door_plug': floatProp(0, 8, round(ed4m ? cfg.trainEd4mPlug : cfg.doorStyle === 'plug' ? cfg.reach : 0, 3)),
    ...(ed4m && role === 'motor' ? { 'railflow:pantograph_up': floatProp(0, 1, 1) } : {}),
    'railflow:bogie_yaw': floatProp(-45, 45),
    'railflow:pitch': floatProp(-90, 90),
    'railflow:roll': floatProp(-45, 45),
    'railflow:speed': floatProp(0, 100),
    'railflow:lights': boolProp(false),
    'railflow:sway_lateral': floatProp(0, 0.5),
    'railflow:sway_lateral_hz': floatProp(0, 2.5),
    'railflow:sway_roll': floatProp(0, 10),
    'railflow:sway_roll_hz': floatProp(0, 2.5),
    'railflow:sway_phase': floatProp(0, 1),
  };
  return {
    format_version: '1.21.50',
    'minecraft:entity': {
      description: { identifier, is_spawnable: false, is_summonable: true, properties: props },
      components: controlComponents(cfg, 'railflow_train'),
      events: {},
    },
  };
}

function buildClientEntity(cfg, layout, animationFiles, identifier = cfg.id, role = null) {
  const meta = layout.meta;
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  const texture = `textures/entity/${ns}/${local}`;
  const geometry = `geometry.${ns}.${local}`;
  if (cfg.consistMode === 'ed4m') {
    const isMotor = role === 'motor';
    const animations = {
      doors: `animation.${ns}.${local}.doors`,
      ...(animationFiles.wheels ? { wheels: `animation.${ns}.${local}.wheels` } : {}),
      ...(animationFiles.pantograph && isMotor ? { pantograph: `animation.${ns}.${local}.pantograph` } : {}),
      orientation: 'animation.railflow.train_car.orientation',
    };
    return {
      format_version: '1.10.0',
      'minecraft:client_entity': {
        description: {
          identifier,
          materials: { default: 'phantom' },
          textures: { default: texture },
          geometry: { default: geometry },
          render_controllers: ['controller.render.railflow_train_car'],
          animations,
          scripts: {
            pre_animation: [
              ...TRAIN_PRE_ANIMATION,
              'v.rf_wheel_phase = v.rf_wheel_phase ?? 0;',
              "v.rf_wheel_phase = math.mod(v.rf_wheel_phase + q.delta_time * q.property('railflow:speed') / 2.93, 1);",
              'v.rf_wheel_spin = 360 * v.rf_wheel_phase;',
              ...(isMotor ? ["v.rf_pant_up = q.property('railflow:pantograph_up');"] : []),
            ],
            animate: Object.keys(animations),
          },
        },
      },
    };
  }
  const doorwayCount = Math.max(1, layout.parsed.doorways.length || 1);
  const doorsAnim = `animation.${ns}.${local}.doors`;
  const wheelsAnim = `animation.${ns}.${local}.wheels`;
  if (meta.road) {
    return {
      format_version: '1.10.0',
      'minecraft:client_entity': {
        description: {
          identifier,
          materials: { default: 'phantom' },
          textures: { default: texture },
          geometry: { default: geometry },
          render_controllers: ['controller.render.railflow_bus'],
          animations: {
            doors: doorsAnim,
            ...(animationFiles.wheels ? { wheels: wheelsAnim } : {}),
            orientation: 'animation.railflow.bus.orientation',
          },
          scripts: {
            pre_animation: buildBusPreAnimation(cfg, doorwayCount),
            animate: ['doors', ...(animationFiles.wheels ? ['wheels'] : []), 'orientation'],
          },
        },
      },
    };
  }
  return {
    format_version: '1.10.0',
    'minecraft:client_entity': {
      description: {
        identifier,
        materials: { default: 'phantom' },
        textures: { default: texture },
        geometry: { default: geometry },
        render_controllers: ['controller.render.railflow_train_car'],
        animations: {
          doors: doorsAnim,
          orientation: 'animation.railflow.train_car.orientation',
        },
        scripts: {
          pre_animation: [...TRAIN_PRE_ANIMATION],
          animate: ['doors', 'orientation'],
        },
      },
    },
  };
}

function manifestObject(cfg, meta, kind, uuids) {
  const coreTriple = [cfg.coreMajor, cfg.coreMinor, cfg.corePatch];
  const commonMeta = { authors: [cfg.author], license: cfg.license };
  if (kind === 'bp') {
    return {
      format_version: 2,
      header: {
        name: cfg.packName,
        description: `${cfg.name} (${meta.label.toLowerCase()}): сущность, хитбокс и регистрация RailFlow. Модель и анимации собраны в RailFlow Pack Studio.`,
        uuid: uuids.bpHeader,
        version: [...PACK_VERSION],
        min_engine_version: [...MINECRAFT_ENGINE],
      },
      modules: [
        { type: 'data', uuid: uuids.bpData, version: [...PACK_VERSION] },
        { type: 'script', language: 'javascript', entry: 'scripts/main.js', uuid: uuids.bpScript, version: [...PACK_VERSION] },
      ],
      dependencies: [
        { uuid: uuids.rpHeader, version: [...PACK_VERSION] },
        { uuid: CORE_INFO.bpUuid, version: coreTriple },
        { module_name: '@minecraft/server', version: '2.8.0' },
      ],
      metadata: commonMeta,
    };
  }
  return {
    format_version: 2,
    header: {
      name: cfg.packName,
      description: `Модель, текстура, сущность и анимации дверей ${cfg.name} для RailFlow. Собрано в RailFlow Pack Studio.`,
      uuid: uuids.rpHeader,
      version: [...PACK_VERSION],
      min_engine_version: [...MINECRAFT_ENGINE],
    },
    modules: [{ type: 'resources', uuid: uuids.rpResource, version: [...PACK_VERSION] }],
    dependencies: [{ uuid: CORE_INFO.rpUuid, version: coreTriple }],
    metadata: commonMeta,
  };
}

function buildScript(cfg, replacement, modelUploaded) {
  const isBus = CLASSES[cfg.vehicleClass].road;
  const event = isBus ? 'railflow:register_bus' : 'railflow:register_train';
  const payload = JSON.stringify(replacement, null, 2)
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : `  ${line}`))
    .join('\n');
  return `// RailFlow Pack Studio — готовый скрипт регистрации.
// Ядро само двигает двери, колёса, крен и штанги; здесь только данные пака.
// Файл можно править вручную: это обычный JavaScript без сборки.
// Модель: ${modelUploaded ? 'загруженный .geo.json' : 'автоматическая заготовка'}.
import { system, world } from "@minecraft/server";

const VEHICLE = ${payload};

world.afterEvents.worldLoad.subscribe(() => {
  system.run(() => {
    system.sendScriptEvent(${JSON.stringify(event)}, JSON.stringify(VEHICLE));
  });
});

console.info(${JSON.stringify('[RailFlow Pack Studio] ' + cfg.name + ' loaded')});
`;
}

function buildReadme(cfg, layout, modelUploaded, mapping) {
  const meta = layout.meta;
  const isBus = meta.road;
  const lines = [
    cfg.packName,
    '='.repeat(cfg.packName.length),
    '',
    `Транспорт: ${cfg.name} (${meta.label.toLowerCase()}, класс «${meta.category}»).`,
    'Собрано в RailFlow Pack Studio.',
    '',
    'Что внутри',
    '----------',
    `- модель: ${modelUploaded ? 'загруженная .geo.json (ID геометрии переименован под пак)' : 'автоматическая заготовка с кузовом, окнами, колёсами и костями дверей'};`,
    `- конфигурация дверей: ${cfg.doorConfig} (${layout.parsed.doorways.length} проёмов, стиль ${cfg.doorStyle});`,
    cfg.articulated ? '- сочленённый кузов (гармошка): свойство railflow:articulation и кость articulation;' : '',
    !meta.road ? `- секции состава: ${cfg.sections === 'front_rear' ? 'front + rear' : cfg.sections === 'front_middle_rear' ? 'front + middle + rear' : 'single'};` : '',
    '- пакетная анимация animation.' + cfg.id.replace(':', '.') + '.doors — управляет реальными/сопоставленными костями модели;',
    '- поведенческая и клиентская сущности с хитбоксом collision_box;',
    '- скрипт scripts/main.js без сборки, регистрирует транспорт в RailFlow Core;',
    `- манифесты BP/RP с зависимостью от Core версии [${cfg.coreMajor}, ${cfg.coreMinor}, ${cfg.corePatch}] (${cfg.coreLabel}).`,
    '',
    'Как проверить в игре',
    '--------------------',
    '1. Включите в мире RailFlow Core и этот пак (behavior + resource).',
    `2. Команда /function rf_spawn — выберите «${cfg.name}» в категории «${meta.category}».`,
    isBus
      ? '3. Для дорожного теста: /function test_ground или /function rf_bus_demo.'
      : '3. Поставьте путь и вызовите /function rf_spawn; для трамвая доступны пути с КС.',
    '',
    'Кости модели',
    '------------',
    ...Object.entries(mapping).map(([logical, actual]) => `- ${logical} -> ${actual || '(не сопоставлена — анимация не двигает эту кость)'}`),
    '',
    'Если в модели нет нужных костей под именами по умолчанию — сопоставьте их в разделе «Модель и кости» студии.',
    'Новые UUID: если игра не видит переустановленный пак, нажмите «Новые UUID» и скачайте архив заново.',
    '',
  ];
  return lines.join('\n');
}

function addonFolder(cfg) {
  return cfg.id.replace(':', '_').replace(/[^a-z0-9_]/g, '_');
}
function addFile(files, pack, rel, data, kind = 'text', meta = {}) {
  files.push({ pack, rel, kind, data, ...meta });
}

export function buildProject(rawConfig, uuids = createUuids(), options = {}) {
  const normalized = normalizeConfig(rawConfig);
  const cfg = normalized.config;
  const meta = CLASSES[cfg.vehicleClass];
  const errors = [...normalized.errors];
  const warnings = [...normalized.warnings];
  const layout = computeLayout(cfg);
  const folder = addonFolder(cfg);
  const bpFolder = `${folder}_bp`;
  const rpFolder = `${folder}_rp`;
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];

  // Model: uploaded .geo.json or procedural placeholder.
  const modelUploaded = Boolean(options.modelGeometry);
  let geometry;
  if (modelUploaded) {
    const main = geometryMain(options.modelGeometry);
    if (!main || !Array.isArray(main.bones) || main.bones.length === 0) {
      errors.push('Загруженная модель не содержит костей minecraft:geometry[0].bones.');
      geometry = buildPlaceholderGeometry(cfg, layout);
    } else {
      geometry = sanitizeGeometry(options.modelGeometry, cfg);
    }
  } else {
    geometry = buildPlaceholderGeometry(cfg, layout);
  }
  const boneNames = geometryBoneNames(geometry);
  const required = requiredBones(cfg, layout);
  const mapping = mergeMapping(required, boneNames, options.mapping ?? {});
  const missingRequired = required.filter((item) => !item.optional && !mapping[item.logical]);
  if (modelUploaded && missingRequired.length > 0) {
    warnings.push(
      `В загруженной модели не найдены/не сопоставлены кости: ` +
        `${missingRequired.map((m) => m.logical).join(', ')}. Анимация этих створок не будет работать — выберите кости в разделе «Кости модели».`,
    );
  }
  // Parent relationship warning for nested door bones in uploaded models.
  if (modelUploaded) {
    const main = geometryMain(geometry);
    const byName = new Map((main?.bones ?? []).map((b) => [b.name, b]));
    for (const unit of layout.units) {
      const outer = mapping[unit.logicalOuter];
      const inner = mapping[unit.logicalInner];
      if (!outer || !inner) continue;
      const innerBone = byName.get(inner);
      if (innerBone && innerBone.parent !== outer) {
        warnings.push(`Кость «${inner}» должна быть дочерней к «${outer}» (сейчас parent=${innerBone.parent ?? 'нет'}), иначе внутренняя часть двери не поедет за внешней.`);
      }
    }
  }
  const doorsAnim = buildDoorsAnimation(cfg, layout, mapping);
  const wheelsAnim = buildWheelsAnimation(cfg, layout, mapping);
  const ed4mMode = cfg.consistMode === 'ed4m' && !meta.road;
  const pantographBone = ed4mMode ? mapping.ed4m_pantograph : '';
  const pantographAnim = pantographBone
    ? {
        format_version: '1.10.0',
        animations: {
          [`animation.${ns}.${local}.pantograph`]: {
            loop: true,
            bones: {
              [pantographBone]: { scale: [1, '0.18 + 0.82 * v.rf_pant_up', 1] },
            },
          },
        },
      }
    : null;
  const animationFiles = {
    doors: true,
    wheels: Boolean(wheelsAnim),
    pantograph: Boolean(pantographAnim),
  };
  const definition = meta.road ? buildBusDefinition(cfg, layout) : buildTrainDefinition(cfg, layout);
  if (errors.length === 0 && layout.parsed.ok) {
    // keep registration validated by the real generators via tests
  }
  const files = [];
  const roles = sectionRoles(cfg);
  addFile(files, 'bp', 'manifest.json', jsonText(manifestObject(cfg, meta, 'bp', uuids)) + '\n');
  for (const role of roles) {
    const roleLocal = role.id.split(':')[1];
    addFile(
      files, 'bp', `entities/${roleLocal}.json`,
      jsonText(meta.road
        ? buildBusBehaviorEntity(cfg, layout, role.id)
        : buildTrainBehaviorEntity(cfg, layout, role.id, role.role)) + '\n',
    );
  }
  addFile(files, 'bp', 'scripts/main.js', buildScript(cfg, definition, modelUploaded));
  addFile(files, 'bp', 'readme.txt', buildReadme(cfg, layout, modelUploaded, mapping));
  addFile(files, 'bp', 'pack_icon.png', buildIconPng(cfg), 'binary');
  addFile(files, 'rp', 'manifest.json', jsonText(manifestObject(cfg, meta, 'rp', uuids)) + '\n');
  for (const role of roles) {
    const roleLocal = role.id.split(':')[1];
    addFile(files, 'rp', `entity/${roleLocal}.entity.json`, jsonText(buildClientEntity(cfg, layout, animationFiles, role.id, role.role)) + '\n');
  }
  addFile(files, 'rp', `models/entity/${local}.geo.json`, JSON.stringify(geometry) + '\n');
  addFile(files, 'rp', `animations/${local}.animation.json`, JSON.stringify({
    format_version: doorsAnim.format_version,
    animations: {
      ...doorsAnim.animations,
      ...(wheelsAnim ? wheelsAnim.animations : {}),
      ...(pantographAnim ? pantographAnim.animations : {}),
    },
  }, null, 2) + '\n');
  const textureBytes = options.modelTexture ?? buildTexturePng(cfg);
  addFile(files, 'rp', `textures/entity/${ns}/${local}.png`, textureBytes, 'binary');
  addFile(files, 'rp', 'pack_icon.png', buildIconPng(cfg), 'binary');
  const output = files.map((f) => ({
    ...f,
    packFolder: f.pack === 'bp' ? bpFolder : rpFolder,
    path: `${f.pack === 'bp' ? bpFolder : rpFolder}/${f.rel}`,
    downloadName: `${f.pack}_${f.rel.split('/').pop()}`,
  }));
  return {
    config: cfg,
    errors,
    warnings,
    definition,
    layout,
    geometry,
    geometryStats: geometryStats(geometry),
    modelUploaded,
    roles,
    requiredBones: required,
    mapping,
    animationFiles,
    folder,
    bpFolder,
    rpFolder,
    files: output,
    zipName: `${folder}.mcaddon`,
  };
}

/** Every animated bone transform at progress 0..1 for the WebGL preview. */
export function previewBoneTransforms(cfg, layout, mapping, open, articulationAngle = 0, pantUp = 1) {
  const out = {};
  if (cfg.consistMode === 'ed4m' && !layout.meta.road) {
    const p = clamp(open, 0, 1);
    const outX = cfg.trainEd4mPlug * clamp(p / 0.3, 0, 1);
    const slide = cfg.trainEd4mTravel * clamp((p - 0.3) / 0.7, 0, 1);
    const put = (logical, position) => {
      const name = mapping[logical];
      if (name) out[name] = { rotation: [0, 0, 0], position };
    };
    put('ed4m_door_left_p', [16 * outX, 0, 16 * slide]);
    put('ed4m_door_left_n', [16 * outX, 0, -16 * slide]);
    put('ed4m_door_right_p', [-16 * outX, 0, 16 * slide]);
    put('ed4m_door_right_n', [-16 * outX, 0, -16 * slide]);
    const pant = mapping.ed4m_pantograph;
    if (pant) {
      out[pant] = {
        rotation: [0, 0, 0],
        position: [0, 0, 0],
        scale: [1, 0.18 + 0.82 * clamp(pantUp, 0, 1), 1],
      };
    }
    return out;
  }
  if (cfg.articulated && mapping.articulation) {
    out[mapping.articulation] = {
      rotation: [0, articulationAngle, 0],
      position: [0, 0, 0],
    };
  }
  for (const unit of layout.units) {
    const motion = unitMotion(cfg, layout, unit, open);
    const outer = mapping[unit.logicalOuter];
    if (outer) {
      out[outer] = {
        rotation: [0, motion.outer.rotY, 0],
        position: [motion.outer.posX, 0, motion.outer.posZ],
      };
    }
    if (motion.inner) {
      const inner = mapping[unit.logicalInner];
      if (inner) {
        // Merge if the inner bone already got a channel (unlikely).
        out[inner] = {
          rotation: [0, motion.inner.rotY, 0],
          position: [0, 0, 0],
        };
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Rails / track styles (custom rail style with optional catenary + poles)
// ---------------------------------------------------------------------------

export const DEFAULT_RAIL_CONFIG = Object.freeze({
  packName: 'Мой путь - RailFlow',
  name: 'Мой вид пути',
  id: 'mypack:mytrack',
  author: 'RailFlow',
  license: 'Free, not for sale',
  railStyle: 'tram',
  linkLength: 2,
  links: 14,
  catenary: true,
  poles: 'left',
  coreLabel: CORE_INFO.label,
  coreMajor: CORE_INFO.triple[0],
  coreMinor: CORE_INFO.triple[1],
  corePatch: CORE_INFO.triple[2],
});

const RAIL_REGION_UV = {
  ballast: [0, 32, 32, 32],
  sleeper: [0, 0, 32, 32],
  steel: [32, 0, 32, 32],
  concrete: [32, 32, 32, 32],
};

function railCube(origin, size, region) {
  const [u, v, w, h] = RAIL_REGION_UV[region] ?? RAIL_REGION_UV.steel;
  const uv = {};
  for (const face of ['north', 'south', 'east', 'west', 'up', 'down']) {
    uv[face] = { uv: [u, v], uv_size: [w, h] };
  }
  return { origin: origin.map((n) => round(n, 2)), size: size.map((n) => round(n, 2)), uv };
}

export function normalizeRailConfig(raw = {}) {
  const merged = { ...DEFAULT_RAIL_CONFIG, ...raw };
  const cfg = { ...merged };
  cfg.name = String(cfg.name ?? '').trim() || DEFAULT_RAIL_CONFIG.name;
  cfg.packName = String(cfg.packName ?? '').trim() || `${cfg.name} - RailFlow`;
  cfg.id = String(cfg.id ?? '').trim().toLowerCase();
  cfg.author = String(cfg.author ?? '').trim() || 'RailFlow';
  cfg.license = String(cfg.license ?? '').trim() || 'Free, not for sale';
  cfg.railStyle = cfg.railStyle === 'rail' ? 'rail' : 'tram';
  cfg.linkLength = clamp(numOr(cfg.linkLength, 2), 0.5, 4);
  cfg.links = Math.round(clamp(numOr(cfg.links, 14), 1, 64));
  cfg.catenary = cfg.catenary === undefined ? true : Boolean(cfg.catenary);
  if (!['none', 'left', 'right', 'both'].includes(cfg.poles)) cfg.poles = 'left';
  cfg.coreMajor = Math.round(numOr(cfg.coreMajor, CORE_INFO.triple[0]));
  cfg.coreMinor = Math.round(numOr(cfg.coreMinor, CORE_INFO.triple[1]));
  cfg.corePatch = Math.round(numOr(cfg.corePatch, CORE_INFO.triple[2]));
  const errors = [];
  const warnings = [];
  if (!ID_RE.test(cfg.id)) errors.push('ID стиля пути должен быть вида namespace:name строчными латинскими буквами.');
  if (!(cfg.linkLength > 0 && cfg.linkLength <= 4)) errors.push('Длина звена (linkLength) должна быть 0.5…4 блока.');
  if (!(cfg.links >= 1 && cfg.links <= 64)) errors.push('Звеньев (links) должно быть 1…64.');
  if (!(cfg.coreMajor >= 0 && cfg.coreMajor <= 255) ||
      !(cfg.coreMinor >= 0 && cfg.coreMinor <= 255) ||
      !(cfg.corePatch >= 0 && cfg.corePatch <= 255)) {
    errors.push('Версия Core в манифестах должна состоять из чисел 0…255.');
  }
  if (cfg.poles !== 'none' && !cfg.catenary) {
    warnings.push('Столбы выбраны, но контактная сеть выключена — столбы будут стоять без проводов.');
  }
  return { config: cfg, errors, warnings };
}

export function buildRailGeometry(cfg) {
  const linkPx = cfg.linkLength * 16;
  const bones = [];
  for (let i = 0; i < cfg.links; i++) {
    const pivotZ = -i * linkPx;
    const len = linkPx + 4;
    const z0 = pivotZ - linkPx - 2;
    const cubes = [];
    if (cfg.railStyle === 'tram') {
      cubes.push(railCube([-22, 0, z0], [44, 2, len], 'ballast'));
      cubes.push(railCube([-9, 2, z0], [2, 2, len], 'steel'));
      cubes.push(railCube([7, 2, z0], [2, 2, len], 'steel'));
    } else {
      cubes.push(railCube([-14, 0, z0], [28, 1, len], 'ballast'));
      for (const dz of [-linkPx * 0.65, -linkPx * 0.25]) {
        cubes.push(railCube([-12, 1, pivotZ + dz], [24, 1, 3], 'sleeper'));
      }
      cubes.push(railCube([-7.5, 2, z0], [2, 2, len], 'steel'));
      cubes.push(railCube([5.5, 2, z0], [2, 2, len], 'steel'));
    }
    if (cfg.catenary) {
      cubes.push(railCube([-1, 96, z0], [2, 2, len], 'steel'));
      cubes.push(railCube([-1, 107, z0], [2, 2, len], 'steel'));
      cubes.push(railCube([-1, 98, pivotZ - linkPx / 2 - 2], [2, 9, 2], 'steel'));
    }
    if (i === 0 && cfg.poles !== 'none') {
      const sides = cfg.poles === 'both' ? ['left', 'right'] : [cfg.poles];
      const poleCubes = {
        left: [
          [[35.9, -4, -36], [5, 122, 5], 'concrete'],
          [[32.4, -4, -40], [12, 5, 13], 'concrete'],
          [[38.4, 100, -20], [40.4, 2, 2], 'steel'],
          [[38.4, 97, -20], [9.6, 2, 2], 'steel'],
          [[0, 104, -19], [38.4, 2, 2], 'steel'],
          [[0, 100, -19], [38.4, 1.5, 1.5], 'steel'],
          [[35.4, 103, -21], [6, 5, 6], 'steel'],
        ],
        right: [
          [[-40.9, -4, -36], [5, 122, 5], 'concrete'],
          [[-44.4, -4, -40], [12, 5, 13], 'concrete'],
          [[-40.4, 100, -20], [40.4, 2, 2], 'steel'],
          [[-40.4, 97, -20], [9.6, 2, 2], 'steel'],
          [[-38.4, 104, -19], [38.4, 2, 2], 'steel'],
          [[-38.4, 100, -19], [38.4, 1.5, 1.5], 'steel'],
          [[-41.4, 103, -21], [6, 5, 6], 'steel'],
        ],
      };
      for (const side of sides) {
        for (const [origin, size, region] of poleCubes[side]) {
          cubes.push(railCube(origin, size, region));
        }
      }
    }
    bones.push({
      name: `sec${i + 1}`,
      ...(i === 0 ? {} : { parent: `sec${i}` }),
      pivot: [0, 0, round(pivotZ, 2)],
      cubes,
    });
  }
  return {
    format_version: '1.12.0',
    'minecraft:geometry': [
      {
        description: {
          identifier: `geometry.${cfg.id.replace(':', '.')}`,
          texture_width: 64,
          texture_height: 64,
          visible_bounds_width: 12,
          visible_bounds_height: 14,
          visible_bounds_offset: [0, 4, 0],
        },
        bones,
      },
    ],
  };
}

export function buildRailAnimation(cfg) {
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  const bones = {};
  for (let i = 0; i < cfg.links; i++) {
    bones[`sec${i + 1}`] = {
      rotation: [
        `-1 * ((math.mod(q.property('railflow:l${i}'), 4096)) * 0.0219780220 - 45)`,
        `(math.floor(q.property('railflow:l${i}') / 4096)) * 0.0219780220 - 45`,
        0,
      ],
      scale: [1, 1, `math.clamp(q.property('railflow:links') - ${i}, 0, 1)`],
    };
  }
  return {
    format_version: '1.8.0',
    animations: {
      [`animation.${ns}.${local}.shape`]: { loop: true, bones },
    },
  };
}

function railRgba(x, y) {
  // 64x64 texture quadrants: sleepers (0..32 x 0..32), ballast (y>=32),
  // steel (x>=32 y<32), concrete (x>=32 y>=32).
  if (x < 32 && y < 32) {
    return y % 8 < 2 ? [125, 88, 48] : [92, 62, 33];
  }
  if (x < 32 && y >= 32) {
    const n = (x * 7 + y * 13) % 11;
    return n < 3 ? [92, 86, 78] : n < 6 ? [74, 68, 61] : [58, 54, 49];
  }
  if (x >= 32 && y < 32) {
    const v = 150 + ((x + y) % 12);
    return [v, v + 8, v + 14];
  }
  const v = 145 + ((x * 3 + y) % 10);
  return [v, v, v];
}

export function buildRailTexturePng() {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [r, g, b] = railRgba(x, y);
      const off = (y * size + x) * 4;
      data[off] = r; data[off + 1] = g; data[off + 2] = b; data[off + 3] = 255;
    }
  }
  return encodePng(size, size, data);
}

export function buildRailIconPng() {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  putRect(data, size, 0, 0, size, size, [24, 32, 42]);
  for (let i = 0; i < size; i += 16) {
    putRect(data, size, 0, i, size, 1, [34, 48, 62]);
    putRect(data, size, i, 0, 1, size, [34, 48, 62]);
  }
  // Perspective-ish sleepers + two rails.
  for (let i = 0; i < 7; i++) {
    const y = 62 + i * 8;
    const spread = 26 + i * 5;
    putRect(data, size, 64 - spread, y, spread * 2, 3, [120, 84, 46]);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const y = 58 + i * 8;
      const spread = 24 + i * 5;
      putRect(data, size, 64 + side * spread - 2, y, 4, 10, [180, 190, 202]);
    }
  }
  putRect(data, size, 100, 16, 4, 80, [165, 172, 180]);
  putRect(data, size, 58, 22, 44, 3, [165, 172, 180]);
  putRect(data, size, 16, 35, 98, 2, [110, 175, 195]);
  putRect(data, size, 16, 45, 98, 2, [110, 175, 195]);
  return encodePng(size, size, data);
}

export function buildRailProject(rawConfig, uuids = createUuids()) {
  const { config: cfg, errors, warnings } = normalizeRailConfig(rawConfig);
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  const folder = addonFolder(cfg);
  const bpFolder = `${folder}_bp`;
  const rpFolder = `${folder}_rp`;
  const geometry = buildRailGeometry(cfg);
  const animation = buildRailAnimation(cfg);
  const linkCount = cfg.links;
  const coreTriple = [cfg.coreMajor, cfg.coreMinor, cfg.corePatch];
  const properties = {
    'railflow:links': floatProp(0, linkCount, 0),
  };
  for (let i = 0; i < linkCount; i++) {
    properties[`railflow:l${i}`] = {
      type: 'int',
      range: [0, 16777215],
      default: 8390656,
      client_sync: true,
    };
  }
  const bpEntity = {
    format_version: '1.21.50',
    'minecraft:entity': {
      description: { identifier: cfg.id, is_spawnable: false, is_summonable: true, properties },
      components: {
        'minecraft:type_family': { family: ['railflow_rail', 'railflow'] },
        'minecraft:collision_box': { width: 0.3, height: 0.3 },
        'minecraft:physics': { has_gravity: false, has_collision: false },
        'minecraft:pushable': { is_pushable: false, is_pushable_by_piston: false },
        'minecraft:knockback_resistance': { value: 1.0 },
        'minecraft:fire_immune': true,
        'minecraft:damage_sensor': { triggers: [{ cause: 'all', deals_damage: 'no' }] },
        'minecraft:health': { value: 1, max: 1 },
        'minecraft:conditional_bandwidth_optimization': {
          default_values: {
            max_optimized_distance: 0,
            max_dropped_ticks: 0,
            use_motion_prediction_hints: false,
          },
        },
      },
      events: {},
    },
  };
  const rpEntity = {
    format_version: '1.10.0',
    'minecraft:client_entity': {
      description: {
        identifier: cfg.id,
        materials: { default: 'phantom' },
        textures: { default: `textures/entity/${ns}/${local}` },
        geometry: { default: `geometry.${ns}.${local}` },
        render_controllers: ['controller.render.railflow_rail'],
        animations: { shape: `animation.${ns}.${local}.shape` },
        scripts: { animate: ['shape'] },
      },
    },
  };
  const bpManifest = {
    format_version: 2,
    header: {
      name: cfg.packName,
      description: `${cfg.name}: пользовательский вид пути RailFlow (${cfg.links} звеньев по ${cfg.linkLength} блока${cfg.catenary ? ', с КС' : ''}${cfg.poles !== 'none' ? ', столбы: ' + cfg.poles : ''}). Собрано в RailFlow Pack Studio.`,
      uuid: uuids.bpHeader,
      version: [...PACK_VERSION],
      min_engine_version: [...MINECRAFT_ENGINE],
    },
    modules: [
      { type: 'data', uuid: uuids.bpData, version: [...PACK_VERSION] },
      { type: 'script', language: 'javascript', entry: 'scripts/main.js', uuid: uuids.bpScript, version: [...PACK_VERSION] },
    ],
    dependencies: [
      { uuid: uuids.rpHeader, version: [...PACK_VERSION] },
      { uuid: CORE_INFO.bpUuid, version: coreTriple },
      { module_name: '@minecraft/server', version: '2.8.0' },
    ],
    metadata: { authors: [cfg.author], license: cfg.license },
  };
  const rpManifest = {
    format_version: 2,
    header: {
      name: cfg.packName,
      description: `Модель, текстура и анимация вида пути ${cfg.name} для RailFlow. Собрано в RailFlow Pack Studio.`,
      uuid: uuids.rpHeader,
      version: [...PACK_VERSION],
      min_engine_version: [...MINECRAFT_ENGINE],
    },
    modules: [{ type: 'resources', uuid: uuids.rpResource, version: [...PACK_VERSION] }],
    dependencies: [{ uuid: CORE_INFO.rpUuid, version: coreTriple }],
    metadata: { authors: [cfg.author], license: cfg.license },
  };
  const styleDef = {
    id: cfg.id,
    name: cfg.name,
    entityType: cfg.id,
    linkLength: cfg.linkLength,
    links: cfg.links,
  };
  const script = `// RailFlow Pack Studio — готовый скрипт регистрации вида пути.
import { system, world } from "@minecraft/server";

const STYLE = ${JSON.stringify(styleDef, null, 2).split('\n').map((l, i) => (i === 0 ? l : `  ${l}`)).join('\n')};

world.afterEvents.worldLoad.subscribe(() => {
  system.run(() => {
    system.sendScriptEvent("railflow:register_rail_style", JSON.stringify(STYLE));
  });
});

console.info(${JSON.stringify('[RailFlow Pack Studio] rail style ' + cfg.name + ' loaded')});
`;
  const readme = [
    cfg.packName,
    '='.repeat(cfg.packName.length),
    '',
    `Пользовательский вид пути: ${cfg.name}.`,
    `ID: ${cfg.id}; звеньев: ${cfg.links}; длина звена: ${cfg.linkLength} блока.`,
    cfg.catenary ? 'Контактная сеть: есть (провод на высоте 6 и 6.7 блока, технология трамвайных путей Core).' : 'Контактная сеть: без проводов.',
    cfg.poles === 'none' ? 'Столбы: без столбов.' : `Столбы: ${cfg.poles} (модель как у трамвайной КС Core).`,
    '',
    'Установка: включите RailFlow Core и этот пак; при прокладке пути выберите «' + cfg.name + '» в списке вида пути.',
    `Зависимость от Core: [${cfg.coreMajor}, ${cfg.coreMinor}, ${cfg.corePatch}] (${cfg.coreLabel}).`,
    '',
  ].join('\n');
  const files = [];
  addFile(files, 'bp', 'manifest.json', jsonText(bpManifest) + '\n');
  addFile(files, 'bp', `entities/${local}.json`, jsonText(bpEntity) + '\n');
  addFile(files, 'bp', 'scripts/main.js', script);
  addFile(files, 'bp', 'readme.txt', readme);
  addFile(files, 'bp', 'pack_icon.png', buildRailIconPng(), 'binary');
  addFile(files, 'rp', 'manifest.json', jsonText(rpManifest) + '\n');
  addFile(files, 'rp', `entity/${local}.entity.json`, jsonText(rpEntity) + '\n');
  addFile(files, 'rp', `models/entity/${local}.geo.json`, JSON.stringify(geometry) + '\n');
  addFile(files, 'rp', `animations/${local}.animation.json`, JSON.stringify(animation, null, 2) + '\n');
  addFile(files, 'rp', `textures/entity/${ns}/${local}.png`, buildRailTexturePng(), 'binary');
  addFile(files, 'rp', 'pack_icon.png', buildRailIconPng(), 'binary');
  const output = files.map((f) => ({
    ...f,
    packFolder: f.pack === 'bp' ? bpFolder : rpFolder,
    path: `${f.pack === 'bp' ? bpFolder : rpFolder}/${f.rel}`,
    downloadName: `${f.pack}_${f.rel.split('/').pop()}`,
  }));
  return {
    mode: 'rail',
    config: cfg,
    errors,
    warnings,
    definition: styleDef,
    geometry,
    geometryStats: geometryStats(geometry),
    folder,
    bpFolder,
    rpFolder,
    files: output,
    zipName: `${folder}.mcaddon`,
  };
}

/** Preview transforms for a rail chain: per-link yaw and pitch in degrees. */
export function railPreviewTransforms(cfg, yawDeg, pitchDeg) {
  const out = {};
  for (let i = 0; i < cfg.links; i++) {
    out[`sec${i + 1}`] = {
      rotation: [-pitchDeg, yawDeg, 0],
      position: [0, 0, 0],
    };
  }
  return out;
}

/** Uncompressed ZIP (store) writer for .mcaddon download. */
export function makeZip(project) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const file of project.files) {
    const nameBytes = enc.encode(file.path);
    const data = typeof file.data === 'string' ? enc.encode(file.data) : file.data;
    const crc = crc32(data);
    const nameLen = nameBytes.length;
    const local = new Uint8Array(30 + nameLen);
    const view = new DataView(local.buffer);
    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 0x0800, true);
    view.setUint16(8, 0, true);
    view.setUint16(10, 0, true);
    view.setUint16(12, 0, true);
    view.setUint32(14, crc, true);
    view.setUint32(18, data.length, true);
    view.setUint32(22, data.length, true);
    view.setUint16(26, nameLen, true);
    view.setUint16(28, 0, true);
    local.set(nameBytes, 30);
    localParts.push(local, data);
    const central = new Uint8Array(46 + nameLen);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameLen, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    central.set(nameBytes, 46);
    centralParts.push(central);
    offset += local.length + data.length;
  }
  const centralBytes = concatBytes(centralParts);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, project.files.length, true);
  ev.setUint16(10, project.files.length, true);
  ev.setUint32(12, centralBytes.length, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);
  return concatBytes([...localParts, centralBytes, end]);
}

export function fileText(file) {
  return typeof file.data === 'string' ? file.data : '';
}
export function fileBytes(file) {
  return typeof file.data === 'string' ? new TextEncoder().encode(file.data) : file.data;
}
