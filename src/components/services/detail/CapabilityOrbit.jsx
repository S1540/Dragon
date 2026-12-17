"use client";
import { useEffect, useRef } from "react";

export default function CapabilityOrbit({ ids, paused }) {
 const host = useRef(null);
 const key = ids.join(",");
 useEffect(() => {
  const canvas = host.current;
  let disposed = false, frame, renderer, observer, resize, scene;
  const controller = new AbortController();
  let visible = false;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  Promise.all([import("three"), import("./brandModels")]).then(async ([T, { model }]) => {
   if (disposed) return;
   renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true});
   scene = new T.Scene();
   const camera = new T.PerspectiveCamera(42,1,.1,100);
   camera.position.z = 11;
   scene.add(new T.HemisphereLight(0xffffff,0x164568,2));
   const light = new T.DirectionalLight(0xffffff,3);
   light.position.set(-3,5,6); scene.add(light);
   const positions = [];
   for(let i=0;i<240;i++) {
    const angle=i*2.399963, radius=2+((i*37)%100)/12;
    positions.push(Math.cos(angle)*radius,Math.sin(angle)*radius*.65,-2-((i*13)%40)/10);
   }
   const geometry=new T.BufferGeometry();
   geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
   const stars=new T.Points(geometry,new T.PointsMaterial({color:0x92dfff,size:.025,transparent:true,opacity:.65,depthWrite:false}));
   scene.add(stars);
   const models = [];
   const release = object => object.traverse(child => { child.geometry?.dispose(); child.material?.dispose(); });
   await Promise.all(key.split(",").filter(Boolean).map(async (id,i) => {
    try { const mesh = await model(id,controller.signal);
     if(disposed) { release(mesh); return; }
     models[i]=mesh;scene.add(mesh);
    } catch { /* Text links remain available if an asset cannot load. */ }
   }));
   if(disposed) return;
   let time=0, last=0;
   function draw(now=0) {
    frame=0;
    if(visible && !paused && !media.matches && !document.hidden) {
     time += Math.min((now-last)/1000,.04); frame=requestAnimationFrame(draw);
    }
    last=now;
    stars.rotation.z=time*.012;
    stars.rotation.y=Math.sin(time*.06)*.1;
    models.forEach((mesh,i)=>{
     const a=i/Math.max(models.length,1)*Math.PI*2+time*.12;
     mesh.position.set(Math.cos(a)*3.6,Math.sin(a)*1.65,Math.sin(a)*1.7);
     mesh.rotation.set(.15,Math.sin(a)*.6+time*.15,-.12);
     mesh.scale.setScalar(.65);
    });
    renderer.render(scene,camera);
   }
   function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
   resize=new ResizeObserver(()=>{
    const {width,height}=canvas.getBoundingClientRect();
    if(!width || !height)return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
    renderer.setSize(width,height,false);
    camera.aspect=width/height; camera.position.z=width<600?17:11;
    camera.updateProjectionMatrix(); schedule();
   });resize.observe(canvas);
   observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});observer.observe(canvas);
   media.addEventListener("change",schedule);
   document.addEventListener("visibilitychange",schedule);
   canvas.cleanup=()=>{media.removeEventListener("change",schedule);document.removeEventListener("visibilitychange",schedule);};
   schedule();
  }).catch(()=>{});
  return()=>{disposed=true;controller.abort();cancelAnimationFrame(frame);observer?.disconnect();resize?.disconnect();canvas.cleanup?.();scene?.traverse(child=>{child.geometry?.dispose();child.material?.dispose();});renderer?.dispose();};
 },[key,paused]);
 return <canvas ref={host} className="capability-orbit" aria-hidden="true"/>;
}
