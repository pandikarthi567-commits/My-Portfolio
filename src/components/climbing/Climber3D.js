import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import hikerUrl from "../../assets/hiker-rigged.glb?url";

const size = 300;
const resolution = 600;
const characterScale = 130;
const axis = new THREE.Vector3(0, 1, 0);
const depthAxis = new THREE.Vector3(0, 0, 1);
const palmReach = 11;
// Two-bone inverse kinematics. The wrist or ankle stays on its target,
// while the elbow or knee bends toward its anatomical pole.
export function bendJoint(start, end, first, second, pole) {
  const direction = end.clone().sub(start);
  const distance = Math.max(.001, direction.length());
  direction.divideScalar(distance);
  const reach = THREE.MathUtils.clamp(distance, Math.abs(first - second) + .001, first + second - .001);
  const along = (first * first - second * second + reach * reach) / (2 * reach);
  const offset = Math.sqrt(Math.max(0, first * first - along * along));
  const normal = pole.clone().addScaledVector(direction, -pole.dot(direction));
  if (normal.lengthSq() < .0001) normal.set(0, 0, 1).cross(direction);
  normal.normalize();
  return start.clone().addScaledVector(direction, along).addScaledVector(normal, offset);
}

// The downloaded skeleton has wrist bones but no individual finger bones.
// Curl the weighted finger vertices in each hand's bind space into a tool grip.
// The palm and wrist keep their original position and skin weights.
function curlFingers(mesh) {
  const positions = mesh.geometry.getAttribute("position");
  const indices = mesh.geometry.getAttribute("skinIndex");
  const weights = mesh.geometry.getAttribute("skinWeight");
  const handBones = mesh.skeleton.bones
    .map((bone, index) => ({ bone, index }))
    .filter(({ bone }) => bone.name === "LeftHand" || bone.name === "RightHand");
  const vertex = new THREE.Vector3();
  for (const { index } of handBones) {
    const intoHand = mesh.skeleton.boneInverses[index];
    const fromHand = intoHand.clone().invert();
    for (let i = 0; i < positions.count; i++) {
      let influence = 0;
      for (let component = 0; component < 4; component++) {
        if (indices.getComponent(i, component) === index) influence += weights.getComponent(i, component);
      }
      if (influence < .35) continue;
      vertex.fromBufferAttribute(positions, i).applyMatrix4(intoHand);
      const length = Math.max(0, vertex.y - 9);
      if (!length) continue;
      const angle = Math.min(2.55, length / 6);
      const strength = THREE.MathUtils.smoothstep(influence, .35, .95);
      vertex.y += (9 + 6 * Math.sin(angle) - vertex.y) * strength;
      vertex.z -= 6 * (1 - Math.cos(angle)) * strength;
      vertex.applyMatrix4(fromHand);
      positions.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
  }
  positions.needsUpdate = true;
  mesh.geometry.computeVertexNormals();
  mesh.geometry.computeBoundingBox();
  mesh.geometry.computeBoundingSphere();
}

// Find the front of each boot from the actual skinned model, in its original
// bind pose. Use a spot on the sole near the visible toe as the terrain anchor.
function findBootAnchor(mesh, side) {
  const footIndex = mesh.skeleton.bones.findIndex(bone => bone.name === `${side}Foot`);
  const toeIndex = mesh.skeleton.bones.findIndex(bone => bone.name === `${side}ToeBase`);
  const positions = mesh.geometry.getAttribute("position");
  const indices = mesh.geometry.getAttribute("skinIndex");
  const weights = mesh.geometry.getAttribute("skinWeight");
  const vertices = [];
  let farthest = -Infinity;
  for (let i = 0; i < positions.count; i++) {
    let influence = 0;
    for (let component = 0; component < 4; component++) {
      const joint = indices.getComponent(i, component);
      if (joint === footIndex || joint === toeIndex) influence += weights.getComponent(i, component);
    }
    if (influence < .75) continue;
    const vertex = new THREE.Vector3().fromBufferAttribute(positions, i);
    farthest = Math.max(farthest, vertex.z);
    vertices.push(vertex);
  }
  const front = vertices.filter(vertex => vertex.z >= farthest - .025);
  if (!front.length) throw new Error(`Missing ${side} boot geometry`);
  const bottom = Math.min(...front.map(vertex => vertex.y));
  const tip = front.filter(vertex => vertex.y <= bottom + .012);
  const contact = tip.reduce((sum, vertex) => sum.add(vertex), new THREE.Vector3()).divideScalar(tip.length);
  return contact.applyMatrix4(mesh.skeleton.boneInverses[footIndex]);
}

export function createHumanRig(model, scene) {
  const bones = new Map();
  const bootAnchors = new Map();
  model.traverse(node => {
    if (node.isBone) bones.set(node.name, node);
    if (node.isSkinnedMesh) {
      node.frustumCulled = false;
      for (const side of ["Left", "Right"]) bootAnchors.set(side, findBootAnchor(node, side));
      curlFingers(node);
    }
  });
  const hips = bones.get("Hips");
  if (!hips) throw new Error("The hiker asset has no humanoid skeleton");

  // The original asset faces +Z. Rotate it to face the rock on the right,
  // then centre the entire skeleton at the hip used by the climbing route.
  const root = new THREE.Group();
  const rig = new THREE.Group();
  rig.scale.setScalar(characterScale);
  rig.rotation.y = Math.PI / 2;
  rig.add(model);
  root.add(rig);
  scene.add(root);
  scene.updateMatrixWorld(true);
  const position = bone => bone.getWorldPosition(new THREE.Vector3());
  rig.position.sub(position(hips));
  scene.updateMatrixWorld(true);
  const rest = [...bones.values()].map(bone => ({ bone, rotation: bone.quaternion.clone() }));

  function chain(names) {
    const [upper, lower, end] = names.map(name => bones.get(name));
    if (!upper || !lower || !end) throw new Error(`Missing hiker joint: ${names.join(", ")}`);
    return { upper, lower, end,
      first: position(upper).distanceTo(position(lower)),
      second: position(lower).distanceTo(position(end)),
    };
  }

  const limbs = ["Left", "Right"].map((side, i) => {
    const leg = chain([`${side}UpLeg`, `${side}Leg`, `${side}Foot`]);
    return {
      depth: i === 0 ? -1 : 1,
      arm: chain([`${side}Arm`, `${side}ForeArm`, `${side}Hand`]),
      leg,
      bootAnchor: bootAnchors.get(side),
      bootRotation: leg.end.getWorldQuaternion(new THREE.Quaternion()),
      bootScale: leg.end.getWorldScale(new THREE.Vector3()),
    };
  });

  function aimBone(bone, child, target) {
    const origin = position(bone);
    const from = position(child).sub(origin).normalize();
    const to = target.clone().sub(origin).normalize();
    if (from.lengthSq() < .01 || to.lengthSq() < .01) return;
    const swing = new THREE.Quaternion().setFromUnitVectors(from, to);
    const world = bone.getWorldQuaternion(new THREE.Quaternion()).premultiply(swing);
    const parent = bone.parent.getWorldQuaternion(new THREE.Quaternion());
    bone.quaternion.copy(parent.invert().multiply(world));
    bone.updateWorldMatrix(false, true);
  }

  function solve(chain, target, pole) {
    const start = position(chain.upper);
    const joint = bendJoint(start, target, chain.first, chain.second, pole);
    aimBone(chain.upper, chain.lower, joint);
    aimBone(chain.lower, chain.end, target);
  }

  function alignHand(bone, palmDirection) {
    const world = bone.getWorldQuaternion(new THREE.Quaternion());
    const forward = axis.clone().applyQuaternion(world);
    world.premultiply(new THREE.Quaternion().setFromUnitVectors(forward, palmDirection));
    const parent = bone.parent.getWorldQuaternion(new THREE.Quaternion());
    bone.quaternion.copy(parent.invert().multiply(world));
    bone.updateWorldMatrix(false, true);
  }

  return {
    pose({ hip, hands, feet, tilt, rope, bootPressure }, wall) {
      for (const { bone, rotation } of rest) bone.quaternion.copy(rotation);
      root.position.set(0, 0, 0);
      root.rotation.set(0, 0, -(tilt + .18 * rope));
      root.updateMatrixWorld(true);
      const local = (point, depth) => new THREE.Vector3(point[0] - hip[0], hip[1] - point[1], depth);
      const palmDirection = new THREE.Vector3(.8, .6, 0).normalize();
      const targets = limbs.map(({ depth, arm, leg, bootAnchor, bootRotation, bootScale }, i) => {
        const palm = local(hands[i], depth * 12);
        const wrist = palm.clone().addScaledVector(palmDirection, -palmReach);
        const contact = local(feet[i], depth * 11);
        // Roll the free boot off its toe, keeping the loaded sole steady.
        const swing = 1 - (bootPressure?.[i] ?? 1);
        const pitch = .16 * rope + swing * .34;
        const rotation = new THREE.Quaternion().setFromAxisAngle(depthAxis, pitch).multiply(bootRotation);
        const offset = bootAnchor.clone().multiply(bootScale).applyQuaternion(rotation);
        const ankle = contact.clone().sub(offset);
        return { arm, leg, wrist, ankle, rotation, depth, pressure: bootPressure?.[i] ?? 0 };
      });

      // Shift the pelvis to keep all four extremities within skeletal reach.
      // Each position is evaluated in world space: planted points never follow
      // the hips as the climber transfers weight to the next hold.
      const lowest = Math.min(...targets.map(target => target.ankle.y));
      const weights = targets.map(target => target.pressure ** 3 * Math.exp((lowest - target.ankle.y) / 20));
      const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
      // Hard contact constraints always take precedence over pose preferences.
      function constrainReach() {
        let maximumExcess = 0;
        for (const { arm, leg, wrist, ankle } of targets) {
          for (const [chain, target] of [[arm, wrist], [leg, ankle]]) {
            const delta = target.clone().sub(position(chain.upper));
            const excess = delta.length() - (chain.first + chain.second - 1);
            if (excess <= 0) continue;
            maximumExcess = Math.max(maximumExcess, excess);
            root.position.addScaledVector(delta.normalize(), excess);
            root.updateMatrixWorld(true);
          }
        }
        return maximumExcess;
      }

      const previousRoot = new THREE.Vector3();
      for (let iteration = 0; iteration < 32; iteration++) {
        previousRoot.copy(root.position);
        if (wall && bootPressure) {
          // Keep the torso close to the contour as the body moves upward.
          const chest = position(bones.get("Spine"));
          const surface = wall(hip[1] - chest.y, 6);
          const clearance = surface + 10 - (hip[0] + chest.x);
          root.position.x += clearance * .24 - root.position.x * .16;
          root.position.y *= .65;
          root.updateMatrixWorld(true);
        }
        if (totalWeight > 0) {
          // Support transfers gradually between planted boots. Favor the lower
          // foot so its leg straightens and pushes instead of staying curled.
          const correction = new THREE.Vector3();
          targets.forEach((support, i) => {
            const direction = position(support.leg.upper).sub(support.ankle);
            const minimum = (support.leg.first + support.leg.second) * .81;
            const shortage = minimum - direction.length();
            if (shortage <= 0) return;
            direction.y = Math.max(direction.y, 35);
            correction.addScaledVector(direction.normalize(), shortage * weights[i] / totalWeight);
          });
          root.position.addScaledVector(correction, .28);
          root.updateMatrixWorld(true);
        }
        constrainReach();
        if (root.position.distanceToSquared(previousRoot) < .00001) break;
      }
      // Finish by resolving all four reaches without pushing the torso away
      // from its attainable grip. This prevents a straight leg from pulling
      // the opposite hand off its ice axe.
      for (let iteration = 0; iteration < 80; iteration++) {
        if (constrainReach() < .001) break;
      }

      for (const { arm, leg, wrist, ankle, rotation, depth } of targets) {
        solve(arm, wrist, new THREE.Vector3(-.65, -1, depth * .55));
        alignHand(arm.end, palmDirection);
        solve(leg, ankle, new THREE.Vector3(1, .05, depth * (bootPressure ? .36 : .55)));
        const parent = leg.end.parent.getWorldQuaternion(new THREE.Quaternion());
        leg.end.quaternion.copy(parent.invert().multiply(rotation));
        leg.end.updateWorldMatrix(false, true);
      }
      const pelvis = position(hips);
      const head = position(bones.get("head_end"));
      return {
        hip: [hip[0] + pelvis.x, hip[1] - pelvis.y],
        head: [hip[0] + head.x, hip[1] - head.y],
      };
    },
  };
}

// Grab3D's high-detail Hiker, CC0 1.0. Rigged mesh with 24 humanoid bones.
// https://grab3d.com/models/characters/hiker/
export async function createClimber3D() {
  const gltf = await new GLTFLoader().loadAsync(hikerUrl);
  const model = gltf.scene;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(resolution, resolution, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-size / 2, size / 2, size / 2, -size / 2, 1, 800);
  camera.position.z = 500;
  const sky = new THREE.HemisphereLight(0xe4efff, 0x586a85, 2);
  const sun = new THREE.DirectionalLight(0xffe3c7, 2.8);
  sun.position.set(110, 160, 100);
  const bounce = new THREE.DirectionalLight(0xb2c9e8, .85);
  bounce.position.set(-100, 20, -70);
  scene.add(sky, sun, bounce);

  const human = createHumanRig(model, scene);
  return {
    prepare(pose, wall) {
      return human.pose(pose, wall);
    },
    draw(ctx, pose, wall) {
      renderer.render(scene, camera);
      const x = pose.hip[0] - size / 2;
      const y = pose.hip[1] - size / 2;
      if (pose.rope > 0) {
        // Project the character's silhouette onto the actual ice contour.
        // The clipped shadow connects the planted limbs and torso to the rock.
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(wall(y, 0), y);
        for (let row = y + 4; row <= y + size; row += 4) {
          ctx.lineTo(wall(row, 0), row);
        }
        ctx.lineTo(x + size + 80, y + size);
        ctx.lineTo(x + size + 80, y);
        ctx.closePath();
        ctx.clip();
        ctx.globalAlpha = .30 * pose.rope;
        ctx.filter = "brightness(0) blur(4px)";
        ctx.drawImage(renderer.domElement, x + 13, y + 5, size, size);
        ctx.restore();
      }
      ctx.drawImage(renderer.domElement, x, y, size, size);
    },
    dispose() {
      model.traverse(node => {
        if (!node.isMesh) return;
        node.geometry.dispose();
        for (const material of [node.material].flat()) {
          for (const value of Object.values(material)) {
            if (value?.isTexture) value.dispose();
          }
          material.dispose();
        }
        node.skeleton?.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
