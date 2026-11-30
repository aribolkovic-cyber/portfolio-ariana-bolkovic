/* Portada en 3D real (three.js): una cara cromada, muchas volando y se forma el logo de Ariana Bolkovic. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const box = document.querySelector('.h3x');
if (box) init().catch(err => { console.warn('Portada 3D no disponible', err); });

async function init() {
  const canvas = box.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off = () => reduced || document.documentElement.classList.contains('motion-off');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, matchMedia('(pointer:coarse)').matches ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 400);

  // luces rosas para que el cromo refleje la paleta
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 6, 10); scene.add(key);
  const pinkA = new THREE.PointLight(0xff2aa0, 60, 60); pinkA.position.set(-9, 3, 6); scene.add(pinkA);
  const pinkB = new THREE.PointLight(0xff5cc0, 40, 60); pinkB.position.set(10, -4, 5); scene.add(pinkB);
  const sweep = new THREE.PointLight(0xffffff, 0, 30); scene.add(sweep);

  const loader = new THREE.TextureLoader();
  const [faceJ, logoJ, faceTex, logoTex] = await Promise.all([
    fetch('assets/face-shape.json').then(r => r.json()),
    fetch('assets/logo-shape.json').then(r => r.json()),
    loader.loadAsync('assets/face-chrome.webp'),
    loader.loadAsync('assets/logo-chrome.webp'),
  ]);

  function geometry(j, depth, bevel) {
    const v = p => new THREE.Vector2(p[0], j.h - p[1]);
    const shapes = j.s.map(sh => {
      const s = new THREE.Shape(sh.o.map(v));
      sh.h.forEach(h => s.holes.push(new THREE.Path(h.map(v))));
      return s;
    });
    const g = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.55, bevelSegments: 4, curveSegments: 2 });
    g.translate(-j.w / 2, -j.h / 2, -depth / 2);
    const k = 10 / j.w; g.scale(k, k, k);           // ancho del logo = 10 unidades
    return g;
  }
  function materials(tex, j) {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.repeat.set(1 / j.w, 1 / j.h);
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const cap = new THREE.MeshPhysicalMaterial({ map: tex, metalness: 0.55, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.1, transparent: true });
    const side = new THREE.MeshPhysicalMaterial({ color: 0xe6e6ec, metalness: 1, roughness: 0.16, clearcoat: 1, envMapIntensity: 1.4, transparent: true });
    return [cap, side];
  }
  const faceGeo = geometry(faceJ, 34, 6);     // grosor en px de la imagen original (luego escalado)
  const logoGeo = geometry(logoJ, 40, 6);
  const faceMats = materials(faceTex, faceJ);
  const logoMats = materials(logoTex, logoJ);

  // logo: 10 de ancho; la cara del logo está en (FX, FY) con ancho FW
  const LOGO_H = 10 * logoJ.h / logoJ.w;
  const FX = (0.558 - 0.5) * 10, FY = -(0.669 - 0.5) * LOGO_H, FW = 0.176 * 10;
  const faceScale = FW / 10;                    // la geometría de la cara mide 10 de ancho

  const logo = new THREE.Mesh(logoGeo, logoMats.map(m => m.clone()));
  scene.add(logo);
  // [x, y, z, giro, inclinación, retraso]
  const P = [[0, 0, 0, 1, 0, 0], [-6.2, 2.6, -9, 1.3, .3, .15], [6.6, 2.2, -7, -1.1, -.2, .25], [-4.2, -3.2, -4, .9, -.35, .35], [4.8, -3.4, -12, 1.5, .25, .2],
    [-9.5, -.4, -15, -1.2, .15, .4], [9.8, -.2, -13, 1, -.3, .3], [.5, 4.6, -18, -1.4, .4, .45], [2, -5, -8, 1.2, -.15, .5], [-2, .5, -22, 1.1, .2, .55],
    [-7.5, 4.8, -5, 1.1, .3, .1], [8, -5.4, -3, -1.3, -.25, .2], [-6, -6, -13, 1.4, .2, .3], [5.5, 5.6, -16, -1, -.4, .4]];
  const faces = P.map(() => { const m = new THREE.Mesh(faceGeo, faceMats.map(x => x.clone())); scene.add(m); return m; });

  const ease = x => { x = Math.max(0, Math.min(1, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const lerp = (a, b, t) => a + (b - a) * t;
  const setOpacity = (mesh, o) => { mesh.visible = o > 0.003; mesh.material.forEach(m => { m.opacity = o; }); };

  // el lienzo cubre toda la portada; el logo se encuadra en la caja .h3x
  const hero = box.closest('section') || box.parentElement;
  canvas.classList.add('h3x-canvas'); hero.prepend(canvas);
  let W = 0, H = 0, mobile = false;
  function resize() {
    const hr = hero.getBoundingClientRect(), br = box.getBoundingClientRect();
    W = Math.max(1, hr.width); H = Math.max(1, hr.height); mobile = br.width < 700;
    renderer.setSize(W, H, false); camera.aspect = W / H;
    // el logo ocupa ~84% del ancho de la caja (o lo que permita la altura)
    const fit = Math.max(10 / 0.84 / (br.width / br.height), LOGO_H / 0.62);
    const upp = fit / br.height;
    const ox = br.left + br.width / 2 - (hr.left + W / 2), oy = br.top + br.height / 2 - (hr.top + H / 2);
    camera.position.set(-ox * upp, oy * upp, H * upp / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))));
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(hero);

  let px = 0, py = 0, tx = 0, ty = 0;
  box.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = box.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; });
  box.addEventListener('pointerleave', () => { tx = ty = 0; });

  function frame(t) {
    px += (tx - px) * .06; py += (ty - py) * .06;
    const spread = mobile ? .55 : 1, sy = mobile ? 1.6 : 1;
    faces.forEach((m, i) => {
      const p = P[i]; let x, y, z, sc, vis;
      if (i === 0) { const a = ease(t / 1.9); x = lerp(0, p[0], a); y = lerp(0, p[1], a); z = lerp(camera.position.z - 9, 0, a); sc = lerp(mobile ? .9 : .75, .42, a); vis = 1; }
      else { const a = ease((t - .7 - p[5]) / .9); x = p[0] * spread + Math.sin(t * .9 + i) * .3; y = p[1] * sy + Math.cos(t * .8 + i * 2) * .25; z = lerp(-60, p[2], a) + t * .6; sc = .38; vis = a; }
      const conv = ease((t - 3.2 - p[5] * .6) / 1.2);
      x = lerp(x, FX, conv); y = lerp(y, FY, conv); z = lerp(z, 0.2, conv); sc = lerp(sc, faceScale, conv);
      let ry = t * p[3] * 4.5 + i * .7, rx = Math.sin(t * 1.3 + i) * p[4] * 1.1;
      const settle = ease((t - 3.6) / 1);
      ry = lerp(ry, Math.round(ry / (Math.PI * 2)) * Math.PI * 2, settle); rx = lerp(rx, 0, conv);
      const fade = 1 - ease((t - 4.05 - i * .02) / .35);
      m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.scale.setScalar(sc);
      setOpacity(m, Math.max(0, Math.min(1, vis)) * fade);
    });
    const lg = ease((t - 3.85) / 1.0), idle = Math.max(0, t - 4.8), k = Math.min(1, idle);
    logo.rotation.set(lerp(.25, 0, lg) + Math.cos(idle * .7) * .05 * k - py * .25, lerp(-.75, 0, lg) + Math.sin(idle * .9) * .12 * k + px * .35, 0);
    logo.scale.setScalar(lerp(1.18, 1, lg));
    setOpacity(logo, lg);
    // destello que barre el cromo
    const s = (idle % 5) / 5; sweep.intensity = idle > 0 ? 40 * Math.sin(Math.min(1, s * 2) * Math.PI) : 0; sweep.position.set(lerp(-9, 9, s), 2, 5);
    renderer.render(scene, camera);
  }

  let T0 = null, req = null, visible = true;
  function loop(now) { if (T0 === null) T0 = now; frame((now - T0) / 1000); req = (visible && !off()) ? requestAnimationFrame(loop) : null; }
  function still() { cancelAnimationFrame(req); req = null; frame(9); }
  function play() { cancelAnimationFrame(req); T0 = null; if (off()) { still(); return; } req = requestAnimationFrame(loop); }
  window.__h3dSeek = t => { cancelAnimationFrame(req); req = null; frame(t); };
  box.addEventListener('click', play);
  new MutationObserver(() => { if (off()) still(); else if (!req) req = requestAnimationFrame(loop); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !req && !off()) req = requestAnimationFrame(loop); }).observe(box);
  box.classList.add('is-3d');
  const q = new URLSearchParams(location.search).get('t');
  if (q !== null) { window.__h3dSeek(parseFloat(q)); return; }
  play();
}
