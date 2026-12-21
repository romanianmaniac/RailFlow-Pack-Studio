/**
 * RailFlow Pack Studio — pure generator for browser and tests.
 *
 * No DOM, no imports: everything here is plain ES module JavaScript so the
 * GitHub Pages site can load it directly and vitest can import it under Node.
 * The page only draws previews and downloads the files assembled here.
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
    doorStyles: ['folding', 'swinging', 'sliding', 'plug'],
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
    doorStyles: ['sliding', 'plug'],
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
  curveSpeedFactor: 0.7,
  doorCount: 2,
  doorStyle: 'folding',
  doorSide: 'right',
  aperture: 1.2,
  reach: 0.2,
  fold: 0.85,
  inward: true,
  doorTravel: 0.75,
  plugDepth: 0.15,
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
    doorCount: 2,
    doorStyle: 'folding',
    doorSide: 'right',
    aperture: 1.2,
    fold: 0.85,
    inward: true,
    doorTravel: 0.75,
    plugDepth: 0.15,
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
    doorCount: 3,
    doorStyle: 'folding',
    doorSide: 'right',
    aperture: 1.15,
    fold: 0.85,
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
    cars: 1,
    maxSpeedKmh: 60,
    accel: 1.2,
    brake: 1.1,
    curveSpeedFactor: 0.35,
    doorCount: 3,
    doorStyle: 'sliding',
    doorSide: 'both',
    doorTravel: 0.7,
    plugDepth: 0.12,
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
    maxSpeedKmh: 90,
    accel: 1.2,
    brake: 1.3,
    curveSpeedFactor: 0.7,
    doorCount: 3,
    doorStyle: 'plug',
    doorSide: 'both',
    doorTravel: 0.75,
    plugDepth: 0.16,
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
  'curveSpeedFactor', 'doorCount', 'aperture', 'reach', 'fold',
  'doorTravel', 'plugDepth', 'openTicks', 'closeTicks', 'trolleyReach',
  'wireHeight', 'wireSpacing', 'coreMajor', 'coreMinor', 'corePatch',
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

export function normalizeConfig(raw = {}) {
  const merged = { ...BASE_CONFIG, ...raw };
  const config = { ...merged };

  for (const key of NUMERIC_FIELDS) {
    config[key] = numOr(merged[key], BASE_CONFIG[key]);
  }
  config.vehicleClass = CLASSES[merged.vehicleClass] ? merged.vehicleClass : 'bus';
  const meta = CLASSES[config.vehicleClass];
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

  if (!meta.doorStyles.includes(config.doorStyle)) {
    config.doorStyle = meta.doorStyles[0];
  }
  if (!meta.doorSides.includes(config.doorSide)) {
    config.doorSide = meta.road ? 'right' : 'both';
  }
  if (config.vehicleClass === 'bus' && merged.soundsMode === 'liaz_core') {
    config.soundsMode = 'liaz_core';
  } else if (!['none', 'liaz_core'].includes(merged.soundsMode)) {
    config.soundsMode = 'none';
  } else {
    config.soundsMode = merged.soundsMode === 'liaz_core' && meta.road && !meta.trolley
      ? 'liaz_core'
      : 'none';
  }

  // Door shape values that do not apply are forced to matching neutral values,
  // exactly as the core validation does for the registration.
  config.doorCount = Math.round(clamp(config.doorCount, 1, meta.road ? 6 : 4));
  config.aperture = clamp(config.aperture, 0.2, 8);
  config.reach = config.doorStyle === 'swinging' || config.doorStyle === 'plug'
    ? clamp(config.reach, 0, 8)
    : 0;
  if (config.doorStyle === 'swinging' || config.doorStyle === 'plug') {
    config.reach = Math.max(0.05, config.reach);
  }
  config.fold = clamp(config.fold, 0, 1);
  config.inward = config.doorStyle === 'swinging' ? Boolean(merged.inward) : false;
  config.doorTravel = clamp(config.doorTravel, 0.05, 8);
  // A sliding train door never plugs; force neutral depth like the core.
  config.plugDepth = config.doorStyle === 'plug' ? clamp(config.plugDepth, 0, 8) : 0;
  config.openTicks = Math.max(1, Math.round(config.openTicks));
  config.closeTicks = Math.max(1, Math.round(config.closeTicks));
  config.cars = Math.round(clamp(config.cars, 1, 32));
  config.coreMajor = Math.round(config.coreMajor);
  config.coreMinor = Math.round(config.coreMinor);
  config.corePatch = Math.round(config.corePatch);

  const errors = [];
  const warnings = [];

  if (!ID_RE.test(config.id)) {
    errors.push('ID должен быть вида namespace:name строчными латинскими буквами: например mypack:mybus.');
  } else {
    const [ns, local] = config.id.split(':');
    if (!ID_HALF_RE.test(ns) || !ID_HALF_RE.test(local)) {
      errors.push('Оба половины ID должны начинаться с буквы или _ и содержать только a-z, 0-9 и _.');
    }
  }
  if (config.name.length > 48) warnings.push('Имя транспорта длиннее 48 символов — в меню может обрезаться.');
  if (config.packName.length > 60) warnings.push('Имя пака длиннее 60 символов — в списке будет тесно.');

  if (!(config.length > 0)) errors.push('Длина должна быть больше 0.');
  if (!(config.width > 0)) errors.push('Ширина должна быть больше 0.');
  if (!(config.height > 0)) errors.push('Высота должна быть больше 0.');
  if (config.length > 64) warnings.push('Длина больше 64 блоков — проверьте масштаб (1 блок = 1 метр).');
  if (config.collisionWidth <= 0 || config.collisionHeight <= 0) {
    errors.push('Ширина и высота хитбокса должны быть больше 0.');
  }
  if (config.collisionWidth > 0 && config.width > 0 && Math.abs(config.collisionWidth - config.width) > 0.01) {
    warnings.push('Хитбокс по ширине отличается от ширины модели — в игре будет не совпадать с кузовом.');
  }
  if (config.standIn && !(config.floorHeight > 0 && config.floorHeight < config.height)) {
    errors.push('Высота пола для проезда стоя должна быть больше 0 и меньше высоты транспорта.');
  }

  if (meta.road) {
    if (!(config.maxSpeedKmh > 0)) errors.push('Макс. скорость должна быть больше 0.');
    if (!(config.accel > 0)) errors.push('Разгон должен быть больше 0.');
    if (!(config.brake > 0)) errors.push('Торможение должно быть больше 0.');
    if (!(config.wheelbase >= 0.5 && config.wheelbase <= 24)) {
      errors.push('База колёс должна быть 0.5…24 блока.');
    }
    if (!(config.wheelbase < config.length)) {
      errors.push('База колёс должна быть меньше длины кузова.');
    }
    if (!(config.trackWidth > 0 && config.trackWidth <= config.width)) {
      errors.push('Колея должна быть больше 0 и не шире кузова.');
    }
    if (!(config.wheelRadius > 0 && config.wheelRadius * 2 < config.height)) {
      errors.push('Радиус колеса должен быть больше 0 и меньше половины высоты.');
    }
    if (!(config.massKg >= 100 && config.massKg <= 60000)) {
      errors.push('Масса должна быть 100…60000 кг.');
    }
    if (!(config.enginePowerKw >= 0.1 && config.enginePowerKw <= 3000)) {
      errors.push('Мощность должна быть 0.1…3000 кВт.');
    }
    if (!(config.maxDriveForceN >= 100 && config.maxDriveForceN <= 300000)) {
      errors.push('Сила тяги должна быть 100…300000 Н.');
    }
    if (!(config.brakeForceN >= 100 && config.brakeForceN <= 400000)) {
      errors.push('Сила тормозов должна быть 100…400000 Н.');
    }
    if (!(config.maxSteerDegrees > 0 && config.maxSteerDegrees <= 60)) {
      errors.push('Максимальный поворот колёс должен быть 1…60°.');
    }
    if (!(config.rollDegreesPerG >= 0 && config.rollDegreesPerG <= 15)) {
      errors.push('Крен на g должен быть 0…15°.');
    }
    if (!(config.gripG > 0 && config.gripG <= 4)) {
      errors.push('Сцепление (gripG) должно быть 0.1…4.');
    }
    if (config.gripG > 2) warnings.push('gripG больше 2 — нереалистично высокое сцепление.');
    if (meta.trolley) {
      if (!(config.trolleyReach > 0.5 && config.trolleyReach <= 16)) {
        errors.push('Вылет штанги должен быть 0.5…16 блоков назад от центра.');
      }
      if (!(config.wireHeight > 1 && config.wireHeight <= 12)) {
        errors.push('Высота контактного провода должна быть 1…12 блоков.');
      }
      if (!(config.wireSpacing > 0 && config.wireSpacing <= 4)) {
        errors.push('Расстояние между проводами должно быть 0…4 блока.');
      }
      if (config.wireHeight <= config.height) {
        warnings.push('Провод ниже крыши — штангам придётся опускаться, а не подниматься.');
      }
    }
  } else {
    if (!(config.maxSpeedKmh > 0)) errors.push('Макс. скорость должна быть больше 0.');
    if (!(config.accel > 0)) errors.push('Разгон должен быть больше 0.');
    if (!(config.brake > 0)) errors.push('Торможение должно быть больше 0.');
    if (!(config.curveSpeedFactor > 0 && config.curveSpeedFactor <= 1)) {
      errors.push('Множитель скорости в кривых должен быть 0…1.');
    }
    if (!(config.cars >= 1 && config.cars <= 32)) {
      errors.push('Вагонов в составе должно быть 1…32.');
    }
  }

  if (meta.road) {
    const leaf = config.doorStyle === 'sliding' || config.doorStyle === 'plug' ? config.aperture : config.aperture;
    if (config.doorCount * leaf > config.length * 0.8) {
      warnings.push('Дверей слишком много для такой длины — створки могут перекрываться на заглушке.');
    }
  } else if (config.doorCount * config.doorTravel * 2 > config.length * 0.75) {
    warnings.push('Дверей слишком много для длины вагона — проёмы могут пересекаться.');
  }

  if (!(config.coreMajor >= 0 && config.coreMajor <= 255) ||
      !(config.coreMinor >= 0 && config.coreMinor <= 255) ||
      !(config.corePatch >= 0 && config.corePatch <= 255)) {
    errors.push('Версия Core в манифесте должна состоять из чисел 0…255.');
  }

  return { config, errors, warnings };
}

export function createUuids() {
  const gen = () => {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  };
  return {
    bpHeader: gen(),
    bpData: gen(),
    bpScript: gen(),
    rpHeader: gen(),
    rpResource: gen(),
  };
}

/** Half-block layout shared by geometry generation and the 2D previews. */
export function computeLayout(cfg) {
  const meta = CLASSES[cfg.vehicleClass];
  const bodyBottom = meta.road
    ? Math.max(0.25, cfg.floorHeight - 0.2)
    : Math.max(0.35, Math.min(0.6, cfg.height * 0.15));
  const halfW = cfg.width / 2;
  const halfL = cfg.length / 2;
  const doorMargin = Math.min(cfg.length * 0.18, 1.4);
  const span = Math.max(0, cfg.length - 2 * doorMargin);
  const doorZs = [];
  for (let i = 0; i < cfg.doorCount; i++) {
    const t = cfg.doorCount === 1 ? 0.5 : i / (cfg.doorCount - 1);
    doorZs.push(round(-halfL + doorMargin + span * t, 3));
  }

  const roadDoors = [];
  if (meta.road) {
    const side = cfg.doorSide;
    const sign = side === 'right' ? 1 : -1;
    const sideX = side === 'left' ? halfW : -halfW;
    for (let i = 0; i < cfg.doorCount; i++) {
      const zCenter = doorZs[i];
      const hingeZ = zCenter - cfg.aperture / 2;
      roadDoors.push({
        index: i,
        side,
        sign,
        sideX,
        zCenter,
        hingeZ,
        hinge: 1,
        width: cfg.aperture,
      });
    }
  }

  const railDoors = [];
  if (!meta.road) {
    const sides = cfg.doorSide === 'both' ? ['left', 'right'] : [cfg.doorSide];
    for (const side of sides) {
      const sideX = side === 'left' ? halfW : -halfW;
      for (let i = 0; i < cfg.doorCount; i++) {
        railDoors.push({ index: i, side, sideX, zCenter: doorZs[i], width: cfg.doorTravel });
      }
    }
  }

  const poles = meta.trolley
    ? (() => {
        const zMount = round(-Math.min(1.2, cfg.length * 0.08), 3);
        const zTip = round(cfg.trolleyReach, 3);
        const x = round(cfg.width * 0.12, 3);
        const y = round(cfg.height + 0.04, 3);
        return {
          zMount,
          zTip,
          y,
          left: { x, y, z: zMount },
          right: { x: -x, y, z: zMount },
        };
      })()
    : null;

  return { meta, bodyBottom, halfW, halfL, doorMargin, doorZs, roadDoors, railDoors, poles };
}

