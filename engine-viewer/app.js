// Lehman 120 parts explorer. Units are inches: x = port, y = aft, z = up, crank centre at the origin.
{
THREE.ColorManagement.legacyMode = false;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const V = (x, y, z) => new THREE.Vector3(x, y, z), rad = d => d * Math.PI / 180, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Engine geometry the motion needs ----------
const R = 2.26, ROD = 8.3, CROWN = 2.7, DECK = 13.3, CY = [-11.4, -6.25, -1.1, 4.05, 9.2, 14.35], TDC = [0, 480, 240, 600, 120, 360];
const Y = V(0, 1, 0), Z = V(0, 0, 1), X = V(1, 0, 0);
// Sections that spin: a point on the axis, the axis, and turns for each turn of the crank
const SPIN = {
  crankset: [V(0, 0, 0), Y, 1], flywheel: [V(0, 0, 0), Y, 1], front_pulley: [V(0, 0, 0), Y, 1], drive_damper: [V(0, 0, 0), Y, 1], gear_in: [V(0, 0, 0), Y, 1], gear_pump_ring: [V(0, 0, .3125), Y, 18 / 23],
  camset: [V(-3.15, 0, 4.55), Y, -.5], pump_drive: [V(-8.11, 0, 10.02), Y, .5], wpump_rotor: [V(.4, 0, 11.6), Y, 2.09524], alt_rotor: [V(8, 0, 7.6), Y, 3.4],
  raw_rotor: [V(-8.7, 0, 2.8), Y, .866667], tach_shaft: [V(0, 6.6, 8.1), X, .5], oil_rotor: [V(-4.05, 1.475, 0), Z, .5], oil_ring: [V(-4.05, 1.475, 0), Z, .4],
};
// Gearbox, a planetary set: sun 30 teeth, two planets of 12 in line, ring 60. Turns for each turn of the crank.
// Ahead the clutch locks the ring to the input shaft. Astern the ring is held, and the pairs of planets drive the output backward.
const GEARS = { 1: { out: 1, ring: 1, lever: 33, say: 'Ahead: the forward clutch is on, and the coupling turns once for every 1.91 turns of the engine, in the opposite direction.', grip: ['gear_in.friction_plates', 'gear_ring.steel_plates', 'gear_ring.front_pressure_plate', 'gear_ring.rear_pressure_plate'] },
  0: { out: 0, ring: .5, lever: 0, say: 'Neutral: both clutches are off, and the coupling stands still.', grip: [] },
  '-1': { out: -1, ring: 0, lever: -33, say: 'Astern: the reverse clutch holds the ring gear. The coupling turns at the same reduced speed, but the same way as the engine.', grip: ['gear_front.steel_plate', 'gear_front.pressure_plate', 'gear_ring.reverse_friction'] } };
const PLANET = { gear_pin_in: { at: [[0.4529, 1.6904], [-1.6903, -0.453], [1.2375, -1.2374]], s: -2.5 }, gear_pin_out: { at: [[-0.5175, 1.9319], [-1.4143, -1.4141], [1.9318, -0.5177]], s: 2.5 } }, LEVER = V(0, 28.3045, 2);
// Reduction unit behind the gearbox: sun 33 teeth on the gearbox output shaft, six pinions of 15 on a carrier that never turns, ring 63 on the coupling
const RED = { sun: 33, pinion: 15, ring: 63, at: [[1.7143, 0], [0.8571, 1.4846], [-0.8571, 1.4846], [-1.7143, 0], [-0.8571, -1.4846], [0.8571, -1.4846]] }, REDUCTION = ['red_adapter', 'red_carrier', 'red_pin', 'red_sun', 'red_out', 'red_housing'];
const SHELL = 'gear_ring.ring_gear'; // Turns, but is drawn like a casing so the planets and plates inside it show
const GEARBOX = ['gear_case', 'gear_front', 'gear_pump', 'gear_pump_ring', 'gear_in', 'gear_ring', 'gear_pin_in', 'gear_pin_out', 'gear_out', 'gear_lever', 'gear_valve', 'red_adapter', 'red_carrier', 'red_pin', 'red_sun', 'red_out', 'red_housing'];
// How far each section moves when the engine is pulled apart
const APART = {
  block: [0, 0, 0], head: [0, 0, 24], valve_in: [0, 0, 31], valve_ex: [0, 0, 31], rocker_gear: [0, 0, 38], rocker_l: [0, 0, 38], rocker_r: [0, 0, 38], cover: [0, 0, 46], vent: [6, 0, 50],
  piston: [0, 0, 14], rod: [0, 0, 14], tappet: [-14, 0, 14], camset: [-16, 0, -2], crankset: [0, 0, -13], oil_pump: [-6, 0, -20], oil_rotor: [-6, 0, -20], oil_ring: [-6, 0, -20], sump: [0, 0, -27],
  timing: [0, -14, 0], front_pulley: [0, -26, 0], belt: [0, -34, 0], water_pump: [2, -20, 6], wpump_rotor: [2, -27, 6], hoses: [14, -22, 10], tank: [0, -20, 24],
  flywheel: [0, 11, 0], bell: [0, 21, 0], drive_damper: [0, 30, 0], trans: [0, 38, 0], gear_pump: [0, 45, 0], gear_pump_ring: [0, 48, 0], gear_front: [0, 54, 0], gear_in: [0, 62, 0], gear_ring: [0, 71, 0], gear_pin_in: [0, 77, 0], gear_pin_out: [0, 77, 0], gear_out: [0, 82, 0], gear_case: [0, 97, 0], gear_lever: [12, 97, 0], gear_valve: [-7, 97, 0],
  red_adapter: [0, 104, 0], red_carrier: [0, 111, 0], red_pin: [0, 111, 0], red_sun: [0, 116, 0], red_out: [0, 122, 0], red_housing: [0, 132, 0],
  exchanger: [0, 26, 22],
  manifold: [18, 0, 12], air_filter: [24, 0, 2], alternator: [20, -8, 0], alt_rotor: [20, -20, 0], starter: [18, 6, -4], relay: [24, 4, 10],
  inj_pump: [-20, -4, 4], pump_drive: [-20, -18, 4], injector: [-10, 0, 30], fuel_lines: [-22, 0, 20], fuel_filter: [-24, 6, 6], lift_pump: [-18, 8, -6], oil_cooler: [-20, 0, -4],
  raw_drive: [-14, -12, -10], raw_pump: [-24, -10, -10], raw_rotor: [-24, -24, -10], raw_piping: [-28, 0, -8], tach: [-16, 0, 6], tach_shaft: [-24, 0, 6], mounts: [0, 0, -16],
};
const FUEL = ['fuel_filter', 'fuel_lines', 'lift_pump', 'inj_pump', 'pump_drive', 'injector'], COOL = ['raw_pump', 'raw_rotor', 'raw_drive', 'raw_piping', 'exchanger', 'tank', 'hoses', 'water_pump', 'wpump_rotor', 'manifold', 'oil_cooler'],
  VALVES = ['valve_in', 'valve_ex', 'rocker_gear', 'rocker_l', 'rocker_r', 'tappet'], FRONT = ['front_pulley', 'belt', 'water_pump', 'wpump_rotor', 'hoses', 'tank', 'timing'];
const COVERSOFF = ['cover', 'vent', 'sump', ...FRONT], TOP = [...COVERSOFF, 'head', 'valve_in', 'valve_ex', 'rocker_gear', 'rocker_l', 'rocker_r', 'manifold', 'air_filter', 'injector', 'fuel_lines'];
const ONLY = list => g => !list.includes(g);
const PRESETS = [['Whole engine', () => false, 'home'], ['Covers off', g => COVERSOFF.includes(g)], ['Head off', g => TOP.includes(g)],
  ['Moving parts', (g, moving) => !moving], ['Crank and pistons', ONLY(['crankset', 'piston', 'rod', 'flywheel', 'front_pulley'])], ['Valve gear', ONLY([...VALVES, 'camset'])],
  ['Fuel', ONLY(FUEL)], ['Cooling', ONLY(COOL)], ['Lubrication', ONLY(['sump', 'oil_pump', 'oil_rotor', 'oil_ring', 'oil_cooler'])], ['Electrical', ONLY(['alternator', 'alt_rotor', 'belt', 'starter', 'relay'])],
  ['Gearbox', ONLY([...GEARBOX, 'trans', 'drive_damper']), 'gearbox'], ['Gearbox moving parts', ONLY(GEARBOX.filter(g => !['gear_case', 'gear_front', 'gear_pump', 'gear_valve', 'red_adapter', 'red_carrier', 'red_housing'].includes(g))), 'gearbox'], ['Reduction unit', ONLY(REDUCTION), 'reduction']];

// ---------- State ----------
const S = { th: 40, run: false, mode: 'ghost', ex: 0, cut: .5, sel: null, hover: null, flow: { fire: 1, fuel: 1, air: 1, exhaust: 1, oil: 1 }, gear: 1, lever: 33, out: 40, ring: 40, was: 40 };
let D, bodies = [], gone = {}, goneBody = {}, glass = {}, slide = {}, dirty = true;

// ---------- Scene ----------
const stage = $('#stage');
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { $('#wait').textContent = 'This browser cannot show 3D graphics. The parts list still works.'; }
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 1, 900); cam.up.set(0, 0, 1);
let ctl; const plane = new THREE.Plane(V(-1, 0, 0), 0), root = new THREE.Group(); scene.add(root);
if (renderer) {
  renderer.localClippingEnabled = true; renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
  stage.prepend(renderer.domElement);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new THREE.RoomEnvironment(), .04).texture;
  const sun = new THREE.DirectionalLight(0xffffff, 1.3); sun.position.set(40, -60, 90); scene.add(sun);
  ctl = new THREE.OrbitControls(cam, renderer.domElement); ctl.enableDamping = true; ctl.dampingFactor = .12; ctl.maxDistance = 400; ctl.minDistance = 4;
  ctl.addEventListener('change', () => dirty = true);
  const size = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); dirty = true; };
  const ro = new ResizeObserver(size); ro.observe(stage); size();
}
const VIEWS = { home: [1.1, -1, .5], gearbox: [1, .55, .4], reduction: [1, .8, .45], port: [1, -.12, .12], starboard: [-1, -.12, .12], front: [.05, -1, .1], back: [-.05, 1, .15], top: [.01, -.05, 1] };
let fly = null;
function look(dir, at = V(0, 7 + S.ex * 48, 6), dist) {
  const a = cam.aspect || 1.5; dist = dist || Math.max(98, 125 / Math.min(a, 1.6) ** 1.6) * (1 + S.ex * 2.2);
  const to = V(...dir).normalize().multiplyScalar(dist).add(at);
  if (!ctl) return;
  if (calm || !D) { cam.position.copy(to); ctl.target.copy(at); ctl.update(); } else fly = { t: 0, p0: cam.position.clone(), t0: ctl.target.clone(), p1: to, t1: at.clone() };
  dirty = true;
}

