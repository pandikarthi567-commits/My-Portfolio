import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "../../context/ThemeContext";

export default function Global3DBackground() {
  const { isDark } = useTheme();
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(isDark ? 0x07080c : 0xf4f2ed, 0.032);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 120);
    camera.position.set(0, 1.2, 12);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // Ambient & Point Lights
    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.55 : 0.9);
    scene.add(ambient);

    const amberLight = new THREE.PointLight(0xfbbf24, 28, 45);
    amberLight.position.set(6, 5, 8);
    scene.add(amberLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 22, 45);
    cyanLight.position.set(-7, -3, -6);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 20, 45);
    indigoLight.position.set(4, 2, -22);
    scene.add(indigoLight);

    // 1. Deep 3D Particle Galaxy (1,000+ particles distributed along Z-depth)
    const starCount = 1000;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0xfbbf24),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0xa855f7),
      new THREE.Color(isDark ? 0xf8fafc : 0x475569),
    ];

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 44;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      starPositions[i * 3 + 2] = 15 - Math.random() * 65;

      const c = palette[i % palette.length];
      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.8 : 0.5,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 2. Infinite-feel 3D Wireframe Floor Grid
    const grid = new THREE.GridHelper(
      80,
      48,
      isDark ? 0xf59e0b : 0xd97706,
      isDark ? 0x1e293b : 0xcbd5e1
    );
    grid.position.y = -5.5;
    grid.position.z = -15;
    grid.material.transparent = true;
    grid.material.opacity = isDark ? 0.22 : 0.28;
    scene.add(grid);

    // 3. Floating 3D Geometric Sculptures along the scroll path
    const floaters = [];
    const floaterConfigs = [
      { type: "ico", pos: [-6.5, 2.5, 2], color: 0xfbbf24, scale: 1.1 },
      { type: "torus", pos: [7, -1.5, -6], color: 0x38bdf8, scale: 1.2 },
      { type: "octa", pos: [-7.5, -1.8, -14], color: 0x818cf8, scale: 1.3 },
      { type: "torus", pos: [6.5, 3, -22], color: 0xfbbf24, scale: 1.4 },
      { type: "ico", pos: [-5.5, 2.2, -30], color: 0x34d399, scale: 1.2 },
      { type: "octa", pos: [6, -2, -38], color: 0xf43f5e, scale: 1.3 },
    ];

    floaterConfigs.forEach((cfg, idx) => {
      let geo;
      if (cfg.type === "ico") geo = new THREE.IcosahedronGeometry(cfg.scale, 0);
      else if (cfg.type === "torus") geo = new THREE.TorusGeometry(cfg.scale, 0.26, 16, 48);
      else geo = new THREE.OctahedronGeometry(cfg.scale, 0);

      const mat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        metalness: 0.7,
        roughness: 0.2,
        wireframe: idx % 2 === 0,
        transparent: true,
        opacity: idx % 2 === 0 ? 0.38 : 0.72,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...cfg.pos);
      scene.add(mesh);
      floaters.push({ mesh, baseY: cfg.pos[1], speed: 0.4 + idx * 0.12 });
    });

    // 4. Glowing 3D Scroll-Path Helix Ribbon
    const helixPoints = [];
    for (let i = 0; i <= 140; i++) {
      const angle = i * 0.22;
      const z = 10 - i * 0.42;
      const radius = 5.8 + Math.sin(i * 0.15) * 1.2;
      helixPoints.push(
        new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * 2.4, z)
      );
    }
    const helixCurve = new THREE.CatmullRomCurve3(helixPoints);
    const helixGeo = new THREE.TubeGeometry(helixCurve, 180, 0.035, 8, false);
    const helixMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0xfbbf24 : 0xd97706,
      transparent: true,
      opacity: isDark ? 0.24 : 0.18,
    });
    const helixMesh = new THREE.Mesh(helixGeo, helixMat);
    scene.add(helixMesh);

    // Pointer + Scroll tracking
    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const onPointerMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = clock.getElapsedTime();

      // Scroll-driven 3D camera flight
      const targetZ = 12 - scrollProgress * 40;
      const targetX = mouseX * 1.3 + Math.sin(scrollProgress * Math.PI * 2) * 1.4;
      const targetY = 1.2 - mouseY * 0.8;

      camera.position.z += (targetZ - camera.position.z) * 0.06;
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, camera.position.z - 12);
      camera.rotation.z += (-mouseX * 0.045 - camera.rotation.z) * 0.04;

      // Animate stars, helix & floaters
      stars.rotation.z = t * 0.015;
      helixMesh.rotation.z = t * 0.06;
      floaters.forEach((f, idx) => {
        f.mesh.rotation.x = t * f.speed * 0.5;
        f.mesh.rotation.y = t * f.speed * 0.7;
        f.mesh.position.y = f.baseY + Math.sin(t * 0.8 + idx) * 0.55;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      starGeo.dispose();
      starMat.dispose();
      helixGeo.dispose();
      helixMat.dispose();
      grid.geometry.dispose();
      grid.material.dispose();
      floaters.forEach((f) => {
        f.mesh.geometry.dispose();
        f.mesh.material.dispose();
      });
      renderer.dispose();
    };
  }, [isDark]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
