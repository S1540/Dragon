import * as THREE from "three";

// Three draw calls. Particle positions are derived from scroll, so reversing is exact.
export function stellarBurst(scene) {
  const uniforms = {
    size: {value: new THREE.Vector2()}, progress: {value: 0}, clock: {value: 0},
    radius: {value: 0},
  };
  const common = `
    uniform vec2 size;
    uniform float progress, clock, radius;
    float hash(float n){return fract(sin(n*127.1+17.7)*43758.5453);}
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  `;
  function batch(geometry, count, vertex, fragment, glow) {
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader: common + vertex, fragmentShader: common + fragment,
      transparent: glow, depthWrite: !glow, side: THREE.DoubleSide,
      blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    material.forceSinglePass = true;
    const mesh = new THREE.InstancedMesh(geometry, material, count);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }
  const stars = batch(new THREE.PlaneGeometry(2,2), 1450, `
    varying vec2 point;
    varying float power, seed;
    void main(){
      float id = float(gl_InstanceID)+1.;
      seed = hash(id);
      vec2 start = vec2(seed-.5,hash(id+39.)-.5)*size;
      float gather = smoothstep(0.,.24+.075*hash(id+16.),progress);
      float scatter = smoothstep(.315,.82,progress);
      float speed = sin(gather*3.141593);
      vec2 dir = turn(.1*sin(clock*.22+seed*6.) + gather*.72) * normalize(start);
      float d = length(start)*(1.-gather) + radius*.25*gather;
      d += scatter*length(start)*1.45;
      float bright = pow(hash(id+72.),4.);
      // Layered depth with perspective scaling in the CSS-pixel camera.
      float depth = mix(-720., 260., hash(id+104.));
      float perspective = 800. / (800. - depth);
      float width = (.7 + bright*2.3) * perspective;
      vec2 parallax = vec2(sin(clock*.13+seed*6.),cos(clock*.11+seed*6.))*12.*perspective*(1.-gather);
      d *= mix(perspective,1.,gather*(1.-scatter));
      float streak = speed*min(length(start)*.08,46.) + sin(scatter*3.14159)*21.;
      vec2 offset = dir*position.x*(width+streak)+vec2(-dir.y,dir.x)*position.y*width;
      point = position.xy;
      power = (.18+bright*.87)*mix(.55,1.25,hash(id+104.))*(.8+.2*sin(clock*1.9+id))*(1.+speed);
      power *= 1.-smoothstep(.53,.88,progress);
      gl_Position = projectionMatrix*modelViewMatrix*vec4(dir*d+offset+parallax,depth,1.);
    }`, `
    varying vec2 point;
    varying float power, seed;
    void main(){
      float d = dot(point,point);
      vec3 color=mix(vec3(.34,.77,1.),vec3(1.,.94,.79),step(.84,seed));
      gl_FragColor=vec4(color,power*(exp(-3.*d)*.36+exp(-22.*d)*1.3));
    }`,true);
  const rocks = batch(new THREE.IcosahedronGeometry(1,0), 168, `
    varying vec3 shade;
    void main(){
      float id=float(gl_InstanceID)+1.;
      float seed=hash(id);
      float t=clamp((progress-.302-hash(id+11.)*.062)/.46,0.,1.);
      float travel=1.-pow(1.-t,3.);
      float a=id*2.399963;
      vec2 dir=vec2(sin(a),cos(a));
      vec2 loc=dir*(radius*.36+travel*(.24+.45*seed)*size);
      float scale=radius*(.012+.10*pow(hash(id+3.),3.))*smoothstep(0.,.12,t)*(1.-smoothstep(.45,1.,t));
      vec3 v=position*vec3(.61,1.27,.84);
      vec3 n=normal;
      mat2 spin=turn(a+travel*9.);
      v.xy=spin*v.xy; n.xy=spin*n.xy;
      v.yz=spin*v.yz; n.yz=spin*n.yz;
      shade=mix(vec3(.025,.075,.12),vec3(.48,.75,.83),max(0.,dot(n,normalize(vec3(-.6,.7,.35)))));
      shade+=vec3(.12,.62,.87)*pow(max(0.,dot(n.xy,-dir)),3.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3(loc,-125.+seed*95.)+v*scale,1.);
    }`, `varying vec3 shade;void main(){gl_FragColor=vec4(shade,1.);}`,false);
  const flash = batch(new THREE.PlaneGeometry(2,2),1,`
    varying vec2 p;
    void main(){
      p=position.xy*size*.5;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,-80.,1.);
    }`,`
    varying vec2 p;
    void main(){
      float t=clamp((progress-.285)/.31,0.,1.);
      float d=length(p)/radius;
      float wave=exp(-abs(d-.25-2.8*t)*36.);
      float core=exp(-d*3.)*3.+exp(-abs(p.y)/3.-d*.9);
      float power=smoothstep(0.,.08,t)*(1.-smoothstep(.12,1.,t));
      gl_FragColor=vec4(.48,.89,1.,(wave+core)*power);
    }`,true);
  return {
    resize(w,h,r) {
      uniforms.size.value.set(w,h);
      uniforms.radius.value=r;
      stars.count = w < 680 ? 580 : 1450;
      rocks.count = w < 680 ? 90 : 168;
    },
    update(p,time) {
      uniforms.progress.value=p;
      uniforms.clock.value=time;
      stars.visible=p<.88;
      rocks.visible=p>.302 && p<.825;
      flash.visible=p>.285 && p<.595;
    },
  };
}
