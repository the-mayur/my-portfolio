import { useEffect, useRef } from 'react';

interface EnergyPulse {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface TrailNode {
  x: number;
  y: number;
  life: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
}

/**
 * Interactive Electronic Bulb Cursor tuned for crisp Light Theme visibility:
 * - Unlit glass bulb with dark ink & blue stroke during normal movement
 * - Lights up brightly in golden amber & warm rays when hovering any clickable option
 */
export function CircuitCursorAndEnergy() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bulbRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const bulbEl = bulbRef.current;
    const haloEl = haloRef.current;
    if (!canvas || !bulbEl || !haloEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    document.documentElement.classList.add('custom-ic-cursor');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const pulses: EnergyPulse[] = [];
    const trail: TrailNode[] = [];
    const waves: Shockwave[] = [];
    const colors = ['#00B4F0', '#0E1A24', '#05080B', '#38BDF8'];

    let pointerX = -200;
    let pointerY = -200;
    let prevX = -200;
    let prevY = -200;
    let bulbX = -200;
    let bulbY = -200;
    let haloX = -200;
    let haloY = -200;
    let haloAngle = 0;
    let isInteractiveHover = false;

    const spawnSparks = (x: number, y: number, count: number, speedScale = 1) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.55 + Math.random() * 1.2) * speedScale;
        pulses.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 20 + Math.random() * 12,
          size: 1.5 + Math.random() * 1.3,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      while (pulses.length > 50) {
        pulses.shift();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;

      const target = e.target as HTMLElement | null;
      isInteractiveHover = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [data-circuit-node="true"]')
      );

      const dx = prevX < 0 ? 0 : pointerX - prevX;
      const dy = prevY < 0 ? 0 : pointerY - prevY;
      const moveDist = Math.hypot(dx, dy);

      if (moveDist > 4 || prevX < 0) {
        trail.push({ x: pointerX, y: pointerY, life: 1 });
        if (trail.length > 18) trail.shift();

        spawnSparks(pointerX, pointerY, moveDist > 20 ? 2 : 1, Math.min(1.8, 0.7 + moveDist / 30));
        prevX = pointerX;
        prevY = pointerY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      waves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 5,
        maxRadius: 46,
        color: isInteractiveHover ? '#00B4F0' : '#0E1A24',
      });
      spawnSparks(e.clientX, e.clientY, 10, 1.8);
    };

    const onPointerLeave = () => {
      pointerX = -200;
      pointerY = -200;
      prevX = -200;
      prevY = -200;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointerX > 0 && pointerY > 0) {
        const radius = isInteractiveHover ? 155 : 105;
        const grad = ctx.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, radius);
        grad.addColorStop(
          0,
          isInteractiveHover ? 'rgba(0, 180, 240, 0.25)' : 'rgba(14, 26, 36, 0.08)'
        );
        grad.addColorStop(1, 'rgba(244, 250, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.06;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const a = trail[i - 1];
          const b = trail[i];
          ctx.globalAlpha = Math.max(0, b.life * 0.52);
          ctx.strokeStyle = isInteractiveHover ? '#00B4F0' : '#0E1A24';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += 2.8;
        const alpha = Math.max(0, 1 - w.radius / w.maxRadius);
        if (alpha <= 0) {
          waves.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = alpha * 0.75;
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        if (alpha <= 0) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = alpha * 0.8;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      bulbX += (pointerX - bulbX) * 0.82;
      bulbY += (pointerY - bulbY) * 0.82;
      bulbEl.style.transform = `translate3d(${bulbX}px, ${bulbY}px, 0) translate(-50%, -45%) scale(${
        isInteractiveHover ? 1.28 : 1
      }) rotate(${isInteractiveHover ? 0 : -10}deg)`;
      bulbEl.style.opacity = pointerX > 0 ? '1' : '0';
      bulbEl.dataset.lit = isInteractiveHover ? 'true' : 'false';

      haloX += (pointerX - haloX) * 0.34;
      haloY += (pointerY - haloY) * 0.34;
      haloAngle = (haloAngle + (isInteractiveHover ? 2.4 : 0.7)) % 360;
      haloEl.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%) rotate(${haloAngle}deg) scale(${
        isInteractiveHover ? 1.45 : 1
      })`;
      haloEl.style.opacity = pointerX > 0 ? '1' : '0';
      haloEl.style.borderColor = isInteractiveHover
        ? 'rgba(0, 180, 240, 0.9)'
        : 'rgba(14, 26, 36, 0.35)';

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('custom-ic-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden md:block"
      />

      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-10 w-10 rounded-full border border-dashed border-[#0E1A24]/35 opacity-0 transition-[border-color] duration-150 md:block"
      />

      <div
        ref={bulbRef}
        aria-hidden="true"
        data-lit="false"
        className="group pointer-events-none fixed top-0 left-0 z-50 hidden h-9 w-9 opacity-0 transition-[filter] duration-150 data-[lit=true]:drop-shadow-[0_0_16px_rgba(0,180,240,0.95)] md:block"
      >
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          <g className="opacity-0 transition-opacity duration-150 group-data-[lit=true]:opacity-100">
            <path
              d="M18 2V5M7 7L9.5 9.5M29 7L26.5 9.5M3 16H6M30 16H33"
              stroke="#00B4F0"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>

          <path
            d="M18 7C12.8 7 9 10.8 9 15.6C9 18.7 10.7 21.1 12.6 22.9C13.4 23.6 14 24.6 14.2 25.8H21.8C22 24.6 22.6 23.6 23.4 22.9C25.3 21.1 27 18.7 27 15.6C27 10.8 23.2 7 18 7Z"
            className="fill-white/95 stroke-[#05080B] transition-colors duration-150 group-data-[lit=true]:fill-[#00B4F0]/35 group-data-[lit=true]:stroke-[#00B4F0]"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />

          <path
            d="M15 25.5V19L13.5 15.5L16 17L18 14L20 17L22.5 15.5L21 19V25.5"
            className="stroke-[#0E1A24] transition-colors duration-150 group-data-[lit=true]:stroke-[#00B4F0]"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="18"
            cy="16"
            r="2"
            className="fill-[#00B4F0] transition-colors duration-150 group-data-[lit=true]:fill-[#FFFFFF]"
          />

          <rect x="14" y="26.2" width="8" height="2.2" rx="1" fill="#0E1A24" />
          <rect x="14.5" y="29" width="7" height="2" rx="1" fill="#05080B" />
          <path d="M16.2 31.6H19.8" stroke="#00B4F0" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );
}
