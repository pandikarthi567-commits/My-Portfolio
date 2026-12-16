import { useEffect, useRef } from "react";
import cliffUrl from "../assets/cliff.png";
import ridgeUrl from "../assets/ridge.png";
import campUrl from "../assets/camp.png";
import teamUrl from "../assets/trek-team.png";
import trekkerUrl from "../assets/trekker.png";

// Coordinates are in the cliff photograph's native 724 x 2172 space.
const clamp = n => Math.max(0, Math.min(1, n));
const mix = (a, b, t) => a + (b - a) * t;
function ease(n) {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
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
    edge[y] = x;
  }
  return (y, radius = 3) => {
    const i = Math.floor(y);
    let sum = 0;
    for (let j = i - radius; j <= i + radius; j++) {
      const k = Math.max(174, Math.min(height - 2, j));
      sum += mix(edge[k], edge[k + 1], y - i);
    }
    return sum / (2 * radius + 1);
  };
}

// Each move starts with a reach, then a high foothold and a weighted pull.
function pose(wall, progress) {
  const phase = progress * 32;
  const n = Math.min(29, Math.floor(phase));
  const t = Math.min(1, phase - n);
  const base = 1940 - 58 * n;
  const pull = ease((t - .36) / .64);
  const heave = Math.sin(pull * Math.PI);
  const y = base - 58 * pull + 4 * Math.sin(t * Math.PI * 2);
  const x = wall(y, 42) - 36 - 6 * Math.sin(t * Math.PI * 2) + heave * 8;
  const hip = [x, y];
  const hands = [], feet = [];
  for (let side = 0; side < 2; side++) {
    const far = side === 0;
    const reach = ease((t - (far ? .48 : 0)) / .36);
    const lift = ease((t - (far ? .14 : .59)) / .38);
    const handY = base - (far ? 89 : 55) - 58 * reach;
    const footY = base + (far ? 63 : 31) - 58 * lift;
    hands.push([wall(handY) + (far ? 16 : 6) - 18 * Math.sin(Math.PI * reach), handY]);
    feet.push([wall(footY) + (far ? 10 : 3) - 17 * Math.sin(Math.PI * lift), footY]);
  }

  // Mantle over the lip. Keep the hands planted until the leading boot lands.
  const finish = phase - 30;
  function move(point, target, start, duration) {
    const amount = ease((finish - start) / duration);
    point[0] = mix(point[0], target[0], amount);
    point[1] = mix(point[1], target[1], amount);
  }
  move(hands[0], [403, 151], 0, .38);
  move(hands[1], [375, 158], .23, .36);
  move(hip, [351, 144], .32, .6);
  move(feet[0], [400, 151], .57, .57);
  move(feet[1], [352, 190], .82, .49);
  move(hip, [424, 68], .97, .89);
  move(feet[1], [450, 139], 1.33, .65);
  move(hands[0], [491, 21], 1.04, .8);
  move(hands[1], [456, 62], 1.22, .78);
  return { hip, hands, feet, tilt: heave * .1 + .42 * Math.sin(Math.PI * clamp(finish / 1.65)) };
}

// Approach the cliff on the snow shelf before transferring weight to the wall.
function approach(wall, snow, progress) {
  const grip = pose(wall, 0);
  const walk = ease(progress / .8);
  const grab = ease((progress - .66) / .34);
  const x = grip.hip[0] - 210 * (1 - walk);
  const ready = 1 - ease(progress / .21);
  const y = snow(x) - 76 + 3 * Math.cos(walk * Math.PI * 10) - 8 * ready;
  const transition = (a, b, amount) => a.map((value, i) => mix(value, b[i], amount));
  const feet = grip.feet.map((hold, i) => {
    const phase = (walk * 2.5 + .5 * i) % 1;
    const swing = clamp(phase * 2 - 1);
    const fx = x + mix(21 + (ease(swing) - phase) * 84, i ? -13 : 16, ready);
    return transition([fx, snow(fx) - 18 * Math.sin(swing * Math.PI)], hold, grab);
  });
  const hands = grip.hands.map((hold, i) => {
    const sway = Math.cos(walk * Math.PI * 5) * (i ? 1 : -1);
    return transition([x + mix(14 - 31 * sway, i ? 23 : 36, ready), y + 7 - 12 * sway ** 2], hold,
      ease((progress - .62 - i * .08) / .3));
  });
  return { hip: transition([x, y], grip.hip, grab), feet, hands, tilt: -.24 * ready + .1 * Math.sin(walk * Math.PI), rope: grab };
}

