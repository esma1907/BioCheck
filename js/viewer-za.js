import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';

THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ORG = window.ORGANS || {};
const $ = id => document.getElementById(id);

const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x041220, 0.1);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 50);
const HOME = { pos: V(0, 0.98, 3.85), target: V(0, 0.86, 0) };
camera.position.copy(HOME.pos);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(HOME.target);
controls.enableDamping = true; controls.dampingFactor = 0.07;
controls.minDistance = 0.08; controls.maxDistance = 7; controls.autoRotateSpeed = 1.2;
controls.maxPolarAngle = Math.PI * 0.92;

scene.add(new THREE.HemisphereLight(0xdfefff, 0x0a1828, 1.0));
const key = new THREE.DirectionalLight(0xffffff, 2.3); key.position.set(2, 3, 3); scene.add(key);
const fill = new THREE.DirectionalLight(0xffffff, 0.8); fill.position.set(-2, 1.5, 2.5); scene.add(fill);
const rimB = new THREE.DirectionalLight(0x3aa0ff, 1.8); rimB.position.set(-3, 2, -2.5); scene.add(rimB);
const rimG = new THREE.DirectionalLight(0x22e0a0, 1.2); rimG.position.set(3, 1, -2.5); scene.add(rimG);

const ringMat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.8, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
const grid = new THREE.PolarGridHelper(1.0, 24, 6, 96, 0x1a73e8, 0x0e4a6e); grid.material.transparent = true; grid.material.opacity = 0.35; scene.add(grid);
const ring1 = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.615, 128), ringMat(0x22d3ee));
const ring2 = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.758, 128, 1, 0, Math.PI * 1.4), ringMat(0x10b981));
const ring3 = new THREE.Mesh(new THREE.RingGeometry(0.9, 0.905, 128, 1, 0, Math.PI * 0.6), ringMat(0x1a73e8));
[ring1, ring2, ring3].forEach((r, i) => { r.rotation.x = -Math.PI / 2; r.position.y = 0.002 + i * 0.001; scene.add(r); });
const disc = new THREE.Mesh(new THREE.CircleGeometry(0.62, 64), new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
disc.rotation.x = -Math.PI / 2; disc.position.y = 0.001; scene.add(disc);
const dust = (() => {
  const n = 700, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const r = 0.6 + Math.random() * 2.4, a = Math.random() * Math.PI * 2; p.set([Math.cos(a) * r, Math.random() * 2.6, Math.sin(a) * r], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.008, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(pts); return pts;
})();

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(512, 512), 0.4, 0.4, 0.92));
composer.addPass(new OutputPass());
function resize() { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(stage);

const SYSTEMS = {
  skeletal: { layer: 'iskelet', tr: 'İskelet Sistemi', topic: 'a-iskelet' },
  joints: { layer: 'eklem', tr: 'Eklemler ve Bağlar', topic: 'a-iskelet' },
  muscular: { layer: 'kas', tr: 'Kas Sistemi', topic: 'a-kas' },
  visceral: { layer: 'organ', tr: 'İç Organlar', topic: 'a-sindirim' },
  nervous: { layer: 'sinir', tr: 'Sinir Sistemi', topic: 'a-sinir' },
  cardiovascular: { layer: 'dolasim', tr: 'Dolaşım Sistemi', topic: 'a-dolasim' },
  lymphatic: { layer: 'lenf', tr: 'Lenf Sistemi', topic: 'a-lenf' }
};
const LAYER_SYS = {}; Object.entries(SYSTEMS).forEach(([s, v]) => (LAYER_SYS[v.layer] = LAYER_SYS[v.layer] || []).push(s));
const LAYER_NAMES = { deri: 'DERİ', iskelet: 'İSKELET', eklem: 'EKLEM', kas: 'KAS', organ: 'ORGANLAR', sinir: 'SİNİR', dolasim: 'DOLAŞIM', lenf: 'LENF' };

const HIDE_RX = /fascia|bursa|tendon sheath|synovial sheath|peritoneum|omentum|mesocolon|meso-appendix|pleura|retinaculum|aponeurosis of|investing/i;
const HIDE_MATS = new Set(['Fascia', 'Bursa', 'Peritoneum']);
const MALE_RX = /penis|testis|testes|epididym|prostat|seminal gland|seminal vesicle|ductus deferens|ejaculatory|scrot|spermatic|cremaster|testicular/i;

const ORGAN_RULES = [
  [/bursa|sheath|fascia|retinaculum/i, null],
  [/^(left|right) (atrium|ventricle)$|papillary muscle|coronary|interventricular|of heart|valve|cusp|auricle|trabecula|chordae|septomarginal|sinus of aorta/i, 'kalp'],
  [/aorta|aortic arch|arch of aorta/i, 'aorta'],
  [/vena cava/i, 'vena-kava'],
  [/carotid artery/i, 'karotis'],
  [/jugular vein/i, 'juguler'],
  [/pulmonary (trunk|artery|vein)|bifurcation of pulmonary/i, 'pulmoner'],
  [/^(brachial|deep brachial|radial|ulnar|axillary|subclavian) (artery|vein)|cephalic vein|basilic vein|palmar arch/i, 'kol-damarlari'],
  [/^(femoral|deep femoral|popliteal|anterior tibial|posterior tibial|fibular|common iliac|external iliac|internal iliac) (artery|vein|veins)|saphenous/i, 'bacak-damarlari'],
  [/liver/i, 'karaciger'], [/gallbladder/i, 'safra-kesesi'], [/^stomach/i, 'mide'], [/oesophagus|esophagus/i, 'ozofagus'],
  [/^(duodenum|jejunum|ileum)/i, 'ince-bagirsak'], [/colon|caecum|cecum|appendix|rectum|taenia/i, 'kalin-bagirsak'],
  [/^pancreas$/i, 'pankreas'], [/^kidney\.r|renal pelvis\.r/i, 'bobrek-sag'], [/^kidney\.l|renal pelvis\.l/i, 'bobrek-sol'],
  [/^ureter/i, 'ureter'], [/urinary bladder/i, 'mesane'], [/suprarenal gland/i, 'adrenal'], [/^thyroid gland/i, 'tiroid'],
  [/^trachea|bronch/i, 'trakea'], [/lobe of right lung/i, 'akciger-sag'], [/lobe of left lung/i, 'akciger-sol'],
  [/^testis|epididym/i, 'testis'], [/^prostate/i, 'prostat'], [/^spleen/i, 'dalak'], [/^diaphragm$/i, 'diyafram'],
  [/lobe of thymus/i, 'timus'], [/ nodes?(\.|$)| node\b/i, 'lenf-dugumu'], [/thoracic duct|lymphatic duct|lymphatic trunk|cisterna chyli/i, 'lenf-damari'],
  [/cerebell|vermis|flocculus|tonsil of cerebellum/i, 'beyincik'],
  [/spinal cord|cauda equina|conus medullaris|filum terminale/i, 'omurilik'],
  [/brachial plexus|median nerve|ulnar nerve|radial nerve|musculocutaneous nerve|axillary nerve/i, 'brakiyal-pleksus'],
  [/sciatic nerve|tibial nerve|fibular nerve|femoral nerve$|femoral nerve\./i, 'siyatik'],
  [/intercostal nerve/i, 'interkostal'],
  [/eyeball|^lens|cornea|sclera|^iris|vitreous|choroid\b|ciliary body/i, 'goz'],
  [/gyrus|sulcus|fissure|lobe\b|lobule|cortex|corpus callosum|thalamus|insula|cuneus|precuneus|operculum|pole\b|fornix|hippocamp|amygdal|caudate|putamen|globus pallidus|white matter$|cingul|uncus|septum pellucidum/i, 'beyin'],
  [/^(frontal|parietal|occipital|temporal|sphenoid|ethmoid|nasal|lacrimal|zygomatic|palatine) bone|maxilla|vomer|inferior nasal concha|cells of ethmoid/i, 'kafatasi'],
  [/^mandible/i, 'mandibula'],
  [/vertebra|^atlas|^axis|^sacrum|^coccyx|intervertebral disc/i, 'omurga'],
  [/^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) rib|costal cartilage/i, 'kaburgalar'],
  [/sternum|xiphoid/i, 'sternum'], [/^clavicle/i, 'klavikula'], [/^scapula/i, 'skapula'], [/^hip bone/i, 'pelvis'],
  [/^humerus/i, 'humerus'], [/^(radius|ulna)\./i, 'radius-ulna'],
  [/scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|phalanx of (thumb|index|middle|ring|little) finger|phalanges of hand|of thumb\.|finger\./i, 'el-kemikleri'],
  [/^femur/i, 'femur'], [/^patella\./i, 'patella'], [/^(tibia|fibula)\./i, 'tibia-fibula'],
  [/calcaneus|talus|navicular bone|cuboid|cuneiform|metatarsal|toe\.|phalanx of (great|second|third|fourth|fifth|little) toe/i, 'ayak-kemikleri'],
  [/pectoralis major/i, 'pektoral'], [/^deltoid/i, 'deltoid'], [/biceps brachii/i, 'biseps'], [/triceps brachii/i, 'triseps'],
  [/rectus abdominis/i, 'rektus-abdominis'], [/external (abdominal )?oblique/i, 'oblik'],
  [/rectus femoris|vastus/i, 'kuadriseps'], [/biceps femoris|semitendinosus|semimembranosus/i, 'hamstring'],
  [/gastrocnemius/i, 'gastroknemius'], [/tibialis anterior/i, 'tibialis-anterior'], [/trapezius/i, 'trapez'],
  [/latissimus/i, 'latissimus'], [/gluteus maximus/i, 'gluteus'], [/sternocleidomastoid/i, 'sternokleidomastoid'],
  [/(flexor|extensor) (carpi|digitorum|pollicis|indicis|digiti minimi)|brachioradialis|pronator|supinator|palmaris longus/i, 'onkol-kaslari']
];
function organOf(base, full, sys) {
  for (const [rx, id] of ORGAN_RULES) if (rx.test(base) || rx.test(full)) {
    if (id === 'lenf-dugumu' && sys !== 'lymphatic') continue;
    if (id === 'beyin' && sys !== 'nervous') continue;
    if (id === 'eklem-bag') continue;
    return id;
  }
  if (sys === 'joints') return 'eklem-bag';
  return null;
}
const ORGAN_LAYER = id => {
  const s = (ORG[id] || {}).sistem || '';
  if (id === 'eklem-bag') return 'eklem';
  if (id === 'deri') return 'deri';
  if (s.includes('İskelet')) return 'iskelet';
  if (s.includes('Kas')) return 'kas';
  if (s.includes('Sinir') || s.includes('Duyu')) return 'sinir';
  if (s.includes('Dolaşım')) return 'dolasim';
  if (s.includes('Lenf') && id !== 'dalak') return 'lenf';
  if (id === 'dalak') return 'lenf';
  return 'organ';
};