// ---------- Materials, one for each look ----------
const mats = {};
function mat(b, look) {
  const key = look + b.c + b.t + (look === 'on' ? '' : b.casing);
  if (mats[key]) return mats[key];
  const metal = /steel|iron|alum|brass|bronze|copper|spring|zinc/i.test(b.t) && b.c !== '#bf1d1b' && b.c !== '#c01e1c', c = new THREE.Color(b.c);
  const m = new THREE.MeshStandardMaterial({ color: c, metalness: metal ? .75 : .05, roughness: metal ? .38 : /rubber/i.test(b.t) ? .85 : .42, envMapIntensity: .75 });
  if (look === 'ghost') Object.assign(m, { transparent: true, opacity: .1, depthWrite: false });
  if (look === 'on') { m.color.set('#1f7ae0'); m.emissive.set('#0b3f86'); m.metalness = .1; }
  if (look === 'veil') Object.assign(m, { transparent: true, opacity: .26, depthWrite: false });
  if (look === 'grip') { m.color.set('#2fb673'); m.emissive.set('#0c5a34'); m.metalness = .1; }
  if (look === 'onghost') { m.color.set('#1f7ae0'); Object.assign(m, { transparent: true, opacity: .4, depthWrite: false }); }
  if (look === 'cut' || look === 'oncut') {
    if (look === 'oncut') m.color.set('#1f7ae0');
    m.side = THREE.DoubleSide; m.clippingPlanes = [plane];
    const cap = m.color.clone().lerp(new THREE.Color('#d9d2cc'), .45);
    m.onBeforeCompile = s => { s.uniforms.cap = { value: cap }; s.fragmentShader = 'uniform vec3 cap;\n' + s.fragmentShader.replace('#include <output_fragment>', '#include <output_fragment>\nif(!gl_FrontFacing) gl_FragColor=vec4(cap*.8,1.);'); };
  }
  return mats[key] = m;
}
const seeThrough = b => b.n in glass ? glass[b.n] : S.mode === 'ghost' && (b.casing || b.n === SHELL); // A part's own setting wins over the Casings buttons
const isSel = b => S.sel && S.sel.set.has(b.n);
function paint() {
  const cutting = S.mode === 'cut' || S.mode === 'cross';
  for (const b of bodies) {
    const on = isSel(b), g = b.g, hid = (gone[g] && slide[g] >= 1) || goneBody[b.n];
    b.mesh.visible = !hid;
    const cut = cutting && (b.casing || b.n === SHELL);
    if (seeThrough(b)) b.look = on ? 'onghost' : glass[b.n] || b.n === SHELL ? 'veil' : 'ghost';
    else if (cut) b.look = on ? 'oncut' : 'cut';
    else b.look = on ? 'on' : GEARS[S.gear].grip.includes(b.n) ? 'grip' : 'plain';
    b.mesh.material = mat(b, b.look); b.mesh.renderOrder = /ghost|veil/.test(b.look) ? 2 : 0;
  }
  const h = Object.keys(goneBody).length + bodies.some(b => gone[b.g]), t = Object.keys(glass).length; $('#all-back').hidden = !h && !t; // Something was hidden or changed
  dirty = true;
}
function setPlane() {
  if (S.mode === 'cross') { plane.normal.set(0, 1, 0); plane.constant = -(-21 + 60 * S.cut); } else { plane.normal.set(-1, 0, 0); plane.constant = -10 + 20 * S.cut; }
  dirty = true;
}