function drawCamp(ctx, camp, team, width, x, y, intro) {
  const size = width / camp.width;
  ctx.save();
  ctx.globalAlpha = 1 - ease((intro - .32) / .53);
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

function drawClimber(ctx, torso, { hip, hands, feet, tilt, rope = 1 }) {
  const [x, y] = hip;
  ctx.lineCap = "round";
  function stroke(color, weight, a, b) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.stroke();
  }

  // Solve the two segments of each limb around its fixed grip.
  function limb(a, b, arm, far) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.max(.01, Math.hypot(dx, dy));
    const bend = Math.sqrt(Math.max(0, (arm ? 39 : 44) ** 2 - len ** 2 / 4));
    const direction = arm ? 1 : -1;
    const joint = [(a[0] + b[0]) / 2 - dy / len * bend * direction,
      (a[1] + b[1]) / 2 + dx / len * bend * direction];
    const colors = arm ? ["#711d13", "#df3a0b", "#ff9655"] : ["#080f1b", "#202737", "#615851"];
    const fabric = ctx.createLinearGradient(joint[0] - 11, 0, joint[0] + 11, 0);
    colors.forEach((color, i) => fabric.addColorStop(i / 2, color));
    stroke(far ? colors[0] : fabric, arm ? 20 : 26, a, joint);
    stroke(far ? colors[0] : fabric, arm ? 17 : 20, joint, arm ? b : [b[0], b[1] - 10]);
    if (arm) {
      // Reuse the jacket's fabric on the upper sleeve and forearm.
      for (const [from, to, width] of [[a, joint, 21], [joint, b, 18]]) {
        const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
        ctx.save();
        ctx.translate(...from);
        ctx.rotate(Math.atan2(to[1] - from[1], to[0] - from[0]) - Math.PI / 2);
        ctx.beginPath();
        ctx.roundRect(-width / 2, -width / 2, width, length + width, width / 2);
        ctx.clip();
        ctx.globalAlpha = far ? .45 : 1;
        ctx.drawImage(torso, 101, 134, 55, 105, -width / 2, -width / 2, width, length + width);
        ctx.restore();
      }
      stroke("#111622", 15, b, [b[0] + 4, b[1] - 4]);
    } else {
      stroke("#0a1019", 14, [b[0] - 7, b[1] - 6], [b[0] + 9, b[1] - 7]);
      stroke("#ae722c", 3, [b[0] - 12, b[1]], [b[0] + 13, b[1] - 1]);
    }
  }
  const shoulder = [x + 4 + 52 * Math.sin(tilt), y - 52 * Math.cos(tilt)];
  limb(shoulder, hands[0], true, true);
  feet.forEach(([fx, fy], i) => limb(hip, [fx - 6, fy], false, !i));
  ctx.globalAlpha = rope;
  ctx.strokeStyle = "#ec742d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 10, y);
  ctx.bezierCurveTo(x - 72, y + 100, x - 44, y + 180, x - 290, y + 860);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  // Mask the static forearm so the articulated sleeve can reach independently.
  ctx.beginPath();
  ctx.moveTo(-48, -100);
  ctx.lineTo(60, -100);
  ctx.lineTo(60, -41);
  ctx.lineTo(24, -30);
  ctx.lineTo(19, 8);
  ctx.lineTo(-48, 8);
  ctx.clip();
  ctx.drawImage(torso, -36, -88, 99, 94);
  ctx.restore();
  limb(shoulder, hands[1], true, false);
  stroke("#101727", 6, [x - 18, y + 2], [x + 13, y + 5]);
}

