import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

// Minimal FileReader polyfill for Node.js so GLTFExporter binary: true works
if (typeof globalThis.FileReader === "undefined") {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        if (this.onloadend) this.onloadend({ target: this });
        if (this.onload) this.onload({ target: this });
      });
    }
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buf) => {
        const b64 = Buffer.from(buf).toString("base64");
        this.result = `data:${blob.type || "application/octet-stream"};base64,${b64}`;
        if (this.onloadend) this.onloadend({ target: this });
        if (this.onload) this.onload({ target: this });
      });
    }
  };
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "public", "models");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "studio_scene.glb");

const scene = new THREE.Scene();
scene.name = "DeveloperStudioScene";

const root = new THREE.Group();
root.name = "StudioRoot";
scene.add(root);

// PBR Materials (matching Blender Principled BSDF setup)
const matDesk = new THREE.MeshStandardMaterial({
  name: "DeskWoodDark",
  color: 0x181b24,
  metalness: 0.2,
  roughness: 0.42,
});
const matMetal = new THREE.MeshStandardMaterial({
  name: "AnodizedMetal",
  color: 0x2c3342,
  metalness: 0.85,
  roughness: 0.24,
});
const matAccent = new THREE.MeshStandardMaterial({
  name: "AmberAccent",
  color: 0xfbbf24,
  metalness: 0.75,
  roughness: 0.2,
  emissive: 0xf59e0b,
  emissiveIntensity: 0.8,
});
const matScreenMain = new THREE.MeshStandardMaterial({
  name: "MainScreenCode",
  color: 0x081829,
  metalness: 0.1,
  roughness: 0.15,
  emissive: 0x38bdf8,
  emissiveIntensity: 1.5,
});
const matScreenSide = new THREE.MeshStandardMaterial({
  name: "SideScreenUI",
  color: 0x1d1106,
  metalness: 0.1,
  roughness: 0.15,
  emissive: 0xfbbf24,
  emissiveIntensity: 1.35,
});
const matLampGlow = new THREE.MeshStandardMaterial({
  name: "LampBulbGlow",
  color: 0xfff3c4,
  metalness: 0.0,
  roughness: 0.1,
  emissive: 0xfbbf24,
  emissiveIntensity: 2.8,
});
const matKeycap = new THREE.MeshStandardMaterial({
  name: "KeycapDark",
  color: 0x1f2430,
  metalness: 0.25,
  roughness: 0.5,
});
const matKeyGlow = new THREE.MeshStandardMaterial({
  name: "KeyboardRGB",
  color: 0x38bdf8,
  emissive: 0x38bdf8,
  emissiveIntensity: 1.1,
});
const matMug = new THREE.MeshStandardMaterial({
  name: "CeramicMug",
  color: 0xf3efe6,
  metalness: 0.05,
  roughness: 0.25,
});
const matHoloCore = new THREE.MeshStandardMaterial({
  name: "HoloCore",
  color: 0xfbbf24,
  metalness: 0.9,
  roughness: 0.12,
  emissive: 0xf59e0b,
  emissiveIntensity: 1.4,
});

function addBox(name, w, h, d, x, y, z, mat, rx = 0, ry = 0, rz = 0, parent = root) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.name = name;
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  parent.add(mesh);
  return mesh;
}

// 1. Desk Tabletop & Frame
addBox("DeskTop", 3.4, 0.11, 1.7, 0, -0.55, 0, matDesk);
addBox("DeskTrimFront", 3.42, 0.025, 0.03, 0, -0.55, 0.855, matAccent);
[
  [-1.55, -0.72],
  [1.55, -0.72],
  [-1.55, 0.72],
  [1.55, 0.72],
].forEach(([lx, lz], idx) => {
  addBox(`DeskLeg_${idx}`, 0.09, 1.15, 0.09, lx, -1.18, lz, matMetal);
});

// 2. Primary Ultrawide Monitor
addBox("MainStandBase", 0.56, 0.035, 0.36, 0, -0.48, -0.35, matMetal);
addBox("MainStandNeck", 0.1, 0.45, 0.07, 0, -0.24, -0.42, matMetal);
addBox("MainMonitorFrame", 1.68, 0.94, 0.06, 0, 0.24, -0.38, matMetal);
addBox("MainMonitorScreen", 1.58, 0.84, 0.02, 0, 0.24, -0.345, matScreenMain);
// Code lines bars on main screen
for (let i = 0; i < 6; i++) {
  const barW = 0.45 + ((i * 37) % 50) / 100;
  addBox(
    `CodeBar_${i}`,
    barW,
    0.04,
    0.015,
    -0.62 + barW / 2,
    0.48 - i * 0.11,
    -0.33,
    i % 2 === 0 ? matAccent : matKeyGlow
  );
}