// ---------- Motion ----------
const lift = j => { let d = Math.abs(((D.cam.lobe[j] - S.th / 2 + 180) % 360 + 360) % 360 - 180) / D.cam.step, i = Math.floor(d), L = D.cam.lift; return i >= L.length - 1 ? 0 : L[i] + (L[i + 1] - L[i]) * (d - i); };
const crown = i => { const a = rad(S.th - TDC[i]); return R * Math.cos(a) + Math.sqrt(ROD * ROD - (R * Math.sin(a)) ** 2) + CROWN; };
const about = (p, axis, a) => new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeRotationAxis(axis, a)).multiply(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
const up = z => new THREE.Matrix4().makeTranslation(0, 0, z);
function place(g, i) { // Where a moving section stands at the present crank angle
  if (SPIN[g]) return about(SPIN[g][0], SPIN[g][1], rad(S.th * SPIN[g][2]));
  if (g === 'gear_out') return about(V(0, 0, 0), Y, rad(S.out));
  if (g === 'red_sun') return about(V(0, 0, 0), Y, rad(S.out));
  if (g === 'red_out') return about(V(0, 0, 0), Y, rad(-S.out * RED.sun / RED.ring));
  if (g === 'red_pin') return about(V(RED.at[i][0], 0, RED.at[i][1]), Y, rad(-S.out * RED.sun / RED.pinion));
  if (g === 'gear_ring') return about(V(0, 0, 0), Y, rad(S.ring));
  if (g === 'gear_lever') return about(LEVER, X, rad(S.lever));
  if (PLANET[g]) { const p = PLANET[g], c = p.at[i]; return about(V(0, 0, 0), Y, rad(S.out)).multiply(about(V(c[0], 0, c[1]), Y, rad(p.s * (S.th - S.out)))); }
  if (g === 'piston') return up(crown(i));
  if (g === 'rod') { const a = rad(S.th - TDC[i]), m = new THREE.Matrix4().makeRotationY(-Math.asin(R * Math.sin(a) / ROD)); m.setPosition(R * Math.sin(a), CY[i], R * Math.cos(a)); return m; }
  if (g === 'tappet') return up(lift(i));
  if (g === 'rocker_l' || g === 'rocker_r') return about(V(-1.15, 0, 18.75), Y, rad(lift(2 * i + (g === 'rocker_r' ? 1 : 0)) * D.cam.rocker));
  const j = D.valves.findIndex((v, k) => v[1] === (g === 'valve_in' ? 'I' : 'E') && D.valves.slice(0, k).filter(w => w[1] === v[1]).length === i);
  return up(-lift(j) * D.cam.valve);
}
function drive() { // The gearbox adds up its own turning, so a shift never makes it jump
  const d = S.th - S.was, k = GEARS[S.gear]; S.was = S.th; S.out += d * k.out; S.ring += d * k.ring;
}
function pose() {
  drive();
  const T = {};
  for (const b of bodies) {
    const e = S.ex, s = slide[b.g] || 0, m = b.mesh.matrix, a = APART[b.g] || [0, 0, 0];
    if (b.base) { const k = b.g + b.i; T[k] = T[k] || place(b.g, b.i); m.multiplyMatrices(T[k], b.base); } else m.copy(b.m0);
    if (b.v !== undefined) { const h = 1 - lift(b.v) * D.cam.valve / D.springLen; m.elements[10] = h; }
    const k = e + s * .9; m.elements[12] += a[0] * k + b.away.x * e; m.elements[13] += a[1] * k + b.away.y * e; m.elements[14] += a[2] * k + b.away.z * e;
    if (b.g === 'block' && s) m.elements[14] -= s * 20;
    b.mesh.matrixWorldNeedsUpdate = true;
  }
}

// ---------- Combustion, fuel, air and exhaust ----------
const dot = (() => { const c = el('canvas', { width: 64, height: 64 }), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, '#fff'); g.addColorStop(.45, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const phase = i => ((S.th - TDC[i]) % 720 + 720) % 720;
const gas = CY.map(y => {
  const col = new THREE.Mesh(new THREE.CylinderGeometry(2.02, 2.02, 1, 40).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false })); col.position.y = y; col.renderOrder = 3;
  const ball = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: '#ff8a1e', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); ball.position.y = y; ball.renderOrder = 5;
  const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: '#fff2b8', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); core.position.y = y; core.renderOrder = 6;
  root.add(col, ball, core); return { col, ball, core };
});
const lamp = new THREE.PointLight('#ff8a2a', 0, 40, 1.5); scene.add(lamp);
const HOT = new THREE.Color('#ff7a1a'), SMOKE = new THREE.Color('#6d625c'), COOLAIR = new THREE.Color('#3f9bff'), TIGHT = new THREE.Color('#7f7bff');
function burn() {
  const live = S.flow.fire && S.ex < .02; lamp.intensity = 0;
  gas.forEach((g, i) => {
    const c = phase(i), top = crown(i), h = Math.max(.05, DECK - top), f = c < 25 ? c / 25 : c < 120 ? 1 - (c - 25) / 95 : 0;
    const show = live && !gone.piston; g.col.visible = show; g.ball.visible = g.core.visible = show && f > .01;
    if (!show) return;
    g.col.position.z = top + h / 2; g.col.scale.set(1, 1, h);
    const m = g.col.material;
    if (c < 180) { m.color.copy(HOT).lerp(SMOKE, c / 200); m.opacity = .25 + .5 * f; } else if (c < 360) { m.color.copy(SMOKE); m.opacity = .35; } else if (c < 540) { m.color.copy(COOLAIR); m.opacity = .22; } else { m.color.copy(COOLAIR).lerp(TIGHT, (c - 540) / 180); m.opacity = .22 + .3 * (c - 540) / 180; }
    const w = 3.4 + 2.4 * f; g.ball.scale.set(w * 1.5, w * 1.2, 1); g.ball.material.opacity = f; g.core.scale.set(w * .7, w * .6, 1); g.core.material.opacity = f; g.ball.position.z = g.core.position.z = top + Math.min(h / 2, .9);
    if (f > .05) { lamp.position.set(0, CY[i], top + .6); lamp.intensity = Math.max(lamp.intensity, 3 * f); }
  });
}
const NEEDS = { fuel: 'fuel_lines', air: 'manifold', exhaust: 'manifold', oil: 'gear_case' }; // A flow hides with the section that carries it
class Stream { // Beads that follow pipe routes. open(cylinder phase) says when a cylinder's own route flows
  // open: true for a route that depends on something other than a cylinder
  constructor(name, color, size, speed) { Object.assign(this, { name, speed, color: new THREE.Color(color), routes: [], beads: [] }); this.size = size; }
  route(pts, n, open, cyl, opt = {}) { const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'catmullrom', .15), len = c.getLength(), look = c.getSpacedPoints(80), r = { look, len, open, cyl, ...opt }; this.routes.push(r); for (let k = 0; k < n; k++) this.beads.push({ r, u: k / n, s: V(Math.random() - .5, Math.random() - .5, Math.random() - .5) }); return this; }
  build() {
    const n = this.beads.length, g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.pts = new THREE.Points(g, new THREE.PointsMaterial({ size: this.size, map: dot, vertexColors: true, transparent: true, opacity: this.name === 'exhaust' ? .75 : .95, depthWrite: false, toneMapped: false })); this.pts.frustumCulled = false; this.pts.renderOrder = 4; root.add(this.pts); return this;
  }
  step(dt) {
    const on = this.pts.visible = !!S.flow[this.name] && S.ex < .02 && !gone[NEEDS[this.name]]; if (!on) return;
    this.pts.material.depthTest = S.mode === 'solid'; const p = this.geo.attributes.position, q = this.geo.attributes.color, c = new THREE.Color();
    this.beads.forEach((b, i) => {
      const r = b.r, open = !r.open || r.open(phase(r.cyl)); if (open) b.u = (b.u + dt * this.speed * (r.fast || 1) / r.len) % 1;
      if (!open) { p.setXYZ(i, 0, 0, -999); return; }
      const f = b.u * 80, k = Math.min(79, Math.floor(f)), v = r.look[k].clone().lerp(r.look[k + 1], f - k), w = r.wide ? r.wide(b.u) : .1;
      p.setXYZ(i, v.x + b.s.x * w, v.y + b.s.y * w, v.z + b.s.z * w); c.copy(this.color); if (r.tint) r.tint(c, b.u); q.setXYZ(i, c.r, c.g, c.b);
    });
    p.needsUpdate = q.needsUpdate = true;
  }
}
let streams = [];
function makeStreams(F) {
  const fuel = new Stream('fuel', '#ffb800', 1.05, 5), air = new Stream('air', '#3d9dff', 1.3, 9), ex = new Stream('exhaust', '#ff7a2a', 1.9, 9);
  const inlet = c => c > 347 && c < 583, outlet = c => c > 134 && c < 374, inject = c => c > 640 || c < 30;
  F.fuel.forEach((p, i) => fuel.route(p, i > 1 && i < 4 ? 14 : 34, null, 0, { wide: () => i > 1 && i < 4 ? 1.1 : .12, fast: i > 1 && i < 4 ? .35 : 1 }));
  for (let i = 0; i < 6; i++) {
    fuel.route(F['line' + (i + 1)][0], 30, inject, i, { fast: 3 });
    fuel.route(F['spray' + (i + 1)][0], 10, c => c > 695 || c < 22, i, { fast: 1.2, wide: u => u * 1.4 });
    air.route(F['air' + (i + 1)][0], 16, inlet, i, { wide: u => u > .8 ? 1.5 : .6 });
    ex.route(F['out' + (i + 1)][0], 18, outlet, i, { wide: () => .8, tint: (c, u) => c.lerp(SMOKE, u * .5) });
  }
  air.route(F.intake[0], 60, null, 0, { wide: u => u < .25 ? 4 - 10 * u : .7 });
  ex.route(F.exhaust[0], 150, null, 0, { wide: u => u > .62 ? 1.4 + (u - .62) * 14 : 1.2, tint: (c, u) => c.lerp(SMOKE, Math.min(1, .4 + u)) });
  // Gearbox oil: sump, pump, control valve, cooler and back. The two clutch feeds run only in their own gear
  const oil = new Stream('oil', '#35c98a', .8, 7), v = LEVER.y, z = LEVER.z;
  oil.route([[.2, 26.5, -3.9], [0, 23.2, -4.7], [0, 21.85, -4.6], [0, 21.85, -2.2], [-1.3, 21.6, -.8], [-1.55, 21.1, 0], [-1.2, 21.1, 1.6], [.6, 21.1, 2], [1.55, 21.1, .9], [1.4, 21.8, 1.1], [0, 21.85, 1.8], [-1.1, 21.85, 1.9], [-1.25, 21.85, 4.5], [-1.25, 23, 4.6], [-1.2, 27.5, 3.45], [-.9, 28, 3.4], [.2, v, 3.2], [.2, v, z], [-2.3, v, z], [-2.3, v, 4.7], [-2.3, 27.4, 4.7], [-2.3, 26.1, 4.7], [-2.3, 25.6, 6.5], [2.9, 24.7, 7.2], [2.9, 22.2, 7.2], [-5.5, 22.2, 7.2], [-5.5, 25.4, 7.2], [-6.1, 25.476, 5.4], [-6.1, 25.476, -3.8], [.9, 25.476, -3.8], [.2, 26.5, -3.9]], 110, null, 0, { wide: () => .16 });
  oil.route([[1.1, v, z], [1.1, 27.6, 3.4], [.4, 23.2, 4.6], [.4, 21.85, 4.6], [.4, 21.85, 3.2], [.4, 22.4, 3.15]], 22, () => S.gear === -1, 0, { wide: () => .16 });
  oil.route([[.2, v, z], [0, v, .95], [0, v, 0], [0, 23.8, 0], [0, 23.8, 1]], 16, () => S.gear === 1, 0, { wide: () => .08 });
  streams = [fuel, air, ex, oil].map(s => s.build());
}
const STROKES = [['Power', '#c8481a'], ['Exhaust', '#6d625c'], ['Intake', '#2272c4'], ['Compression', '#6257b8']];
const chips = CY.map((_, i) => { const t = el('span'), d = el('div', {}, el('b', { textContent: i + 1 }), t); $('#strokes').append(d); return { d, t, k: -1 }; });
function showStrokes() { chips.forEach((c, i) => { const k = Math.floor(phase(i) / 180) % 4; if (k !== c.k) { c.k = k; c.t.textContent = STROKES[k][0]; c.d.style.setProperty('--c', STROKES[k][1]); } }); $('#hand').value = ((S.th % 720) + 720) % 720; $('#hando').textContent = Math.round(((S.th % 720) + 720) % 720) + '°'; }