function drawName(ctx, x, y, mobile) {
  ctx.save();
  ctx.translate(x, y);
  ctx.font = `600 ${mobile ? 10 : 11}px Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(5, 16, 29, .88)";
  const half = ctx.measureText("P.KARTHIK").width / 2 + 9;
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
  ctx.fillText("P.KARTHIK", 0, -7);
  ctx.restore();
}

function paint(ctx, images, wall, w, h, p, intro) {
  const { cliff, torso, ridge, camp, team } = images;
  const mobile = w <= 760;
  const zoom = ease(intro);
  const close = mobile ? Math.min(w * mix(.002, .00118, ease((p - .88) / .12)), h * .0014)
    : Math.max(h * .00135, w * .00075);
  const scale = mix(Math.min(w * .00138, h * .00096), close, zoom);
  const snow = x => 2008 - mix(.095, .302, ease(intro)) * x + 38 * (1 - zoom);
  const climber = intro < 1 ? approach(wall, snow, intro) : pose(wall, p);
  const focus = 1940 - 1740 * Math.min(1, p * 32 / 30);
  const ledge = mobile ? .84 - .115 * ease((p - .91) / .09) : .785 + .035 * p;
  const startX = wall(1940, 42) - 246;
  const left = mix(w * (mobile ? .71 : .69) - startX * scale,
    w * ledge - wall(focus, 95) * scale, zoom);
  const base = mobile ? .68 : .70;
  const top = mix(h * .855 - 2065 * scale, h * mix(base, .565, p) - focus * scale, zoom);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(left, top);
  ctx.scale(scale, scale);
  if (p < .4) {
    ctx.globalAlpha = ease((intro - .22) / .43);
    ctx.drawImage(ridge, -1180, 1675);
  }
  ctx.globalAlpha = 1;
  if (intro < .85) {
    const size = mobile ? w * 1.95 : Math.max(.94 * w, 1.36 * h);
    drawCamp(ctx, camp, team, size * (1 + zoom * .23) / scale, startX, 2065 + zoom * 170, intro);
    ctx.fillStyle = "rgba(9,23,45," + (.54 * (1 - zoom)) + ")";
    ctx.beginPath();
    ctx.ellipse(climber.hip[0] - 18, snow(climber.hip[0]), 48, 5, -.09, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = ease(intro / .72);
  ctx.drawImage(cliff, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#192331";
  ctx.fillRect(495, -51, 4, 198);
  ctx.fillStyle = "#f85d20";
  ctx.beginPath();
  ctx.moveTo(499, -51);
  ctx.lineTo(mobile ? 550 : 578, -28);
  ctx.lineTo(499, -5);
  ctx.fill();
  drawClimber(ctx, torso, climber);
  ctx.restore();
  const [x, y] = climber.hip;
  drawName(ctx, left + (x + 8) * scale, top + (y - 109) * scale - 5, mobile);
}

export default function Ascent() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const scene = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const contact = document.getElementById("contact");
    const images = {};
    let trail, frame, progress, previous, filtered;
    let disposed = false;

    function render(now) {
      frame = 0;
      const end = contact.offsetTop;
      const start = innerHeight * .85;
      const target = reduced.matches ? 0 : clamp(scrollY / end);
      const elapsed = Math.min(34, now - (previous ?? now));
      previous = now;
      if (progress === undefined || reduced.matches ||
          (Math.abs(target - progress) < .00001 && Math.abs(target - filtered) < .00001)) {
        filtered = progress = target;
        previous = undefined;
      } else {
        // Two stages ease both acceleration and deceleration after wheel ticks.
        const blend = 1 - Math.exp(-elapsed / 74);
        filtered += (target - filtered) * blend;
        progress += (filtered - progress) * blend;
        update();
      }
      const intro = clamp(progress * end / start);
      const climb = clamp((progress * end - start) / (end - start));
      scene.style.setProperty("--approach", ease(intro));
      scene.style.setProperty("--climb", climb);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.5);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (trail) paint(ctx, images, trail, w, h, climb, intro);
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    const sources = { cliff: cliffUrl, ridge: ridgeUrl, camp: campUrl, torso: trekkerUrl, team: teamUrl };
    Promise.all(Object.entries(sources).map(([key, url]) => {
      const image = new Image();
      images[key] = image;
      image.src = url;
      return image.decode();
    })).then(() => {
      if (disposed) return;
      trail = traceWall(images.cliff);
      update();
    }).catch(error => console.error("Could not load the climbing scene", error));

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    observer.observe(canvas);
    window.addEventListener("scroll", update, { passive: true });
    reduced.addEventListener("change", update);
    update();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      reduced.removeEventListener("change", update);
    };
  }, []);
  return (
    <div className="ascent" aria-hidden="true">
      <div className="peaks" />
      <div className="spindrift" />
      <canvas ref={ref} />
    </div>
  );
}

