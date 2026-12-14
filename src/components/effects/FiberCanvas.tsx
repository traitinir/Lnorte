import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

type DustParticle = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vx: number;
  vy: number;
  phase: number;
};

type NetworkNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

type Pulse = {
  offset: number;
  speed: number;
  size: number;
};

type Fiber = {
  p0: Point;
  p1: Point;
  p2: Point;
  p3: Point;
  color: string;
  width: number;
  pulses: Pulse[];
  gradient: CanvasGradient | null;
};

const PALETTE = ["#087BFF", "#00D9FF", "#754BFF", "#087BFF", "#00D9FF"];

function cubicPoint(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const mt = 1 - t;
  const a = mt * mt * mt;
  const b = 3 * mt * mt * t;
  const c = 3 * mt * t * t;
  const d = t * t * t;

  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  };
}

function makeFiber(width: number, height: number, index: number): Fiber {
  const lane = (index + 0.5) / 5;
  const startY = height * (0.1 + lane * 0.8);
  const endY = height * (0.12 + (1 - lane) * 0.76);

  const p0 = { x: -width * 0.08, y: startY + (Math.random() - 0.5) * height * 0.1 };
  const p1 = { x: width * 0.24, y: height * (0.05 + Math.random() * 0.32) };
  const p2 = { x: width * 0.7, y: height * (0.58 + Math.random() * 0.34) };
  const p3 = { x: width * 1.08, y: endY + (Math.random() - 0.5) * height * 0.1 };

  return {
    p0,
    p1,
    p2,
    p3,
    color: PALETTE[index % PALETTE.length],
    width: index === 1 ? 1.35 : 0.75 + Math.random() * 0.6,
    pulses: [
      { offset: Math.random(), speed: 0.012 + Math.random() * 0.018, size: 1.3 + Math.random() * 1.2 },
      { offset: Math.random(), speed: 0.008 + Math.random() * 0.014, size: 1 + Math.random() },
    ],
    gradient: null,
  };
}

function drawFiber(
  ctx: CanvasRenderingContext2D,
  fiber: Fiber,
  time: number,
  staticFrame: boolean,
) {
  if (!fiber.gradient) return;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fiber.p0.x, fiber.p0.y);
  ctx.bezierCurveTo(fiber.p1.x, fiber.p1.y, fiber.p2.x, fiber.p2.y, fiber.p3.x, fiber.p3.y);
  ctx.strokeStyle = fiber.gradient;
  ctx.lineWidth = fiber.width;
  ctx.globalAlpha = 0.24;
  ctx.stroke();

  ctx.globalAlpha = 0.13;
  ctx.lineWidth = fiber.width * 3.8;
  ctx.strokeStyle = fiber.color;
  ctx.stroke();

  ctx.setLineDash([2, 22]);
  ctx.lineDashOffset = staticFrame ? 0 : -time * 24;
  ctx.strokeStyle = fiber.color;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  for (const pulse of fiber.pulses) {
    const progress = staticFrame ? pulse.offset : (pulse.offset + time * pulse.speed) % 1;
    const point = cubicPoint(fiber.p0, fiber.p1, fiber.p2, fiber.p3, progress);

    for (let tail = 4; tail >= 1; tail -= 1) {
      const tailProgress = Math.max(0, progress - tail * 0.011);
      const tailPoint = cubicPoint(fiber.p0, fiber.p1, fiber.p2, fiber.p3, tailProgress);
      ctx.beginPath();
      ctx.arc(tailPoint.x, tailPoint.y, pulse.size * (1 - tail / 7), 0, Math.PI * 2);
      ctx.fillStyle = fiber.color;
      ctx.globalAlpha = 0.07 * (5 - tail);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(point.x, point.y, pulse.size * 4.5, 0, Math.PI * 2);
    ctx.fillStyle = fiber.color;
    ctx.globalAlpha = 0.075;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(point.x, point.y, pulse.size * 2.1, 0, Math.PI * 2);
    ctx.fillStyle = fiber.color;
    ctx.globalAlpha = 0.22;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(point.x, point.y, pulse.size, 0, Math.PI * 2);
    ctx.fillStyle = "#E8FBFF";
    ctx.globalAlpha = 0.94;
    ctx.fill();
  }
}

