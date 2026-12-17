import * as THREE from "three";

// The model camera is in CSS pixels. Keep the Earth's near surface behind all marks.
export function serviceEarth(scene, invalidate, webIntro) {
  const world = new THREE.Group();
  const loader = new THREE.TextureLoader();
  const terrain = loader.load("/textures/earth.webp", invalidate);
  const water = loader.load("/textures/earth-water.webp", invalidate);
  terrain.wrapS = water.wrapS = THREE.RepeatWrapping;
  const geometry = new THREE.SphereGeometry(1, 128, 80);
  const surface = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { terrain: {value: terrain}, water: {value: water} },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 n;
      void main(){
        vUv = uv;
        n = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 vUv;
      varying vec3 n;
      uniform sampler2D terrain, water;
      void main(){
        vec3 normal = normalize(n);
        float edge = 1. - max(normal.z,0.);
        float land = 1. - texture2D(water,vUv).r;
        float detail = dot(texture2D(terrain,vUv).rgb,vec3(.3,.59,.11));
        float day = smoothstep(-.42,.92,dot(normal,normalize(vec3(-.45,.92,.2))));
        vec3 ocean = vec3(.018,.058,.095) + vec3(.018,.11,.15)*detail;
        vec3 continent = vec3(.04,.16,.20) + vec3(.18,.32,.38)*detail;
        vec3 color = mix(ocean,continent,land) * (.32 + .84 * day);
        vec2 grid = vUv * vec2(36.,18.);
        vec2 line = abs(fract(grid-.5)-.5) / max(fwidth(grid), vec2(.0001));
        color += vec3(.035,.14,.16) * (1.-smoothstep(0.,1.,min(line.x,line.y))) * .44;
        vec2 cells = vUv * vec2(440.,220.);
        float dotMask = 1.-smoothstep(.05,.21,length(fract(cells)-.5));
        color += vec3(.18,.58,.65) * dotMask * land * day * smoothstep(.12,.55,normal.z);
        color += vec3(.07,.59,.78)*(pow(edge,4.)*.85 + pow(edge,20.)*.7)*(.4+.6*day);
        gl_FragColor = vec4(color,1.);
      }`,
  }));
  world.add(surface);
  const atmosphere = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying float depth;
      void main(){depth=abs(normalize(normalMatrix * normal).z);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying float depth;
      void main(){gl_FragColor=vec4(.04,.65,.98,.48*pow(min(1.,depth/.43),9.));}`,
  }));
  atmosphere.scale.setScalar(1.11);
  world.add(atmosphere);
  // Great-circle routes above the terrain. Depth testing hides their far sides.
  const routes = [];
  for (let i=0; i<3; i++) {
    const orbit = new THREE.Group();
    orbit.rotation.set(0.32 + i * .24, 0, (i-1) * .38);
    const radius = 1.045 + i * .055;
    const points = new THREE.EllipseCurve(0,0,radius,radius,0,Math.PI*2).getPoints(240);
    const loop = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({color: 0x74f8ff, transparent:true, opacity:.32}));
    loop.rotation.x = Math.PI/2;
    orbit.add(loop);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(.005,12,8), new THREE.MeshBasicMaterial({color:0xb1ffff}));
    orbit.add(beacon);
    routes.push({orbit, beacon, radius});
    world.add(orbit);
  }
  scene.add(world);
  let radius, height, compact;
  return {
    get radius() { return radius; },
    resize(w,h) {
      radius = Math.min(w * .49, h * 1.14);
      if (webIntro) radius = Math.min(w * .33, (h - 160) * .423);
      height = h;
      compact = w < 700 && h > w * .76;
    },
    update(p,time) {
      const charge = THREE.MathUtils.smoothstep(p,.12,.308);
      const breaking = THREE.MathUtils.smoothstep(p,.308,.4);
      const r = webIntro ? radius * (1 - .42*charge) * (1-breaking)
        : radius * (1 - (compact ? .3 : .46) * p);
      world.visible = r > .1;
      if (!world.visible) return;
      const center = webIntro ? 0 : compact ? THREE.MathUtils.lerp(height * .13 - radius, 10, p)
        : height * (.13 + .19*p) - r;
      world.scale.setScalar(r);
      world.position.set(0, center, -r - 280);
      surface.rotation.set(.16 + p*.33, 2.75 + p*2.6 + time*.045, -.27 + p*.45);
      if (webIntro) surface.rotation.y += time*.065 + charge*1.8;
      routes.forEach(({orbit,beacon,radius}, i) => {
        orbit.rotation.x = .35 + i*.22 + p*.54;
        const theta = i*2.1 + p*3.8 + time*(.16+i*.035);
        beacon.position.set(Math.cos(theta)*radius,0,Math.sin(theta)*radius);
      });
    },
    dispose() { terrain.dispose(); water.dispose(); },
  };
}