/** Exact core bus door animation, returns transformed leaf corners in model blocks. */
export function busLeafPolygon(cfg, door, open) {
  const p = clamp(open, 0, 1);
  const sign = door.sign;
  const folding = cfg.doorStyle === 'folding' ? 1 : 0;
  const swinging = cfg.doorStyle === 'swinging' ? 1 : 0;
  const sliding = cfg.doorStyle === 'sliding' ? 1 : 0;
  const plug = cfg.doorStyle === 'plug' ? 1 : 0;
  const swingDir = 1 - 2 * (cfg.inward ? 1 : 0);
  const hinge = door.hinge;
  const outerRot = p * hinge * (
    folding * -90 * sign * cfg.fold +
    swinging * -60 * sign * swingDir
  );
  const innerRot = p * hinge * (
    folding * 170 * sign * cfg.fold +
    swinging * 150 * sign * swingDir
  );
  const posX = -sign * cfg.reach * p * swinging * swingDir +
    -sign * cfg.reach * clamp(p * 4, 0, 1) * plug;
  const posZ = cfg.aperture * p * (sliding + plug) * hinge;

  const pivotA = { x: door.sideX, z: door.hingeZ };
  const pivotB = { x: door.sideX, z: door.zCenter };
  const half = door.width / 2;
  // Closed leaf lies from zCenter - width/2 to zCenter + width/2 on the side.
  const thickness = 0.06;
  const corners = [
    [door.sideX - thickness, door.zCenter - half],
    [door.sideX + thickness, door.zCenter - half],
    [door.sideX + thickness, door.zCenter + half],
    [door.sideX - thickness, door.zCenter + half],
  ];
  const rotate = (x, z, angle, pivot) => {
    const a = (angle * Math.PI) / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const dx = x - pivot.x;
    const dz = z - pivot.z;
    // Bedrock +Y takes +Z towards +X (checked on Skoda/doors device rounds).
    return [pivot.x + c * dx + s * dz, pivot.z - s * dx + c * dz];
  };
  return corners.map(([x, z]) => {
    let [bx, bz] = rotate(x, z, innerRot, pivotB);
    let [ax, az] = rotate(bx, bz, outerRot, pivotA);
    return [round(ax + posX, 4), round(az + posZ, 4)];
  });
}