export function FiberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let fibers: Fiber[] = [];
    let dust: DustParticle[] = [];
    let nodes: NetworkNode[] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let pageVisible = !document.hidden;
    let allowAnimation = false;
    let lastPaint = 0;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = reduceQuery.matches;
    const lowPowerDevice = (navigator.hardwareConcurrency || 8) <= 4;

    function rebuildScene() {
      const count = width < 700 ? 2 : 4;
      fibers = Array.from({ length: count }, (_, index) => makeFiber(width, height, index));

      for (const fiber of fibers) {
        linearGradientFor(fiber);
      }

      const dustCount = width < 700 ? 22 : 42;
      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.3 + 0.25,
        alpha: Math.random() * 0.45 + 0.08,
        vx: (Math.random() - 0.5) * 0.045,
        vy: -Math.random() * 0.06 - 0.012,
        phase: Math.random() * Math.PI * 2,
      }));

      const nodeCount = width < 700 ? 9 : 16;
      nodes = Array.from({ length: nodeCount }, () => ({
        x: width * (width < 700 ? 0.08 + Math.random() * 0.84 : 0.42 + Math.random() * 0.58),
        y: height * (0.08 + Math.random() * 0.84),
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
        radius: Math.random() * 1.15 + 0.65,
      }));
    }

    function linearGradientFor(fiber: Fiber) {
      const gradient = context!.createLinearGradient(fiber.p0.x, fiber.p0.y, fiber.p3.x, fiber.p3.y);
      gradient.addColorStop(0, "rgba(7, 20, 38, 0)");
      gradient.addColorStop(0.28, fiber.color);
      gradient.addColorStop(0.68, fiber.color);
      gradient.addColorStop(1, "rgba(7, 20, 38, 0)");
      fiber.gradient = gradient;
    }

    function drawNetwork(time: number, timeScale: number) {
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        if (timeScale > 0) {
          node.x += node.vx * timeScale;
          node.y += node.vy * timeScale;
          if (node.x < width * 0.35 || node.x > width + 10) node.vx *= -1;
          if (node.y < 10 || node.y > height - 10) node.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distance = Math.hypot(dx, dy);

          if (distance < 145) {
            context!.beginPath();
            context!.moveTo(node.x, node.y);
            context!.lineTo(other.x, other.y);
            context!.strokeStyle = "#00D9FF";
            context!.globalAlpha = (1 - distance / 145) * 0.095;
            context!.lineWidth = 0.6;
            context!.stroke();
          }
        }
      }

      for (const node of nodes) {
        const pulse = 1 + Math.sin(time * 0.001 + node.x * 0.01) * 0.16;
        context!.beginPath();
        context!.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        context!.fillStyle = "#8CEEFF";
        context!.globalAlpha = 0.35;
        context!.fill();
      }
      context!.globalAlpha = 1;
    }

    function drawDust(time: number, timeScale: number) {
      for (const particle of dust) {
        if (timeScale > 0) {
          particle.x += particle.vx * timeScale;
          particle.y += particle.vy * timeScale;
          if (particle.y < -6) particle.y = height + 6;
          if (particle.x < -6) particle.x = width + 6;
          if (particle.x > width + 6) particle.x = -6;
        }

        const shimmer = 0.55 + Math.sin(time * 0.0012 + particle.phase) * 0.45;
        context!.beginPath();
        context!.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context!.fillStyle = "#B9F4FF";
        context!.globalAlpha = particle.alpha * shimmer;
        context!.fill();
      }
      context!.globalAlpha = 1;
    }

    const ctx = context;

    function render(time: number, staticFrame = false) {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;

      drawDust(time, staticFrame ? 0 : 1);
      drawNetwork(time, staticFrame ? 0 : 1);

      for (const fiber of fibers) {
        drawFiber(ctx, fiber, time / 1000, staticFrame);
      }

      ctx.save();
      ctx.globalAlpha = 0.08;
      ctx.strokeStyle = "#7DD9FF";
      ctx.lineWidth = 0.7;
      for (let line = 0; line < 2; line += 1) {
        ctx.beginPath();
        const amplitude = 16 + line * 10;
        const offset = height * (0.72 + line * 0.09);
        for (let x = 0; x <= width; x += 28) {
          const y =
            offset +
            Math.sin(x * 0.004 + time * 0.00035 + line * 1.3) * amplitude +
            Math.sin(x * 0.011 - time * 0.0002) * 4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    function resize() {
      const canvasElement = canvasRef.current;
      if (!canvasElement) return;

      const rect = canvasElement.getBoundingClientRect();
      const newWidth = Math.max(1, Math.round(rect.width));
      const newHeight = Math.max(1, Math.round(rect.height));
      if (newWidth === width && newHeight === height) return;

      width = newWidth;
      height = newHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.5);
      canvasElement.width = Math.round(width * dpr);
      canvasElement.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildScene();
      render(performance.now(), true);
    }

    function frame(now: number) {
      if (!running) return;

      const fps = width < 700 || lowPowerDevice ? 24 : 30;
      if (now - lastPaint >= 1000 / fps) {
        lastPaint = now;
        render(now);
      }

      raf = window.requestAnimationFrame(frame);
    }

    function syncPlayback() {
      const shouldRun = visible && pageVisible && !reduceMotion && allowAnimation;
      if (shouldRun && !running) {
        running = true;
        raf = window.requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        window.cancelAnimationFrame(raf);
      }

      if (!shouldRun) render(performance.now(), true);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    function onVisibilityChange() {
      pageVisible = !document.hidden;
      syncPlayback();
    }

    function onReducedMotionChange(event: MediaQueryListEvent) {
      reduceMotion = event.matches;
      syncPlayback();
    }

    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceQuery.addEventListener("change", onReducedMotionChange);

    resize();
    syncPlayback();

    const startTimer = window.setTimeout(() => {
      allowAnimation = true;
      syncPlayback();
    }, 950);

    return () => {
      running = false;
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceQuery.removeEventListener("change", onReducedMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="fiber-canvas" aria-hidden="true" />;
}
