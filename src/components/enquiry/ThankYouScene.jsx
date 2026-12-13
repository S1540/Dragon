"use client";
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function ThankYouScene(){
 const host=useRef(null);
 const [paused,setPaused]=useState(false);
 const pausedRef=useRef(false);
 useEffect(()=>{pausedRef.current=paused;host.current?.dispatchEvent(new Event('motionchange'));},[paused]);
 useEffect(()=>{
  const node=host.current,media=matchMedia('(prefers-reduced-motion: reduce)');
  let renderer,frame=0,visible=true,disposed=false,frames=0;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(0,.35,7);
  let pmrem,environment,room;
  try{
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
   pmrem=new THREE.PMREMGenerator(renderer);room=new RoomEnvironment();environment=pmrem.fromScene(room,.04);scene.environment=environment.texture;
   node.appendChild(renderer.domElement);node.dataset.ready='true';
  }catch{renderer?.dispose();return;}
  const group=new THREE.Group();scene.add(group);
  const shape=new THREE.Shape();shape.moveTo(-.84,.05);shape.lineTo(-.57,.3);shape.lineTo(-.2,-.08);shape.lineTo(.65,.82);shape.lineTo(.92,.55);shape.lineTo(-.18,-.61);shape.closePath();
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:.18,bevelEnabled:true,bevelSegments:5,steps:1,bevelSize:.08,bevelThickness:.06});geometry.center();
  const check=new THREE.Mesh(geometry,new THREE.MeshPhysicalMaterial({color:0xb3f2de,metalness:.85,roughness:.2,clearcoat:1,clearcoatRoughness:.13}));check.position.z=.26;group.add(check);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.45,.055,24,120),new THREE.MeshPhysicalMaterial({color:0x6aacae,metalness:.95,roughness:.22,clearcoat:1}));rim.rotation.x=.16;rim.rotation.y=-.3;group.add(rim);
  const backRim=new THREE.Mesh(new THREE.TorusGeometry(1.67,.012,12,120),new THREE.MeshBasicMaterial({color:0x447e88,transparent:true,opacity:.45}));backRim.rotation.x=.28;backRim.rotation.y=.4;backRim.position.z=-.15;group.add(backRim);
  const light=new THREE.PointLight(0x9fffe8,18,20);light.position.set(-2,3,4);scene.add(light);const fill=new THREE.PointLight(0x72b3ff,10,20);fill.position.set(3,-1,3);scene.add(fill);
  const particles=new THREE.Group();scene.add(particles);const particleGeometry=new THREE.OctahedronGeometry(.025,0),particleMaterial=new THREE.MeshStandardMaterial({color:0xa0ead9,metalness:.6,roughness:.25});
  for(let i=0;i<20;i++){const particle=new THREE.Mesh(particleGeometry,particleMaterial);const a=i*2.39996;particle.position.set(Math.cos(a)*(1.9+(i%3)*.15),Math.sin(a)*(1.45+(i%4)*.12),Math.sin(i)*.7);particles.add(particle);}
  const start=performance.now();
  const render=time=>{
   const reduced=media.matches||pausedRef.current;
   const seconds=(time-start)/1000;
   const entrance=reduced?1:Math.min(1,seconds/1.5);const ease=1-Math.pow(1-entrance,3);
   group.scale.setScalar(.8+.2*ease);group.rotation.y=reduced?.13:Math.sin(seconds*.35)*.17;group.rotation.x=reduced?0:Math.sin(seconds*.25)*.055;group.position.y=reduced?0:Math.sin(seconds*.8)*.06;
   check.rotation.y=(1-ease)*-.8;particles.rotation.z=reduced?0:seconds*.025;renderer.render(scene,camera);node.dataset.frames=String(++frames);
  };
  const tick=time=>{frame=0;if(disposed)return;render(time);if(visible&&!document.hidden&&!media.matches&&!pausedRef.current)frame=requestAnimationFrame(tick);};
  const sync=()=>{cancelAnimationFrame(frame);frame=0;node.dataset.running=String(visible&&!document.hidden&&!media.matches&&!pausedRef.current);if(visible&&!document.hidden)tick(performance.now());};
  const resize=()=>{const width=node.clientWidth,height=node.clientHeight;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();sync();};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(node);
  const size=new ResizeObserver(resize);size.observe(node);media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);node.addEventListener('motionchange',sync);resize();
  const lost=event=>{event.preventDefault();cancelAnimationFrame(frame);node.dataset.ready='false';};renderer.domElement.addEventListener('webglcontextlost',lost);
  return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();size.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);node.removeEventListener('motionchange',sync);renderer.domElement.removeEventListener('webglcontextlost',lost);scene.traverse(object=>{object.geometry?.dispose();if(object.material)for(const material of Array.isArray(object.material)?object.material:[object.material])material.dispose();});environment?.dispose();room?.dispose();pmrem?.dispose();renderer.dispose();renderer.domElement.remove();};
 },[]);
 return <div className="thankyou-scene-wrap"><div ref={host} className="thankyou-scene" role="img" aria-label="A polished three-dimensional confirmation mark with soft studio lighting"><div className="thankyou-scene-fallback" aria-hidden="true">✓</div></div><button className="thankyou-motion" onClick={()=>setPaused(!paused)}>{paused?'Play animation':'Pause animation'}</button></div>;
}