const skinUniforms = { uTime: { value: 0 }, uOpacity: { value: 0.35 }, uColor: { value: new THREE.Color(0x0c4a7a) }, uRim: { value: new THREE.Color(0x5fe0ff) }, uHi: { value: 0 } };
function skinMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: skinUniforms, transparent: true, depthWrite: false,
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vY = wp.y; vec4 mv = viewMatrix * wp; vV = -mv.xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uTime; uniform float uOpacity; uniform vec3 uColor; uniform vec3 uRim; uniform float uHi;
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
        float scanY = mod(uTime * 0.32, 2.3) - 0.15; float band = exp(-pow((vY - scanY) * 38.0, 2.0));
        vec3 col = mix(uColor, uRim, f) + uRim * band * 0.9 + uHi * vec3(0.2,0.6,0.7);
        float a = uOpacity * (0.14 + f * 1.25) + band * 0.35 * uOpacity;
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0)); }`
  });
}
const UP = V(0, 1, 0);
function capsule(a, b, r, mat, scl = [1, 1]) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(a.distanceTo(b), 0.0001), 8, 18), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); m.scale.set(scl[0], 1, scl[1]); return m;
}
function ellipsoid(pos, s, mat, seg = 32, rot = [0, 0, 0]) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), mat); m.position.copy(pos); m.scale.set(...s); m.rotation.set(...rot); return m;
}
function tube(points, radius, mat, seg = 64, radSeg = 12) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5), rf = typeof radius === 'function' ? radius : () => radius;
  const fr = curve.computeFrenetFrames(seg, false), pos = [], nor = [], idx = [], P = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg; curve.getPointAt(t, P); const r = rf(t), N = fr.normals[i], B = fr.binormals[i];
    for (let j = 0; j <= radSeg; j++) { const v = j / radSeg * Math.PI * 2, s = Math.sin(v), c = -Math.cos(v); n.set(c * N.x + s * B.x, c * N.y + s * B.y, c * N.z + s * B.z).normalize(); pos.push(P.x + r * n.x, P.y + r * n.y, P.z + r * n.z); nor.push(n.x, n.y, n.z); }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < radSeg; j++) { const a = i * (radSeg + 1) + j, b = (i + 1) * (radSeg + 1) + j; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  return new THREE.Mesh(g, mat);
}

let sex = 'erkek';
const skinGroup = new THREE.Group(); scene.add(skinGroup);
const skinStruct = { id: 'deri', base: 'Skin', side: '', sys: 'skin', organ: 'deri', meshes: [], isSkin: true };
function buildSkin() {
  skinGroup.children.forEach(m => m.geometry.dispose()); skinGroup.clear();
  const f = sex === 'kadin', sk = skinMaterial(), objs = [];
  const prof = f
    ? [[0.001, 0.76], [0.115, 0.78], [0.18, 0.84], [0.198, 0.92], [0.178, 1.0], [0.148, 1.07], [0.15, 1.14], [0.172, 1.24], [0.19, 1.33], [0.2, 1.38], [0.168, 1.43], [0.085, 1.465], [0.055, 1.485], [0.001, 1.49]]
    : [[0.001, 0.76], [0.112, 0.78], [0.168, 0.84], [0.18, 0.92], [0.168, 1.0], [0.156, 1.06], [0.164, 1.14], [0.188, 1.25], [0.203, 1.33], [0.208, 1.385], [0.172, 1.435], [0.088, 1.47], [0.056, 1.488], [0.001, 1.495]];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 56), sk);
  torso.scale.z = 0.7; torso.position.z = 0.003; objs.push(torso);
  objs.push(ellipsoid(V(0, 1.603, 0.012), [0.087, 0.118, 0.108], sk, 40));
  objs.push(capsule(V(0, 1.43, -0.01), V(0, 1.54, 0.0), 0.054, sk));
  if (f) [-1, 1].forEach(s => objs.push(ellipsoid(V(s * 0.074, 1.255, 0.112), [0.06, 0.056, 0.05], sk, 28)));
  [-1, 1].forEach(s => {
    const S = V(s * 0.195, 1.385, -0.03), E = V(s * 0.255, 1.09, -0.035), W = V(s * 0.29, 0.86, -0.005), H = V(s * 0.315, 0.75, 0.012);
    objs.push(tube([S.clone().add(V(-s * 0.03, 0.012, 0)), S, E, W], t => t < 0.1 ? 0.052 : t < 0.55 ? 0.05 - (t - 0.1) * 0.022 : 0.04 - (t - 0.55) * 0.014 + Math.sin((t - 0.55) / 0.45 * Math.PI) * 0.004, sk, 60, 22));
    objs.push(capsule(W, H, 0.031, sk, [0.75, 1.4]));
    const Hp = V(s * (f ? 0.098 : 0.092), 0.86, -0.015), K = V(s * 0.088, 0.448, -0.018), A = V(s * 0.08, 0.075, -0.045);
    objs.push(tube([Hp.clone().add(V(-s * 0.02, 0.06, 0)), Hp, K, A, V(A.x, 0.045, -0.055)], t => (f ? 1.05 : 1) * (t < 0.12 ? 0.088 : t < 0.5 ? 0.085 - (t - 0.12) * 0.08 : 0.055 + Math.sin((t - 0.5) / 0.4 * Math.PI) * 0.007 * (t < 0.9 ? 1 : 0) - (t - 0.5) * 0.03), sk, 70, 22));
    objs.push(capsule(V(A.x, 0.035, -0.07), V(s * 0.1, 0.025, 0.115), 0.036, sk, [1.1, 0.7]));
  });
  objs.forEach(o => { o.renderOrder = 10; o.__st = skinStruct; skinGroup.add(o); });
  skinStruct.meshes = objs;
}

const femaleGroup = new THREE.Group(); scene.add(femaleGroup);
const femaleStructs = [];
function buildFemale() {
  const mk = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.6, ...o });
  const ug = new THREE.SphereGeometry(1, 40, 30), p = ug.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (v.y < 0) { const k = 1 + v.y * 0.55; v.x *= k; v.z *= k; } p.setXYZ(i, v.x, v.y, v.z); }
  ug.computeVertexNormals();
  const ut = new THREE.Mesh(ug, mk(0xd8707f)); ut.scale.set(0.026, 0.033, 0.019); ut.position.set(0, 0.9, -0.012); ut.rotation.x = 0.6;
  const ov = [-1, 1].map(s => ellipsoid(V(s * 0.052, 0.895, -0.03), [0.012, 0.008, 0.008], mk(0xf3c1a3), 20));
  const tb = [-1, 1].map(s => tube([V(s * 0.02, 0.925, -0.005), V(s * 0.042, 0.935, -0.015), V(s * 0.062, 0.918, -0.025), V(s * 0.06, 0.898, -0.018)], t => 0.0026 + t * t * 0.004, mk(0xe8909d), 24, 8));
  [['uterus', 'Uterus', [ut]], ['over', 'Ovary', ov], ['tuba', 'Uterine tube', tb]].forEach(([organ, base, meshes]) => {
    const st = { id: base, base, side: '', sys: 'visceral', organ, meshes, female: true };
    meshes.forEach(m => { m.__st = st; femaleGroup.add(m); });
    femaleStructs.push(st);
  });
}

const draco = new DRACOLoader(); draco.setDecoderPath('assets/draco/'); draco.preload();
const gltfLoader = new GLTFLoader(); gltfLoader.setDRACOLoader(draco);
const loaded = {}, loading = {}, structs = [], bvhQueue = [];
const arteryMats = [], nerveMats = [];
const animated = { heart: null, lungs: [] };
let lexicon = {}, defs = {};
fetch('assets/data/lexicon.json').then(r => r.json()).then(j => { lexicon = j; }).catch(() => {});
fetch('assets/data/definitions.json').then(r => r.json()).then(j => { defs = j; }).catch(() => {});

const progressEl = $('vProgress');
const progress = {};
function showProgress() {
  const act = Object.entries(progress);
  if (!act.length) { progressEl.classList.add('hidden'); return; }
  const [sys, pct] = act[0];
  progressEl.innerHTML = `⏳ ${SYSTEMS[sys].tr} yükleniyor… %${pct}<i style="width:${pct}%"></i>`;
  progressEl.classList.remove('hidden');
}

function ensureSystem(sys) {
  if (loaded[sys]) return Promise.resolve(loaded[sys]);
  if (loading[sys]) return loading[sys];
  progress[sys] = 0; showProgress();
  loading[sys] = new Promise((resolve, reject) => {
    gltfLoader.load(`assets/models/${sys}.glb`, gltf => {
      delete progress[sys]; showProgress();
      const root = gltf.scene; root.name = sys;
      processModel(root, sys);
      scene.add(root); loaded[sys] = { root }; delete loading[sys];
      applyLayers(); buildPartList($('partSearch').value);
      $('partCount').textContent = `(${structs.length})`;
      resolve(loaded[sys]);
    }, xhr => { if (xhr.total) { progress[sys] = Math.round(xhr.loaded / xhr.total * 100); showProgress(); } },
    err => { delete progress[sys]; delete loading[sys]; showProgress(); toast(`⚠️ ${SYSTEMS[sys].tr} yüklenemedi.`); reject(err); });
  });
  return loading[sys];
}

function processModel(root, sys) {
  root.updateMatrixWorld(true);
  const nodes = [];
  root.traverse(o => { if (o.userData && o.userData.za_name) nodes.push(o); });
  nodes.forEach(n => { let p = n.parent; while (p && !(p.userData && p.userData.za_name)) p = p.parent; n.__parentName = p ? p.userData.za_name : null; });
  nodes.forEach(n => { if (n.parent !== root) root.attach(n); });
  const mats = new Set();
  nodes.forEach(n => {
    const full = n.userData.za_name.trim();
    const m = full.match(/^(.*?)(\.(l|r))?$/), base = m[1].trim(), side = m[3] === 'l' ? ' (sol)' : m[3] === 'r' ? ' (sağ)' : '';
    const meshes = [];
    n.traverse(o => { if (o.isMesh && (o === n || !(o.userData && o.userData.za_name))) meshes.push(o); });
    if (!meshes.length) return;
    const matName = (meshes[0].material && meshes[0].material.name) || '';
    const st = { id: full, base, side, sys, node: n, meshes, parent: n.__parentName, organ: organOf(base, full, sys),
      hidden: HIDE_RX.test(full) || HIDE_MATS.has(matName) || full.startsWith('('), male: MALE_RX.test(full) };
    meshes.forEach(o => { o.__st = st; mats.add(o.material); bvhQueue.push(o.geometry); });
    structs.push(st);
    n.visible = isStructShown(st);
  });
  mats.forEach(mt => {
    if (!mt) return;
    mt.envMapIntensity = 0.55;
    if (mt.name === 'Organ-6' || mt.name === 'Organ') mt.color.setHex(0x7d2a1c);
    if (mt.name.startsWith('Bone')) { mt.color.setHex(0xe6d6b5); mt.roughness = 0.6; }
    if (mt.name === 'Artery') { mt.emissive = new THREE.Color(0x7a0010); arteryMats.push(mt); }
    if (mt.name === 'Nerve') { mt.emissive = new THREE.Color(0x8a6400); nerveMats.push(mt); }
  });
  const pivotOf = list => {
    if (!list.length) return null;
    const box = new THREE.Box3(); list.forEach(st => box.expandByObject(st.node));
    const piv = new THREE.Group(); piv.position.copy(box.getCenter(new THREE.Vector3())); root.add(piv); piv.updateMatrixWorld(true);
    list.forEach(st => piv.attach(st.node)); return piv;
  };
  const mine = structs.filter(s => s.sys === sys);
  if (sys === 'cardiovascular') animated.heart = pivotOf(mine.filter(s => s.organ === 'kalp'));
  if (sys === 'visceral') animated.lungs = [pivotOf(mine.filter(s => s.organ === 'akciger-sag')), pivotOf(mine.filter(s => s.organ === 'akciger-sol'))].filter(Boolean);
}
const isStructShown = st => !st.hidden && !(sex === 'kadin' && st.male);

const layerState = { deri: true, iskelet: true, eklem: true, kas: true, organ: true, sinir: true, dolasim: true, lenf: true };
function applyLayers() {
  Object.entries(loaded).forEach(([sys, l]) => { l.root.visible = !!layerState[SYSTEMS[sys].layer]; });
  skinGroup.visible = layerState.deri;
  femaleGroup.visible = sex === 'kadin' && layerState.organ;
  Object.keys(layerState).forEach(k => { if (layerState[k] && LAYER_SYS[k]) LAYER_SYS[k].forEach(s => ensureSystem(s).catch(() => {})); });
  document.querySelectorAll('#layerList input').forEach(i => { i.checked = !!layerState[i.dataset.layer]; });
  $('hudSub').textContent = (sex === 'erkek' ? 'ERKEK' : 'KADIN') + ' · ' + (Object.keys(layerState).filter(k => layerState[k] && k !== 'deri').map(k => LAYER_NAMES[k]).join(' + ') || 'DERİ');
  if (selected.length && !selected.every(isSelectable)) deselect();
}
const isSelectable = st => st.isSkin ? layerState.deri : st.female ? femaleGroup.visible : (loaded[st.sys] && loaded[st.sys].root.visible && st.node.visible);

document.querySelectorAll('#layerList input').forEach(inp => inp.addEventListener('change', () => {
  layerState[inp.dataset.layer] = inp.checked; document.querySelectorAll('#presets .btn').forEach(b => b.classList.remove('on')); applyLayers();
}));
const PRESETS = {
  tum: { deri: true, iskelet: true, eklem: false, kas: false, organ: true, sinir: true, dolasim: true, lenf: false },
  iskelet: { deri: true, iskelet: true, eklem: true, kas: false, organ: false, sinir: false, dolasim: false, lenf: false },
  kas: { deri: false, iskelet: true, eklem: false, kas: true, organ: false, sinir: false, dolasim: false, lenf: false },
  sinir: { deri: true, iskelet: false, eklem: false, kas: false, organ: false, sinir: true, dolasim: false, lenf: false },
  dolasim: { deri: true, iskelet: false, eklem: false, kas: false, organ: false, sinir: false, dolasim: true, lenf: false },
  organ: { deri: true, iskelet: false, eklem: false, kas: false, organ: true, sinir: false, dolasim: false, lenf: false }
};
$('presets').addEventListener('click', e => {
  const b = e.target.closest('[data-preset]'); if (!b) return;
  Object.assign(layerState, PRESETS[b.dataset.preset]);
  document.querySelectorAll('#presets .btn').forEach(x => x.classList.toggle('on', x === b));
  applyLayers();
});
$('sexSwitch').addEventListener('click', e => {
  const b = e.target.closest('[data-sex]'); if (!b || b.dataset.sex === sex) return;
  sex = b.dataset.sex;
  document.querySelectorAll('#sexSwitch button').forEach(x => x.classList.toggle('on', x === b));
  deselect();
  structs.forEach(st => { st.node.visible = isStructShown(st); });
  buildSkin(); applyLayers(); buildPartList($('partSearch').value);
  toast(sex === 'erkek' ? '♂ Erkek anatomisi' : '♀ Kadın anatomisi: üreme organları ve beden silüeti değişti (iskelet ve kaslar veri setindeki erkek bedenine dayanır).', 4500);
});
const skinSlider = $('skinOpacity');
skinSlider.value = 35; skinSlider.style.setProperty('--p', '35%');
skinSlider.addEventListener('input', () => { skinUniforms.uOpacity.value = skinSlider.value / 100; skinSlider.style.setProperty('--p', skinSlider.value + '%'); });

const ray = new THREE.Raycaster(); ray.firstHitOnly = true;
const mouse = new THREE.Vector2(), tooltip = $('tooltip');
let hovered = null, selected = [], selOrgan = null, focusMode = true, dimmed = false;
const WHITE = new THREE.Color(0xffffff);

function setMeshLook(st, mode) {
  if (st.isSkin) { skinUniforms.uHi.value = mode === 'none' ? 0 : 0.6; return; }
  st.meshes.forEach(m => {
    if (mode === 'none') { if (m.__orig) { m.material.dispose(); m.material = m.__orig; delete m.__orig; } return; }
    if (!m.__orig) m.__orig = m.material;
    if (m.material === m.__orig) m.material = m.__orig.clone();
    const mt = m.material;
    mt.transparent = false; mt.opacity = 1; mt.depthWrite = true;
    mt.emissive = mode === 'sel' ? mt.color.clone().multiplyScalar(0.7) : new THREE.Color(0x1aa6c4);
    mt.emissiveIntensity = mode === 'sel' ? 0.2 : 0.3;
  });
}
function allSharedMats() { const s = new Set(); structs.forEach(st => st.meshes.forEach(m => s.add(m.__orig || m.material))); femaleStructs.forEach(st => st.meshes.forEach(m => s.add(m.__orig || m.material))); return s; }
function refreshFocus() {
  const want = focusMode && selected.length > 0 && !selected[0].isSkin;
  if (want === dimmed) return;
  dimmed = want;
  allSharedMats().forEach(m => {
    if (!m.userData.o) m.userData.o = { t: m.transparent, o: m.opacity, d: m.depthWrite };
    if (want) { m.transparent = true; m.opacity = 0.07; m.depthWrite = false; }
    else { m.transparent = m.userData.o.t; m.opacity = m.userData.o.o; m.depthWrite = m.userData.o.d; }
    m.needsUpdate = true;
  });
}
const shown = o => { while (o) { if (!o.visible) return false; o = o.parent; } return true; };
function pick(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const targets = Object.values(loaded).map(l => l.root).filter(x => x.visible);
  if (femaleGroup.visible) targets.push(femaleGroup);
  const hits = ray.intersectObjects(targets, true);
  const sel = new Set(selected);
  for (const h of hits) {
    const st = h.object.__st; if (!st || !shown(h.object)) continue;
    if (dimmed && !sel.has(st)) continue;
    return st;
  }
  if (layerState.deri && !dimmed) { const sh = ray.intersectObjects(skinGroup.children, false); if (sh.length) return skinStruct; }
  return null;
}
const sideTxt = st => st.side || '';
const latinOf = st => (lexicon[st.base] && lexicon[st.base].la) || '';
function labelOf(st) {
  if (st.isSkin) return 'Deri';
  const o = ORG[st.organ], la = latinOf(st);
  return o ? `${o.ad} · ${(la || st.base)}${sideTxt(st)}` : `${la || st.base}${sideTxt(st)}`;
}

let lastMove = 0;
renderer.domElement.addEventListener('pointermove', ev => {
  const now = performance.now(); if (now - lastMove < 50) return; lastMove = now;
  const st = pick(ev);
  if (st !== hovered) {
    if (hovered && !selected.includes(hovered)) setMeshLook(hovered, 'none');
    hovered = st;
    if (st && !selected.includes(st)) setMeshLook(st, 'hover');
  }
  const r = renderer.domElement.getBoundingClientRect();
  if (st) { tooltip.textContent = labelOf(st); tooltip.style.left = (ev.clientX - r.left) + 'px'; tooltip.style.top = (ev.clientY - r.top) + 'px'; tooltip.classList.add('show'); renderer.domElement.style.cursor = 'pointer'; }
  else { tooltip.classList.remove('show'); renderer.domElement.style.cursor = 'grab'; }
});
renderer.domElement.addEventListener('pointerleave', () => { tooltip.classList.remove('show'); if (hovered && !selected.includes(hovered)) setMeshLook(hovered, 'none'); hovered = null; });
let downPos = null;
renderer.domElement.addEventListener('pointerdown', ev => { downPos = [ev.clientX, ev.clientY]; $('hint').style.opacity = 0; });
renderer.domElement.addEventListener('pointerup', ev => {
  if (!downPos || Math.hypot(ev.clientX - downPos[0], ev.clientY - downPos[1]) > 5 || ev.button !== 0) return;
  const st = pick(ev);
  if (st) select([st], null); else deselect();
});

function select(list, organId, fly = true) {
  if (hovered && !list.includes(hovered)) { setMeshLook(hovered, 'none'); hovered = null; }
  selected.forEach(st => { if (!list.includes(st)) setMeshLook(st, 'none'); });
  selected = list; selOrgan = organId;
  refreshFocus(); list.forEach(st => setMeshLook(st, 'sel'));
  showInfo();
  const sid = storeId(list[0], organId); if (sid !== 'deri') Store.viewOrgan(sid);
  if (fly) flyTo(list);
  document.querySelectorAll('#partList button').forEach(b => b.classList.toggle('on', b.dataset.org ? b.dataset.org === organId : (list.length === 1 && b.dataset.st === list[0].id)));
}
function deselect() {
  selected.forEach(st => setMeshLook(st, 'none'));
  selected = []; selOrgan = null; refreshFocus();
  $('infoPanel').classList.remove('open');
  document.querySelectorAll('#partList button').forEach(b => b.classList.remove('on'));
}
const slug = s => 'za-' + s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 37);
const storeId = (st, organId) => organId || st.organ || slug(st.base);

let tween = null;
function tweenTo(pos, target, ms = 1000) { tween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, start: performance.now(), ms }; }
function flyTo(list) {
  const box = new THREE.Box3(); list.forEach(st => st.meshes.forEach(m => box.expandByObject(m)));
  if (box.isEmpty()) return;
  const sph = box.getBoundingSphere(new THREE.Sphere());
  const dir = camera.position.clone().sub(controls.target).normalize();
  if (dir.z < 0.2 && Math.abs(dir.x) < 0.2) dir.set(0.25, 0.1, 1).normalize();
  const dist = Math.min(Math.max(sph.radius * 4.2, 0.32), 3.6);
  tweenTo(sph.center.clone().add(dir.multiplyScalar(dist)), sph.center.clone());
}

const TOPIC_BY_SYS = [['Sinir', 'a-sinir'], ['Duyu', 'a-duyu'], ['Endokrin', 'a-endokrin'], ['Dolaşım', 'a-dolasim'], ['Solunum', 'a-solunum'], ['Sindirim', 'a-sindirim'], ['Boşaltım', 'a-bosaltim'], ['Üreme', 'a-ureme'], ['Lenf', 'a-lenf'], ['İskelet', 'a-iskelet'], ['Kas', 'a-kas'], ['Örtü', 'a-deri']];
function defOf(base) {
  const d = defs[base]; if (!d) return null;
  const m = d.match(/(https?:\/\/\S+)\s*$/);
  return { text: m ? d.slice(0, m.index).trim() : d, url: m ? m[1] : null };
}
function infoData() {
  const st = selected[0], organ = selOrgan || st.organ, o = ORG[organ];
  const sysTr = st.isSkin ? 'Örtü Sistemi' : st.female ? 'Üreme Sistemi (Kadın)' : SYSTEMS[st.sys].tr;
  const la = latinOf(st), d = !st.isSkin && !st.female && !selOrgan ? defOf(st.base) : null;
  const parentSt = st.parent ? structs.find(x => x.id === st.parent) : null;
  return {
    tag: o ? o.sistem : sysTr,
    title: o ? o.ad : `${la || st.base}${sideTxt(st)}`,
    lat: o ? (selOrgan ? `${o.lat} · ${selected.length} parça` : `${la || st.base}${sideTxt(st)}${la ? ' · ' + st.base : ''}`) : (la ? st.base : ''),
    gorev: o ? o.gorev : null, terimler: o ? o.terimler : [], bilgi: o ? o.bilgi : null, def: d,
    parent: parentSt ? `${latinOf(parentSt) || parentSt.base}${sideTxt(parentSt)}` : (st.parent || null),
    topic: o ? (TOPIC_BY_SYS.find(([k]) => o.sistem.includes(k)) || [])[1] : (st.isSkin ? 'a-deri' : SYSTEMS[st.sys] ? SYSTEMS[st.sys].topic : 'a-ureme'),
    organ
  };
}
function infoHTML(i, compact) {
  return `<span class="tag">${i.tag}</span><h2 ${compact ? 'style="margin:10px 0 2px"' : ''}>${i.title}</h2><div class="lat" style="font-style:italic;color:var(--muted)">${i.lat}</div>
    ${i.gorev ? `<h4>Görevi</h4><p>${i.gorev}</p>` : ''}
    ${i.terimler.length ? `<h4>Temel terimler</h4><div class="term-chips">${i.terimler.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
    ${i.bilgi ? `<div class="info-fact">💡 ${i.bilgi}</div>` : ''}
    ${i.parent ? `<div class="def-box"><b>Bağlı olduğu yapı</b>${i.parent}</div>` : ''}
    ${i.def ? `<div class="def-box"><b>Tanım (İngilizce · Wikipedia)</b>${i.def.text}${i.def.url ? ` <a href="${i.def.url}" target="_blank" rel="noopener">Devamı →</a>` : ''}</div>` : ''}`;
}
function showInfo() {
  const i = infoData(), st = selected[0], sid = storeId(st, selOrgan), fav = Store.isFavorite(sid);
  const groupBtn = !selOrgan && st.organ && structs.filter(s => s.organ === st.organ).length > 1;
  $('infoBody').innerHTML = infoHTML(i) + `
    <div class="info-actions">
      <button class="btn btn-primary wide" id="btnInspect">🔍 3D olarak incele</button>
      ${groupBtn ? `<button class="btn btn-ghost wide" id="btnGroup">🧩 Organın tamamını seç (${ORG[st.organ].ad})</button>` : ''}
      <button class="btn btn-ghost" id="btnFav">${fav ? '⭐ Favoride' : '☆ Favorile'}</button>
      <a class="btn btn-ghost" href="anatomi.html#${i.topic}">📖 Konuya git</a>
    </div>`;
  $('infoPanel').classList.add('open');
  $('btnFav').onclick = () => { const on = Store.toggleFavorite(sid); toast(on ? `⭐ ${i.title} favorilere eklendi` : `${i.title} favorilerden çıkarıldı`); showInfo(); buildPartList($('partSearch').value); };
  $('btnInspect').onclick = openInspector;
  if (groupBtn) $('btnGroup').onclick = () => selectOrgan(st.organ);
}
$('infoClose').addEventListener('click', deselect);
function selectOrgan(id) {
  const list = id === 'deri' ? [skinStruct] : [...structs.filter(s => s.organ === id && isStructShown(s)), ...femaleStructs.filter(s => s.organ === id && sex === 'kadin')];
  if (list.length) select(list, id);
}