// 3. Secondary Angled Monitor
const sideMonGroup = new THREE.Group();
sideMonGroup.name = "SideMonitorGroup";
sideMonGroup.position.set(-1.18, 0.16, -0.14);
sideMonGroup.rotation.y = 0.46;
root.add(sideMonGroup);
addBox("SideStand", 0.08, 0.42, 0.08, 0, -0.4, -0.05, matMetal, 0, 0, 0, sideMonGroup);
addBox("SideMonitorFrame", 0.98, 0.72, 0.05, 0, 0, 0, matMetal, 0, 0, 0, sideMonGroup);
addBox("SideMonitorScreen", 0.89, 0.63, 0.02, 0, 0, 0.025, matScreenSide, 0, 0, 0, sideMonGroup);

// 4. Desk Mat, Mechanical Keyboard & Mouse
addBox("DeskMat", 1.52, 0.014, 0.66, -0.05, -0.488, 0.24, matMetal);
addBox("KeyboardBody", 0.82, 0.038, 0.29, -0.12, -0.465, 0.24, matKeycap);
addBox("KeyboardUnderGlow", 0.84, 0.012, 0.31, -0.12, -0.478, 0.24, matKeyGlow);
addBox("MouseBody", 0.13, 0.036, 0.21, 0.48, -0.465, 0.26, matKeycap);

// 5. Articulated Studio Desk Lamp
const lampGroup = new THREE.Group();
lampGroup.name = "StudioLamp";
lampGroup.position.set(1.22, -0.48, -0.28);
root.add(lampGroup);
addBox("LampBase", 0.26, 0.04, 0.26, 0, 0.02, 0, matMetal, 0, 0, 0, lampGroup);
addBox("LampArm1", 0.045, 0.56, 0.045, 0.05, 0.28, -0.04, matMetal, 0.2, 0, -0.18, lampGroup);
addBox("LampArm2", 0.04, 0.46, 0.04, -0.08, 0.64, 0.06, matMetal, -0.45, 0, 0.4, lampGroup);
addBox("LampHead", 0.24, 0.11, 0.3, -0.22, 0.76, 0.16, matMetal, 0.35, -0.35, 0.1, lampGroup);
addBox("LampBulb", 0.18, 0.03, 0.22, -0.22, 0.71, 0.17, matLampGlow, 0.35, -0.35, 0.1, lampGroup);

// 6. Coffee Mug
const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.078, 0.18, 24), matMug);
mug.name = "CoffeeMug";
mug.position.set(0.86, -0.4, 0.25);
root.add(mug);

// 7. Floating Holographic Polyhedral Core (Animated!)
const holoCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), matHoloCore);
holoCore.name = "FloatingHoloCore";
holoCore.position.set(0.92, 0.24, 0.05);
root.add(holoCore);

const holoRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.016, 12, 48), matKeyGlow);
holoRing.name = "HoloRing";
holoRing.position.set(0.92, 0.24, 0.05);
holoRing.rotation.x = Math.PI / 2.6;
root.add(holoRing);

// 8. Studio Speaker Towers (Left & Right)
[-1.42, 1.42].forEach((sx, i) => {
  const spk = addBox(`Speaker_${i}`, 0.22, 0.36, 0.24, sx, -0.31, -0.42, matMetal);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 20), matAccent);
  cone.name = `SpeakerCone_${i}`;
  cone.rotation.x = Math.PI / 2;
  cone.position.set(sx, -0.28, -0.29);
  root.add(cone);
});

// Keyframe Animation Clip for GLTF (FloatingHoloCore + HoloRing + StudioRoot gentle breath)
const times = [0, 1.5, 3.0];
const corePosTrack = new THREE.VectorKeyframeTrack(
  "FloatingHoloCore.position",
  times,
  [0.92, 0.20, 0.05, 0.92, 0.36, 0.05, 0.92, 0.20, 0.05]
);
const q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0));
const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, Math.PI * 0.75, 0.4));
const q2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI * 2, Math.PI * 1.5, 0));
const coreRotTrack = new THREE.QuaternionKeyframeTrack(
  "FloatingHoloCore.quaternion",
  times,
  [q0.x, q0.y, q0.z, q0.w, q1.x, q1.y, q1.z, q1.w, q2.x, q2.y, q2.z, q2.w]
);
const ringPosTrack = new THREE.VectorKeyframeTrack(
  "HoloRing.position",
  times,
  [0.92, 0.20, 0.05, 0.92, 0.36, 0.05, 0.92, 0.20, 0.05]
);
const studioClip = new THREE.AnimationClip("StudioIdleLoop", 3.0, [
  corePosTrack,
  coreRotTrack,
  ringPosTrack,
]);
scene.animations = [studioClip];

const exporter = new GLTFExporter();
exporter.parse(
  scene,
  (result) => {
    const buffer = Buffer.from(result);
    fs.writeFileSync(outFile, buffer);
    console.log(`Generated ${outFile} (${(buffer.byteLength / 1024).toFixed(1)} KB)`);
  },
  (err) => {
    console.error("GLTF export error:", err);
    process.exit(1);
  },
  { binary: true, animations: [studioClip] }
);
