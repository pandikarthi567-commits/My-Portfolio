import { climberName } from "../../data/profileData";
import { useEffect, useRef, useState } from "react";
import LoadingScreen from "../loading/LoadingScreen";
import { createClimber3D } from "./Climber3D";
import cliffUrl from "../../assets/ice-ridge.png";
import screeUrl from "../../assets/scree.png";
import campUrl from "../../assets/camp.png";
import teamUrl from "../../assets/trek-team.png";
import trekkerUrl from "../../assets/climber-kit.png";

// Use one transform for the snow silhouette, the route and the painted ice.
const ridge = { x: -120, y: -190, scaleX: 1.5, scaleY: 2 };
const clamp = n => Math.max(0, Math.min(1, n));
const mix = (a, b, t) => a + (b - a) * t;
function ease(n) {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
}

const mediumSnow = .45;

// Keep weather on a separate canvas so idle snowfall doesn't redraw the cliff.
function createSnow(canvas) {
  const ctx = canvas.getContext("2d");
  const layers = [
    { size: 1.8, speed: 54, opacity: .65, density: .0014 },
    { size: 3.4, speed: 102, opacity: .83, density: .00085 },
    { size: 5.5, speed: 178, opacity: .74, density: .00046 },
    { size: 8.5, speed: 226, opacity: .58, density: .00021 },
  ];
  const intensity = mediumSnow;
  let frame, previous, time = 0;
  function resize(w, h) {
    if (canvas.width === w && canvas.height === h && layers[0].flakes) return;
    canvas.width = w;
    canvas.height = h;
    const area = Math.min(w * h, 1700000);
    for (const layer of layers) {
      layer.flakes = Array.from({ length: Math.ceil(area * layer.density) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        drift: Math.random() * Math.PI * 2, speed: .65 + Math.random() * .7,
      }));
    }
  }
  function tick(now) {
    const dt = Math.min(.05, (now - (previous ?? now)) / 1000);
    previous = now;
    time += dt;
    const { width: w, height: h } = canvas;
    const gust = .55 + .28 * Math.sin(time * 1.7) + .17 * Math.sin(time * 3.6);
    const wind = .18 + intensity * (.69 + gust);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    for (const layer of layers) {
      const count = Math.round(layer.flakes.length * .34);
      if (!count) continue;
      ctx.lineWidth = layer.size * (.43 + .57 * intensity);
      ctx.strokeStyle = `rgba(244,250,255,${layer.opacity * (.72 + .28 * intensity)})`;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const flake = layer.flakes[i];
        const speed = layer.speed * flake.speed;
        const dx = speed * (wind + .22 * Math.sin(time * 1.9 + flake.drift));
        const dy = speed * (.85 + .43 * intensity);
        flake.x -= dx * dt;
        flake.y += dy * dt;
        if (flake.x < -16) flake.x += w + 32;
        if (flake.x > w + 16) flake.x -= w + 32;
        if (flake.y > h + 16) flake.y -= h + 32;
        ctx.moveTo(flake.x, flake.y);
        const blur = layer.size > 5 ? .006 : .013;
        ctx.lineTo(flake.x + dx * blur, flake.y - dy * blur);
      }
      ctx.stroke();
    }
    frame = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = previous = undefined;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  return {
    update(w, h, reduced) {
      if (reduced) return stop();
      resize(w, h);
      if (!frame) frame = requestAnimationFrame(tick);
    },
    stop,
  };
}

function traceWall(image) {
  const buffer = document.createElement("canvas");
  const width = buffer.width = image.naturalWidth;
  const height = buffer.height = image.naturalHeight;
  const context = buffer.getContext("2d");
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, width, height).data;
  const edge = new Float32Array(height);
  for (let y = 0; y < height; y++) {
    let x = 0;
    while (x < width && pixels[4 * (y * width + x) + 3] < 210) x++;
    edge[y] = ridge.x + x * ridge.scaleX;
  }
  return (y, radius = 3) => {
    const row = (y - ridge.y) / ridge.scaleY;
    const i = Math.floor(row);
    let sum = 0;
    for (let j = i - radius; j <= i + radius; j++) {
      const k = Math.max(0, Math.min(height - 2, j));
      sum += mix(edge[k], edge[k + 1], row - i);
    }
    return sum / (2 * radius + 1);
  };
}

