"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const previews = ['/previews/dragon-hero.jpg', '/previews/dragon-project.jpg', '/previews/dragon-expertise.jpg'];

// A closed, thick section of a cylinder, including its top, bottom and end caps.
function wallGeometry(radius, start, end, height, thickness) {
  const vertices = [], indices = [], steps = 96;
  for (let i = 0; i <= steps; i++) {
    const angle = start + (end - start) * i / steps;
    for (const depth of [0, -thickness]) for (const y of [-height / 2, height / 2]) {
      vertices.push(radius * Math.sin(angle), y, radius * (1 - Math.cos(angle)) + depth);
    }
  }
  function quad(a, b, c, d) { indices.push(a, b, c, a, c, d); }
  for (let i = 0; i < steps; i++) {
    const a = i * 4, b = a + 4;
    quad(a, b, b + 1, a + 1); quad(a + 2, a + 3, b + 3, b + 2);
    quad(a + 1, b + 1, b + 3, a + 3); quad(a, a + 2, b + 2, b);
  }
  quad(0, 1, 3, 2); const last = steps * 4; quad(last, last + 2, last + 3, last + 1);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  return geometry;
}

function roundedShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export default function WorkWall({ active, onReady, onOpen, paused, mobile = false }) {
  const host = useRef(null);
  const category = useRef(active);
  const runtime = useRef(null);
  useEffect(() => { category.current = active; runtime.current?.select(active); }, [active]);
  const interactions = useRef({ onOpen, paused });
  useEffect(() => { interactions.current = { onOpen, paused }; }, [onOpen, paused]);

  useEffect(() => {
    const container = host.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' }); }
    catch { return; }
    let disposed = false, frame = 0, visible = false, phase = 0, lastTime = 0;
    const resources = new Set();
    const keep = resource => { resources.add(resource); return resource; };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
    const world = new THREE.Group(); scene.add(world);
    scene.add(new THREE.HemisphereLight(0xe5edf2, 0x02080d, 1.6));
    const key = new THREE.DirectionalLight(0xe8f5ff, 2.3);
    key.position.set(-3, 8, 8); key.castShadow = true;
    key.shadow.mapSize.set(mobile ? 512 : 1024, 512);
    Object.assign(key.shadow.camera, { left:-9, right:9, top:5, bottom:-5, near:.1, far:30 });
    key.shadow.bias = -.0003; key.shadow.normalBias = .015; key.shadow.radius = 4;
    scene.add(key);
    const cyan = new THREE.PointLight(0x16d9e8, 25, 15, 2); cyan.position.set(0, -2.8, 4); scene.add(cyan);
    const rim = new THREE.PointLight(0x43dbea, 12, 12, 2); rim.position.set(5, 3, 2); scene.add(rim);
    const radius = mobile ? 5.5 : 13, spacing = mobile ? .38 : .16;
    const halfArc = mobile ? .9 : .57, period = spacing * 12;
    const backing = new THREE.Mesh(keep(wallGeometry(radius, -halfArc, halfArc, 5.05, .24)), keep(new THREE.MeshStandardMaterial({ color:0x10242c, metalness:.65, roughness:.36 })));
    backing.receiveShadow = true; world.add(backing);
    // Thin cyan reveals follow the physical top and bottom edges of the backing.
    for (const y of [-2.53, 2.53]) {
      const points = Array.from({ length:97 }, (_, i) => {
        const a = -halfArc + halfArc * 2 * i / 96;
        return new THREE.Vector3(radius * Math.sin(a), y, radius * (1 - Math.cos(a)) + .025);
      });
      const curve = new THREE.CatmullRomCurve3(points);
      world.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 96, .009, 5, false)), keep(new THREE.MeshBasicMaterial({ color:0x247b89 }))));
    }
    const shape = roundedShape(1.91, 2.30, .105);
    const slab = keep(new THREE.ExtrudeGeometry(shape, { depth:.105, bevelEnabled:true, bevelSegments:3, steps:1, bevelSize:.022, bevelThickness:.024, curveSegments:10 }));
    const faceGeometry = keep(new THREE.ShapeGeometry(roundedShape(1.895, 2.285, .10), 16));
    const uv = faceGeometry.attributes.uv, points = faceGeometry.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, points.getX(i) / 1.895 + .5, points.getY(i) / 2.285 + .5);
    const edge = keep(new THREE.MeshStandardMaterial({ color:0x142e39, metalness:.72, roughness:.28 }));
    const cards = [];
    // Two repetitions per row let cards wrap outside the visible curved surface.
    for (let column = -3; column <= 8; column++) {
      const angle = (column - 2.5) * spacing;
      for (let row = 0; row < 2; row++) {
        const number = ((column * 2 + row) % 12 + 12) % 12 + 1;
        const group = new THREE.Group();
        group.position.set(radius * Math.sin(angle), row ? -1.2 : 1.2, radius * (1 - Math.cos(angle)) + .13);
        group.rotation.y = -angle;
        const body = new THREE.Mesh(slab, edge); body.castShadow = true; body.receiveShadow = true; group.add(body);
        const material = keep(new THREE.MeshStandardMaterial({ color:0xffffff, roughness:.75, metalness:0 }));
        const front = new THREE.Mesh(faceGeometry, material); front.position.z = .133; group.add(front);
        front.userData.number = number;
        world.add(group); cards.push({ material, number, group, front, row, baseAngle:angle });
      }
    }
    const loader = new THREE.TextureLoader();
    const textures = new Map();
    function loadTexture(source) {
      if (!textures.has(source)) textures.set(source, new Promise((resolve, reject) => {
        loader.load(`/_next/image?url=${encodeURIComponent(source)}&w=384&q=75`, texture => {
          if (disposed) { texture.dispose(); resolve(null); return; }
          // Fill the mounted thumbnail; the lightbox opens the uncropped original.
          const canvas = document.createElement('canvas'); canvas.width = 384; canvas.height = 464;
          const context = canvas.getContext('2d'); context.fillStyle = '#071016'; context.fillRect(0, 0, 384, 464);
          const image = texture.image, scale = Math.max(384 / image.width, 464 / image.height);
          const w = image.width * scale, h = image.height * scale;
          context.drawImage(image, (384 - w) / 2, (464 - h) / 2, w, h);
          texture.dispose();
          const mounted = keep(new THREE.CanvasTexture(canvas)); mounted.colorSpace = THREE.SRGBColorSpace;
          mounted.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); resolve(mounted);
        }, undefined, reject);
      }));
      return textures.get(source);
    }
    let selection = 0, loaded = false;
    function select(next) {
      const request = ++selection;
      const sources = cards.map(({ number }) => next === 0 ? `/Showcaseimages/${number}.png` : previews[(number + next) % previews.length]);
      Promise.all(sources.map(loadTexture)).then(maps => {
        if (disposed || request !== selection) return;
        cards.forEach((card, index) => { const first = !card.material.map; card.material.map = maps[index]; if (first) card.material.needsUpdate = true; card.front.userData.category = next; });
        loaded = true; onReady(true); render();
        // These three small cached textures serve every non-creative category.
        previews.forEach(source => { loadTexture(source).catch(() => textures.delete(source)); });
      }).catch(() => { if (!disposed && !loaded) onReady(false); });
    }
    runtime.current = { select };
    select(category.current);

    function resize() {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height); camera.aspect = width / Math.max(height, 1);
      camera.position.set(0, .1, mobile ? 11.4 : Math.max(11.8, 7.1 / (Math.tan(THREE.MathUtils.degToRad(16)) * camera.aspect)));
      camera.lookAt(0, 0, .5); camera.updateProjectionMatrix(); render();
    }
    function render() {
      if (disposed) return;
      for (const card of cards) {
        const a = THREE.MathUtils.euclideanModulo(card.baseAngle + (card.row ? phase : -phase) + period / 2, period) - period / 2;
        card.group.visible = Math.abs(a) < (mobile ? 1.05 : .72);
        card.group.position.x = radius * Math.sin(a);
        card.group.position.z = radius * (1 - Math.cos(a)) + .13;
        card.group.rotation.y = -a;
      }
      renderer.render(scene, camera);
    }
    function tick(now = performance.now()) {
      if (!visible || disposed) return;
      if (lastTime && now - lastTime < 32) { frame = requestAnimationFrame(tick); return; }
      const elapsed = Math.min((now - (lastTime || now)) / 1000, .1); lastTime = now;
      const moving = loaded && !reduced.matches && !interactions.current.paused;
      if (moving) phase = (phase + elapsed * .004 * 13 / radius) % period;
      if (moving) render();
      frame = requestAnimationFrame(tick);
    }
    const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
    let down = null;
    const pointerDown = event => { down = { x:event.clientX, y:event.clientY }; };
    const pointerUp = event => {
      if (!down || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 8) return;
      down = null;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(cards.filter(card => card.group.visible).map(card => card.front))[0];
      if (hit) interactions.current.onOpen(hit.object.userData.number, hit.object.userData.category);
    };
    renderer.domElement.addEventListener('pointerdown', pointerDown);
    renderer.domElement.addEventListener('pointerup', pointerUp);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      cancelAnimationFrame(frame); if (visible) tick();
    }, { rootMargin:'100px' }); observer.observe(container);
    const visibility = () => { visible = !document.hidden && container.getBoundingClientRect().bottom > 0 && container.getBoundingClientRect().top < innerHeight; cancelAnimationFrame(frame); if (visible) tick(); };
    document.addEventListener('visibilitychange', visibility);
    const resizer = new ResizeObserver(resize); resizer.observe(container); resize();
    return () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); resizer.disconnect();
      runtime.current = null;
      document.removeEventListener('visibilitychange', visibility);
      renderer.domElement.removeEventListener('pointerdown', pointerDown);
      renderer.domElement.removeEventListener('pointerup', pointerUp);
      key.shadow.dispose();
      resources.forEach(resource => resource.dispose()); renderer.dispose(); renderer.domElement.remove();
    };
  }, [onReady, mobile]);

  return <div ref={host} className="dm-work-webgl" />;
}
