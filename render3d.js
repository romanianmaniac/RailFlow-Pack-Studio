/**
 * Small dependency-free WebGL preview renderer for Bedrock geometry.
 *
 * Renders cubes and poly_mesh bones with a texture, applies per-bone animation
 * transforms around Bedrock pivots, draws a red wireframe collision box and a
 * ground grid. Used by RailFlow Pack Studio only; no imports, no external libs.
 */

const VERT_SRC = `
attribute vec3 aPos;
attribute vec3 aNormal;
attribute vec2 aUv;
uniform mat4 uViewProj;
uniform mat4 uBone;
varying vec3 vNormal;
varying vec2 vUv;
void main() {
  vec4 world = uBone * vec4(aPos, 1.0);
  gl_Position = uViewProj * world;
  // Bedrock geometry is authored in a left-handed model frame (nose -Z, right
  // flank -X). A right-handed GL camera shows it mirrored, so flip clip-space
  // X to match what the game displays (doors on the right stay on the right).
  gl_Position.x = -gl_Position.x;
  vNormal = mat3(uBone) * aNormal;
  vUv = aUv;
}`;
const FRAG_SRC = `
precision mediump float;
uniform sampler2D uTex;
uniform float uUseTex;
varying vec3 vNormal;
varying vec2 vUv;
void main() {
  vec3 n = normalize(vNormal);
  float light = 0.66 + 0.34 * max(dot(n, normalize(vec3(-0.35, 0.75, 0.55))), 0.0);
  vec3 col = uUseTex > 0.5 ? texture2D(uTex, vUv).rgb : vec3(0.62, 0.68, 0.74);
  gl_FragColor = vec4(col * light, 1.0);
}`;
const LINE_VERT = `
attribute vec3 aPos;
uniform mat4 uViewProj;
void main() { gl_Position = uViewProj * vec4(aPos, 1.0); gl_Position.x = -gl_Position.x; }`;
const LINE_FRAG = `
precision mediump float;
uniform vec4 uColor;
void main() { gl_FragColor = uColor; }`;

function identity() {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}
function multiply(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}
function translation(x, y, z) {
  const m = identity();
  m[12] = x; m[13] = y; m[14] = z;
  return m;
}
function rotationX(deg) {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a), s = Math.sin(a);
  const m = identity();
  m[5] = c; m[6] = s; m[9] = -s; m[10] = c;
  return m;
}
function rotationY(deg) {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a), s = Math.sin(a);
  const m = identity();
  m[0] = c; m[2] = -s; m[8] = s; m[10] = c;
  return m;
}
function rotationZ(deg) {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a), s = Math.sin(a);
  const m = identity();
  m[0] = c; m[1] = s; m[4] = -s; m[5] = c;
  return m;
}
function eulerMatrix(rot) {
  return multiply(rotationZ(rot[2] ?? 0), multiply(rotationY(rot[1] ?? 0), rotationX(rot[0] ?? 0)));
}
function scaleMatrix(scale) {
  const m = identity();
  m[0] = scale?.[0] ?? 1;
  m[5] = scale?.[1] ?? 1;
  m[10] = scale?.[2] ?? 1;
  return m;
}
function fromTRS(pivot, rotation, position, scale = null) {
  const p = translation(pivot[0], pivot[1], pivot[2]);
  const pinv = translation(-pivot[0], -pivot[1], -pivot[2]);
  const t = translation(position?.[0] ?? 0, position?.[1] ?? 0, position?.[2] ?? 0);
  const s = scale ? scaleMatrix(scale) : identity();
  return multiply(p, multiply(t, multiply(eulerMatrix(rotation ?? [0, 0, 0]), multiply(s, pinv))));
}
function perspective(fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) / (near - far);
  m[11] = -1;
  m[14] = (2 * far * near) / (near - far);
  return m;
}
function normalize3(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}
function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function lookAt(eye, center, up) {
  const forward = normalize3([center[0] - eye[0], center[1] - eye[1], center[2] - eye[2]]);
  const right = normalize3(cross(forward, up));
  const trueUp = cross(right, forward);
  const m = identity();
  m[0] = right[0]; m[1] = trueUp[0]; m[2] = -forward[0];
  m[4] = right[1]; m[5] = trueUp[1]; m[6] = -forward[1];
  m[8] = right[2]; m[9] = trueUp[2]; m[10] = -forward[2];
  m[12] = -dot(right, eye);
  m[13] = -dot(trueUp, eye);
  m[14] = dot(forward, eye);
  return m;
}
function transformPoint(matrix, p) {
  const [x, y, z] = p;
  return [
    matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12],
    matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13],
    matrix[2] * x + matrix[6] * y + matrix[10] * z + matrix[14],
  ];
}