// Each move starts with a reach, then a high foothold and a weighted pull.
const routeMoves = 29;
const moveRise = 38;
const campSteps = 6;
const ridgeSteps = 12;
const rise = 29;
const snowLine = 2010;
const firstHold = snowLine - ridgeSteps * rise - 62;
const trekEnd = .36;
const climbStart = .42;
const blendPoint = (a, b, amount) => a.map((value, i) => mix(value, b[i], amount));

function surfaceHold(wall, height, offset) {
  return [Math.max(wall(height, 0), wall(height, 6)) + offset, height];
}

function pose(wall, progress) {
  const phase = progress * routeMoves;
  const n = Math.floor(phase);
  const t = phase - n;
  const base = firstHold - moveRise * n;
  const effort = .55 + .45 * ease(progress / .55);
  // Each half-cycle leaves one diagonal pair locked to the ice.
  const step = t < .5 ? 0 : 1;
  const beat = t * 2 - step;
  const brace = effort * Math.sin(Math.PI * ease(beat / .48));
  const strain = effort * Math.sin(Math.PI * ease((beat - .4) / .6));
  // Load the planted leg, pull, briefly yield under load, then straighten.
  const drive = .64 * ease((beat - .38) / .34)
    - .09 * ease((beat - .68) / .11) + .45 * ease((beat - .76) / .24);
  const tremor = strain * Math.sin(beat * 31);
  const y = base - moveRise * (step + drive) / 2 + 5 * brace + .65 * tremor;
  const x = wall(y, 28) + 13 - 6 * brace + 5 * strain + tremor;
  const hip = [x, y];
  const picks = [], feet = [], gripPressure = [], bootPressure = [];
  for (let side = 0; side < 2; side++) {
    const far = side === 0;
    const reach = ease((2 * t - (far ? 1 : 0)) / .49);
    const lift = ease((2 * t - (far ? 0 : 1) - .09) / .46);
    const handY = base - (far ? 106 : 87);
    const footY = base + (far ? 86 : 67);
    // Interpolate between fixed world-space holds. During a swing, move
    // away from the ice before driving the pick or crampon into the next hold.
    const hold = (height, offset, phase, clearance) => {
      // Use the solid face at the precise contact height, including the
      // adjacent ridge contour. An inward margin puts the equipment inside
      // the visible ice instead of on the transparent edge.
      const from = surfaceHold(wall, height, offset);
      const to = surfaceHold(wall, height - moveRise, offset);
      const point = blendPoint(from, to, phase);
      point[0] -= clearance * Math.sin(Math.PI * phase);
      point[1] -= 5 * Math.sin(Math.PI * phase);
      return point;
    };
    // Leave elbow and knee flexion even on the steepest part of the ridge.
    picks.push(hold(handY, far ? 26 : 31, reach, 14));
    // Keep the far boot deeper on the slope as the near boot swings past.
    feet.push(hold(footY, far ? 67 : 46, lift, far ? 9 : 21));
    gripPressure.push(1 - Math.sin(Math.PI * reach));
    bootPressure.push(1 - Math.sin(Math.PI * lift));
  }

  const tilt = .14 + strain * .085 + .09 * brace + .008 * tremor;
  // Keep the grip fixed at a constant distance from the ice axe head.
  // Move the torso into reachable range instead of sliding a hand off its hold.
  const hands = picks.map(([px, py]) => [px - 28, py + 37]);
  for (let iteration = 0; iteration < 10; iteration++) {
    for (let side = 0; side < 2; side++) {
      const shoulder = shoulderAt(hip, tilt + .18);
      const ankle = [feet[side][0] - 28, feet[side][1] - 7];
      for (const [joint, target, reach] of [
        [shoulder, hands[side], 62],
        [hip, ankle, 87],
      ]) {
        const dx = target[0] - joint[0], dy = target[1] - joint[1];
        const excess = Math.max(0, Math.hypot(dx, dy) - reach);
        if (excess) {
          const distance = Math.hypot(dx, dy);
          hip[0] += dx / distance * excess;
          hip[1] += dy / distance * excess;
        }
      }
    }
  }
  return { hip, hands, picks, feet, gripPressure, bootPressure, rope: 1, tilt };
}

function shoulderAt([x, y], angle) {
  return [x - 4 * Math.cos(angle) + 49 * Math.sin(angle),
    y - 4 * Math.sin(angle) - 49 * Math.cos(angle)];
}

