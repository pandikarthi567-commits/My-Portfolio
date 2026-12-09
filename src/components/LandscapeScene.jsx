import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const hues = [0xb099ff, 0x63efd1, 0xffa1db];

function makeCrystal(color) {
  const shape = new THREE.Group();
  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const material = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.47, roughness: 0.18, flatShading: true,
    clearcoat: 1, iridescence: 0.35, emissive: color, emissiveIntensity: 0.11,
  });
  const core = new THREE.Mesh(geometry, material);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.48 }),
  );
  core.add(edges);
  core.scale.set(0.86, 1.78, 0.86);
  shape.add(core);
  return shape;
}

function makeRing(radius, color, opacity) {
  return new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.012, 6, 100),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity }),
  );
}

function makeLandscape(scene) {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(250, 250),
    new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 world;
        void main() {
          world = (modelMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
        }`,
      fragmentShader: `
        varying vec3 world;
        void main() {
          vec2 p = world.xz * 0.56;
          vec2 lines = abs(fract(p - 0.5) - 0.5) / max(fwidth(p), vec2(0.0001));
          float grid = 1.0 - min(min(lines.x, lines.y), 1.0);
          float depth = distance(cameraPosition.xz, world.xz);
          float horizon = smoothstep(12.0, 62.0, depth);
          float glow = exp(-dot(world.xz, world.xz) * 0.028);
          vec3 base = mix(vec3(0.033, 0.027, 0.071), vec3(0.16, 0.12, 0.27), glow * 0.72);
          base += grid * (1.0 - horizon) * vec3(0.17, 0.13, 0.31);
          gl_FragColor = vec4(mix(base, vec3(0.12, 0.085, 0.175), horizon), 1.0);
        }`,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.92;
  scene.add(ground);

  for (let row = 0; row < 3; row++) {
    const shape = new THREE.Shape();
    shape.moveTo(-87, -3);
    for (let step = 0; step <= 66; step++) {
      const x = -87 + step * 2.65;
      const height = 1.2 + Math.abs(Math.sin(step * 1.8 + row) * Math.cos(step * 0.43)) * (3.8 + row);
      shape.lineTo(x, height + Math.sin(step * 0.28 + row) * 1.9);
    }
    shape.lineTo(88, -3);
    const ridge = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({
      color: [0x201a35, 0x302440, 0x4a3455][row], fog: false,
    }));
    ridge.position.set(0, -1.92, -22 - row * 11);
    scene.add(ridge);
  }

  const stars = new Float32Array(930);
  for (let i = 0; i < stars.length; i += 3) {
    stars[i] = Math.sin(i * 73.27) * 66;
    stars[i + 1] = 2.2 + Math.abs(Math.cos(i * 31.77)) * 29;
    stars[i + 2] = -17 - Math.abs(Math.sin(i * 13.88)) * 35;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(stars, 3));
  scene.add(new THREE.Points(geometry, new THREE.PointsMaterial({
    color: 0xe6ceff, size: 0.062, transparent: true, opacity: 0.65, fog: false,
  })));
}

export default function LandscapeScene({ active, playing }) {
  const host = useRef(null);
  const settings = useRef({ active, playing });
  useEffect(() => { settings.current = { active, playing }; }, [active, playing]);

  useEffect(() => {
    const element = host.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 160);
    const focus = new THREE.Vector3();
    const cameraGoal = new THREE.Vector3();
    const currentFocus = new THREE.Vector3();
    const pointer = new THREE.Vector2();
    const reduction = matchMedia("(prefers-reduced-motion: reduce)");

    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();

    const light = new THREE.DirectionalLight(0xd9cdff, 4.1);
    light.position.set(-3, 5, 4);
    const rim = new THREE.DirectionalLight(0x79ffe9, 3);
    rim.position.set(4, 1, -5);
    scene.add(light, rim);
    makeLandscape(scene);

    const installation = new THREE.Group();
    scene.add(installation);
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(2.15, 2.28, 0.23, 8),
      new THREE.MeshStandardMaterial({ color: 0x28223e, metalness: 0.62, roughness: 0.26 }),
    );
    pedestal.position.y = -1.73;
    installation.add(pedestal);

    const rings = [1.63, 2.02, 2.54, 3.32].map((radius, index) => {
      const ring = makeRing(radius, index === 0 ? 0xa4ffe5 : 0xb39eff, index > 1 ? 0.35 : 0.83);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -1.59 + index * 0.018;
      installation.add(ring);
      return ring;
    });
    const halo = makeRing(1.42, 0xd2b8ff, 0.9);
    halo.scale.y = 0.91;
    halo.rotation.set(0.74, 0.32, -0.32);
    installation.add(halo);
    const tiltedHalo = makeRing(1.78, 0x92ffe8, 0.56);
    tiltedHalo.rotation.set(1.24, -0.25, 0.44);
    installation.add(tiltedHalo);

    const cores = hues.map(makeCrystal);
    cores.forEach((core) => installation.add(core));
    const fragments = Array.from({ length: 12 }, (_, index) => {
      const fragment = makeCrystal(hues[index % hues.length]);
      fragment.scale.setScalar(index % 3 === 0 ? 0.18 : 0.09);
      installation.add(fragment);
      return fragment;
    });
    let frame = 0;
    let last = 0;
    let time = 0;

    function draw(delta, jump = false) {
      const { active: selected, playing: moving } = settings.current;
      const index = selected < 0 ? 0 : selected;
      const animate = moving && !reduction.matches;
      if (animate) time += delta;
      const smooth = jump || !animate ? 1 : 1 - Math.exp(-4 * delta);
      const compact = camera.aspect < 1.15;
      const offset = animate ? pointer.x * 0.45 : 0;
      const distance = selected < 0 ? 10.4 : 8.9;
      cameraGoal.set((compact ? 1.25 : 2.8) + offset, 2.65 + (animate ? pointer.y * 0.36 : 0), distance);
      focus.set(compact ? 0 : -2.1, 0.05, 0);
      camera.position.lerp(cameraGoal, smooth);
      currentFocus.lerp(focus, smooth);
      camera.lookAt(currentFocus);
      cores.forEach((core, i) => {
        core.visible = i === index;
        core.rotation.set(0.12, time * 0.53 + i * 0.44, -0.19 + Math.sin(time * 0.7) * 0.08);
        core.position.y = 0.12 + Math.sin(time * 1.23) * 0.16;
      });
      halo.rotation.y = 0.32 + Math.sin(time * 0.49) * 0.43;
      tiltedHalo.rotation.z = 0.44 + time * 0.27;
      rings[0].material.color.setHex(hues[index]);
      fragments.forEach((fragment, i) => {
        const angle = i * Math.PI / 6 + time * (i % 2 ? 0.11 : -0.08);
        const radius = 2.25 + (i % 4) * 0.28;
        fragment.position.set(Math.cos(angle) * radius, -0.72 + (i % 3) * 0.56 + Math.sin(time + i) * 0.17, Math.sin(angle) * radius);
        fragment.rotation.set(angle, -angle * 0.65, 0.35);
      });
      renderer.render(scene, camera);
    }

    function tick(timestamp) {
      const delta = last ? Math.min((timestamp - last) / 1000, 0.04) : 1 / 60;
      last = timestamp;
      draw(delta);
      frame = requestAnimationFrame(tick);
    }

    function resize() {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
      draw(0, true);
      element.classList.add("scene-loaded");
    }

    function follow(event) {
      if (event.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    }

    function resetPointer() { pointer.set(0, 0); }

    const size = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    size.observe(element);
    visibility.observe(element);
    element.addEventListener("pointermove", follow);
    element.addEventListener("pointerleave", resetPointer);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      element.removeEventListener("pointermove", follow);
      element.removeEventListener("pointerleave", resetPointer);
      scene.traverse((object) => {
        object.geometry?.dispose();
        object.material?.dispose();
      });
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      element.classList.remove("scene-loaded");
    };
  }, []);

  return <div className="landscape-canvas" ref={host} aria-hidden="true" />;
}