// ---------- Frame loop ----------
let last = 0;
const loop = t => { requestAnimationFrame(loop); frame(t); };
function frame(t) {
  const dt = clamp((t - last) / 1000 || 0, 0, .1); last = t; if (!D || !renderer) return;
  if (S.run) { const v = +$('#rpm').value * 6 / +$('#slow').value; S.th = (S.th + v * dt) % 72000; dirty = true; }
  { const to = GEARS[S.gear].lever; if (S.lever !== to) { S.lever = calm ? to : S.lever + clamp(to - S.lever, -dt * 140, dt * 140); dirty = true; } }
  for (const g in slide) { const to = gone[g] ? 1 : 0; if (slide[g] !== to) { slide[g] = calm ? to : clamp(slide[g] + Math.sign(to - slide[g]) * dt * 2.2, 0, 1); dirty = true; if (slide[g] === 1 || gone[g] === false) paint(); } }
  if (fly) { fly.t = Math.min(1, fly.t + dt * 1.8); const k = fly.t * fly.t * (3 - 2 * fly.t); cam.position.lerpVectors(fly.p0, fly.p1, k); ctl.target.lerpVectors(fly.t0, fly.t1, k); if (fly.t === 1) fly = null; dirty = true; }
  ctl.update(); if (!dirty) return; dirty = false;
  pose(); burn(); const rate = S.run ? +$('#rpm').value / 1200 * 50 / +$('#slow').value : 0; streams.forEach(s => s.step(dt * rate)); showStrokes(); renderer.render(scene, cam);
}