// Step zero is the foot of the ridge. The lower trail follows the snow crest.
function trailPoint(wall, step) {
  if (step < 0) return [wall(snowLine, 30) + 48 + 46 * step, snowLine + 38 * ease(-step / 2)];
  const y = snowLine - step * rise;
  return [wall(y, 30) + 48, y];
}

function trek(wall, intro, progress) {
  const step = -campSteps * (1 - ease(intro)) + ridgeSteps * ease(progress / trekEnd);
  const uphill = ease((step + 1) / 3);
  const ready = 1 - ease(intro / .20);
  const [x, y] = trailPoint(wall, step - .5);
  const bob = Math.cos(step * Math.PI * 2);
  const hip = [x, y - 87 + 3 * bob - 15 * ready + 7 * uphill];
  const feet = [], hands = [], poles = [];
  for (let i = 0; i < 2; i++) {
    // The supporting boot and opposite pole stay planted for an entire stride.
    const planted = Math.floor((step + 1 - i) / 2) * 2 - 1 + i;
    const swing = ease(step - planted - 1);
    const lift = Math.sin(Math.PI * swing);
    const a = trailPoint(wall, planted);
    const b = trailPoint(wall, planted + 2);
    const [fx, fy] = blendPoint(a, b, swing);
    feet.push([mix(fx - 6 * uphill * lift, x + (i ? -1 : 19), ready),
      mix(fy - (16 + 8 * uphill) * lift, y, ready)]);
    const sway = (i ? -1 : 1) * Math.cos(Math.PI * step);
    hands.push([x + 32 + 12 * uphill + 14 * sway, hip[1] - 14 - 12 * uphill - 6 * sway]);
    poles[1 - i] = [fx + 30, fy - 4 - 18 * lift];
  }
  const transfer = ease((progress - trekEnd) / (climbStart - trekEnd));
  const grip = pose(wall, 0);
  const tilt = .08 * (1 - ready) + .26 * uphill + .035 * (1 - ready) * bob;
  return {
    hip: blendPoint(hip, grip.hip, transfer),
    hands: hands.map((hand, i) => blendPoint(hand, grip.hands[i], transfer)),
    feet: feet.map((foot, i) => blendPoint(foot, grip.feet[i], transfer)),
    tilt: mix(tilt, grip.tilt, transfer), ready, poles, picks: grip.picks, rope: transfer, step,
  };
}

function drawCamp(ctx, camp, team, width, x, y, intro) {
  const size = width / camp.width;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.translate(-1130, -561);
  ctx.drawImage(camp, 0, 0);
  // The team shares the camp's coordinates and never moves up the wall.
  const teamHeight = 217;
  const teamWidth = teamHeight * team.width / team.height;
  ctx.save();
  ctx.globalAlpha *= 1 - ease((intro - .12) / .46);
  ctx.fillStyle = "#0c192e80";
  ctx.beginPath();
  ctx.ellipse(796, 605, teamWidth * .64, 11, -.045, 0, Math.PI * 2);
  ctx.fill();
  ctx.drawImage(team, 818 - teamWidth / 2, 607 - teamHeight, teamWidth, teamHeight);
  ctx.restore();
  ctx.scale(-1, 1);
  ctx.drawImage(camp, 0, 0);
  const shadow = ctx.createLinearGradient(0, 610, 0, 722);
  shadow.addColorStop(0, "rgba(7,18,33,0)");
  shadow.addColorStop(1, "#071221");
  ctx.fillStyle = shadow;
  ctx.fillRect(-camp.width, 610, camp.width * 2, 850);
  ctx.restore();
}

function drawFooting(ctx, scree, wall, climber) {
  function shadow(x, y, width, height, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-.12);
    ctx.scale(width, height);
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, `rgba(9,23,45,${opacity})`);
    shade.addColorStop(1, "rgba(9,23,45,0)");
    ctx.fillStyle = shade;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  // Bury the rock edge in the snowfield, in the same space as the holds.
  shadow(120, 2015, 285, 31, .65);
  ctx.save();
  ctx.translate(-116, 2050);
  ctx.rotate(-.135);
  ctx.drawImage(scree, 0, -99, 320, 99);
  ctx.restore();
  // Small depressions remain in the snow after each boot lifts.
  const step = climber.step ?? ridgeSteps;
  for (let i = -campSteps; i <= Math.floor(step); i++) {
    const [x, y] = trailPoint(wall, i);
    shadow(x - 3, y, 19, 4, .55 * ease((step - i) / .25));
  }
}