const CUBE_FACES = {
  north: { corners: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], normal: [0, 0, -1] },
  south: { corners: [[0, 0, 1], [0, 1, 1], [1, 1, 1], [1, 0, 1]], normal: [0, 0, 1] },
  west: { corners: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], normal: [-1, 0, 0] },
  east: { corners: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], normal: [1, 0, 0] },
  up: { corners: [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], normal: [0, 1, 0] },
  down: { corners: [[0, 0, 0], [0, 0, 1], [1, 0, 1], [1, 0, 0]], normal: [0, -1, 0] },
};

function faceUv(cube, faceName, face) {
  let uv = cube.uv;
  let u0 = 0, v0 = 0, du = 1, dv = 1;
  if (Array.isArray(uv)) {
    u0 = uv[0] ?? 0; v0 = uv[1] ?? 0;
    du = 8; dv = 8;
  } else if (uv && typeof uv === 'object') {
    const spec = uv[faceName] ?? uv.north ?? null;
    if (Array.isArray(spec)) {
      u0 = spec[0] ?? 0; v0 = spec[1] ?? 0;
      du = 8; dv = 8;
    } else if (spec && Array.isArray(spec.uv)) {
      u0 = spec.uv[0] ?? 0; v0 = spec.uv[1] ?? 0;
      const size = spec.uv_size ?? [8, 8];
      du = size[0] ?? 8; dv = size[1] ?? 8;
    } else if (Array.isArray(uv.uv)) {
      u0 = uv.uv[0] ?? 0; v0 = uv.uv[1] ?? 0;
      const size = uv.uv_size ?? [8, 8];
      du = size[0] ?? 8; dv = size[1] ?? 8;
    }
  }
  return [[u0, v0], [u0 + du, v0], [u0 + du, v0 + dv], [u0, v0 + dv]];
}