// ---------- Hide parts, or make them see-through ----------
const setOf = n => { const k = bodies.find(b => b.n === n).b; return new Set(bodies.filter(b => b.b === k).map(b => b.n)); }; // All copies of one part
const secSet = g => new Set(bodies.filter(b => b.g === g).map(b => b.n));
const allClear = set => bodies.filter(b => set.has(b.n)).every(seeThrough);
function setGlass(set, on) { for (const n of set) glass[n] = on; paint(); secs(); }
function hideParts(set) { for (const n of set) goneBody[n] = 1; select(null); secs(); }
function allBack() { goneBody = {}; glass = {}; for (const g in gone) if (gone[g]) { gone[g] = false; if (!(g in slide)) slide[g] = 1; } select(null); secs(); }
let menuFrom = null;
function closeMenu(back) { const m = $('#menu'); if (m.hidden) return; m.hidden = true; if (back && menuFrom && menuFrom.isConnected) menuFrom.focus(); menuFrom = null; }
// under: other parts at the same spot, nearest first, so a part behind or in front can be reached too
function openMenu({ set, title: name, g, section, under = [] }, x, y) {
  const m = $('#menu'), item = (text, f) => el('button', { type: 'button', role: 'menuitem', tabIndex: -1, textContent: text, onclick: () => { closeMenu(true); f(); } }), line = () => el('hr');
  if (m.hidden) menuFrom = document.activeElement; const act = (s, what) => { const clear = allClear(s); return [item((clear ? 'Make solid' : 'See through') + what, () => { select(null); setGlass(s, !clear); }), item('Hide' + what, () => what ? (select(null), toggle(g, true)) : hideParts(s))]; };
  m.replaceChildren(el('b', { textContent: name }));
  if (!section) m.append(...act(set, '')); m.append(...(section ? [] : [line(), el('span', { textContent: D.groups[g].title })]), ...act(secSet(g), ' (whole section)'));
  if (under.length) m.append(line(), el('span', { textContent: 'Also here' }), ...under.map(n => el('button', { type: 'button', role: 'menuitem', tabIndex: -1, className: 'also', textContent: title(bodies.find(b => b.n === n).b), onclick: () => { pickBody(n); openMenu({ set: S.sel.set, title: S.sel.title, g: S.sel.g }, x, y); } })));
  if (!$('#all-back').hidden) m.append(line(), item('Show everything again', allBack));
  m.hidden = false; const w = m.offsetWidth, h = m.offsetHeight; m.style.left = clamp(x, 6, Math.max(6, innerWidth - w - 6)) + 'px'; m.style.top = clamp(y, 6, Math.max(6, innerHeight - h - 6)) + 'px'; $('#tip').style.display = 'none'; m.querySelector('button').focus({ preventScroll: true });
}

