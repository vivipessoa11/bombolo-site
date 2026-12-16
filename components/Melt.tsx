import React, { useEffect, useRef } from 'react';

/** x and width in viewBox units, length 0-1. Uneven on purpose, like the drips on the logo. */
const DRIPS = [
   { x: 70, w: 26, l: 0.35 }, { x: 150, w: 34, l: 0.72 }, { x: 232, w: 22, l: 0.28 },
   { x: 420, w: 30, l: 0.5 }, { x: 498, w: 44, l: 1 }, { x: 590, w: 24, l: 0.42 },
   { x: 815, w: 26, l: 0.3 }, { x: 900, w: 36, l: 0.62 }, { x: 1085, w: 24, l: 0.36 },
   { x: 1160, w: 40, l: 0.88 }, { x: 1248, w: 28, l: 0.46 }, { x: 1370, w: 24, l: 0.25 },
];
const H = 260;

/** One continuous edge: a soft shoulder, a neck that thins as it stretches, then a heavy round drop. */
const edge = (p: number) => {
   let d = 'M0 0V12';
   for (const { x, w, l } of DRIPS) {
      const len = 16 + p * l * (H - 70);
      const c = x + w / 2;
      const neck = (w / 2) * (1 - 0.38 * p * l);
      const r = (w / 2) * (0.82 + 0.16 * p * l);
      const f = 16 + w * 0.5;
      const y = 12 + len;
      const k = Math.min(len * 0.45, 46);
      d += `H${c - neck - f}C${c - neck - f * 0.3} 12 ${c - neck} ${12 + len * 0.2} ${c - neck} ${12 + len * 0.45}`
         + `C${c - neck} ${y - k * 0.5} ${c - r} ${y - k * 0.35} ${c - r} ${y}A${r} ${r} 0 0 0 ${c + r} ${y}`
         + `C${c + r} ${y - k * 0.35} ${c + neck} ${y - k * 0.5} ${c + neck} ${12 + len * 0.45}`
         + `C${c + neck} ${12 + len * 0.2} ${c + neck + f * 0.3} 12 ${c + neck + f} 12`;
   }
   return `${d}H1440V0Z`;
};

/** The section above melts into the one below while scrolling. Place first inside a relative section. */
const Melt: React.FC<{ color: string }> = ({ color }) => {
   const svg = useRef<SVGSVGElement>(null);
   const path = useRef<SVGPathElement>(null);

   useEffect(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
         path.current?.setAttribute('d', edge(0.5));
         return;
      }
      let raf = 0;
      const draw = () => {
         raf = 0;
         const top = svg.current?.getBoundingClientRect().top ?? 0;
         const vh = window.innerHeight;
         if (top > vh || top < -vh) return;
         path.current?.setAttribute('d', edge(Math.min(1, Math.max(0, 1 - top / vh))));
      };
      const onScroll = () => { raf ||= requestAnimationFrame(draw); };
      draw();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      return () => {
         cancelAnimationFrame(raf);
         window.removeEventListener('scroll', onScroll);
         window.removeEventListener('resize', onScroll);
      };
   }, []);

   return (
      <svg ref={svg} viewBox={`0 0 1440 ${H}`} className="absolute -top-px left-1/2 -translate-x-1/2 w-full min-w-[900px] h-auto pointer-events-none" aria-hidden="true">
         <path ref={path} d={edge(0)} fill={color} />
      </svg>
   );
};

export default Melt;