/** Exact core train door animation, returns leaves in model blocks. */
export function trainDoorLeaves(cfg, layout, open) {
  const p = clamp(open, 0, 1);
  const plug = cfg.doorStyle === 'plug' ? 1 : 0;
  const depth = plug ? cfg.plugDepth : 0;
  const phase = depth > 0 ? 0.3 : 0;
  const out = depth * clamp(p / Math.max(phase, 0.001), 0, 1);
  const slide = cfg.doorTravel * clamp((p - phase) / Math.max(1 - phase, 0.001), 0, 1);
  const halfH = cfg.doorTravel / 2;
  const thickness = 0.06;
  const leaves = [];
  for (const door of layout.railDoors) {
    const left = door.side === 'left';
    const sideX = door.sideX;
    const xOut = left ? out : -out;
    const leafDefs = left
      ? [
          { hand: 'll', zc: door.zCenter + halfH, dz: slide },
          { hand: 'lr', zc: door.zCenter - halfH, dz: -slide },
        ]
      : [
          { hand: 'rl', zc: door.zCenter - halfH, dz: -slide },
          { hand: 'rr', zc: door.zCenter + halfH, dz: slide },
        ];
    for (const leaf of leafDefs) {
      const z = leaf.zc + leaf.dz;
      leaves.push({
        side: door.side,
        hand: leaf.hand,
        corners: [
          [sideX + xOut - thickness, z - halfH],
          [sideX + xOut + thickness, z - halfH],
          [sideX + xOut + thickness, z + halfH],
          [sideX + xOut - thickness, z + halfH],
        ],
      });
    }
  }
  return leaves;
}

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function mixRgb(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function rgbaAt(x, y, cfg) {
  const body = hexToRgb(cfg.bodyColor);
  const accent = hexToRgb(cfg.accentColor);
  const windowCol = [34, 48, 64];
  const dark = [27, 30, 36];
  // 64x64 atlas quadrants: body (0..32), windows (32..64 x 0..32),
  // doors (0..32 x 32..64), dark/wheels (32..64 x 32..64).
  if (x < 32 && y < 32) {
    const shade = y < 5 ? 1.18 : y > 26 ? 0.82 : 1;
    const c = body.map((v) => clamp(Math.round(v * shade), 0, 255));
    // thin roof highlight line
    if (y === 4) return [...mixRgb(c, [255, 255, 255], 0.25), 255];
    return [...c, 255];
  }
  if (x >= 32 && y < 32) {
    const lx = x - 32;
    const ly = y;
    if (ly < 4 || ly > 27) return [...mixRgb(body, [0, 0, 0], 0.25), 255];
    if (lx % 16 === 0 || lx === 31) return [...mixRgb(windowCol, [255, 255, 255], 0.35), 255];
    if (ly === 5) return [...mixRgb(windowCol, [255, 255, 255], 0.25), 255];
    return [...windowCol, 255];
  }
  if (x < 32 && y >= 32) {
    const ly = y - 32;
    const lx = x;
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
  let a = 1;
  let b = 0;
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
  const length = u32be(data.length);
  const crc = u32be(crc32(concatBytes([name, data])));
  return concatBytes([length, name, data, crc]);
}
/** Minimal lossless PNG writer (RGBA, stored deflate blocks). */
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
  const zlib = concatBytes([
    new Uint8Array([0x78, 0x01]),
    ...blocks,
    u32be(adler32(raw)),
  ]);
  const ihdr = concatBytes([
    u32be(width), u32be(height),
    new Uint8Array([8, 6, 0, 0, 0]),
  ]);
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
      data[off] = r;
      data[off + 1] = g;
      data[off + 2] = b;
      data[off + 3] = a;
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
      data[off] = rgb[0];
      data[off + 1] = rgb[1];
      data[off + 2] = rgb[2];
      data[off + 3] = 255;
    }
  }
}
function putCircle(data, size, cx, cy, r, rgb) {
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      if ((x - cx) ** 2 + (y - cy) ** 2 > r * r) continue;
      const off = (y * size + x) * 4;
      data[off] = rgb[0];
      data[off + 1] = rgb[1];
      data[off + 2] = rgb[2];
      data[off + 3] = 255;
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
  // rails / road
  if (isRail) {
    putRect(data, size, 18, 104, 92, 4, dark);
    putRect(data, size, 18, 113, 92, 4, dark);
    for (let x = 22; x < 108; x += 14) putRect(data, size, x, 108, 5, 5, [95, 74, 52]);
  } else {
    putRect(data, size, 10, 101, 108, 10, [75, 85, 96]);
    putRect(data, size, 22, 103, 12, 2, [200, 200, 200]);
    putRect(data, size, 46, 103, 12, 2, [200, 200, 200]);
    putRect(data, size, 70, 103, 12, 2, [200, 200, 200]);
    putRect(data, size, 94, 103, 12, 2, [200, 200, 200]);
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
  // body front
  putRect(data, size, 22, 36, 84, 58, body);
  putRect(data, size, 28, 44, 72, 24, windowCol);
  putRect(data, size, 34, 48, 25, 16, [62, 88, 115]);
  putRect(data, size, 69, 48, 25, 16, [62, 88, 115]);
  putRect(data, size, 22, 76, 84, 7, accent);
  putRect(data, size, 30, 86, 14, 6, [255, 228, 150]);
  putRect(data, size, 84, 86, 14, 6, [255, 228, 150]);
  putRect(data, size, 24, 92, 80, 4, mixRgb(body, [0, 0, 0], 0.35));
  // wheels
  putRect(data, size, 30, 92, 15, 12, dark);
  putRect(data, size, 83, 92, 15, 12, dark);
  putCircle(data, size, 37, 98, 4, [130, 138, 148]);
  putCircle(data, size, 91, 98, 4, [130, 138, 148]);
  // headlight dots / class marker
  putCircle(data, size, 32, 83, 2, [255, 240, 190]);
  putCircle(data, size, 96, 83, 2, [255, 240, 190]);
  return encodePng(size, size, data);
}

// ---------------------------------------------------------------------------
// Manifest, entity, geometry and script builders
// ---------------------------------------------------------------------------

class FloatLit {
  constructor(value) {
    this.value = value;
  }
}
function F(value) {
  return new FloatLit(value);
}
/** JSON writer that preserves `0.0` for Bedrock float properties. */
export function jsonText(value, indent = 0) {
  if (value instanceof FloatLit) {
    const text = Number.isInteger(value.value) ? `${value.value}.0` : String(value.value);
    return text;
  }
  if (value === null) return 'null';
  if (value === undefined) return 'null';
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : '0';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'string') return JSON.stringify(value);
  const pad = '  '.repeat(indent);
  const childPad = '  '.repeat(indent + 1);
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    const short = value.every((v) => !(v && typeof v === 'object'));
    if (short && value.length <= 8) {
      return `[${value.map((v) => jsonText(v, 0)).join(', ')}]`;
    }
    return `[\n${value.map((v) => `${childPad}${jsonText(v, indent + 1)}`).join(',\n')}\n${pad}]`;
  }
  const keys = Object.keys(value).filter((k) => value[k] !== undefined);
  if (keys.length === 0) return '{}';
  return `{\n${keys.map((k) => `${childPad}${JSON.stringify(k)}: ${jsonText(value[k], indent + 1)}`).join(',\n')}\n${pad}}`;
}