const GROUPS = [['Organlar', 'organ'], ['Sinir sistemi', 'sinir'], ['Dolaşım', 'dolasim'], ['Lenf', 'lenf'], ['İskelet', 'iskelet'], ['Eklemler', 'eklem'], ['Kaslar', 'kas'], ['Örtü', 'deri']];
function buildPartList(filter = '') {
  const f = filter.trim().toLocaleLowerCase('tr');
  const avail = new Set(['deri']); structs.forEach(s => { if (s.organ && isStructShown(s)) avail.add(s.organ); });
  if (sex === 'kadin') femaleStructs.forEach(s => avail.add(s.organ));
  let html = '';
  const orgHits = id => { const o = ORG[id]; return !f || (o && (o.ad + ' ' + o.lat).toLocaleLowerCase('tr').includes(f)); };
  GROUPS.forEach(([title, layer]) => {
    const ids = [...avail].filter(id => ORGAN_LAYER(id) === layer && ORG[id] && orgHits(id));
    if (!ids.length) return;
    html += `<div class="grp">${title}</div>` + ids.map(id => `<button data-org="${id}" class="${selOrgan === id ? 'on' : ''}">${ORG[id].ad}${Store.isFavorite(id) ? '<span class="fav">★</span>' : ''}</button>`).join('');
  });
  if (f.length >= 2) {
    const hits = structs.filter(s => isStructShown(s) && (s.base.toLowerCase().includes(f) || latinOf(s).toLowerCase().includes(f))).slice(0, 60);
    html += `<div class="grp">Tüm yapılar (${hits.length}${hits.length === 60 ? '+' : ''})</div>` + (hits.map(s => `<button data-st="${s.id.replace(/"/g, '&quot;')}">${latinOf(s) || s.base}${sideTxt(s)} <small class="muted">${SYSTEMS[s.sys].tr.split(' ')[0]}</small></button>`).join('') || '<p class="muted" style="padding:8px;font-size:.85rem">Yüklü sistemlerde bulunamadı. Diğer katmanları açınca aramaya eklenir.</p>');
  } else if (structs.length) {
    html += `<p class="muted" style="padding:8px;font-size:.8rem">💡 Latince veya İngilizce adla ara (ör. "femur", "gyrus", "cava") — ${structs.filter(isStructShown).length} yapı içinde.</p>`;
  }
  $('partList').innerHTML = html;
}
$('partSearch').addEventListener('input', e => buildPartList(e.target.value));
$('partList').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.org) {
    const id = b.dataset.org, layer = ORGAN_LAYER(id);
    if (!layerState[layer]) { layerState[layer] = true; applyLayers(); }
    selectOrgan(id);
  } else if (b.dataset.st) {
    const st = structs.find(s => s.id === b.dataset.st); if (!st) return;
    if (!layerState[SYSTEMS[st.sys].layer]) { layerState[SYSTEMS[st.sys].layer] = true; applyLayers(); }
    select([st], null);
  }
});

