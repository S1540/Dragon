import * as THREE from "three";
import { serviceEarth } from "./serviceEarth";
import { stellarBurst } from "./stellarBurst";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

// Local curves form the raised lettering, without raster textures or a webfont.
function contours(d) {
  return new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0].toShapes();
}

const colors = {
  ChatGPT: "#a2ffe6", Flipkart: "#ffdb36", LinkedIn: "#339bff",
  Canva: "#10c9dc", expo: "#eef6ff", google: "#4285f4", vercel: "#f0ffff",
  nextdotjs: "#f2f8ff", github: "#e8efff", apple: "#f3f7ff",
  postgresql: "#62afe1", wordpress: "#48b0da", paypal: "#4386ef",
  woocommerce: "#be8eff", nodedotjs: "#82cd54", davinciresolve: "#94c7db",
};

function solid(parent, geometry, color) {
  const material = new THREE.MeshStandardMaterial({ color, metalness: 0.28, roughness: 0.33 });
  const mesh = new THREE.Mesh(geometry, material);
  parent.add(mesh);
  return mesh;
}

function carve(parent, shapes, color, depth = 2, bevel = 0.065) {
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
    bevelSegments: 3, curveSegments: 16,
  });
  return solid(parent, geometry, color);
}

function polygon(points) {
  return new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
}

function bag(group) {
  // Two independent panels, a recessed interior, side gussets and arched handles.
  const panel = polygon([[-10,-10],[10,-12],[8,6],[-8,4]]);
  carve(group, panel, "#80bf38", 0.45, 0.18).position.z = 3;
  carve(group, panel, "#599529", 0.45, 0.18).position.z = -3.45;
  for (const side of [-1,1]) {
    const bottom = -11 - side;
    const top = 5 + side;
    const edge = new THREE.BufferGeometry();
    edge.setAttribute("position", new THREE.Float32BufferAttribute([
      side*10,bottom,3.1, side*10,bottom,-3.1, side*8,top,-3.1, side*8,top,3.1,
    ], 3));
    edge.setIndex([0,1,2,0,2,3]);
    edge.computeVertexNormals();
    solid(group, edge, "#568a27").material.side = THREE.DoubleSide;
    const handle = new THREE.CubicBezierCurve3(
      new THREE.Vector3(-5,4,side * 2.8), new THREE.Vector3(-5,14,side * 2.8),
      new THREE.Vector3(4,15,side * 2.8), new THREE.Vector3(4,5,side * 2.8),
    );
    solid(group, new THREE.TubeGeometry(handle, 36, 0.55, 10, false), "#96cb43");
  }
  const letter = contours("M4 5.4 C0 7 -4 5.6 -4 2.3 C-4 -1.2 1 -1.1 1 -3 C1 -4.5 -1 -4.6 -3.7 -3 L-4 -5.5 C0 -7.8 4.4 -6 4.4 -2.7 C4.4 1 -1 1 -1 2.5 C-1 3.8 1.5 3.9 3.3 3 Z");
  const stamp = carve(group, letter, "#ffffff", 0.38);
  stamp.geometry.center();
  stamp.geometry.applyMatrix4(new THREE.Matrix4().makeShear(0,0,-0.14,0,0,0));
  stamp.position.set(-0.7,-3,3.8);
  const back = stamp.clone();
  back.rotation.y = Math.PI;
  back.position.set(0.7,-3,-3.8);
  group.add(back);
}

function figma(group) {
  const palette = ["#f24e1e","#ff7262","#a259ff","#1abcfe","#0acf83"];
  palette.forEach((color, i) => {
    const x = i % 2 ? 4 : -4;
    const y = 8 - 8 * Math.floor(i / 2);
    const path = new THREE.Shape();
    if (i === 3) path.absarc(x,y,4,0,Math.PI*2,false);
    else if (i === 4) path.moveTo(0,-4).lineTo(-4,-4).absarc(-4,-8,4,Math.PI/2,2*Math.PI,false);
    else if (x < 0) path.moveTo(0,y+4).lineTo(x,y+4).absarc(x,y,4,Math.PI/2,1.5*Math.PI,false).lineTo(0,y-4);
    else path.moveTo(0,y-4).lineTo(x,y-4).absarc(x,y,4,-Math.PI/2,Math.PI/2,false).lineTo(0,y+4);
    carve(group, path, color, 2.8, 0.09);
  });
}