function drawGear(ctx, { hands, poles, picks, rope }, visibleSide) {
  ctx.save();
  ctx.lineCap = "round";
  function stroke(from, to, width, color) {
    ctx.beginPath();
    ctx.moveTo(...from);
    ctx.lineTo(...to);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  hands.forEach((hand, i) => {
    if (visibleSide !== undefined && i !== visibleSide) return;
    if (poles && rope < .5) {
      ctx.globalAlpha = 1 - ease(rope * 2);
      const tip = poles[i];
      stroke(hand, tip, 2.7, "#122137");
      stroke(hand, blendPoint(hand, tip, .48), 1.6, "#ffad42");
      stroke([tip[0] - 5, tip[1] - 5], [tip[0] + 5, tip[1] - 6], 2.4, "#16202b");
    } else {
      ctx.globalAlpha = ease((rope - .5) * 2);
      const [px, py] = picks[i];
      const head = [px - 12, py - 4];
      const shaftStart = blendPoint(hand, head, -.085);
      stroke(shaftStart, head, 5, "#192536");
      stroke(shaftStart, head, 2.4, "#ff9829");
      stroke(shaftStart, blendPoint(hand, head, .16), 4, "#202633");
      stroke([px - 19, py - 6], [px, py], 4.3, "#152031");
      stroke([px - 19, py - 7], [px, py - 1], 1.2, "#d4e4e9");
    }
  });
  ctx.restore();
}

function drawRope(ctx, wall, { hip, rope }) {
  const [x, y] = hip;
  ctx.save();
  ctx.globalAlpha = rope;
  ctx.strokeStyle = "#ec742d";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  const anchorY = snowLine + 22;
  const anchorX = wall(snowLine, 30) - 38;
  ctx.moveTo(x - 12, y);
  ctx.bezierCurveTo(x - 38, y + (anchorY - y) * .24,
    anchorX + (x - anchorX) * .25, anchorY - (anchorY - y) * .35,
    anchorX, anchorY);
  ctx.stroke();
  ctx.restore();
}

function drawContactShadows(ctx, { picks, feet, gripPressure, bootPressure }) {
  if (!gripPressure) return;
  function contact(point, pressure, width, height) {
    ctx.save();
    ctx.translate(...point);
    ctx.rotate(-.5);
    ctx.scale(width, height);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shadow.addColorStop(0, `rgba(21,36,53,${.45 * pressure})`);
    shadow.addColorStop(1, "rgba(21,36,53,0)");
    ctx.fillStyle = shadow;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  picks.forEach((point, i) => contact(point, gripPressure[i], 7, 3));
  feet.forEach(([x, y], i) => {
    const pressure = bootPressure[i] ** 3;
    contact([x, y], pressure, 17, 6);
    // A boot compresses the snow at its toe, leaving a narrow textured rim
    // underneath the load-bearing contact.
    ctx.save();
    ctx.globalAlpha = pressure * .7;
    ctx.strokeStyle = "#f2e9d5";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x - 11, y + 2);
    ctx.lineTo(x - 3, y + 1);
    ctx.lineTo(x + 5, y + 2);
    ctx.stroke();
    ctx.restore();
  });
}

function drawClimber(ctx, kit, { hip, hands, feet, tilt, rope, ready = 0 }) {
  const [x, y] = hip;
  const angle = tilt + .18 * rope;
  const shoulder = shoulderAt(hip, angle);

  // Each piece pivots around its own joint. The extra fabric covers the seam.
  function segment(a, b, crop, width, offset, overlap, end) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    ctx.save();
    ctx.translate(...a);
    ctx.rotate(Math.atan2(-dx, dy));
    ctx.drawImage(kit, ...crop, -offset, -overlap, width, Math.hypot(dx, dy) + overlap + end);
    ctx.restore();
  }

  function limb(a, b, arm) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const length = Math.max(1, Math.hypot(dx, dy));
    const bend = (arm ? 1 : 1 - ready) * Math.sqrt(Math.max(0, (arm ? 38 : 45) ** 2 - length ** 2 / 4));
    const side = arm ? 1 : -1;
    const joint = [(a[0] + b[0]) / 2 - dy / length * bend * side,
      (a[1] + b[1]) / 2 + dx / length * bend * side];
    if (arm) {
      segment(a, joint, [405, 0, 96, 145], 29, 14, 12, 7);
      segment(joint, b, [407, 121, 126, 192], 34, 12, 8, 7);
    } else {
      segment(a, joint, [102, 318, 102, 187], 30, 15, 9, 8);
      segment(joint, b, [113, 460, 89, 166], 25, 13, 9, 4);
      ctx.drawImage(kit, 328, 333, 295, 265, b[0] - 9, b[1] - 13, 30, 25);
    }
  }

  limb(shoulder, hands[0], true);
  feet.forEach(([fx, fy], i) => limb([x + (i ? -4 : 4), y], [fx - 9, fy - 10], false));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.drawImage(kit, 60, 0, 186, 314, -35, -89, 57, 97);
  ctx.restore();
  limb(shoulder, hands[1], true);
}

