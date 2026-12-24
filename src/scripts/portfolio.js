/**
 * Portafolio 3D — PRUEBA «cinta curva».
 *  - Los proyectos forman una cinta continua e infinita que se desliza en horizontal sobre una superficie curva fija
 *    (profundidad seno·gaussiana, peralte y bisagra comunes a todos los paneles): el scroll sólo cambia la posición x.
 *  - Rueda / trackpad / arrastre con inercia y sin imán; clic en un vecino lo centra; flechas, Inicio y Enter.
 *  - Nombre y flecha pintados dentro de la textura de cada panel (se deforman con él); botones nativos encima para
 *    teclado y lectores de pantalla, colocados con la misma geometría deformada.
 *  - Suelo: cuadrícula gris que se funde con el fondo, con polvo de partículas flotando. Vista «Todos» y página de proyecto sin cambios.
 *  - En pantallas estrechas el panel conserva la proporción de la portada (no se recorta la información).
 *  - El panel del centro se ve con sus colores: la sombra de profundidad sólo oscurece los que se alejan hacia la derecha.
 */
import { AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, GridHelper, Mesh, Points, PerspectiveCamera, PlaneGeometry, SRGBColorSpace, Scene, ShaderMaterial, TextureLoader, Vector2, Vector3, VideoTexture, WebGLRenderer } from 'three';
import gsap from 'gsap';
import { projectsFor } from '../data/projects.js';
// idioma de la página: textos de los proyectos y direcciones (/portafolio/… o /en/portfolio/…)
const EN = document.documentElement.lang === 'en';
const projects = projectsFor(EN ? 'en' : 'es');
const getProject = (slug) => projects.find((p) => p.slug === slug);
const BASE = EN ? '/en/portfolio' : '/portafolio';
import { makeArt, projectImageKinds } from './projectArt.js';
import { track } from './track.js';
import { isSoftwareGL } from './gpu.js';
import { onResize } from './onResize.js';

const N = projects.length;
const IMG_ASPECT = 1.6;                 // portadas y vídeos: 1280 × 800
const FOV = 53.4, CAM_Z = 41.18;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mod = (v, n) => ((v % n) + n) % n;
// diferencia con signo más corta entre dos posiciones de la cinta circular (-N/2 … N/2): el último proyecto queda junto al primero
const wrapD = (v) => { const d = mod(v, N); return d > N / 2 ? d - N : d; };
const $ = (s, r) => r.querySelector(s);
const $$ = (s, r) => Array.from(r.querySelectorAll(s));

// superficie curva común (la misma fórmula en el shader y aquí, para colocar los botones sobre los paneles)
const SURF_GLSL = `
  uniform float uHalfW, uD;
  const float PI = 3.141592653589793;
  float bankOf(float x){ float q = (x / uHalfW) * 1.15 - 0.2; float g = exp(-q * q);
    float der = (PI * cos(PI * q) - 2.0 * q * sin(PI * q)) * g; return -0.16 * der / PI; }
  vec3 surf(vec3 w){
    float q = (w.x / uHalfW) * 1.15 - 0.2; float g = exp(-q * q);
    float shape = sin(PI * q) * g;
    float b = bankOf(w.x);
    float y = w.y * cos(b) - w.z * sin(b);
    float z = w.y * sin(b) + w.z * cos(b);
    z += -uD * shape;
    float s = clamp(w.x / uHalfW, -1.0, 1.0);
    z += -0.12 * uHalfW * s * (1.5 - 0.5 * s * s);
    return vec3(w.x, y, z);
  }`;
function surfJS(x, y, halfW, D, out) {
  const q = (x / halfW) * 1.15 - 0.2, g = Math.exp(-q * q);
  const shape = Math.sin(Math.PI * q) * g;
  const der = (Math.PI * Math.cos(Math.PI * q) - 2 * q * Math.sin(Math.PI * q)) * g;
  const b = (-0.16 * der) / Math.PI;
  let z = y * Math.sin(b);
  const yy = y * Math.cos(b);
  z += -D * shape;
  const s = clamp(x / halfW, -1, 1);
  z += -0.12 * halfW * s * (1.5 - 0.5 * s * s);
  return out.set(x, yy, z);
}