$('btnRotate').onclick = () => { controls.autoRotate = !controls.autoRotate; $('btnRotate').classList.toggle('on', controls.autoRotate); };
$('btnFocus').onclick = () => { focusMode = !focusMode; $('btnFocus').classList.toggle('on', focusMode); refreshFocus(); selected.forEach(st => setMeshLook(st, 'sel')); };
$('btnReset').onclick = () => { deselect(); tweenTo(HOME.pos.clone(), HOME.target.clone()); };
$('btnFront').onclick = () => { const t = controls.target.clone(), d = camera.position.distanceTo(t); tweenTo(t.clone().add(V(0, 0, d)), t, 700); };
$('btnSide').onclick = () => { const t = controls.target.clone(), d = camera.position.distanceTo(t); tweenTo(t.clone().add(V(d, 0, 0)), t, 700); };
$('btnShot').onclick = () => { composer.render(); const a = document.createElement('a'); a.download = 'biocheck-3d.png'; a.href = renderer.domElement.toDataURL('image/png'); a.click(); };
$('btnFull').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else stage.requestFullscreen && stage.requestFullscreen(); };
window.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('organModal').classList.contains('open')) closeInspector(); else deselect(); } });

let insp = null;
function openInspector() {
  if (!selected.length) return;
  const host = $('modalStage'); $('organModal').classList.add('open');
  $('modalSide').innerHTML = infoHTML(infoData(), true) + '<p class="muted" style="margin-top:16px;font-size:.85rem">🖱️ Sürükleyerek döndür, tekerlekle yakınlaştır.</p>';
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
  host.prepend(r.domElement);
  const sc = new THREE.Scene(); sc.environment = scene.environment;
  const cam = new THREE.PerspectiveCamera(35, 1, 0.01, 100); cam.position.set(0, 0.4, 4.2);
  sc.add(new THREE.HemisphereLight(0xdff2ff, 0x0b1a2a, 1.1));
  const l1 = new THREE.DirectionalLight(0xffffff, 2.4); l1.position.set(2, 3, 3); sc.add(l1);
  const l2 = new THREE.DirectionalLight(0x3aa0ff, 1.8); l2.position.set(-3, 1, -2); sc.add(l2);
  const l3 = new THREE.DirectionalLight(0x22e0a0, 1.1); l3.position.set(3, -1, -2); sc.add(l3);
  const group = new THREE.Group();
  selected.forEach(st => st.meshes.forEach(m => {
    const base = m.__orig || m.material;
    const mt = base.isShaderMaterial ? skinMaterial() : base.clone();
    if (!mt.isShaderMaterial) { const o = base.userData.o; mt.transparent = o ? o.t : base.transparent; mt.opacity = o ? o.o : base.opacity; mt.depthWrite = true; if (mt.emissive && !arteryMats.includes(base) && !nerveMats.includes(base)) mt.emissive.setHex(0x000000); }
    const c = new THREE.Mesh(m.geometry, mt); m.updateWorldMatrix(true, false); m.matrixWorld.decompose(c.position, c.quaternion, c.scale); group.add(c);
  }));
  const box = new THREE.Box3().setFromObject(group), ctr = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  const holder = new THREE.Group(); group.position.sub(ctr); holder.add(group); holder.scale.setScalar(2.0 / Math.max(size.x, size.y, size.z, 1e-4)); sc.add(holder);
  const b1 = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.18, 96), ringMat(0x22d3ee)); b1.rotation.x = -Math.PI / 2; b1.position.y = -1.15; sc.add(b1);
  const b2 = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.36, 96, 1, 0, Math.PI), ringMat(0x10b981)); b2.rotation.x = -Math.PI / 2; b2.position.y = -1.15; sc.add(b2);
  const ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.autoRotate = true; ctl.autoRotateSpeed = 2.2; ctl.minDistance = 1.0; ctl.maxDistance = 9;
  const comp = new EffectComposer(r); comp.addPass(new RenderPass(sc, cam)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.4, 0.9)); comp.addPass(new OutputPass());
  const fit = () => { const w = host.clientWidth, h = host.clientHeight; r.setSize(w, h, false); comp.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  fit(); const ro = new ResizeObserver(fit); ro.observe(host);
  insp = { r, sc, ctl, ro, alive: true };
  const loop = () => { if (!insp || !insp.alive) return; ctl.update(); b1.rotation.z += 0.004; b2.rotation.z -= 0.006; comp.render(); requestAnimationFrame(loop); };
  loop();
  $('zIn').onclick = () => cam.position.multiplyScalar(0.8);
  $('zOut').onclick = () => cam.position.multiplyScalar(1.25);
  $('zSpin').onclick = () => { ctl.autoRotate = !ctl.autoRotate; };
}
function closeInspector() {
  $('organModal').classList.remove('open'); if (!insp) return;
  insp.alive = false; insp.ro.disconnect(); insp.ctl.dispose();
  insp.sc.traverse(o => { if (o.isMesh) o.material.dispose(); });
  insp.r.dispose(); insp.r.domElement.remove(); insp = null;
}
$('modalClose').onclick = closeInspector;
$('organModal').addEventListener('click', e => { if (e.target.id === 'organModal') closeInspector(); });