// ---------- Which manual entries a body stands for, and the reverse ----------
const names = id => { // Every body that shows a manual entry
  if (D.keys[id]) return D.keys[id];
  const c = COVERS[id]; if (typeof c === 'string') return [...new Set(PLATES.find(p => p.id === c).parts.flatMap(p => D.keys[p.id] || []))];
  return Array.isArray(c) ? [...new Set(c.flatMap(k => D.keys[k] || []))] : [];
};
const isSet = id => !D.keys[id] && names(id).length > 0;
const title = k => D.names[k].title;
function select(sel, zoom) { S.sel = sel; paint(); card(); $$('.row.on').forEach(r => r.classList.remove('on')); if (sel) for (const id of sel.ids) { const r = document.getElementById('r-' + id); if (r) r.classList.add('on'); } if (sel && zoom) zoomTo(sel.set); }
function pickBody(n) { const b = bodies.find(b => b.n === n), k = b.b; select({ set: new Set(bodies.filter(x => x.b === k).map(x => x.n)), title: title(k), ids: D.names[k].ids, g: b.g }); const r = document.getElementById('r-' + D.names[k].ids[0]); if (r && !$('#p-parts').hidden && innerWidth > 860) { r.closest('details').open = true; r.scrollIntoView({ block: 'nearest' }); } }
function pickPart(id) { const n = names(id), b = bodies.find(b => n.includes(b.n)); if (b && gone[b.g]) toggle(b.g, false); n.forEach(x => delete goneBody[x]); select({ set: new Set(n), title: PARTS[id].name, ids: [id], g: b && b.g }, true); if (innerWidth <= 860) $('#stage').scrollIntoView(); }
function pickSection(g) { select({ set: new Set(bodies.filter(b => b.g === g).map(b => b.n)), title: D.groups[g].title, ids: [], g, section: true }, true); }
function zoomTo(set) {
  const box = new THREE.Box3(); pose(); for (const b of bodies) if (set.has(b.n)) { b.mesh.updateMatrixWorld(true); box.union(new THREE.Box3().setFromObject(b.mesh)); }
  if (box.isEmpty() || !ctl) return; const at = box.getCenter(V()), r = box.getSize(V()).length() / 2, d = V().subVectors(cam.position, ctl.target); if (at.x * d.x < 0 && Math.abs(at.x) > 4) d.x *= -1; look(d.toArray(), at, clamp(r * 5.5, 22, 110));
}

// ---------- Part card ----------
const OTHER = { '72C': 'Listed for the model 72C gearbox, not this 71C.', DD: 'Used on the direct-drive gearbox. Here the reduction unit takes its place.', RED: 'Belongs to a different reduction unit, so it is not on this gearbox.',
  CUR: 'Belongs to the current-production reduction unit. This gearbox has the early one.', 188: 'Belongs to the 1.88:1 reduction unit, not this 1.91:1 one.' };
const pdf = p => p.plate.manual ? `Velvet Drive manual, page ${gearPage(p)} (PDF page ${gearPage(p) + 8})` : `Page ${p.plate.page} (PDF page ${pdfPage(p.plate.page)})`;
function entry(id) {
  const p = PARTS[id], info = INFO[id] || {}, out = [], rows = p.rows.filter(r => r.h).length ? p.rows.filter(r => r.h) : p.rows;
  out.push(el('h3', { textContent: (p.label ? 'Key ' + p.label + ': ' : '') + p.name }));
  const dl = el('dl'); const add = (a, b) => dl.append(el('dt', { textContent: a }), el('dd', { textContent: b }));
  add('Manual', pdf(p) + ', ' + p.plate.title);
  for (const r of rows) add('Part number', `${r.pn || 'none given'}${MAKERS[r.code] ? ', ' + MAKERS[r.code] : ''}${r.qty ? ', qty ' + (r.h ? r.qty.split('/').pop() : r.qty) : ''}${rows.length > 1 ? ' (' + r.desc + ')' : ''}`);
  if (info.t) add('Torque', info.t + ' ft-lb');
  out.push(dl); if (info.d) out.push(el('p', { textContent: info.d }));
  for (const n of new Set(rows.map(r => r.note).filter(Boolean))) out.push(el('p', { className: 'soft', textContent: n }));
  if (!p.fits && p.plate.manual) out.push(el('p', { textContent: OTHER[rows[0].eng] || 'Belongs to another version of the gearbox, so it is not on this one.' }));
  else if (!p.fits) out.push(el('p', { textContent: p.plate.fit === 'opt' ? 'Optional kit, not fitted to this model.' : 'Listed in the manual for other engines, not the 120.' }));
  else if (WHY[id]) out.push(el('p', { textContent: WHY[id] }));
  else if (isSet(id)) out.push(el('p', { textContent: 'A kit or assembly. Its parts are picked out on the engine.' }));
  else if (!names(id).length) out.push(el('p', { textContent: p.plate.fit === 'opt' ? 'Optional kit, not fitted to this model.' : p.plate.fit === 'alt' ? 'An alternative to a part that is fitted here.' : 'Too small or hidden to be drawn on this model.' }));
  return out;
}
function card() {
  const c = $('#card'), s = S.sel; c.replaceChildren();
  if (!s) { c.append(el('p', { className: 'soft', textContent: 'Nothing selected. Click a part, or choose from the list. Right-click a part to hide it or see through it.' }), el('p', { className: 'soft', textContent: 'Flames, fuel, air, exhaust and gearbox oil are illustrations. Rod length, valve timing, gearbox tooth counts and hidden inner sizes are estimates, so do not make parts from this model.' })); return; }
  c.append(el('h2', { textContent: s.title })); if (s.g && !s.section) c.append(el('p', { className: 'soft', textContent: 'In section: ' + D.groups[s.g].title }));
  const acts = el('div', { className: 'acts' }); const b = (t, f) => acts.append(el('button', { textContent: t, onclick: f }));
  if (s.set.size) { const clear = allClear(s.set); b(clear ? 'Make solid' : 'See through', () => { const t = s.set; select(null); setGlass(t, !clear); }); if (!s.section) b('Hide part', () => hideParts(s.set)); if (s.g) b(gone[s.g] ? 'Put section back' : 'Remove section', () => { toggle(s.g); card(); }); b('Show only this', () => { for (const x of bodies) if (!s.set.has(x.n)) goneBody[x.n] = 1; else delete goneBody[x.n]; if (s.g) toggle(s.g, false); paint(); secs(); }); b('Zoom in', () => zoomTo(s.set)); }
  b('Clear', () => select(null)); c.append(acts);
  for (const id of s.ids) c.append(...entry(id)); if (!s.ids.length && !s.section) c.append(el('p', { textContent: 'The manual does not list this piece separately.' })); c.scrollTop = 0;
}