function parseGeometry(geometry) {
  const main = geometry?.['minecraft:geometry']?.[0];
  if (!main) return { bones: [], meshes: [], bounds: null, textureWidth: 64, textureHeight: 64 };
  const texW = main.description?.texture_width ?? 64;
  const texH = main.description?.texture_height ?? 64;
  const rawBones = Array.isArray(main.bones) ? main.bones : [];
  const boneIndex = new Map(rawBones.map((b, i) => [b.name, i]));
  const bones = rawBones.map((b) => ({
    name: b.name,
    parent: b.parent ?? null,
    pivot: Array.isArray(b.pivot) ? b.pivot : [0, 0, 0],
    rotation: Array.isArray(b.rotation) ? b.rotation : [0, 0, 0],
  }));
  const meshes = [];
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  const expand = (p) => {
    minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]);
    minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]);
    minZ = Math.min(minZ, p[2]); maxZ = Math.max(maxZ, p[2]);
  };
  rawBones.forEach((bone, bIndex) => {
    const verts = [];
    const pushVertex = (p, n, uv) => {
      verts.push(p[0], p[1], p[2], n[0], n[1], n[2], uv[0], uv[1]);
      expand(p);
    };
    for (const cube of bone.cubes ?? []) {
      const o = cube.origin ?? [0, 0, 0];
      const s = cube.size ?? [0, 0, 0];
      const x0 = o[0], x1 = o[0] + s[0];
      const y0 = o[1], y1 = o[1] + s[1];
      const z0 = o[2], z1 = o[2] + s[2];
      const rot = cube.rotation;
      const pivot = cube.pivot ?? [x0 + s[0] / 2, y0 + s[1] / 2, z0 + s[2] / 2];
      const cubeMatrix = Array.isArray(rot)
        ? multiply(
            translation(pivot[0], pivot[1], pivot[2]),
            multiply(eulerMatrix(rot), translation(-pivot[0], -pivot[1], -pivot[2])),
          )
        : null;
      for (const [faceName, face] of Object.entries(CUBE_FACES)) {
        const uvs = faceUv(cube, faceName, face).map(([u, v]) => [u / texW, 1 - v / texH]);
        const corners = face.corners.map(([cx, cy, cz]) => {
          const p = [cx ? x1 : x0, cy ? y1 : y0, cz ? z1 : z0];
          return cubeMatrix ? transformPoint(cubeMatrix, p) : p;
        });
        let normal = face.normal;
        if (cubeMatrix) {
          const n0 = [
            cubeMatrix[0] * normal[0] + cubeMatrix[4] * normal[1] + cubeMatrix[8] * normal[2],
            cubeMatrix[1] * normal[0] + cubeMatrix[5] * normal[1] + cubeMatrix[9] * normal[2],
            cubeMatrix[2] * normal[0] + cubeMatrix[6] * normal[1] + cubeMatrix[10] * normal[2],
          ];
          normal = normalize3(n0);
        }
        const order = [0, 1, 2, 0, 2, 3];
        for (const k of order) {
          pushVertex(corners[k], normal, uvs[k]);
        }
      }
    }
    const pm = bone.poly_mesh;
    if (pm && Array.isArray(pm.positions) && Array.isArray(pm.polys)) {
      const positions = pm.positions;
      const normals = pm.normals ?? [];
      const uvs = pm.uvs ?? [];
      const normalized = pm.normalized_uvs === true;
      for (const poly of pm.polys) {
        if (!Array.isArray(poly) || poly.length < 3) continue;
        const corners = poly.map((c) => c);
        for (let k = 1; k + 1 < corners.length; k++) {
          const tri = [corners[0], corners[k], corners[k + 1]];
          const a = tri.map(([pi]) => positions[pi]);
          if (!a.every(Boolean)) continue;
          if (a[0][0] === a[1][0] && a[1][0] === a[2][0] &&
              a[0][1] === a[1][1] && a[1][1] === a[2][1] &&
              a[0][2] === a[1][2] && a[1][2] === a[2][2]) continue;
          for (const [pi, ni, ui] of tri) {
            const p = positions[pi];
            const n = normals[ni] ?? [0, 1, 0];
            const uvRaw = uvs[ui] ?? [0, 0];
            const uv = normalized
              ? [uvRaw[0], uvRaw[1]]
              : [uvRaw[0] / texW, 1 - uvRaw[1] / texH];
            pushVertex(p, n, uv);
          }
        }
      }
    }
    if (verts.length > 0) meshes.push({ boneIndex: bIndex, data: new Float32Array(verts) });
  });
  const bounds = Number.isFinite(minX)
    ? { min: [minX, minY, minZ], max: [maxX, maxY, maxZ] }
    : null;
  return { bones, boneIndex, meshes, bounds, textureWidth: texW, textureHeight: texH };
}

// After the clip-space X mirror, -145° looks at the front-right quarter of a
// RailFlow model: the right flank with its doors and the nose/cab are visible.
const DEFAULT_YAW = -145;