function drawName(ctx, x, y, mobile) {
  ctx.save();
  ctx.translate(x, y);
  ctx.font = `600 ${mobile ? 10 : 11}px Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(5, 16, 29, .88)";
  const half = ctx.measureText(climberName).width / 2 + 9;
  ctx.beginPath();
  ctx.roundRect(-half, -21, half * 2, 21, 6);
  ctx.fill();
  ctx.fillStyle = "#ffb16f";
  ctx.beginPath();
  ctx.moveTo(-4, 1);
  ctx.lineTo(4, 1);
  ctx.lineTo(0, 5);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillText(climberName, 0, -7);
  ctx.restore();
}

function paint(ctx, images, wall, w, h, p, intro, model) {
  ctx.clearRect(0, 0, w, h);
  const { cliff, torso, scree, camp, team } = images;
  const mobile = w <= 760;
  const zoom = ease(intro);
  const climb = clamp((p - climbStart) / (1 - climbStart));
  const close = mobile ? Math.min(w * .00182, h * .00136) : Math.min(h * .0018, w * .00135);
  const wide = Math.min(w * .00125, h * .00085);
  const scale = mix(wide, close, .65 * zoom + .35 * ease(p / climbStart)) * (1 + .12 * ease(climb));
  const climber = p < climbStart ? trek(wall, intro, p) : pose(wall, climb);
  const [x, y] = climber.hip;
  const [startX, startY] = trailPoint(wall, -campSteps - .5);
  // Follow the route while leaving weight shifts visible against the snow.
  const tracking = ease((p - trekEnd) / (climbStart - trekEnd));
  const focusY = mix(y, firstHold - moveRise * routeMoves * climb, tracking);
  const focusX = mix(x, wall(focusY, 40) + 4, tracking);
  const targetX = mix(mobile ? .54 : .62, mobile ? .795 : .765, zoom) + .015 * p;
  const targetY = mix(.855 * h - 99 * wide, .708 * h, zoom) - .145 * h * ease(p);
  // Leave room for the extended ice axes, backpack and boots even on narrow screens.
  const tools = climber.rope > .5 ? climber.picks : climber.poles;
  const rightmost = Math.max(x + 25, ...climber.hands.map(point => point[0] + 18),
    ...climber.feet.map(point => point[0] + 22), ...tools.map(point => point[0]));
  const left = Math.min(w * targetX - focusX * scale, w - 16 - rightmost * scale);
  const top = targetY - focusY * scale;
  ctx.save();
  ctx.translate(left, top);
  ctx.scale(scale, scale);
  ctx.drawImage(cliff, ridge.x, ridge.y, cliff.width * ridge.scaleX, cliff.height * ridge.scaleY);
  const campWidth = (mobile ? w * 1.95 : Math.max(.94 * w, 1.36 * h)) / wide;
  if (top + (startY - 561 * campWidth / camp.width) * scale < h) {
    drawCamp(ctx, camp, team, campWidth, startX, startY, intro);
    drawFooting(ctx, scree, wall, climber);
  }
  drawContactShadows(ctx, climber);
  const actual = model?.prepare(climber, wall);
  drawRope(ctx, wall, actual ? { ...climber, hip: actual.hip } : climber);
  if (model) {
    drawGear(ctx, climber, 0);
    model.draw(ctx, climber, wall);
    drawGear(ctx, climber, 1);
  } else {
    drawGear(ctx, climber);
    drawClimber(ctx, torso, climber);
  }
  ctx.restore();
  const label = actual?.head ?? [x + 8, y - 109];
  drawName(ctx, left + label[0] * scale, top + label[1] * scale - 5, mobile);
}

export default function Ascent() {
  const [ready, setReady] = useState(false);
  const ref = useRef(null);
  const snowRef = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const scene = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const snow = createSnow(snowRef.current);
    const images = {};
    let trail, frame, progress, previous, filtered;
    let ascent, lastScroll, lastTime;
    let disposed = false, painted = false;
    let model;

    function render(now) {
      frame = 0;
      const end = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const start = Math.min(innerHeight, end * .25);
      const target = reduced.matches ? 0 : scrollY >= end - .5 ? 1 : clamp(scrollY / end);
      const elapsed = Math.min(64, now - (previous ?? now));
      previous = now;
      if (progress === undefined || reduced.matches ||
          (Math.abs(target - progress) < .00001 && Math.abs(target - filtered) < .00001)) {
        filtered = progress = target;
        previous = undefined;
      } else {
        // Two stages ease both acceleration and deceleration after wheel ticks.
        const blend = 1 - Math.exp(-elapsed / 92);
        filtered += (target - filtered) * blend;
        progress += (filtered - progress) * blend;
        update();
      }
      const intro = clamp(progress * end / start);
      const climb = clamp((progress * end - start) / (end - start));
      // Scroll sets the route target. Keep climbing between wheel ticks,
      // and retrace the route when the reader scrolls back toward camp.
      const dt = Math.min(.064, (now - (lastTime ?? now)) / 1000);
      lastTime = now;
      let display = climb;
      if (trail && climb >= climbStart && !reduced.matches) {
        const route = (climb - climbStart) / (1 - climbStart);
        if (ascent === undefined) ascent = route;
        const back = Math.max(0, (lastScroll ?? route) - route);
        const pace = .36 + .12 * Math.cos(2 * Math.PI * ascent * routeMoves);
        const catchUp = Math.min(.85, Math.max(0, route - ascent) * 8);
        if (back > 0) {
          // Unwind automatic progress proportionally, reaching zero at camp.
          ascent *= route / lastScroll;
        } else {
          ascent = Math.min(1, ascent + dt * (pace + catchUp) / routeMoves);
        }
        lastScroll = route;
        display = mix(climbStart, 1, ascent);
        if (ascent < 1) update();
      } else {
        ascent = lastScroll = undefined;
      }
      // Keep the sunrise clear at camp while the snow falls at the same rate.
      scene.style.setProperty("--storm", .22 * ease(climb / climbStart));
      scene.style.setProperty("--approach", ease(intro));
      scene.style.setProperty("--climb", climb);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      snow.update(w, h, reduced.matches);
      const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(2600000 / Math.max(1, w * h)));
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (trail) {
        paint(ctx, images, trail, w, h, display, intro, model);
        if (!painted && w && h) {
          painted = true;
          setReady(true);
        }
      }
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    async function load(sources) {
      const entries = await Promise.all(Object.entries(sources).map(async ([key, url]) => {
        const image = new Image();
        image.src = url;
        await image.decode();
        return [key, image];
      }));
      Object.assign(images, Object.fromEntries(entries));
    }
    load({ cliff: cliffUrl, scree: screeUrl, camp: campUrl, torso: trekkerUrl, team: teamUrl }).then(async () => {
      if (disposed) return;
      try {
        const loadedModel = await createClimber3D();
        if (disposed) {
          loadedModel.dispose();
          return;
        }
        model = loadedModel;
      } catch (error) {
        console.warn("WebGL climber unavailable; using the canvas climber", error);
      }
      if (disposed) return;
      trail = traceWall(images.cliff);
      update();
    }).catch(error => {
      if (!disposed) setReady(true);
      console.error("Could not load the climbing scene", error);
    });

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    observer.observe(canvas);
    window.addEventListener("scroll", update, { passive: true });
    reduced.addEventListener("change", update);
    update();
    return () => {
      disposed = true;
      snow.stop();
      model?.dispose();
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      reduced.removeEventListener("change", update);
    };
  }, []);
  return (
    <>
    <LoadingScreen ready={ready} />
    <div className="ascent" aria-hidden="true">
      <div className="peaks" />
      <div className="spindrift" />
      <canvas ref={ref} />
      <canvas ref={snowRef} className="snowfall" />
    </div>
    </>
  );
}