function floatProp(min, max, fallback = 0) {
  return {
    type: 'float',
    range: [F(min), F(max)],
    default: F(fallback),
    client_sync: true,
  };
}
function boolProp(fallback = false) {
  return { type: 'bool', default: Boolean(fallback), client_sync: true };
}

function doorHinges(cfg) {
  return Array.from({ length: cfg.doorCount }, () => 1);
}

function buildBusDefinition(cfg) {
  const meta = CLASSES[cfg.vehicleClass];
  const hingeArr = doorHinges(cfg);
  const sounds = cfg.soundsMode === 'liaz_core'
    ? {
        run: { accel: 'liazbus_a', brake: 'liazbus_b', coast: 'liazbus_n', sampleTicks: 40 },
        doorOpen: 'liazbus.door_open',
        doorClose: 'liazbus.door_close',
      }
    : undefined;
  const trolley = meta.trolley
    ? (() => {
        const layout = computeLayout(cfg);
        return {
          left: { x: round(layout.poles.left.x, 4), y: round(layout.poles.left.y, 4), z: round(layout.poles.left.z, 4) },
          right: { x: round(layout.poles.right.x, 4), y: round(layout.poles.right.y, 4), z: round(layout.poles.right.z, 4) },
          reach: round(cfg.trolleyReach, 3),
          wireHeight: round(cfg.wireHeight, 3),
          wireSpacing: round(cfg.wireSpacing, 3),
          // The studio placeholder poles are laid horizontal on the roof:
          // zero native pitch, zero lowering angle — core lifts them to the wire.
          nativePitch: 0,
          loweredPitch: 0,
        };
      })()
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
      count: cfg.doorCount,
      style: cfg.doorStyle,
      openTicks: cfg.openTicks,
      closeTicks: cfg.closeTicks,
      aperture: round(cfg.aperture, 3),
      reach: round(cfg.reach, 3),
      inward: cfg.inward,
      fold: round(cfg.fold, 3),
      hinges: hingeArr,
    },
    doorSide: cfg.doorSide,
    ...(cfg.standIn ? { standIn: true, floorHeight: round(cfg.floorHeight, 3) } : {}),
    ...(trolley ? { trolley } : {}),
    ...(sounds ? { sounds } : {}),
  };
}

