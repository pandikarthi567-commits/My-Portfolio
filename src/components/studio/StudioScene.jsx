import { codeFile, ENGINEER_CODE_SNIPPET } from "../../data/studioData";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const views = {
  studio: [[2.3, 1.85, 5.1], [0, -0.13, -0.06]],
  code: [[0.45, 0.55, 2.5], [0, 0.22, -0.32]],
  skills: [[-1.0, 1.5, 2.35], [-1.05, -0.4, 0.45]],
  resume: [[1.17, 1.55, 2.5], [1.13, -0.4, 0.47]],
};

function makeScreen() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0c172a";
  ctx.fillRect(0, 0, 1024, 576);
  ctx.fillStyle = "#17253b";
  ctx.fillRect(0, 0, 1024, 65);
  ctx.fillStyle = "#ffc077";
  ctx.font = "bold 25px monospace";
  ctx.fillText(codeFile, 38, 42);
  ctx.font = "21px monospace";
  ENGINEER_CODE_SNIPPET.split("\n").forEach((line, index) => {
    const y = 115 + index * 37;
    ctx.fillStyle = "#7c91ae";
    ctx.fillText(String(index + 1), 27, y);
    ctx.fillStyle = index ? "#dae6f5" : "#efb881";
    ctx.fillText(line.trimEnd(), 72, y, 922);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function disposeScene(root) {
  const geometries = new Set();
  const materials = new Set();
  root.traverse((object) => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    for (const material of [object.material].flat()) materials.add(material);
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => {
    material.map?.dispose();
    material.dispose();
  });
}

export default function StudioScene({ view, lampOn, playing, onSelect }) {
  const host = useRef(null);
  const settings = useRef({ view, lampOn, playing, onSelect });

  useEffect(() => {
    settings.current = { view, lampOn, playing, onSelect };
  }, [view, lampOn, playing, onSelect]);

  useEffect(() => {
    const element = host.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
    const target = new THREE.Vector3(...views.studio[1]);
    const nextTarget = new THREE.Vector3();
    const nextPosition = new THREE.Vector3();
    camera.position.set(...views.studio[0]);

    const ambient = new THREE.HemisphereLight("#b9cdff", "#694727", 2.15);
    const fill = new THREE.DirectionalLight("#b3ccff", 2.5);
    fill.position.set(-3, 3, -2);
    const lamp = new THREE.PointLight("#ffae55", 24, 5);
    lamp.position.set(1, 0.14, -0.08);
    const softbox = new THREE.DirectionalLight("#ffd0a0", 2.5);
    softbox.position.set(2, 4, 5);
    softbox.castShadow = true;
    softbox.shadow.mapSize.set(1024, 1024);
    softbox.shadow.bias = -0.0004;
    scene.add(ambient, fill, lamp, softbox);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshStandardMaterial({ color: "#17141a", roughness: 0.94 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.78;
    floor.receiveShadow = true;
    scene.add(floor);

    const clickable = [];
    let bulb;
    let disposed = false;
    let ready = false;
    new GLTFLoader().load("/models/studio_scene.glb", ({ scene: model }) => {
      if (disposed) {
        disposeScene(model);
        return;
      }

      model.traverse((object) => {
        if (!object.isMesh) return;
        object.castShadow = true;
        object.receiveShadow = true;
        if (/^CodeBar|^FloatingHoloCore|^HoloRing/.test(object.name)) object.visible = false;
        if (object.name === "LampBulb") bulb = object.material;
      });

      const monitor = model.getObjectByName("MainMonitorScreen");
      monitor.geometry.computeBoundingBox();
      const size = monitor.geometry.boundingBox.getSize(new THREE.Vector3());
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(size.x, size.y), new THREE.MeshBasicMaterial({ map: makeScreen(), toneMapped: false }));
      screen.position.copy(monitor.position);
      screen.position.z += monitor.geometry.boundingBox.max.z + 0.009;
      screen.userData.action = "code";
      monitor.parent.add(screen);
      clickable.push(screen);

      const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 0.017, 0.037), new THREE.MeshStandardMaterial({ color: "#4a4651" }), 48);
      const matrix = new THREE.Matrix4();
      for (let index = 0; index < 48; index++) {
        matrix.makeTranslation(-0.405 + (index % 12) * 0.052, -0.425, 0.157 + Math.floor(index / 12) * 0.048);
        keys.setMatrixAt(index, matrix);
      }
      scene.add(keys);

      function addBook(x, angle, action, layers) {
        const group = new THREE.Group();
        group.position.set(x, -0.485, 0.53);
        group.rotation.y = angle;
        layers.forEach(([width, height, depth, color, y]) => {
          const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), new THREE.MeshStandardMaterial({ color, roughness: 0.82 }));
          mesh.position.y = y;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.userData.action = action;
          group.add(mesh);
          clickable.push(mesh);
        });
        scene.add(group);
      }

      addBook(-1.05, 0.2, "skills", [
        [0.53, 0.026, 0.38, "#744543", 0.013],
        [0.50, 0.047, 0.35, "#e9dbc4", 0.048],
        [0.53, 0.019, 0.38, "#a86551", 0.079],
      ]);
      addBook(1.13, -0.22, "resume", [
        [0.53, 0.018, 0.39, "#6b5846", 0.01],
        [0.48, 0.014, 0.34, "#f7ead4", 0.025],
      ]);
      scene.add(model);
      ready = true;
      element.classList.add("is-ready");
      if (!visible) draw(0, true);
    }, undefined, () => { /* The CSS fallback remains visible. */ });

    const pointer = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let frame = 0;
    let lastTime = 0;
    let elapsed = 0;

    function draw(delta, instant = false) {
      const { view: currentView, lampOn: lit, playing: moving } = settings.current;
      const [position, look] = views[currentView];
      const damping = instant || preference.matches ? 1 : 1 - Math.exp(-5 * delta);
      if (moving && !preference.matches) elapsed += delta;
      nextPosition.set(...position);
      if (currentView === "studio" && moving && !preference.matches) {
        nextPosition.x += pointer.x * 0.29 + Math.sin(elapsed * 0.57) * 0.37;
        nextPosition.y += pointer.y * 0.13 + Math.sin(elapsed * 0.39) * 0.11;
      }
      nextPosition.multiplyScalar(Math.max(1, 0.84 / camera.aspect));
      camera.position.lerp(nextPosition, damping);
      target.lerp(nextTarget.set(...look), damping);
      camera.lookAt(target);
      lamp.intensity += ((lit ? 24 : 0) - lamp.intensity) * damping;
      if (bulb) bulb.emissiveIntensity = lit ? 3 : 0.1;
      if (ready) renderer.render(scene, camera);
    }

    function tick(time) {
      draw(lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60);
      lastTime = time;
      frame = requestAnimationFrame(tick);
    }

    function resize() {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
      draw(0, true);
    }

    function getAction(event) {
      const bounds = element.getBoundingClientRect();
      pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2);
      ray.setFromCamera(pointer, camera);
      return ray.intersectObjects(clickable, false)[0]?.object.userData.action;
    }

    function onMove(event) {
      element.style.cursor = getAction(event) ? "pointer" : "";
    }
    function onLeave() {
      pointer.set(0, 0);
      element.style.cursor = "";
    }
    function onClick(event) {
      const action = getAction(event);
      if (action) settings.current.onSelect(action);
    }

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible) frame = requestAnimationFrame(tick);
    });
    sizeObserver.observe(element);
    visibilityObserver.observe(element);
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);
    element.addEventListener("click", onClick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
      element.removeEventListener("click", onClick);
      disposeScene(scene);
      softbox.shadow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      element.classList.remove("is-ready");
    };
  }, []);

  return <div className="studio-canvas" ref={host} />;
}