// ---------- Lists ----------
const at = e => { if (e.clientX || e.clientY) return [e.clientX, e.clientY]; const r = e.currentTarget.getBoundingClientRect(); return [r.left + 20, r.bottom]; }; // The menu key gives no pointer place
function list() {
  const q = $('#q').value.trim().toLowerCase(), all = $('#all').checked, box = $('#list'); box.replaceChildren(); let n = 0;
  for (const pl of PLATES) {
    const hits = pl.parts.filter(p => (all || p.fits) && (!q || (pl.title + ' ' + p.name + ' ' + p.key + ' ' + p.rows.map(r => r.pn + ' ' + r.desc).join(' ')).toLowerCase().includes(q))); if (!hits.length) continue; n += hits.length;
    const d = el('details', { open: !!q && n < 120 }, el('summary', {}, pl.title + ' ', el('span', { textContent: `${pl.manual ? 'gearbox manual ' : ''}${pl.page}, ${hits.length} part${hits.length > 1 ? 's' : ''}${pl.fit === 'opt' ? ', optional kit' : ''}` })));
    for (const p of hits) d.append(el('button', { className: 'row' + (S.sel && S.sel.ids.includes(p.id) ? ' on' : ''), id: 'r-' + p.id, onclick: () => pickPart(p.id), oncontextmenu: e => { const n = names(p.id), b = bodies.find(b => n.includes(b.n)); if (!b) return; e.preventDefault(); pickPart(p.id); openMenu({ set: S.sel.set, title: p.name, g: b.g }, ...at(e)); } }, el('i', { textContent: p.label || '•' }), p.name)); box.append(d);
  }
  if (!n) box.append(el('p', { textContent: all ? 'No part matches.' : 'No part fitted here matches. Try including parts for other models.' }));
}
function toggle(g, off = !gone[g]) { gone[g] = off; if (!off) for (const b of bodies) if (b.g === g) delete goneBody[b.n]; if (!(g in slide)) slide[g] = off ? 0 : 1; paint(); secs(); }
function secs() {
  const box = $('#secs'); box.replaceChildren(); const n = Object.keys(goneBody).length;
  if (n) box.append(el('p', {}, `${n} single part${n > 1 ? 's are' : ' is'} hidden. `, el('button', { textContent: 'Put them back', onclick: () => { goneBody = {}; paint(); secs(); } })));
  const t = Object.keys(glass).length; if (t) box.append(el('p', {}, `${t} single part${t > 1 ? 's have' : ' has'} a see-through or solid setting. `, el('button', { textContent: 'Clear', onclick: () => { glass = {}; paint(); secs(); } })));
  for (const g in D.groups) box.append(el('div', { className: 'sec' + (gone[g] ? ' off' : '') }, el('button', { className: 'name', textContent: D.groups[g].title, onclick: () => pickSection(g), oncontextmenu: e => { e.preventDefault(); openMenu({ set: secSet(g), title: D.groups[g].title, g, section: true }, ...at(e)); } }), el('button', { textContent: 'Only', title: 'Show only this section', onclick: () => preset(x => x !== g) }), el('button', { id: 's-' + g, textContent: gone[g] ? 'Put back' : 'Remove', onclick: () => { toggle(g); $('#s-' + g).focus(); } })));
}
function preset(f) { goneBody = {}; for (const g in D.groups) { const off = !!f(g, D.groups[g].moving); if (off !== !!gone[g]) { gone[g] = off; if (!(g in slide)) slide[g] = off ? 0 : 1; } } paint(); secs(); }

