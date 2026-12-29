import { useEffect, useRef } from "react";

// A glowing wireframe sea drawn in 3D on a canvas. The camera turns towards
// the cursor (or follows the tilt of a phone), the surface rises in a bright
// swell under the cursor, and each click sends a shockwave across it.

const COLS = 72;
const ROWS = 46;
const SPAN_X = 4; // half the field's width, in world units
const SPAN_Z = 3; // half its depth
const CAM_DIST = 5.2; // distance from the camera to the field's centre
const FOCAL = 1; // focal length as a fraction of the canvas height
const HORIZON = 0.62; // where the field's centre sits, as a fraction of the height
const BASE_PITCH = 0.36; // how far the camera looks down onto the field, in radians
const MAX_DPR = 1.5;
const STILL_TIME_S = 2.5; // the moment shown to visitors who reduce motion

const CURSOR_LIFT = 0.55;
const CURSOR_RADIUS_SQ = 0.45;
const WAVE_SPEED = 2.2; // world units per second
const WAVE_LIFE_S = 2.6;
// A ring a few grid cells wide, so the mesh can follow its curve.
const WAVE_WIDTH_SQ = 0.22;
const WAVE_HEIGHT = 0.4;
const MAX_WAVES = 6;
// Swells and shockwaves stack softly up to this height instead of spiking.
const MAX_LIFT = 0.75;

// Line colours run cyan, blue, violet across the screen and fade at the sides.
const PALETTE = {
  dark: ["hsla(190, 95%, 60%, 0)", "hsl(190, 95%, 60%)", "hsl(225, 95%, 66%)", "hsl(275, 90%, 70%)", "hsla(275, 90%, 70%, 0)"],
  light: ["hsla(195, 85%, 40%, 0)", "hsl(195, 85%, 40%)", "hsl(225, 80%, 50%)", "hsl(270, 70%, 55%)", "hsla(270, 70%, 55%, 0)"],
};

interface Shockwave {
  x: number;
  z: number;
  bornAt: number;
}

// The resting surface: two slow, crossing swells plus a faster ripple.
const swell = (x: number, z: number, t: number) =>
  0.28 * Math.sin(x * 1.1 + t * 0.9) * Math.cos(z * 1.3 - t * 0.6) +
  0.1 * Math.sin((x + z) * 2.6 + t * 1.6);