export async function model(id, signal) {
  const body = new THREE.Group();
  if (id === "shopify") bag(body);
  else if (id === "figma") figma(body);
  else if (id === "Blinkit" || id === "Runway") {
    if (id === "Blinkit") {
      const blink = contours("M0 0V11H2V7Q7 9 7 4Q7 -1 2 0ZM2 4A1.5 1.8 0 1 0 5 4A1.5 1.8 0 1 0 2 4Z M8 0V11H10V0Z M11 0V8H13V0Z M11 9V11H13V9Z M14 0V8H16V7Q21 10 21 5V0H19V5Q18 7 16 5V0Z M22 0V11H24V5L27 8H30L26 4L30 0H27L24 3V0Z");
      carve(body, blink, "#ffda38", 1);
      carve(body, contours("M31 0V8H33V0Z M31 9V11H33V9Z M35 10H37V8H39V6H37V3Q37 2 39 2V0Q35 -1 35 3V6H34V8H35Z"), "#71df59", 1);
    } else {
      carve(body, contours("M0 0V17Q0 22 5 22H14C24 22 24 9 16 9L23 0H17L7 13H14C18 13 18 18 14 18H6Q4 18 4 16V0Z M6 0V11L11 5V0Z"), "#f5f2e8", 3, 0.18);
    }
  } else {
    // Only vector contours are used. Every face and edge is rendered in 3D.
    const response = await fetch("/brands/" + id + ".svg", { signal });
    if (!response.ok) throw new Error(id);
    const source = await response.text();
    if (signal.aborted) return body;
    const drawing = new SVGLoader().parse(source);
    for (const path of drawing.paths) {
      const shapes = path.toShapes();
      if (!shapes.length) continue;
      if (id === "googleads") {
        shapes.forEach((shape, i) => {
          carve(body, shape, ["#34a853","#4285f4","#fbbc04"][i]).scale.y = -1;
        });
      } else {
        carve(body, shapes, colors[id] || path.color, 2.2, 0.035).scale.y = -1;
      }
    }
  }
  const bounds = new THREE.Box3().setFromObject(body);
  if (bounds.isEmpty()) throw new Error("Empty contour for " + id);
  const size = bounds.getSize(new THREE.Vector3());
  body.position.copy(bounds.getCenter(new THREE.Vector3())).negate();
  const pivot = new THREE.Group();
  pivot.add(body);
  body.position.multiplyScalar(1 / Math.max(size.x, size.y, 1));
  body.scale.setScalar(1 / Math.max(size.x, size.y, 1));
  return pivot;
}

function release(object) {
  object.traverse(child => {
    child.geometry?.dispose();
    child.material?.dispose();
  });
}

export function mountModels(canvas, ids, invalidate, webIntro) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,1,12000);
  camera.position.z = 800;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x80c6ef, 1.9));
  const light = new THREE.DirectionalLight(0xfff8e6, 2.85);
  light.position.set(-3,5,5);
  const rim = new THREE.DirectionalLight(0x8ceaff, 3.2);
  rim.position.set(4,1,-3);
  scene.add(light, rim);
  const controller = new AbortController();
  const earth = serviceEarth(scene, invalidate, webIntro);
  const burst = webIntro ? stellarBurst(scene) : null;
  const models = [];
  let pending = ids.length;
  canvas.dataset.ready = "false";
  ids.forEach(async (id, i) => {
    try {
      const mesh = await model(id, controller.signal);
      if (controller.signal.aborted) return release(mesh);
      models[i] = mesh;
      scene.add(mesh);
      invalidate();
    } catch (error) {
      if (!controller.signal.aborted) console.warn("Unable to build logo", id, error);
    } finally {
      if (!controller.signal.aborted && --pending === 0) canvas.dataset.ready = "true";
    }
  });
  return {
    resize(w,h,centerOffset = 0,fieldHeight = h) {
      camera.position.y = centerOffset;
      // Supersample small screens and limit the drawing buffer to UHD pixel count.
      renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.5), 3,
        4096 / Math.max(w,h), Math.sqrt(3840 * 2160 / (w*h))));
      renderer.setSize(w,h,false);
      earth.resize(w,webIntro ? fieldHeight + 160 : h);
      burst?.resize(w,h + 2*Math.abs(centerOffset),earth.radius);
      Object.assign(camera, {left:-w/2,right:w/2,top:h/2,bottom:-h/2});
      camera.updateProjectionMatrix();
    },
    place(i,x,y,z,size,rx,ry,rz) {
      const mesh = models[i];
      if (!mesh) return;
      mesh.visible = size > 0.5;
      mesh.scale.setScalar(size);
      mesh.position.set(x,-y,z);
      mesh.rotation.set(rx,ry,rz);
    },
    render(progress = 0, time = 0) {
      earth.update(progress,time);
      burst?.update(progress,time);
      renderer.render(scene,camera);
    },
    dispose() {
      controller.abort();
      earth.dispose();
      release(scene);
      renderer.dispose();
    },
  };
}
