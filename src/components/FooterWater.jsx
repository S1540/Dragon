"use client";

import { useEffect, useRef } from 'react';

const vertexShader = `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fragmentShader = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform float uScale;
uniform vec4 uDrops[8];
uniform vec2 uPointer;
float wave(vec2 p){
  float t=uTime*.36;
  float h=sin(p.x*1.7+p.y*1.2+t)*.12;
  h+=sin(p.x*2.6-p.y*2.1-t*.83)*.065;
  h+=sin(p.x*5.2+p.y*4.8+t*1.4+sin(p.y*2.-t))*.025;
  h+=sin(p.x*10.3-p.y*8.1-t*1.8)*.008;
  h+=sin(p.x*19.7+p.y*13.2+t*2.)*.003;
  for(int i=0;i<8;i++){
    float age=uTime-uDrops[i].z;
    if(age>0. && age<3.5){
      float d=length(p-uDrops[i].xy);
      float front=d-age*2.4;
      h+=sin(front*14.)*exp(-front*front*1.5)*exp(-age*.85)*uDrops[i].w;
    }
  }
  return h;
}
vec3 environment(vec3 r){
  vec3 dark=vec3(.018,.033,.041);
  float sky=smoothstep(-.1,.8,r.y);
  vec3 col=mix(dark,vec3(.16,.23,.26),sky);
  float soft=pow(max(0.,dot(r,normalize(vec3(-.5,1.,.4)))),25.);
  float strip=exp(-pow((r.x+r.z*.18-.12)*14.,2.))*smoothstep(.15,.75,r.y);
  col+=vec3(.62,.76,.78)*soft*.8;
  col+=vec3(.42,.63,.66)*strip*.42;
  return col;
}
void main(){
  vec2 uv=vUv;
  vec2 p=vec2((uv.x-.5)*uAspect*uScale,(1.-uv.y)*uScale);
  float h=wave(p);
  float e=.015;
  vec3 normal=normalize(vec3((wave(p-vec2(e,0.))-wave(p+vec2(e,0.)))/(2.*e),1.,(wave(p-vec2(0.,e))-wave(p+vec2(0.,e)))/(2.*e)));
  vec3 view=normalize(vec3((.5-uv.x)*.65, .65+uv.y*.28,1.));
  vec3 reflection=reflect(-view,normal);
  float fresnel=.035+.965*pow(1.-max(dot(normal,view),0.),5.);
  vec3 water=vec3(.018,.055,.067);
  float caustic=pow(max(0.,sin(p.x*3.+h*15.)*sin(p.y*3.4-h*12.)),6.);
  water+=vec3(.025,.075,.08)*caustic;
  vec3 color=mix(water,environment(reflection),.52+fresnel*.4);
  vec3 light=normalize(vec3(-.35,1.,.65));
  float spec=pow(max(dot(normal,normalize(light+view)),0.),95.);
  color+=vec3(.72,.85,.88)*spec*.9;
  color*=.8+.9*smoothstep(.1,.9,1.-uv.y);
  gl_FragColor=vec4(color,1.);
}`;

export default function FooterWater() {
  const host = useRef(null);
  useEffect(() => {
    const element = host.current, footer = element.closest('footer');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, visible = false, loading = false, frame = 0, renderer, material, geometry, scene, camera, size;
    let lastFrame = 0, lastDrop = 0, dropIndex = 0, elapsed = 0;
    const draw = () => { if (renderer) renderer.render(scene, camera); };
    const animate = time => {
      frame = 0;
      if (!visible || disposed || document.hidden || media.matches || !renderer) return;
      if (time - lastFrame >= 32) {
        elapsed += Math.min((time - lastFrame) / 1000, .05);
        material.uniforms.uTime.value = elapsed;
        lastFrame = time; draw();
      }
      frame = requestAnimationFrame(animate);
    };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0; lastFrame = performance.now();
      if (visible && !document.hidden && !media.matches && renderer) frame = requestAnimationFrame(animate);
      else draw();
    };
    const init = async () => {
      if (loading || renderer || disposed) return;
      loading = true;
      try {
        const THREE = await import('three');
        if (disposed) return;
        renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.domElement.setAttribute('aria-hidden', 'true');
        renderer.domElement.addEventListener('webglcontextlost', lost);
        element.appendChild(renderer.domElement);
        scene = new THREE.Scene(); camera = new THREE.Camera();
        geometry = new THREE.PlaneGeometry(2, 2);
        material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: {
          uTime: { value: 0 }, uAspect: { value: 1 }, uScale: { value: 9 }, uPointer: { value: new THREE.Vector2(.5,.5) },
          uDrops: { value: Array.from({length:8}, () => new THREE.Vector4(0,0,-10,0)) },
        } });
        scene.add(new THREE.Mesh(geometry, material));
        const resize = () => {
          if (disposed) return;
          renderer.setSize(element.clientWidth, element.clientHeight);
          material.uniforms.uAspect.value = element.clientWidth / element.clientHeight;
          material.uniforms.uScale.value = Math.max(9,7 / material.uniforms.uAspect.value);
          draw();
        };
        size = new ResizeObserver(resize); size.observe(element); resize();
        element.dataset.ready = 'true'; sync();
      } catch { element.dataset.fallback = 'true'; }
    };
    const lost = event => { event.preventDefault(); cancelAnimationFrame(frame); element.dataset.fallback = 'true'; };
    const move = event => {
      if (!material || media.matches || !visible) return;
      const now = performance.now();
      if (now - lastDrop < 80) return;
      const bounds = element.getBoundingClientRect();
      const x = Math.max(0,Math.min(1,(event.clientX-bounds.left)/bounds.width));
      const y = Math.max(0,Math.min(1,(event.clientY-bounds.top)/bounds.height));
      const scale = material.uniforms.uScale.value;
      material.uniforms.uDrops.value[dropIndex].set((x-.5)*material.uniforms.uAspect.value*scale,y*scale,elapsed,.065);
      dropIndex = (dropIndex+1)%8; lastDrop=now;
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if(visible) init(); sync(); }, { rootMargin:'100px' });
    observer.observe(element);
    footer.addEventListener('pointermove',move,{passive:true}); footer.addEventListener('pointerdown',move,{passive:true});
    media.addEventListener('change',sync); document.addEventListener('visibilitychange',sync);
    return () => {
      disposed=true; cancelAnimationFrame(frame); observer.disconnect(); size?.disconnect();
      footer.removeEventListener('pointermove',move); footer.removeEventListener('pointerdown',move);
      media.removeEventListener('change',sync); document.removeEventListener('visibilitychange',sync);
      if(renderer){renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.dispose();renderer.domElement.remove();}
      material?.dispose(); geometry?.dispose();
    };
  }, []);
  return <div ref={host} className="footer-water" aria-hidden="true" />;
}