const WaveField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const count = COLS * ROWS;
    const gridX = new Float32Array(count);
    const gridZ = new Float32Array(count);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        gridX[i] = ((c / (COLS - 1)) * 2 - 1) * SPAN_X;
        gridZ[i] = ((r / (ROWS - 1)) * 2 - 1) * SPAN_Z;
      }
    }
    // Each frame's projected points.
    const screenX = new Float32Array(count);
    const screenY = new Float32Array(count);
    const height = new Float32Array(count);
    const glow = new Float32Array(count);

    // Pointer in -1..1 across the canvas, and the eased camera angles.
    const pointer = { nx: 0, ny: 0, inside: false };
    const camera = { yaw: 0, pitch: BASE_PITCH };
    // Where the cursor touches the surface, eased so the swell glides.
    const hover = { x: 0, z: 0, strength: 0 };
    const waves: Shockwave[] = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let viewH = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = rect.width;
      viewH = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const toCanvas = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
    };

    // Casts a ray from the camera through a screen point onto the flat field.
    // Using the flat field rather than the moving surface keeps the swell from
    // chasing itself as it lifts the mesh under the cursor.
    const surfacePoint = (sx: number, sy: number) => {
      const sinPitch = Math.sin(camera.pitch);
      const cosPitch = Math.cos(camera.pitch);
      const focal = FOCAL * viewH;
      const a = (sx - width / 2) / focal;
      const b = (viewH * HORIZON - sy) / focal;
      const facing = sinPitch - b * cosPitch;
      if (facing <= 0.01) return null;
      const s = (CAM_DIST * sinPitch) / facing;
      const x1 = s * a;
      const z1 = s * b * sinPitch + (s - CAM_DIST) * cosPitch;
      const sinYaw = Math.sin(camera.yaw);
      const cosYaw = Math.cos(camera.yaw);
      const x = x1 * cosYaw + z1 * sinYaw;
      const z = -x1 * sinYaw + z1 * cosYaw;
      return Math.abs(x) <= SPAN_X && Math.abs(z) <= SPAN_Z ? { x, z } : null;
    };

    let lastPointerAt = 0;
    const onPointerMove = (e: PointerEvent) => {
      const p = toCanvas(e.clientX, e.clientY);
      pointer.inside = p.inside;
      if (!p.inside) return;
      pointer.nx = (p.x / width) * 2 - 1;
      pointer.ny = (p.y / viewH) * 2 - 1;
      lastPointerAt = performance.now();
    };
    const onPointerDown = (e: PointerEvent) => {
      const p = toCanvas(e.clientX, e.clientY);
      if (!p.inside) return;
      const hit = surfacePoint(p.x, p.y);
      if (!hit) return;
      waves.push({ x: hit.x, z: hit.z, bornAt: performance.now() });
      if (waves.length > MAX_WAVES) waves.shift();
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    // Phones steer with tilt when there's no cursor.
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (performance.now() - lastPointerAt < 2000 || e.gamma == null || e.beta == null) return;
      pointer.nx = Math.max(-1, Math.min(1, e.gamma / 30));
      pointer.ny = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const dark = document.documentElement.classList.contains("dark");

      camera.yaw += (pointer.nx * 0.45 - camera.yaw) * 0.05;
      camera.pitch += (BASE_PITCH + pointer.ny * 0.16 - camera.pitch) * 0.05;

      if (pointer.inside) {
        const hit = surfacePoint((pointer.nx + 1) * 0.5 * width, (pointer.ny + 1) * 0.5 * viewH);
        if (hit) {
          hover.x += (hit.x - hover.x) * 0.15;
          hover.z += (hit.z - hover.z) * 0.15;
        }
        hover.strength += ((hit ? 1 : 0) - hover.strength) * 0.08;
      } else {
        hover.strength += (0 - hover.strength) * 0.05;
      }
      while (waves.length && (now - waves[0].bornAt) / 1000 > WAVE_LIFE_S) waves.shift();

      const sinYaw = Math.sin(camera.yaw);
      const cosYaw = Math.cos(camera.yaw);
      const sinPitch = Math.sin(camera.pitch);
      const cosPitch = Math.cos(camera.pitch);
      const focal = FOCAL * viewH;
      const cx = width / 2;
      const horizon = viewH * HORIZON;

      // Raise the surface, then turn it with the camera, tip it to look
      // down, and project it onto the screen.
      for (let i = 0; i < count; i++) {
        const x = gridX[i];
        const z = gridZ[i];
        let lift = 0;
        let lit = 0;

        if (hover.strength > 0.01) {
          const dx = x - hover.x;
          const dz = z - hover.z;
          const bump = hover.strength * Math.exp(-(dx * dx + dz * dz) / CURSOR_RADIUS_SQ);
          lift += CURSOR_LIFT * bump;
          lit += bump;
        }
        for (const w of waves) {
          const age = (now - w.bornAt) / 1000;
          const dx = x - w.x;
          const dz = z - w.z;
          const ring = Math.sqrt(dx * dx + dz * dz) - age * WAVE_SPEED;
          const fade = 1 - age / WAVE_LIFE_S;
          const e = fade * fade * Math.exp(-(ring * ring) / WAVE_WIDTH_SQ);
          lift += WAVE_HEIGHT * e;
          lit += e;
        }
        const y = swell(x, z, t) + MAX_LIFT * Math.tanh(lift / MAX_LIFT);

        const x1 = x * cosYaw - z * sinYaw;
        const z1 = x * sinYaw + z * cosYaw;
        const y2 = y * cosPitch + z1 * sinPitch;
        const z2 = -y * sinPitch + z1 * cosPitch + CAM_DIST;
        const scale = focal / z2;
        screenX[i] = cx + x1 * scale;
        screenY[i] = horizon - y2 * scale;
        height[i] = y;
        glow[i] = Math.min(1, lit);
      }

      ctx.clearRect(0, 0, width, viewH);
      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
      const stops = dark ? PALETTE.dark : PALETTE.light;
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      stops.forEach((s, k) => gradient.addColorStop(k / (stops.length - 1), s));
      ctx.strokeStyle = gradient;

      // Row 0 is nearest the camera. Each band of the mesh is drawn as one
      // path, brighter and thicker the closer it is. Lines curve through the
      // midpoints between grid points so crests stay round instead of
      // breaking into corners.
      const mid = (a: number, b: number, axis: Float32Array) => (axis[a] + axis[b]) / 2;
      for (let r = 0; r < ROWS; r++) {
        const nearness = 1 - r / (ROWS - 1);
        ctx.globalAlpha = (dark ? 0.06 : 0.05) + nearness * (dark ? 0.5 : 0.4);
        ctx.lineWidth = 0.5 + nearness * 0.9;

        ctx.beginPath();
        const row = r * COLS;
        ctx.moveTo(screenX[row], screenY[row]);
        for (let c = 1; c < COLS - 1; c++) {
          const i = row + c;
          ctx.quadraticCurveTo(screenX[i], screenY[i], mid(i, i + 1, screenX), mid(i, i + 1, screenY));
        }
        ctx.lineTo(screenX[row + COLS - 1], screenY[row + COLS - 1]);

        // The stretch of each column that belongs to this band: from the
        // midpoint below this row to the midpoint below the next one.
        if (r < ROWS - 1) {
          for (let c = 0; c < COLS; c++) {
            const i = row + c;
            const j = i + COLS;
            if (r === 0) {
              ctx.moveTo(screenX[i], screenY[i]);
              ctx.lineTo(mid(i, j, screenX), mid(i, j, screenY));
            }
            ctx.moveTo(mid(i, j, screenX), mid(i, j, screenY));
            if (r < ROWS - 2) {
              const k = j + COLS;
              ctx.quadraticCurveTo(screenX[j], screenY[j], mid(j, k, screenX), mid(j, k, screenY));
            } else {
              ctx.lineTo(screenX[j], screenY[j]);
            }
          }
        }
        ctx.stroke();
      }

      // Glowing nodes: crests, the cursor's swell and passing shockwaves
      // light up.
      for (let i = 0; i < count; i++) {
        const lift = Math.max(0, height[i]) + glow[i];
        if (lift < 0.12) continue;
        const nearness = 1 - Math.floor(i / COLS) / (ROWS - 1);
        const sx = screenX[i];
        const sy = screenY[i];
        if (sx < -4 || sx > width + 4 || sy < -4 || sy > viewH + 4) continue;
        const radius = 0.5 + nearness * 0.9 + glow[i] * 0.9;
        const hue = 190 + (sx / width) * 85;
        ctx.globalAlpha = Math.min(1, 0.15 + nearness * 0.5 + glow[i] * 0.6) * Math.min(1, lift * 2);
        ctx.fillStyle = dark
          ? `hsl(${hue | 0}, 100%, ${(65 + glow[i] * 25) | 0}%)`
          : `hsl(${hue | 0}, 85%, ${(45 - glow[i] * 10) | 0}%)`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    // Watching the canvas itself also catches the hero changing size as fonts
    // and images load, not just window resizes. Resizing clears the canvas,
    // so the still frame (for reduced motion) is redrawn each time.
    const redraw = () => {
      resize();
      if (reduceMotion) draw(STILL_TIME_S * 1000);
    };
    redraw();
    const resizeObserver = new ResizeObserver(redraw);
    resizeObserver.observe(canvas);

    // Visitors who reduce motion get one still frame and no reactions.
    // Everyone else gets the animation, paused whenever the field is off
    // screen or the tab is hidden. Clicks are timed with performance.now(),
    // so frames use the same clock.
    let raf = 0;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      window.addEventListener("deviceorientation", onOrientation);
      observer.observe(canvas);
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (visible && !document.hidden) draw(performance.now());
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0%, transparent 30%, black 60%, black 92%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, transparent 30%, black 60%, black 92%, transparent 100%)",
      }}
    />
  );
};

export default WaveField;