function buildTrainDefinition(cfg) {
  const meta = CLASSES[cfg.vehicleClass];
  return {
    id: cfg.id,
    name: cfg.name,
    category: meta.category,
    entityType: cfg.id,
    carLength: round(cfg.length, 3),
    carWidth: round(cfg.width, 3),
    carHeight: round(cfg.height, 3),
    cars: cfg.cars,
    maxSpeedKmh: round(cfg.maxSpeedKmh, 2),
    accel: round(cfg.accel, 3),
    brake: round(cfg.brake, 3),
    curveSpeedFactor: round(cfg.curveSpeedFactor, 3),
    doors: {
      count: cfg.doorCount,
      side: cfg.doorSide,
      style: cfg.doorStyle,
      travel: round(cfg.doorTravel, 3),
      plugDepth: round(cfg.plugDepth, 3),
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

function buildBusBehaviorEntity(cfg) {
  const props = {};
  for (let i = 0; i < Math.min(cfg.doorCount, 6); i++) {
    props[`railflow:bus_door_${i + 1}`] = floatProp(0, 1);
    props[`railflow:bus_hinge_${i + 1}`] = floatProp(-1, 1, 1);
  }
  props['railflow:door_style'] = floatProp(0, 3, BUS_DOOR_STYLE_CODE[cfg.doorStyle]);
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
  return {
    format_version: '1.21.50',
    'minecraft:entity': {
      description: {
        identifier: cfg.id,
        is_spawnable: false,
        is_summonable: true,
        properties: props,
      },
      components: controlComponents(cfg, 'railflow_bus'),
      events: {},
    },
  };
}

function buildBusPreAnimation(doorCount) {
  const count = Math.min(doorCount, 6);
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
  lines.push("v.rf_style = q.property('railflow:door_style');");
  lines.push("v.rf_aperture = q.property('railflow:door_aperture');");
  lines.push("v.rf_reach = q.property('railflow:door_reach');");
  lines.push("v.rf_fold = q.property('railflow:door_fold');");
  lines.push("v.rf_inward = q.property('railflow:door_inward');");
  lines.push('v.rf_swing_dir = 1 - 2 * v.rf_inward;');
  lines.push('v.rf_folding = v.rf_style < 0.5 ? 1 : 0;');
  lines.push('v.rf_swinging = (v.rf_style >= 0.5 && v.rf_style < 1.5) ? 1 : 0;');
  lines.push('v.rf_sliding = (v.rf_style >= 1.5 && v.rf_style < 2.5) ? 1 : 0;');
  lines.push('v.rf_plug = v.rf_style >= 2.5 ? 1 : 0;');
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

function buildTrainBehaviorEntity(cfg) {
  const props = {
    'railflow:door_left': floatProp(0, 1),
    'railflow:door_right': floatProp(0, 1),
    'railflow:door_travel': floatProp(0, 8, round(cfg.doorTravel, 3)),
    'railflow:door_plug': floatProp(0, 8, round(cfg.doorStyle === 'plug' ? cfg.plugDepth : 0, 3)),
    'railflow:bogie_yaw': floatProp(-45, 45),
    'railflow:pitch': floatProp(-90, 90),
    'railflow:roll': floatProp(-45, 45),
    'railflow:speed': floatProp(0, 100),
    'railflow:lights': boolProp(false),
    'railflow:sway_lateral': floatProp(0, 0.5),
    'railflow:sway_lateral_hz': floatProp(0, 2.5),
    'railflow:sway_roll': floatProp(0, 10),
    'railflow:sway_roll_hz': floatProp(0,2.5),
    'railflow:sway_phase': floatProp(0, 1),
  };
  return {
    format_version: '1.21.50',
    'minecraft:entity': {
      description: {
        identifier: cfg.id,
        is_spawnable: false,
        is_summonable: true,
        properties: props,
      },
      components: controlComponents(cfg, 'railflow_train'),
      events: {},
    },
  };
}

function buildClientEntity(cfg) {
  const meta = CLASSES[cfg.vehicleClass];
  const texture = `textures/entity/${cfg.id.split(':')[0]}/${cfg.id.split(':')[1]}`;
  const geometry = `geometry.${cfg.id.replace(':', '.')}`;
  if (meta.road) {
    return {
      format_version: '1.10.0',
      'minecraft:client_entity': {
        description: {
          identifier: cfg.id,
          materials: { default: 'phantom' },
          textures: { default: texture },
          geometry: { default: geometry },
          render_controllers: ['controller.render.railflow_bus'],
          animations: {
            doors: 'animation.railflow.bus.doors',
            wheels: 'animation.railflow.bus.wheels',
            orientation: 'animation.railflow.bus.orientation',
          },
          scripts: {
            pre_animation: buildBusPreAnimation(cfg.doorCount),
            animate: ['doors', 'wheels', 'orientation'],
          },
        },
      },
    };
  }
  return {
    format_version: '1.10.0',
    'minecraft:client_entity': {
      description: {
        identifier: cfg.id,
        materials: { default: 'phantom' },
        textures: { default: texture },
        geometry: { default: geometry },
        render_controllers: ['controller.render.railflow_train_car'],
        animations: {
          doors: 'animation.railflow.train_car.doors_split',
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

function buildGeometry(cfg) {
  const layout = computeLayout(cfg);
  const meta = layout.meta;
  const W = cfg.width;
  const L = cfg.length;
  const H = cfg.height;
  const bottom = layout.bodyBottom;
  const bodyCubes = [];
  bodyCubes.push(cube(
    [-W * 8, bottom * 16, -L * 8],
    [W * 16, (H - bottom) * 16, L * 16],
    'body',
  ));
  // Side window bands, slightly proud of the body so they never z-fight.
  if (L > 2.2) {
    const winY0 = (H * 0.56) * 16;
    const winH = (H * 0.24) * 16;
    const winZ0 = (-L / 2 + 0.35) * 16;
    const winLen = (L - 0.7) * 16;
    bodyCubes.push(cube([W * 8, winY0, winZ0], [0.8, winH, winLen], 'window'));
    bodyCubes.push(cube([-W * 8 - 0.8, winY0, winZ0], [0.8, winH, winLen], 'window'));
  }
  if (meta.road) {
    // Underframe/skirt between axles.
    bodyCubes.push(cube([-W * 6, Math.max(0.1, bottom - 0.16) * 16, -L * 7], [W * 12, 0.16 * 16, L * 14], 'dark'));
  } else {
    const bogieZ = L * 0.27;
    for (const z of [-bogieZ, bogieZ]) {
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
        cubes: [cube(
          [wx - thick / 2, wy - diam / 2, wz - diam / 2],
          [thick, diam, diam],
          'dark',
        )],
      });
    }
    layout.roadDoors.forEach((door) => {
      const a = `door_r${door.index + 1}_a`;
      const b = `door_r${door.index + 1}_b`;
      const yMid = (bottom + H) / 2 * 16;
      const sidePx = door.sideX * 16;
      const x0 = door.side === 'left' ? sidePx : sidePx - 1.2;
      const leafCube = cube(
        [x0, doorY0, (door.zCenter - door.width / 2) * 16],
        [1.2, doorH, door.width * 16],
        'door',
      );
      bones.push({
        name: a,
        parent: 'body',
        pivot: [round(sidePx, 2), round(yMid, 2), round(door.hingeZ * 16, 2)],
      });
      bones.push({
        name: b,
        parent: a,
        pivot: [round(sidePx, 2), round(yMid, 2), round(door.zCenter * 16, 2)],
        cubes: [leafCube],
      });
    });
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
  } else {
    const sideCubes = {
      ll: [], lr: [], rl: [], rr: [],
    };
    for (const door of layout.railDoors) {
      const left = door.side === 'left';
      const sidePx = door.sideX * 16;
      const x0 = left ? sidePx : sidePx - 1.2;
      const halfW = cfg.doorTravel * 16 / 2;
      const zc = door.zCenter * 16;
      const defs = left
        ? [['ll', zc + halfW], ['lr', zc - halfW]]
        : [['rl', zc - halfW], ['rr', zc + halfW]];
      for (const [hand, zCenter] of defs) {
        sideCubes[hand].push(cube(
          [x0, doorY0, zCenter - halfW],
          [1.2, doorH, halfW * 2],
          'door',
        ));
      }
    }
    for (const hand of ['ll', 'lr', 'rl', 'rr']) {
      if (sideCubes[hand].length > 0) {
        bones.push({ name: `door_${hand}`, parent: 'body', pivot: [0, 0, 0], cubes: sideCubes[hand] });
      } else {
        bones.push({ name: `door_${hand}`, parent: 'body', pivot: [0, 0, 0] });
      }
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

function manifestObject(cfg, meta, kind, files, uuids) {
  const coreTriple = [cfg.coreMajor, cfg.coreMinor, cfg.corePatch];
  const commonMeta = { authors: [cfg.author], license: cfg.license };
  if (kind === 'bp') {
    return {
      format_version: 2,
      header: {
        name: cfg.packName,
        description: `${cfg.name} (${meta.label.toLowerCase()}): модель-заготовка, коллизия и анимации дверей. Создано в RailFlow Pack Studio.`,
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
      description: `Модель-заготовка, текстура и клиентская сущность ${cfg.name} для RailFlow. Создано в RailFlow Pack Studio.`,
      uuid: uuids.rpHeader,
      version: [...PACK_VERSION],
      min_engine_version: [...MINECRAFT_ENGINE],
    },
    modules: [
      { type: 'resources', uuid: uuids.rpResource, version: [...PACK_VERSION] },
    ],
    dependencies: [
      { uuid: CORE_INFO.rpUuid, version: coreTriple },
    ],
    metadata: commonMeta,
  };
}

function buildScript(cfg, replacement) {
  const isBus = CLASSES[cfg.vehicleClass].road;
  const event = isBus ? 'railflow:register_bus' : 'railflow:register_train';
  const payload = JSON.stringify(replacement, null, 2)
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : `  ${line}`))
    .join('\n');
  return `// RailFlow Pack Studio — готовый скрипт регистрации.
// Ядро само двигает двери, колёса, крен и штанги; здесь только данные пака.
// Файл можно править вручную: это обычный JavaScript без сборки.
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

function buildReadme(cfg) {
  const meta = CLASSES[cfg.vehicleClass];
  const isBus = meta.road;
  const lines = [
    `${cfg.packName}`,
    '='.repeat(cfg.packName.length),
    '',
    `Транспорт: ${cfg.name} (${meta.label.toLowerCase()}, класс «${meta.category}»).`,
    'Модель-заготовка, коллизия, двери и готовый скрипт регистрации RailFlow.',
    'Создано в RailFlow Pack Studio.',
    '',
    'Что внутри',
    '----------',
    '- поведенческая и клиентская сущности с хитбоксом Minecraft (collision_box);',
    '- геометрия-заготовка с кузовом, окнами, колёсами/тележками и костями дверей;',
    '- текстура 64×64 и иконка пака 128×128 (цвета выбираются в студии);',
    '- scripts/main.js — обычный JavaScript без сборки, регистрирует транспорт в RailFlow Core;',
    '- манифесты BP/RP с зависимостью от Core версии [${cfg.coreMajor}, ${cfg.coreMinor}, ${cfg.corePatch}] (${cfg.coreLabel}).',
    '',
    'Как проверить в игре',
    '--------------------',
    '1. Включите в мире RailFlow Core и этот пак (и behavior, и resource).',
    '2. Команда /function rf_spawn — выберите «' + cfg.name + '» в категории «' + meta.category + '».',
    isBus
      ? '3. Для дорожного теста: /function test_ground или /function rf_bus_demo.'
      : '3. Поставьте путь/трамвайные пути и вызовите /function rf_spawn; для трамвая доступны пути с КС.',
    '4. Замените геометрию/текстуру на свою, сохранив имена костей и ID сущности.',
    '',
    isBus
      ? 'Двери автобуса/троллейбуса используют общую анимацию Core: не переименовывайте свойства railflow:bus_door_N и кости door_rN_a/b.'
      : 'Двери рельсового транспорта используют общую анимацию Core: кости door_ll/lr/rl/rr и свойства railflow:door_left/right.',
    '',
    'Параметры из студии',
    '-------------------',
    `Габариты модели: ${cfg.length} × ${cfg.width} × ${cfg.height} блока`,
    `Хитбокс Minecraft: ${cfg.collisionWidth} × ${cfg.collisionHeight} блока`,
    cfg.standIn
      ? 'Проезд: стоя внутри салона (standIn), игрок ходит WASD.'
      : 'Проезд: сидячие места (minecraft:rideable).',
    isBus
      ? `Двери: ${cfg.doorCount} шт., стиль ${cfg.doorStyle}, борт ${cfg.doorSide}, открытие/закрытие ${cfg.openTicks}/${cfg.closeTicks} тиков.`
      : `Двери: ${cfg.doorCount} на борт (${cfg.doorSide}), стиль ${cfg.doorStyle}, ход створки ${cfg.doorTravel} блока, открытие/закрытие ${cfg.openTicks}/${cfg.closeTicks} тиков.`,
    meta.trolley
      ? `Штанги: вылет ${cfg.trolleyReach} блока, провод ${cfg.wireHeight} блока, колея проводов ${cfg.wireSpacing} блока.`
      : '',
    cfg.soundsMode === 'liaz_core'
      ? 'Звуки: общий банк LiAZ из RailFlow Core (liazbus_*).'
      : 'Звуки: не подключены (добавьте свои в sound_definitions.json и sounds).',
    '',
    'Важно: UUID пакетов сгенерированы один раз для этой сборки. Если переустанавливаете пак',
    'поверх старого и игра его не видит — нажмите «Новые UUID» в студии и соберите архив заново.',
    '',
  ];
  return lines.filter((line, i) => line !== '' || lines[i - 1] !== '').join('\n');
}

function addonFolder(cfg) {
  const slug = cfg.id.replace(':', '_').replace(/[^a-z0-9_]/g, '_');
  return slug;
}

function addFile(files, pack, rel, data, kind = 'text') {
  const folder = pack === 'root' ? '' : `/`;
  files.push({ pack, rel, kind, data });
}

export function buildProject(rawConfig, uuids = createUuids()) {
  const { config: cfg, errors, warnings } = normalizeConfig(rawConfig);
  const meta = CLASSES[cfg.vehicleClass];
  const definition = meta.road ? buildBusDefinition(cfg) : buildTrainDefinition(cfg);
  const folder = addonFolder(cfg);
  const bpFolder = `${folder}_bp`;
  const rpFolder = `${folder}_rp`;
  const ns = cfg.id.split(':')[0];
  const local = cfg.id.split(':')[1];
  const files = [];

  addFile(files, 'bp', 'manifest.json', jsonText(manifestObject(cfg, meta, 'bp', files, uuids)) + '\n');
  addFile(files, 'bp', `entities/${local}.json`, jsonText(meta.road ? buildBusBehaviorEntity(cfg) : buildTrainBehaviorEntity(cfg)) + '\n');
  addFile(files, 'bp', 'scripts/main.js', buildScript(cfg, definition));
  addFile(files, 'bp', 'readme.txt', buildReadme(cfg));
  addFile(files, 'bp', 'pack_icon.png', buildIconPng(cfg), 'binary');

  addFile(files, 'rp', 'manifest.json', jsonText(manifestObject(cfg, meta, 'rp', files, uuids)) + '\n');
  addFile(files, 'rp', `entity/${local}.entity.json`, jsonText(buildClientEntity(cfg)) + '\n');
  addFile(files, 'rp', `models/entity/${local}.geo.json`, JSON.stringify(buildGeometry(cfg), null, 2) + '\n');
  addFile(files, 'rp', `textures/entity/${ns}/${local}.png`, buildTexturePng(cfg), 'binary');
  addFile(files, 'rp', 'pack_icon.png', buildIconPng(cfg), 'binary');

  const output = files.map((f) => {
    const prefix = f.pack === 'bp' ? bpFolder : rpFolder;
    return {
      ...f,
      packFolder: f.pack === 'bp' ? bpFolder : rpFolder,
      path: `${prefix}/${f.rel}`,
      downloadName: `${f.pack}_${f.rel.split('/').pop()}`,
    };
  });

  return {
    config: cfg,
    errors,
    warnings,
    definition,
    folder,
    bpFolder,
    rpFolder,
    files: output,
    zipName: `${folder}.mcaddon`,
    archiveName: `${local}-v${PACK_VERSION.join('.')}.mcaddon`,
  };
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
    view.setUint16(6, 0x0800, true); // UTF-8 names
    view.setUint16(8, 0, true); // stored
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