export class ModelRenderer3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = canvas.getContext('webgl', { antialias: true, alpha: false }) ||
      canvas.getContext('experimental-webgl', { antialias: true, alpha: false });
    this.ok = Boolean(this.gl);
    this.bones = [];
    this.meshes = [];
    this.boneMeshes = new Map();
    this.buffer = null;
    this.tex = null;
    this.textureUrl = null;
    this.bounds = null;
    this.target = [0, 0, 0];
    this.radius = 16;
    this.yaw = DEFAULT_YAW;
    this.pitch = 18;
    this.zoom = 1;
    this.collisionBox = null;
    this.lineBuffer = null;
    this.lineVertexCount = 0;
    this.gridBuffer = null;
    this.gridVertexCount = 0;
    this.lastGeometryKey = null;
    if (this.ok) this.initGL();
  }

  initGL() {
    const gl = this.gl;
    const compile = (type, src) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('shader error', gl.getShaderInfoLog(shader));
      }
      return shader;
    };
    const makeProgram = (vs, fs) => {
      const program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(program);
      return program;
    };
    this.program = makeProgram(VERT_SRC, FRAG_SRC);
    this.lineProgram = makeProgram(LINE_VERT, LINE_FRAG);
    this.loc = {
      pos: gl.getAttribLocation(this.program, 'aPos'),
      normal: gl.getAttribLocation(this.program, 'aNormal'),
      uv: gl.getAttribLocation(this.program, 'aUv'),
      viewProj: gl.getUniformLocation(this.program, 'uViewProj'),
      bone: gl.getUniformLocation(this.program, 'uBone'),
      tex: gl.getUniformLocation(this.program, 'uTex'),
      useTex: gl.getUniformLocation(this.program, 'uUseTex'),
    };
    this.lineLoc = {
      pos: gl.getAttribLocation(this.lineProgram, 'aPos'),
      viewProj: gl.getUniformLocation(this.lineProgram, 'uViewProj'),
      color: gl.getUniformLocation(this.lineProgram, 'uColor'),
    };
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.clearColor(0.043, 0.078, 0.106, 1);
    this.buffer = gl.createBuffer();
    this.lineBuffer = gl.createBuffer();
    this.gridBuffer = gl.createBuffer();
    this.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([180, 186, 194, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.useTex = 0;
  }

  setGeometry(geometry, key = null) {
    if (!this.ok) return;
    if (key && key === this.lastGeometryKey) return;
    if (key) this.lastGeometryKey = key;
    const gl = this.gl;
    const parsed = parseGeometry(geometry);
    this.bones = parsed.bones;
    this.boneIndex = parsed.boneIndex;
    this.meshes = parsed.meshes;
    this.bounds = parsed.bounds;
    this.boneMeshes.clear();
    for (const mesh of parsed.meshes) {
      const name = this.bones[mesh.boneIndex]?.name;
      if (!name) continue;
      if (!this.boneMeshes.has(name)) this.boneMeshes.set(name, []);
      this.boneMeshes.get(name).push(mesh.data);
    }
    if (parsed.bounds) {
      const { min, max } = parsed.bounds;
      this.target = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
      this.radius = Math.max(
        8,
        Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]) / 2,
      );
      this.collisionBox = this.collisionBox;
    } else {
      this.target = [0, 16, 0];
      this.radius = 40;
    }
    // Combined VBO per bone: upload each mesh data with its bone index.
    this.meshBuffers = [];
    for (const mesh of parsed.meshes) {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.STATIC_DRAW);
      this.meshBuffers.push({ boneIndex: mesh.boneIndex, buffer, count: mesh.data.length / 8 });
    }
    this.buildGridAndBox();
  }

  setTextureImage(image) {
    if (!this.ok) return;
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    this.useTex = 1;
  }

  async setTextureBytes(bytes) {
    if (!this.ok) return;
    if (this.textureUrl) URL.revokeObjectURL(this.textureUrl);
    const blob = new Blob([bytes], { type: 'image/png' });
    this.textureUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.decoding = 'async';
    await new Promise((resolve) => {
      img.onload = resolve;
      img.onerror = resolve;
      img.src = this.textureUrl;
    });
    if (img.complete && img.naturalWidth > 0) this.setTextureImage(img);
  }

  setCollisionBox(width, height) {
    this.collisionBox = width ? { width, height } : null;
    if (this.ok) this.buildGridAndBox();
  }

  buildGridAndBox() {
    const gl = this.gl;
    const grid = [];
    const extent = Math.max(12, this.radius * 0.55);
    const step = 16;
    const n = Math.max(4, Math.ceil(extent / step));
    for (let i = -n; i <= n; i++) {
      grid.push(i * step, 0, -n * step, i * step, 0, n * step);
      grid.push(-n * step, 0, i * step, n * step, 0, i * step);
    }
    const gridData = new Float32Array(grid);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.gridBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, gridData, gl.STATIC_DRAW);
    this.gridVertexCount = grid.length / 3;

    const lines = [];
    if (this.collisionBox) {
      const w = this.collisionBox.width * 16 / 2;
      const h = this.collisionBox.height * 16;
      const x0 = -w, x1 = w, z0 = -w, z1 = w, y0 = 0, y1 = h;
      const corners = [
        [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
        [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      for (const [a, b] of edges) lines.push(...corners[a], ...corners[b]);
    }
    const lineData = new Float32Array(lines);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.lineBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, lineData, gl.STATIC_DRAW);
    this.lineVertexCount = lines.length / 3;
  }

  resize() {
    if (!this.ok) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(200, Math.round(this.canvas.clientWidth * dpr));
    const h = Math.max(180, Math.round(this.canvas.clientHeight * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  resetCamera() {
    this.yaw = DEFAULT_YAW;
    this.pitch = 18;
    this.zoom = 1;
  }

  orbit(dx, dy) {
    this.yaw += dx * 0.35;
    this.pitch = Math.max(-75, Math.min(80, this.pitch + dy * 0.3));
  }

  zoomBy(factor) {
    this.zoom = Math.max(0.35, Math.min(3.2, this.zoom * factor));
  }

  render(transforms = {}, collisionBox = null) {
    if (!this.ok) return;
    if (collisionBox) {
      const cur = this.collisionBox;
      if (!cur || cur.width !== collisionBox.width || cur.height !== collisionBox.height) {
        this.setCollisionBox(collisionBox.width, collisionBox.height);
      }
    }
    this.resize();
    const gl = this.gl;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const aspect = this.canvas.width / Math.max(1, this.canvas.height);
    const fov = (42 * Math.PI) / 180;
    const dist = (this.radius * 3.0) / (this.zoom * Math.max(0.55, Math.sin(fov / 2) / 0.36));
    const yaw = (this.yaw * Math.PI) / 180;
    const pitch = (this.pitch * Math.PI) / 180;
    const eye = [
      this.target[0] + Math.cos(pitch) * Math.sin(yaw) * dist,
      this.target[1] + Math.sin(pitch) * dist,
      this.target[2] + Math.cos(pitch) * Math.cos(yaw) * dist,
    ];
    const view = lookAt(eye, this.target, [0, 1, 0]);
    const proj = perspective(fov, aspect, Math.max(0.5, dist - this.radius * 3), dist + this.radius * 4);
    const viewProj = multiply(proj, view);

    // Bone world matrices.
    const boneWorld = new Array(this.bones.length).fill(null);
    const byName = new Map(this.bones.map((b, i) => [b.name, i]));
    const computeWorld = (index, stack = 0) => {
      if (boneWorld[index] || stack > 64) return boneWorld[index] || identity();
      const bone = this.bones[index];
      const anim = transforms?.[bone.name];
      const local = fromTRS(
        bone.pivot,
        anim?.rotation ?? bone.rotation,
        anim?.position ?? [0, 0, 0],
        anim?.scale ?? null,
      );
      const parentIndex = bone.parent != null ? byName.get(bone.parent) : null;
      const world = parentIndex != null ? multiply(computeWorld(parentIndex, stack + 1), local) : local;
      boneWorld[index] = world;
      return world;
    };
    for (let i = 0; i < this.bones.length; i++) computeWorld(i);

    // Grid lines.
    gl.useProgram(this.lineProgram);
    gl.uniformMatrix4fv(this.lineLoc.viewProj, false, viewProj);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.gridBuffer);
    gl.enableVertexAttribArray(this.lineLoc.pos);
    gl.vertexAttribPointer(this.lineLoc.pos, 3, gl.FLOAT, false, 0, 0);
    gl.uniform4f(this.lineLoc.color, 0.22, 0.34, 0.45, 0.55);
    gl.drawArrays(gl.LINES, 0, this.gridVertexCount);

    // Mesh pass.
    gl.useProgram(this.program);
    gl.uniformMatrix4fv(this.loc.viewProj, false, viewProj);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.uniform1i(this.loc.tex, 0);
    gl.uniform1f(this.loc.useTex, this.useTex);
    for (const mesh of this.meshBuffers ?? []) {
      const world = boneWorld[mesh.boneIndex] ?? identity();
      gl.uniformMatrix4fv(this.loc.bone, false, world);
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
      const stride = 8 * 4;
      gl.enableVertexAttribArray(this.loc.pos);
      gl.vertexAttribPointer(this.loc.pos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(this.loc.normal);
      gl.vertexAttribPointer(this.loc.normal, 3, gl.FLOAT, false, stride, 3 * 4);
      gl.enableVertexAttribArray(this.loc.uv);
      gl.vertexAttribPointer(this.loc.uv, 2, gl.FLOAT, false, stride, 6 * 4);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
    }

    // Collision wireframe.
    if (this.lineVertexCount > 0) {
      gl.useProgram(this.lineProgram);
      gl.uniformMatrix4fv(this.lineLoc.viewProj, false, viewProj);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.lineBuffer);
      gl.enableVertexAttribArray(this.lineLoc.pos);
      gl.vertexAttribPointer(this.lineLoc.pos, 3, gl.FLOAT, false, 0, 0);
      gl.uniform4f(this.lineLoc.color, 1.0, 0.36, 0.36, 1.0);
      gl.drawArrays(gl.LINES, 0, this.lineVertexCount);
    }
  }
}