// ---------- Controls ----------
function shift(k) { S.gear = k; $$('[data-g]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.g === k)); $('#gearsay').textContent = GEARS[k].say; if (D) paint(); dirty = true; }
$$('[data-g]').forEach(b => b.onclick = () => shift(+b.dataset.g));
const run = on => { S.run = on; $('#go').textContent = on ? 'Stop' : 'Start'; $('#go').setAttribute('aria-pressed', on); dirty = true; };
function mode(m) { S.mode = m; $$('[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); $('#cutl').style.display = m === 'cut' || m === 'cross' ? '' : 'none'; if (m === 'cut') S.cut = .5; if (m === 'cross') S.cut = .159; $('#cut').value = S.cut; setPlane(); if (D) paint(); }
$('#go').onclick = () => run(!S.run);
$('#rpm').oninput = () => { $('#rpmo').textContent = $('#rpm').value + ' rpm'; dirty = true; };
$('#hand').oninput = e => { run(false); S.th = +e.target.value; dirty = true; };
$('#ex').oninput = e => { const was = S.ex; S.ex = +e.target.value; if (ctl) { const d = V().subVectors(cam.position, ctl.target).multiplyScalar((1 + S.ex * 2.2) / (1 + was * 2.2)); ctl.target.y += (S.ex - was) * 48; cam.position.copy(ctl.target).add(d); } dirty = true; };
$('#cut').oninput = e => { S.cut = +e.target.value; setPlane(); };
$$('[data-m]').forEach(b => b.onclick = () => mode(b.dataset.m));
$$('[data-f]').forEach(b => b.onclick = () => { S.flow[b.dataset.f] = !S.flow[b.dataset.f]; b.setAttribute('aria-pressed', !!S.flow[b.dataset.f]); dirty = true; });
$$('[data-v]').forEach(b => b.onclick = () => look(VIEWS[b.dataset.v]));
$('#reset').onclick = () => { $('#ex').value = S.ex = 0; glass = {}; preset(() => false); select(null); mode('ghost'); shift(1); look(VIEWS.home); };
$('#q').oninput = list; $('#all').onchange = list;
const tab = t => { for (const k of ['parts', 'secs']) { $('#p-' + k).hidden = k !== t; $('#t-' + k).setAttribute('aria-selected', k === t); } }; $('#t-parts').onclick = () => tab('parts'); $('#t-secs').onclick = () => tab('secs');
PRESETS.forEach(([n, f, v]) => $('#presets').append(el('button', { textContent: n, onclick: () => { preset(f); if (v) v === 'gearbox' ? look(VIEWS.gearbox, V(0, 28.5 + S.ex * 86, 2), 43 * (1 + S.ex * 2.7)) : v === 'reduction' ? look(VIEWS.reduction, V(0, 33.5 + S.ex * 117, 0), 27 * (1 + S.ex * 1.3)) : look(VIEWS[v]); } })));
addEventListener('keydown', e => { if (/INPUT|SELECT|BUTTON|SUMMARY/.test(e.target.tagName)) return; if (e.key === ' ') { e.preventDefault(); run(!S.run); } if (e.key === 'Escape') select(null); });
$('#all-back').onclick = allBack;
$('#menu').addEventListener('keydown', e => {
  const k = [...$('#menu').querySelectorAll('button')], i = k.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1 + k.length, Home: 0, End: k.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); k[to % k.length].focus(); } else if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
});
$('#menu').addEventListener('contextmenu', e => e.preventDefault());
addEventListener('pointerdown', e => { if (!$('#menu').contains(e.target)) closeMenu(); }, true); addEventListener('blur', () => closeMenu()); addEventListener('resize', () => closeMenu());

const ray = new THREE.Raycaster();
function hit(e) {
  const r = renderer.domElement.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam);
  const hs = ray.intersectObjects(bodies.filter(b => b.mesh.visible).map(b => b.mesh), false).filter(h => !/cut/.test(h.object.userData.b.look) || plane.distanceToPoint(h.point) >= 0);
  const h = hs.find(h => !/ghost|veil/.test(h.object.userData.b.look)) || hs[0]; hit.all = hs.map(h => h.object.userData.b); return h && h.object.userData.b;
}
function menuAt(e) { // Right-click, long press, or Ctrl-click on a Mac
  const b = hit(e); if (!b) { select(null); if (!$('#all-back').hidden) openEmpty(e); return; }
  const seen = new Set([b.b]), under = hit.all.filter(x => !seen.has(x.b) && seen.add(x.b)).slice(0, 4).map(x => x.n); pickBody(b.n); openMenu({ set: S.sel.set, title: S.sel.title, g: b.g, under }, e.clientX, e.clientY);
}
function openEmpty(e) { const m = $('#menu'); if (m.hidden) menuFrom = document.activeElement; m.replaceChildren(el('button', { type: 'button', role: 'menuitem', textContent: 'Show everything again', onclick: () => { closeMenu(true); allBack(); } })); m.hidden = false; m.style.left = clamp(e.clientX, 6, innerWidth - m.offsetWidth - 6) + 'px'; m.style.top = clamp(e.clientY, 6, innerHeight - m.offsetHeight - 6) + 'px'; m.firstChild.focus({ preventScroll: true }); }
if (renderer) {
  const cv = renderer.domElement; let down = null, busy = 0, press = 0;
  const still = e => down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6;
  cv.addEventListener('contextmenu', e => e.preventDefault()); // A right drag still moves the view
  cv.addEventListener('pointerdown', e => { clearTimeout(press); down = e.isPrimary ? [e.clientX, e.clientY] : null; $('#tip').style.display = 'none'; if (down && D && e.pointerType === 'touch') press = setTimeout(() => { if (down) { down = null; menuAt(e); } }, 550); });
  cv.addEventListener('pointercancel', () => { clearTimeout(press); down = null; });
  cv.addEventListener('pointerup', e => { clearTimeout(press); if (still(e) && D) { if (e.button === 2 || (e.button === 0 && e.ctrlKey)) menuAt(e); else if (e.button === 0) { const b = hit(e); b ? pickBody(b.n) : select(null); } } down = null; });
  cv.addEventListener('pointermove', e => { if (press && !still(e)) clearTimeout(press); });
  cv.addEventListener('pointermove', e => { if (down || !D || e.pointerType === 'touch' || performance.now() - busy < 90) return; busy = performance.now(); const b = hit(e), t = $('#tip'), r = stage.getBoundingClientRect(); cv.style.cursor = b ? 'pointer' : 'grab'; t.style.display = b ? 'block' : 'none'; if (b) { t.textContent = title(b.b); t.style.left = clamp(e.clientX - r.left + 14, 4, r.width - 230) + 'px'; t.style.top = e.clientY - r.top + 16 + 'px'; } });
  cv.addEventListener('pointerleave', () => $('#tip').style.display = 'none');
}

// ---------- Load ----------
const raw = (s, T) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new T(a.buffer); };
function geometry(r) {
  const q = raw(r.p, Uint16Array), P = new Float32Array(q.length), g = new THREE.BufferGeometry(); for (let i = 0; i < q.length; i++) P[i] = r.o[i % 3] + q[i] * r.s;
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(raw(r.d, Int8Array), 3, true)); g.setIndex(new THREE.BufferAttribute(raw(r.i, r.w === 2 ? Uint16Array : Uint32Array), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
}
async function load() {
  let got = 0; const say = n => { got += n; $('#wait').textContent = `Loading the engine, ${(got / 1e6).toFixed(1)} MB`; };
  const get = async f => { const r = await fetch(f); if (!r.ok) throw Error(f + ' ' + r.status); const rd = r.body.getReader(), bits = []; for (;;) { const { done, value } = await rd.read(); if (done) break; bits.push(value); say(value.length); } return JSON.parse(await new Blob(bits).text()); };
  const [meta, ...mesh] = await Promise.all(['engine.json', 'mesh-1.json', 'mesh-2.json', 'mesh-3.json', 'mesh-4.json'].map(get));
  const geo = mesh.flat().map(geometry); D = meta;
  const at = S.th, mid = {}; S.th = S.was = S.out = S.ring = D.pose; S.lever = 33;
  bodies = D.bodies.map(r => {
    const g = D.names[r.b] ? r.n.split(/[.[]/)[0] : '', i = +(r.n.match(/\[(\d+)\]/) || [0, 0])[1], b = { ...r, g, i }; b.m0 = new THREE.Matrix4().fromArray(r.m); b.moving = D.groups[g].moving; b.casing = !b.moving && r.v === undefined;
    b.mesh = new THREE.Mesh(geo[r.s]); b.mesh.matrixAutoUpdate = false; b.mesh.userData.b = b; root.add(b.mesh);
    b.at = geo[r.s].boundingBox.getCenter(V()).applyMatrix4(b.m0); const k = g + i; (mid[k] = mid[k] || []).push(b.at); return b;
  });
  for (const b of bodies) {
    const l = mid[b.g + b.i], c = l.reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(l.length); b.away = b.v !== undefined ? V(0, 0, 3) : V().subVectors(b.at, c).multiplyScalar(b.g === 'block' || b.moving ? .25 : .6);
    if (b.moving) b.base = place(b.g, b.i).invert().multiply(b.m0);
  }
  S.th = at; makeStreams(D.flows); mode('ghost'); shift(S.gear); $('#wait').remove(); list(); secs(); card(); look(VIEWS.home); dirty = true; if (!calm) run(true);
}
look(VIEWS.home); requestAnimationFrame(loop);
load().catch(e => { console.error(e); const w = $('#wait'); if (w) w.textContent = 'The engine did not load. Reload the page to try again.'; });
self.explorer = { S, pose, frame, renderer, scene, cam, bodies: () => bodies, select, pickBody, pickPart, toggle, preset, mode, shift, names, openMenu, allBack, glass: () => glass, hidden: () => goneBody, data: () => D }; // For checks in the console
}