const clock = new THREE.Clock();
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function animate() {
  const t = clock.getElapsedTime();
  skinUniforms.uTime.value = t;
  const ph = (t * 1.2) % 1, beat = Math.exp(-Math.pow((ph - 0.1) * 14, 2)) + 0.55 * Math.exp(-Math.pow((ph - 0.3) * 14, 2));
  if (animated.heart) animated.heart.scale.setScalar(1 + beat * 0.045);
  arteryMats.forEach(m => { m.emissiveIntensity = 0.12 + beat * 0.55; });
  nerveMats.forEach(m => { m.emissiveIntensity = 0.25 + Math.sin(t * 3) * 0.15; });
  const br = Math.sin(t * Math.PI * 2 / 4);
  animated.lungs.forEach(l => l.scale.set(1 + br * 0.015, 1 + br * 0.025, 1 + br * 0.02));
  selected.forEach(st => { if (!st.isSkin) st.meshes.forEach(m => { if (m.__orig) m.material.emissiveIntensity = 0.16 + Math.sin(t * 4) * 0.1; }); });
  for (let i = 0; i < 25 && bvhQueue.length; i++) { const g = bvhQueue.shift(); if (!g.boundsTree) g.computeBoundsTree(); }
  ring1.rotation.z = t * 0.2; ring2.rotation.z = -t * 0.35; ring3.rotation.z = t * 0.5; dust.rotation.y = t * 0.02;
  if (tween) { const k = Math.min(1, (performance.now() - tween.start) / tween.ms), e = ease(k); camera.position.lerpVectors(tween.p0, tween.p1, e); controls.target.lerpVectors(tween.t0, tween.t1, e); if (k >= 1) tween = null; }
  controls.update(); composer.render();
  requestAnimationFrame(animate);
}

resize(); buildSkin(); buildFemale(); applyLayers(); buildPartList(); animate();
setTimeout(() => { $('hint').style.opacity = 0; }, 9000);
Store.init();
ensureSystem('visceral').then(() => {
  const l = $('loading'); if (l) { l.style.opacity = 0; setTimeout(() => l.remove(), 800); }
  const q = new URLSearchParams(location.search).get('organ');
  if (q && ORG[q]) {
    if (['uterus', 'over', 'tuba'].includes(q)) document.querySelector('#sexSwitch [data-sex=kadin]').click();
    const layer = ORGAN_LAYER(q);
    if (!layerState[layer]) { layerState[layer] = true; applyLayers(); }
    const sys = (LAYER_SYS[layer] || [])[0];
    (sys ? ensureSystem(sys) : Promise.resolve()).then(() => setTimeout(() => selectOrgan(q), 300));
  }
}).catch(() => { const l = $('loading'); if (l) l.innerHTML = '<div class="v-error">⚠️ 3D model yüklenemedi. Sayfayı yenilemeyi dene.</div>'; });