export async function initPortfolio(root) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = $('[data-pf-canvas]', root);
  const labelsEl = $('[data-pf-labels]', root);
  const modal = $('[data-pf-modal]', root);
  const loaderEl = $('[data-pf-loader]', root);
  canvas.style.pointerEvents = 'none';          // los toques los recibe el contenedor (arrastre) y los botones de cada panel
  root.classList.add('pf-ribbon');

  /* ===================== Renderer y cámara ===================== */
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const SOFT = isSoftwareGL(renderer.getContext());                // sin aceleración gráfica: menos resolución y sin vídeos de portada
  const PR = SOFT ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(PR);
  renderer.setClearColor(0x000000, 0);          // transparente: se ven los degradados del fondo de la página
  const scene = new Scene();
  // el suelo va en otro lienzo, detrás de la barra inferior (los proyectos quedan delante de todo)
  const bgCanvas = document.createElement('canvas');
  bgCanvas.className = 'pointer-events-none absolute inset-0 z-0 h-full w-full';
  bgCanvas.setAttribute('aria-hidden', 'true');
  canvas.before(bgCanvas);
  const bgRenderer = new WebGLRenderer({ canvas: bgCanvas, antialias: true, alpha: true });
  bgRenderer.setPixelRatio(PR);
  bgRenderer.setClearColor(0x000000, 0);
  const bgScene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 2000);
  camera.position.set(0, 0, CAM_Z);
  camera.lookAt(0, 0, 0);

  /* ===================== Fuentes (para pintar los nombres) ===================== */
  try {
    await Promise.all([document.fonts.load('500 40px "Google Sans Flex"'), document.fonts.ready]);
  } catch (e) { /* se usa la fuente de reserva */ }

  /* ===================== Medidas (dependen de la pantalla) ===================== */
  const G = { halfH: 1, halfW: 1, wpp: 0.01, cardW: 1, cardH: 1, gap: 0.1, step: 1, total: 1, D: 1 };
  let width = 1, height = 1;

  /* ===================== Paneles (proyectos) ===================== */
  const cardVert = `${SURF_GLSL}
    varying vec2 vUv; varying vec2 vFlat; varying float vZ;
    void main(){
      vUv = uv;
      vec4 w = modelMatrix * vec4(position, 1.0);
      vFlat = w.xy;
      vec3 p = surf(w.xyz);
      vZ = p.z;
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    }`;
  const cardFrag = `${SURF_GLSL}
    uniform sampler2D uMap, uLabel; uniform float uOpacity, uRadius, uDim, uShade; uniform vec2 uSize, uCover;
    varying vec2 vUv; varying vec2 vFlat; varying float vZ;
    float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q,0.0)) + min(max(q.x,q.y),0.0) - r; }
    void main(){
      vec2 p = (vUv - 0.5) * uSize;
      float d = sdBox(p, uSize * 0.5, uRadius);
      float aa = fwidth(d);
      float mask = 1.0 - smoothstep(-aa, aa, d);
      vec3 c = texture2D(uMap, (vUv - 0.5) * uCover + 0.5).rgb;
      c = mix(c, c * 0.35, smoothstep(0.34, 0.0, vUv.y) * 0.5);           // degradado inferior para leer el nombre
      vec4 lab = texture2D(uLabel, vUv);
      c = mix(c, lab.rgb, lab.a);                                          // nombre y flecha, pintados en la propia cara
      // pendiente analítica de la superficie (sin facetas de la malla)
      float x = vFlat.x;
      float q = (x / uHalfW) * 1.15 - 0.2; float g = exp(-q * q);
      float der = (PI * cos(PI * q) - 2.0 * q * sin(PI * q)) * g;
      float s = x / uHalfW;
      float dHinge = abs(s) < 1.0 ? -0.12 * (1.5 - 1.5 * s * s) : 0.0;
      float dzdx = -uD * der * (1.15 / uHalfW) + dHinge;
      float b = bankOf(x);
      vec3 n = normalize(vec3(-dzdx, -tan(b), 1.0));
      vec3 L = normalize(vec3(-0.4, 0.5, 1.0));
      float diff = max(dot(n, L), 0.0);
      c *= 0.88 + 0.12 * diff;
      vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
      c += pow(max(dot(n, H), 0.0), 48.0) * 0.35;
      // profundidad: lo que se aleja se oscurece hacia carbón, salvo en el panel del centro (uShade 0), que se ve con sus colores:
      // en pantallas estrechas el fondo de la curva cae dentro de él y dejaba una sombra negra sobre su mitad derecha
      float depth = clamp(-vZ / (uD * 1.5), 0.0, 1.0);
      c = mix(c, vec3(0.059), depth * 0.8 * uShade);
      c *= 1.0 - uDim * 0.65;
      gl_FragColor = vec4(c, mask * uOpacity);
    }`;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  let geo = new PlaneGeometry(1, 1, 64, 40);

  // nombre (abajo a la izquierda) y flecha (esquina inferior derecha) en un lienzo transparente del tamaño del panel
  function paintLabel(c, p) {
    const pxW = G.cardW / G.wpp, k = Math.min(2, 1600 / pxW);         // k: píxeles del lienzo por píxel de pantalla
    c.width = Math.round(pxW * k); c.height = Math.round((G.cardH / G.wpp) * k);
    const g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);
    const m = 24 * k;
    g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 10 * k;
    g.font = `500 ${Math.round(17 * k)}px "Google Sans Flex", system-ui, sans-serif`;
    g.fillText(p.name, m, c.height - m);
    g.shadowBlur = 0;
    const r = 15 * k, cx = c.width - m - r, cy = c.height - m - r * 0.35;
    g.fillStyle = '#000'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 1.8 * k; g.lineCap = 'round'; g.lineJoin = 'round';
    const a = r * 0.36;
    g.beginPath(); g.moveTo(cx - a, cy + a); g.lineTo(cx + a, cy - a); g.moveTo(cx - a * 0.55, cy - a); g.lineTo(cx + a, cy - a); g.lineTo(cx + a, cy + a * 0.55); g.stroke();
  }

  const cards = projects.map((p, i) => {
    // imagen dibujada por código: sólo si el proyecto no tiene portada o si ésta no llega a cargar
    const drawn = () => new CanvasTexture(makeArt(p, 'cover', 1280, 800));
    const flat = () => {                                             // provisional mientras carga la portada: un color liso del proyecto
      const c = document.createElement('canvas'); c.width = c.height = 4;
      const g = c.getContext('2d'); g.fillStyle = (p.palette && p.palette.bg) || '#10131c'; g.fillRect(0, 0, 4, 4);
      return new CanvasTexture(c);
    };
    let videoOn = false;
    const tex = p.cover ? flat() : drawn();
    tex.anisotropy = maxAniso;
    if (p.cover) {
      new TextureLoader().load(p.cover, (img) => {
        img.anisotropy = maxAniso;
        if (!p.coverVideo && !p.url) img.colorSpace = SRGBColorSpace || img.colorSpace;
        if (!videoOn) mat.uniforms.uMap.value = img;
      }, undefined, () => { const t = drawn(); t.anisotropy = maxAniso; mat.uniforms.uMap.value = t; });
    }
    // portada en vídeo: arranca con la imagen fija y pasa al vídeo en cuanto puede reproducirse
    let coverVideo = null;
    if (p.coverVideo && !SOFT) {
      const video = coverVideo = document.createElement('video');
      video.muted = true; video.loop = true; video.playsInline = true; video.preload = i === 0 ? 'auto' : 'none';
      video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
      video.addEventListener('playing', () => {
        const vt = new VideoTexture(video);
        vt.anisotropy = maxAniso;
        videoOn = true; mat.uniforms.uMap.value = vt;
      }, { once: true });
      video.src = p.coverVideo;
    }
    const labelCanvas = document.createElement('canvas');
    const labelTex = new CanvasTexture(labelCanvas);
    labelTex.anisotropy = maxAniso;
    const mat = new ShaderMaterial({
      transparent: true, vertexShader: cardVert, fragmentShader: cardFrag,
      uniforms: { uMap: { value: tex }, uLabel: { value: labelTex }, uOpacity: { value: 0 }, uDim: { value: 0 }, uShade: { value: 1 }, uRadius: { value: 0.3 }, uSize: { value: new Vector2(1, 1) }, uCover: { value: new Vector2(1, 1) }, uHalfW: { value: 1 }, uD: { value: 1 } },
    });
    const mesh = new Mesh(geo, mat);
    mesh.frustumCulled = false;
    scene.add(mesh);
    // botón nativo encima del panel: foco, teclado y lectores de pantalla (el nombre visible va pintado en la textura)
    const hit = document.createElement('button');
    hit.type = 'button'; hit.id = `portafolio-ver-${p.slug}`; hit.className = 'gtm-boton pf-hit'; hit.dataset.i = i; hit.tabIndex = -1;
    hit.setAttribute('aria-label', `${p.name} — ${p.category}`);
    labelsEl.append(hit);
    return { mesh, mat, p, video: coverVideo, labelCanvas, labelTex, hit, x: 0 };
  });

  /* ===================== Suelo: cuadrícula que se funde con el fondo ===================== */
  const grid = new GridHelper(640, 80);
  grid.material.dispose();
  grid.material = new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uFade: { value: 1 } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uFade; varying vec3 vW;
      void main(){ float d = length(vW.xz - vec2(0.0, ${CAM_Z.toFixed(2)}));
        float a = smoothstep(300.0, 40.0, d) * smoothstep(320.0, 120.0, abs(vW.x)) * 0.5;
        gl_FragColor = vec4(vec3(0.27), a * uFade); }`,
  });
  bgScene.add(grid);

  /* ===================== Partículas: polvo que sube despacio y acompaña a la cinta con paralaje ===================== */
  const DUST = SOFT ? 320 : 950;
  const dpos = new Float32Array(DUST * 3), dseed = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) {
    dpos[i * 3] = (Math.random() - 0.5) * 160;              // x: −80 … 80 (se repite al desplazarse)
    dpos[i * 3 + 1] = 0;                                     // y: lo calcula el shader (sube y vuelve a empezar abajo)
    dpos[i * 3 + 2] = 28 - Math.random() * 110;              // z: delante y detrás de la cinta
    dseed[i] = Math.random();
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(dpos, 3));
  dustGeo.setAttribute('aSeed', new BufferAttribute(dseed, 1));
  const dustMat = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPR: { value: PR }, uOffset: { value: 0 }, uFade: { value: 1 } },
    vertexShader: `uniform float uTime, uPR, uOffset; attribute float aSeed; varying float vA; varying float vS;
      void main(){
        vec3 p = position;
        p.y = mod(uTime * (0.5 + aSeed * 1.1) + aSeed * 52.0, 52.0) - 26.0;
        p.x += sin(uTime * 0.25 + aSeed * 20.0) * 2.0 - uOffset * (0.25 + aSeed * 0.25);
        p.x = mod(p.x + 80.0, 160.0) - 80.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uPR * (2.6 + aSeed * 4.0) * (42.0 / max(-mv.z, 1.0)), 1.2, 10.0 * uPR);
        float edge = smoothstep(26.0, 20.0, abs(p.y));                                     // aparece y desaparece en los extremos
        vA = edge * smoothstep(150.0, 30.0, -mv.z) * smoothstep(5.0, 15.0, -mv.z) * (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.2 + aSeed * 30.0)));
        vS = aSeed;
      }`,
    fragmentShader: `uniform float uFade; varying float vA; varying float vS;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d);
        vec3 c = mix(vec3(0.5, 0.7, 1.0), vec3(0.75, 0.95, 0.55), step(0.82, vS)); gl_FragColor = vec4(c, a * vA * uFade); }`,
  });
  const dust = new Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  bgScene.add(dust);

  /* ===================== Estado ===================== */
  // pos/target: en «proyectos» (1 = un panel más a la derecha); sin imán: queda donde lo deja el gesto
  const S = { pos: 0, target: 0, intro: reduce ? 1 : 0, mode: 1, dim: 0, open: null, started: false, sel: 0 };

  function resize() {
    width = root.clientWidth; height = root.clientHeight;
    renderer.setSize(width, height, false);
    bgRenderer.setSize(width, height, false);
    const aspect = width / height;
    camera.aspect = aspect; camera.updateProjectionMatrix();
    G.halfH = Math.tan((FOV * Math.PI) / 360) * CAM_Z;
    G.halfW = G.halfH * aspect;
    G.wpp = (2 * G.halfH) / height;                                   // unidades de mundo por píxel de pantalla
    G.cardH = 0.52 * 2 * G.halfH;
    G.cardW = Math.min(G.cardH * IMG_ASPECT, 2 * G.halfW * 0.88);      // en pantallas estrechas, como mucho el 88 % del ancho
    G.cardH = Math.min(G.cardH, G.cardW / IMG_ASPECT);                 // … y conserva la proporción de la portada: no se recorta
    G.gap = 20 * G.wpp;
    G.step = G.cardW + G.gap;
    G.total = N * G.step;
    G.D = G.halfW * 0.2;
    grid.position.y = -G.cardH / 2 - G.halfH * 0.28;
    geo.dispose();
    geo = new PlaneGeometry(G.cardW, G.cardH, 64, 40);
    const ca = G.cardW / G.cardH;
    cards.forEach((c) => {
      c.mesh.geometry = geo;
      const u = c.mat.uniforms;
      u.uSize.value.set(G.cardW, G.cardH);
      u.uRadius.value = 20 * G.wpp;
      u.uHalfW.value = G.halfW; u.uD.value = G.D;
      // recorte tipo «cover» conservando la proporción de la imagen
      if (ca < IMG_ASPECT) u.uCover.value.set(ca / IMG_ASPECT, 1); else u.uCover.value.set(1, IMG_ASPECT / ca);
      paintLabel(c.labelCanvas, c.p); c.labelTex.needsUpdate = true;
    });
  }
  onResize(root, resize);
  resize();

  /* ===================== Entrada: rueda, arrastre, teclado ===================== */
  const canNav = () => !S.open && S.mode > 0.5;
  const toCards = (px) => (px * G.wpp) / G.step;                       // píxeles de pantalla → proyectos
  window.addEventListener('wheel', (e) => {
    if (!canNav() || e.ctrlKey) return;                                 // Ctrl/pellizco: zoom del navegador, intacto
    let d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (e.deltaMode === 1) d *= 16; else if (e.deltaMode === 2) d *= height;
    S.target += toCards(d * 0.8);
  }, { passive: true });

  // arrastre: la captura del puntero espera a que se mueva más de 6 px, así un clic normal sigue siendo un clic
  const P = { id: null, x0: 0, y0: 0, x: 0, y: 0, drag: false, last: 0, lastT: 0, justDragged: false };
  const ignoreDown = (t) => t.closest('[data-pf-ui] a, [data-pf-ui] button, [data-pf-full] a, [data-pf-modal]');
  root.addEventListener('pointerdown', (e) => {
    if (!canNav() || e.button > 0 || ignoreDown(e.target)) return;
    P.id = e.pointerId; P.x0 = P.x = e.clientX; P.y0 = P.y = e.clientY; P.drag = false; P.justDragged = false;
  });
  root.addEventListener('pointermove', (e) => {
    if (P.id !== e.pointerId) return;
    if (!P.drag) {
      if (Math.hypot(e.clientX - P.x0, e.clientY - P.y0) <= 6) return;
      P.drag = true; root.classList.add('pf-grabbing');
      try { root.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
    }
    const dx = e.clientX - P.x, dy = e.clientY - P.y;
    P.x = e.clientX; P.y = e.clientY;
    const d = Math.abs(dx) >= Math.abs(dy) ? dx : dy;                  // gesto horizontal o vertical, el que domine
    S.target -= toCards(d);
    P.last = d; P.lastT = performance.now();
  });
  const endDrag = (e) => {
    if (P.id !== e.pointerId) return;
    if (P.drag) {
      if (performance.now() - P.lastT < 100) S.target -= toCards(P.last * 6);   // lanzamiento
      P.justDragged = true;
      root.classList.remove('pf-grabbing');
    }
    P.id = null; P.drag = false;
  };
  root.addEventListener('pointerup', endDrag);
  root.addEventListener('pointercancel', endDrag);
  // el clic sintético que llega al soltar un arrastre se ignora; los de teclado (detail 0) nunca
  root.addEventListener('click', (e) => {
    if (P.justDragged && e.detail !== 0) { e.stopPropagation(); e.preventDefault(); }
    P.justDragged = false;
  }, true);

  const center = (i) => { S.target = Math.round(S.pos + wrapD(i - S.pos)); };
  const focusSel = () => { if (labelsEl.contains(document.activeElement)) cards[S.sel].hit.focus({ preventScroll: true }); };
  labelsEl.addEventListener('click', (e) => {
    const b = e.target.closest('.pf-hit'); if (!b) return;
    const i = Number(b.dataset.i);
    if (Math.abs(wrapD(i - S.pos)) < 0.5) openProject(projects[i].slug); else center(i);
  });

  window.addEventListener('keydown', (e) => {
    if (S.open) {
      if (e.key === 'Escape') closeProject();
      else if (e.key === 'ArrowRight') stepProject(1);
      else if (e.key === 'ArrowLeft') stepProject(-1);
      return;
    }
    if (e.key === 'Escape' && window.parent !== window) { try { window.parent.postMessage({ type: 'preview-close' }, location.origin); } catch (err) { /* sin marco */ } return; }
    if (S.mode < 0.5) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); S.target = Math.round(S.target) + 1; }
    else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); S.target = Math.round(S.target) - 1; }
    else if (k === 'Home') { e.preventDefault(); center(0); }
    else if (k === 'Enter' && !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)) openProject(projects[mod(Math.round(S.pos), N)].slug);
    else return;
    if (k !== 'Enter') { S.sel = mod(Math.round(S.target), N); updateTabs(); requestAnimationFrame(focusSel); }
  });
  function updateTabs() { cards.forEach((c, i) => { c.hit.tabIndex = i === S.sel ? 0 : -1; }); }
  updateTabs();

  /* ===================== Bucle de render ===================== */
  const v3 = new Vector3();
  let last = performance.now(), running = true, wasRunning = true;

  // caja en pantalla del panel deformado (muestras de sus cuatro bordes): ahí va su botón
  function placeHit(c, vis) {
    const el = c.hit;
    if (vis < 0.05) { el.style.visibility = 'hidden'; return; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const w2 = G.cardW / 2, h2 = G.cardH / 2;
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      for (const [fx, fy] of [[c.x - w2 + t * G.cardW, -h2], [c.x - w2 + t * G.cardW, h2], [c.x - w2, -h2 + t * G.cardH], [c.x + w2, -h2 + t * G.cardH]]) {
        surfJS(fx, fy, G.halfW, G.D, v3).project(camera);
        const sx = (v3.x * 0.5 + 0.5) * width, sy = (-v3.y * 0.5 + 0.5) * height;
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
    }
    if (x1 < 0 || x0 > width) { el.style.visibility = 'hidden'; return; }
    el.style.visibility = 'visible';
    el.style.transform = `translate(${x0.toFixed(1)}px, ${y0.toFixed(1)}px)`;
    el.style.width = `${(x1 - x0).toFixed(1)}px`; el.style.height = `${(y1 - y0).toFixed(1)}px`;
    el.style.zIndex = String(100 - Math.round(Math.abs(c.x) / G.step * 10));
    el.style.pointerEvents = vis > 0.5 ? 'auto' : 'none';
  }

  function frame(now) {
    requestAnimationFrame(frame);
    running = !document.hidden && inView;
    if (!running) { wasRunning = false; return; }
    if (!wasRunning) { last = now; wasRunning = true; }                // al volver no hay salto: el tiempo parado no cuenta
    const dt = Math.min((now - last) / 1000, 0.05); last = now;

    if (reduce) S.pos = S.target;
    else S.pos += (S.target - S.pos) * (1 - Math.exp(-7 * dt));
    const sel = mod(Math.round(S.pos), N);
    if (sel !== S.sel) { const hadFocus = labelsEl.contains(document.activeElement); S.sel = sel; updateTabs(); if (hadFocus) focusSel(); }

    const cur = S.pos * G.step;
    cards.forEach((c, i) => {
      // posición plana en la cinta infinita, en [-total/2, total/2)
      c.x = mod(i * G.step - cur + G.total / 2, G.total) - G.total / 2;
      const m = c.mesh;
      m.position.set(c.x, 0, 0);
      const onScreen = Math.abs(c.x) < G.halfW + G.cardW * 0.6;
      // aparición escalonada desde el centro (sólo opacidad: sin saltos ni movimientos verticales)
      const t = reduce ? 1 : clamp(S.intro * 2.2 - Math.abs(c.x / G.step) * 0.22, 0, 1);
      const e = 1 - Math.pow(1 - t, 3);
      const op = e * S.mode;
      m.visible = onScreen && op > 0.001;
      c.mat.uniforms.uOpacity.value = op;
      c.mat.uniforms.uDim.value = S.dim;
      // sombra de profundidad: nada en el centro, entera a un panel de distancia hacia la derecha (suave al deslizar)
      const sh = clamp(c.x / G.step, 0, 1);
      c.mat.uniforms.uShade.value = sh * sh * (3 - 2 * sh);
      if (c.video) {
        const play = onScreen && op > 0.01 && !S.open;
        if (play && c.video.paused && !c.asked) { c.asked = true; c.video.play().catch(() => { c.asked = false; }); }
        else if (!play) { c.asked = false; if (!c.video.paused) c.video.pause(); }
      }
      placeHit(c, m.visible && !S.open ? op * (1 - S.dim) : 0);
    });

    grid.material.uniforms.uFade.value = dustMat.uniforms.uFade.value = 1 - S.dim * 0.45;
    if (!reduce) dustMat.uniforms.uTime.value += dt;                   // con movimiento reducido el polvo queda quieto
    dustMat.uniforms.uOffset.value = cur;
    bgRenderer.render(bgScene, camera);
    renderer.render(scene, camera);
  }
  let inView = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { inView = en.isIntersecting; }).observe(root);
  requestAnimationFrame(frame);

  /* ===================== Vista «Destacados / Todos» ===================== */
  const fullEl = $('[data-pf-full]', root);
  const modeBtns = $$('[data-pf-mode]', root);
  function setMode(mode) {
    const toFull = mode === 'full';
    modeBtns.forEach((b) => b.classList.toggle('is-on', b.dataset.pfMode === mode));
    gsap.to(S, { mode: toFull ? 0 : 1, duration: 0.7, ease: 'power2.inOut' });
    if (toFull) { fullEl.hidden = false; gsap.fromTo($$('[data-pf-full-item]', fullEl), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out', delay: 0.25 }); }
    else gsap.to($$('[data-pf-full-item]', fullEl), { autoAlpha: 0, y: -8, duration: 0.3, stagger: 0.015, onComplete: () => { fullEl.hidden = true; } });
  }
  modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.pfMode)));
  // flechas de la barra: avisan de que hay más proyectos y permiten pasar de uno en uno
  $$('[data-pf-step]', root).forEach((b) => b.addEventListener('click', () => {
    if (S.mode < 0.5) setMode('featured');
    S.target = Math.round(S.target) + Number(b.dataset.pfStep); S.lastInput = performance.now();
  }));

  // el nombre es un enlace real (por si falla el script); aquí se intercepta para abrir la ficha sin recargar la página
  $$('[data-pf-full-item] a[data-slug]', fullEl).forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); openProject(a.dataset.slug); }));

  /* ===================== Página de proyecto (panel blanco) ===================== */
  const panel = $('[data-pf-panel]', modal);
  const scroller = $('[data-pf-scroll]', modal);
  const imagesEl = $('[data-pf-images]', modal);
  const ring = $('[data-pf-ring]', modal);
  const RING_LEN = 2 * Math.PI * 9;
  const imgCache = new Map();
  const baseTitle = document.title;

  function fillProject(p) {
    $('[data-pf-title]', modal).textContent = p.name;
    $('[data-pf-desc]', modal).textContent = p.desc;
    $('[data-pf-count]', modal).textContent = `${String(projects.indexOf(p) + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    $('[data-pf-chips]', modal).innerHTML =
      `<span class="pf-dot" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>` +
      `<span class="pf-chip">${p.category}</span><span class="pf-chip">${p.year}</span>` +
      (p.result ? `<span class="pf-chip pf-chip--result"><b>${p.result.value}</b> ${p.result.label}</span>` : '') +
      (p.url ? `<a id="proyecto-ver-sitio" class="gtm-boton pf-chip pf-chip--link" href="${p.url}" target="_blank" rel="noopener noreferrer">${EN ? 'Visit site' : 'Ver sitio'} ↗</a>` : '');
    $('[data-pf-services]', modal).innerHTML = p.services.map((s) => `<li>${s}</li>`).join('');
    const prev = projects[(projects.indexOf(p) - 1 + N) % N], next = projects[(projects.indexOf(p) + 1) % N];
    $('[data-pf-prev-name]', modal).textContent = prev.name; $('[data-pf-next-name]', modal).textContent = next.name;
    // switch Desktop / Responsive: sólo si el proyecto tiene capturas de celular (se conserva la vista elegida al pasar de proyecto)
    const hasMobile = !!(p.mobile && p.mobile.length);
    viewEl.hidden = !hasMobile;
    renderImages(p, hasMobile ? view : 'desktop');
  }

  // vista de la ficha: 'desktop' (capturas de escritorio) o 'mobile' (capturas de celular en marcos de teléfono)
  let view = 'desktop';
  const viewEl = $('[data-pf-view]', modal);
  const viewBtns = $$('[data-pf-view-btn]', modal);
  function renderImages(p, v) {
    viewBtns.forEach((b) => { const on = b.dataset.pfViewBtn === v; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    imagesEl.classList.toggle('is-mobile', v === 'mobile');
    imagesEl.innerHTML = '';
    if (v === 'mobile') {
      p.mobile.forEach((src, k) => {
        const im = new Image(); im.loading = k < 2 ? 'eager' : 'lazy'; im.decoding = 'async'; im.src = src; im.width = 600; im.height = 1300;
        im.alt = EN ? `${p.name} on mobile` : `${p.name} en celular`;
        const fig = document.createElement('figure'); fig.className = 'pf-fig pf-fig--phone'; im.className = 'pf-img'; fig.append(im); imagesEl.append(fig);
      });
      observeImages(); return;
    }
    if (!imgCache.has(p.slug)) imgCache.set(p.slug, projectImageKinds(p).map((k) => makeArt(p, k, 1400, 880)));
    // cada entrada es una imagen o, si acaba en .mp4/.webm, una grabación de la web que se reproduce sola (sin sonido y en bucle)
    const media = (src) => {
      if (!/\.(mp4|webm)$/i.test(src)) { const im = new Image(); im.loading = 'lazy'; im.decoding = 'async'; im.src = src; im.alt = p.name; return im; }
      const v = document.createElement('video');
      v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      if (p.cover) v.poster = p.cover;
      v.setAttribute('aria-label', EN ? `Screen recording of the ${p.name} website` : `Grabación de la web de ${p.name}`);
      return v;
    };
    const imgs = (p.images && p.images.length) ? p.images.map(media) : imgCache.get(p.slug);
    imgs.forEach((el) => { const fig = document.createElement('figure'); fig.className = 'pf-fig'; el.className = 'pf-img'; fig.append(el); imagesEl.append(fig); });
    observeImages();
  }

  function observeImages() {
    scroller.scrollTop = 0; ring.style.strokeDashoffset = RING_LEN;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { root: scroller, threshold: 0.15 });
      $$('.pf-fig', imagesEl).forEach((f) => io.observe(f));
      // los vídeos sólo corren mientras se ven (y se paran al cerrar el proyecto, porque dejan de estar a la vista)
      const vio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) en.target.play().catch(() => {}); else en.target.pause(); }), { root: scroller, threshold: 0.25 });
      $$('video', imagesEl).forEach((v) => vio.observe(v));
    } else { $$('.pf-fig', imagesEl).forEach((f) => f.classList.add('is-in')); $$('video', imagesEl).forEach((v) => { v.controls = true; }); }
  }

  viewBtns.forEach((b) => b.addEventListener('click', () => {
    const p = getProject(S.open); const v = b.dataset.pfViewBtn;
    if (!p || v === view) return;
    view = v;
    track('project_device_view', { project: p.slug, view: v });
    if (reduce) { renderImages(p, v); return; }
    gsap.to(imagesEl, { opacity: 0, y: 10, duration: 0.2, ease: 'power2.in', onComplete: () => { renderImages(p, v); gsap.fromTo(imagesEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }); } });
  }));

  scroller.addEventListener('scroll', () => {
    const max = scroller.scrollHeight - scroller.clientHeight;
    ring.style.strokeDashoffset = RING_LEN * (1 - (max > 0 ? scroller.scrollTop / max : 0));
  }, { passive: true });

  function openProject(slug, { push = true } = {}) {
    const p = getProject(slug); if (!p) return;
    const wasOpen = !!S.open;
    S.open = slug;
    document.body.classList.add('pf-open');
    S.target = Math.round(S.pos) + wrapD(projects.indexOf(p) - Math.round(S.pos)); S.lastInput = performance.now();
    document.title = p.seo?.title || `${p.name} · ${EN ? 'Portfolio' : 'Portafolio'} · GrowLab`;
    track('project_view', { project: slug });
    if (push && location.pathname !== `${BASE}/${slug}`) { try { history.pushState({ slug }, '', `${BASE}/${slug}`); } catch (e) { /* entorno sin historial (vista previa) */ } }
    if (wasOpen) {
      gsap.to(panel, { opacity: 0, y: 14, duration: 0.2, onComplete: () => { fillProject(p); gsap.to(panel, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }); } });
      return;
    }
    fillProject(p);
    modal.hidden = false;
    gsap.to(S, { dim: 1, duration: 0.8, ease: 'power2.inOut' });
    gsap.killTweensOf([panel, modal]);
    gsap.fromTo(modal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
    gsap.fromTo(panel, { y: reduce ? 0 : '7%', scale: reduce ? 1 : 0.965, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: reduce ? 0.01 : 0.85, ease: 'expo.out' });
    gsap.fromTo($$('[data-pf-reveal]', modal), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', delay: reduce ? 0 : 0.25 });
    $('[data-pf-close]', modal).focus({ preventScroll: true });
  }

  function closeProject({ push = true } = {}) {
    if (!S.open) return;
    S.open = null;
    document.body.classList.remove('pf-open');
    document.title = baseTitle;
    if (push && location.pathname !== BASE) { try { history.pushState({}, '', BASE); } catch (e) { /* idem */ } }
    gsap.to(S, { dim: 0, duration: 0.8, ease: 'power2.inOut' });
    gsap.to(panel, { y: reduce ? 0 : '6%', scale: reduce ? 1 : 0.97, autoAlpha: 0, duration: reduce ? 0.01 : 0.5, ease: 'power3.in' });
    gsap.to(modal, { autoAlpha: 0, duration: 0.45, delay: 0.1, onComplete: () => { modal.hidden = true; } });
  }

  function stepProject(dir) {
    const i = projects.findIndex((p) => p.slug === S.open);
    openProject(projects[(i + dir + N) % N].slug);
  }

  $('[data-pf-close]', modal).addEventListener('click', () => closeProject());
  $('[data-pf-prev]', modal).addEventListener('click', () => stepProject(-1));
  $('[data-pf-next]', modal).addEventListener('click', () => stepProject(1));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeProject(); });
  window.addEventListener('popstate', () => {
    const m = location.pathname.match(/^\/(?:portafolio|en\/portfolio)\/([^/]+)\/?$/);
    if (m && getProject(m[1])) openProject(m[1], { push: false }); else closeProject({ push: false });
  });

  /* ===================== Arranque (cuando termina la pantalla de carga) ===================== */
  function start() {
    if (S.started) return; S.started = true;
    gsap.to(loaderEl, { autoAlpha: 0, duration: 0.5, delay: 0.1 });
    gsap.to($$('[data-pf-ui]', root), { autoAlpha: 1, duration: 1, delay: 0.9 });
    if (reduce) { S.intro = 1; } else gsap.to(S, { intro: 1, duration: 2.4, ease: 'power2.out', delay: 0.15 });
    const initial = root.dataset.open;
    if (initial && getProject(initial)) setTimeout(() => openProject(initial, { push: false }), reduce ? 50 : 1400);
  }

  return { start };
}
