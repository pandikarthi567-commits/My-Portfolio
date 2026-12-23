import { ThreeHeroSceneLabels as labels } from "../../data/heroData";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const CAMERA_PRESETS = {
  studio: { pos: [0.2, 1.35, 4.7], lookAt: [0, -0.05, 0] },
  desk: { pos: [-0.9, 0.9, 3.2], lookAt: [-0.15, 0.08, -0.15] },
  core: { pos: [1.55, 0.72, 2.35], lookAt: [0.85, 0.2, 0.02] },
};

export default function ThreeHeroScene({
  isDark = true,
  lampOn = true,
  cameraPreset = "studio",
  isAnimating = true,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({ lampOn, cameraPreset, isAnimating, isDark });

  useEffect(() => {
    stateRef.current = { lampOn, cameraPreset, isAnimating, isDark };
  }, [lampOn, cameraPreset, isAnimating, isDark]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 440;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.studio.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Post-processing Bloom (Blender Eevee style glow)
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const initialLampOn = stateRef.current.lampOn;
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      isDark ? 0.52 : 0.22,
      0.55,
      0.65
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    // Studio Lighting
    const ambient = new THREE.AmbientLight(isDark ? 0xdbeafe : 0xfff8eb, isDark ? 0.65 : 1.15);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xfbbf24, initialLampOn ? 24 : 4, 18);
    keyLight.position.set(2.4, 2.8, 3.2);
    scene.add(keyLight);

    const deskLampSpot = new THREE.SpotLight(0xfde68a, initialLampOn ? 18 : 0, 10, Math.PI / 4, 0.55, 1.2);
    deskLampSpot.position.set(1.0, 0.55, -0.05);
    deskLampSpot.target.position.set(0.2, -0.5, 0.15);
    scene.add(deskLampSpot);
    scene.add(deskLampSpot.target);

    const rimLight = new THREE.PointLight(0x38bdf8, 16, 20);
    rimLight.position.set(-3.5, 1.4, 2.2);
    scene.add(rimLight);

    const backLight = new THREE.PointLight(0x818cf8, 12, 20);
    backLight.position.set(0, 3.2, -3.8);
    scene.add(backLight);

    // Root Group for interactive orbit & float
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle reflective stage disc under the desk
    const stageGeo = new THREE.CylinderGeometry(2.55, 2.7, 0.06, 64);
    const stageMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x0b0e16 : 0xd6d3cd,
      metalness: 0.75,
      roughness: 0.25,
    });
    const stageDisc = new THREE.Mesh(stageGeo, stageMat);
    stageDisc.position.y = -1.78;
    rootGroup.add(stageDisc);

    const stageRingGeo = new THREE.TorusGeometry(2.62, 0.015, 12, 96);
    const stageRingMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.55,
    });
    const stageRing = new THREE.Mesh(stageRingGeo, stageRingMat);
    stageRing.rotation.x = Math.PI / 2;
    stageRing.position.y = -1.74;
    rootGroup.add(stageRing);

    // Load Blender/GLTF 3D Studio Scene
    let mixer = null;
    let lampBulbMat = null;
    let studioModel = null;

    const loader = new GLTFLoader();
    loader.load(
      "/models/studio_scene.glb",
      (gltf) => {
        studioModel = gltf.scene;
        studioModel.scale.setScalar(1.02);
        studioModel.position.set(0, -0.45, 0);

        studioModel.traverse((child) => {
          if (child.isMesh && child.material && child.material.name === "LampBulbGlow") {
            lampBulbMat = child.material;
          }
        });

        rootGroup.add(studioModel);

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(studioModel);
          gltf.animations.forEach((clip) => {
            const action = mixer.clipAction(clip);
            action.play();
          });
        }
      },
      undefined,
      (err) => {
        console.error("Failed to load /models/studio_scene.glb:", err);
      }
    );

    // Orbiting Holographic Energy Rings around Studio
    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.014, 14, 120),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42 })
    );
    orbitRing1.rotation.x = Math.PI / 2.4;
    orbitRing1.rotation.y = 0.25;
    rootGroup.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.012, 14, 120),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.32 })
    );
    orbitRing2.rotation.x = -Math.PI / 2.8;
    orbitRing2.rotation.z = 0.35;
    rootGroup.add(orbitRing2);

    // Floating 3D Satellites
    const satellites = [];
    const satColors = [0xfbbf24, 0x38bdf8, 0xa855f7, 0x34d399];
    for (let i = 0; i < 4; i++) {
      const geo =
        i % 2 === 0
          ? new THREE.OctahedronGeometry(0.11, 0)
          : new THREE.BoxGeometry(0.14, 0.14, 0.14);
      const mat = new THREE.MeshStandardMaterial({
        color: satColors[i],
        metalness: 0.65,
        roughness: 0.2,
        emissive: satColors[i],
        emissiveIntensity: 0.65,
      });
      const mesh = new THREE.Mesh(geo, mat);
      rootGroup.add(mesh);
      satellites.push({
        mesh,
        radius: 2.35 + (i % 2) * 0.28,
        speed: 0.45 + i * 0.12,
        offset: (i * Math.PI) / 2,
      });
    }

    // 3D Particle Starfield
    const particleCount = 280;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 13;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0xfde68a : 0xd97706,
      size: 0.036,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer tracking + drag-to-orbit
    let targetX = 0;
    let targetY = 0;
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let dragOffset = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = nx * 0.38;
      targetY = ny * 0.24;

      if (isDragging) {
        dragOffset.y += (e.clientX - prevPointer.x) * 0.008;
        dragOffset.x += (e.clientY - prevPointer.y) * 0.006;
        dragOffset.x = Math.max(-0.55, Math.min(0.65, dragOffset.x));
        prevPointer = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Smooth camera target vectors
    const currentLookAt = new THREE.Vector3(...CAMERA_PRESETS.studio.lookAt);
    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();

    // Animation Loop
    let frameId;
    const clock = new THREE.Clock();
    let elapsedAccum = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const { lampOn: isLamp, cameraPreset: preset, isAnimating: playing, isDark: dark } =
        stateRef.current;

      if (playing) {
        elapsedAccum += delta;
        if (mixer) mixer.update(delta);
      }

      // Dynamic Lamp & Bloom control
      keyLight.intensity += ((isLamp ? 24 : 5) - keyLight.intensity) * 0.08;
      deskLampSpot.intensity += ((isLamp ? 20 : 0) - deskLampSpot.intensity) * 0.08;
      bloomPass.strength += ((dark ? (isLamp ? 0.52 : 0.25) : 0.18) - bloomPass.strength) * 0.08;
      if (lampBulbMat) {
        lampBulbMat.emissiveIntensity += ((isLamp ? 2.8 : 0.15) - lampBulbMat.emissiveIntensity) * 0.1;
      }

      // Camera Preset Interpolation
      const cfg = CAMERA_PRESETS[preset] || CAMERA_PRESETS.studio;
      desiredPos.set(...cfg.pos);
      desiredLook.set(...cfg.lookAt);
      camera.position.lerp(desiredPos, 0.06);
      currentLookAt.lerp(desiredLook, 0.06);
      camera.lookAt(currentLookAt);

      // Orbit & Floating choreography
      rootGroup.rotation.y += (targetX + dragOffset.y + Math.sin(elapsedAccum * 0.25) * 0.18 - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetY * 0.45 + dragOffset.x - rootGroup.rotation.x) * 0.06;
      rootGroup.position.y = Math.sin(elapsedAccum * 1.1) * 0.06;

      orbitRing1.rotation.z = elapsedAccum * 0.22;
      orbitRing2.rotation.z = -elapsedAccum * 0.18;
      stageRing.rotation.z = elapsedAccum * 0.15;

      satellites.forEach((sat) => {
        const angle = elapsedAccum * sat.speed + sat.offset;
        sat.mesh.position.set(
          Math.cos(angle) * sat.radius,
          Math.sin(angle * 1.4) * 0.55 + 0.1,
          Math.sin(angle) * sat.radius
        );
        sat.mesh.rotation.x += delta * 1.1;
        sat.mesh.rotation.y += delta * 1.3;
      });

      particles.rotation.y = elapsedAccum * 0.035;
      particles.rotation.x = Math.sin(elapsedAccum * 0.08) * 0.08;

      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDark]);

  return (
    <div
      ref={mountRef}
      className="w-full h-[360px] sm:h-[420px] lg:h-[450px] cursor-grab active:cursor-grabbing select-none"
      title={labels.dragToOrbit3DBlenderThreeJsStudio}
    />
  );
}
