import React, { useEffect, useRef, useState } from 'react';
import { Language } from '../App';
import texture from '../src/assets/texture.webp';
import textureClose from '../src/assets/texture-close.webp';

const COPY = {
   GR: {
      title: 'Η διαφορά είναι ο αέρας',
      intro: 'Το βιομηχανικό παγωτό χτυπιέται γρήγορα και φουσκώνει με αέρα. Το gelato γυρίζει αργά και μένει πυκνό. Σύρετε τον φακό και δείτε το από κοντά.',
      photoAlt: 'Λεκάνη με gelato φράουλα Bombolo, πυκνό και γυαλιστερό', lens: 'Μεγεθυντικός φακός. Μετακινήστε τον με τα βελάκια.',
      facts: [
         ['Υφή', 'Πυκνή και βελούδινη, χωρίς κρυστάλλους.'],
         ['Θερμοκρασία', 'Το σερβίρουμε στους −13°C. Δεν παγώνει τη γλώσσα, κι έτσι η γεύση φτάνει ολόκληρη.'],
         ['Συνταγή', 'Χωρίς συντηρητικά και χρωστικές.'],
      ],
   },
   EN: {
      title: 'The difference is the air',
      intro: 'Industrial ice cream is whipped fast and swells with air. Gelato turns slowly and stays dense. Move the lens and take a closer look.',
      photoAlt: 'A tray of Bombolo strawberry gelato, dense and glossy', lens: 'Magnifying lens. Move it with the arrow keys.',
      facts: [
         ['Texture', 'Dense and velvety, with no crystals.'],
         ['Temperature', 'We serve it at −13°C. It does not numb your tongue, so the whole flavour comes through.'],
         ['Recipe', 'No preservatives and no colourings.'],
      ],
   },
};

const ZOOM = 2.8;
/** Lens diameter as a share of the photo's width. */
const LENS = 0.46;
const clamp = (n: number) => Math.min(0.94, Math.max(0.06, n));

/** Real strawberry gelato under a lens the visitor can move. */
const Closeup: React.FC<{ alt: string; label: string }> = ({ alt, label }) => {
   const box = useRef<HTMLDivElement>(null);
   const [at, setAt] = useState({ x: 0.64, y: 0.5 });
   const [near, setNear] = useState(false);
   const touched = useRef(false);

   const follow = (e: React.PointerEvent) => {
      const r = box.current!.getBoundingClientRect();
      touched.current = true;
      setAt({ x: clamp((e.clientX - r.left) / r.width), y: clamp((e.clientY - r.top) / r.height) });
   };

   // The first time it is seen, the lens glides across once to show that it moves
   useEffect(() => {
      let raf = 0;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); load.disconnect(); } }, { rootMargin: '600px' });
      const glide = new IntersectionObserver(([e]) => {
         if (!e.isIntersecting) return;
         glide.disconnect();
         if (still) return;
         const t0 = performance.now();
         const step = (now: number) => {
            const p = Math.min(1, (now - t0) / 4200);
            if (touched.current) return;
            const k = p * p * (3 - 2 * p);
            setAt({ x: 0.28 + 0.36 * k, y: 0.5 + 0.17 * Math.sin(k * Math.PI * 2) });
            if (p < 1) raf = requestAnimationFrame(step);
         };
         raf = requestAnimationFrame(step);
      }, { threshold: 0.5 });
      load.observe(box.current!);
      glide.observe(box.current!);
      return () => { load.disconnect(); glide.disconnect(); cancelAnimationFrame(raf); };
   }, []);

   const onKey = (e: React.KeyboardEvent) => {
      const d = ({ ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] } as Record<string, number[]>)[e.key];
      if (!d) return;
      e.preventDefault();
      touched.current = true;
      setAt((p) => ({ x: clamp(p.x + d[0]), y: clamp(p.y + d[1]) }));
   };

   return (
      <div
         ref={box}
         onPointerMove={(e) => { if (e.pointerType === 'mouse') follow(e); }}
         onPointerDown={follow}
         className="relative aspect-[4/5] w-full max-w-[40rem] mx-auto select-none cursor-none"
      >
         <img src={texture} alt={alt} loading="lazy" draggable={false} className="w-full h-full object-cover" />
         <button
            type="button"
            aria-label={label}
            onKeyDown={onKey}
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={(e) => { if (e.pointerType !== 'mouse' && e.currentTarget.hasPointerCapture(e.pointerId)) follow(e); }}
            className="absolute aspect-square rounded-full overflow-hidden touch-none cursor-none bg-brand-red border-[5px] border-brand-cream shadow-[0_18px_50px_rgb(43_26_23/0.45)]"
            style={{ width: `${LENS * 100}%`, left: `${at.x * 100}%`, top: `${at.y * 100}%`, transform: 'translate(-50%, -50%)' }}
         >
            {near && (
               <img
                  src={textureClose} alt="" draggable={false} className="absolute max-w-none"
                  style={{ width: `${(ZOOM / LENS) * 100}%`, left: '50%', top: '50%', transform: `translate(${-at.x * 100}%, ${-at.y * 100}%)` }}
               />
            )}
         </button>
      </div>
   );
};

const Education: React.FC<{ language: Language }> = ({ language }) => {
   const t = COPY[language];
   return (
      <div className="bg-brand-cream text-brand-text">
         <div className="wrap py-24 lg:py-36 grid lg:grid-cols-2 gap-x-20 gap-y-14 items-center">
            <div className="lg:order-2">
               <h2 className="display text-brand-red">{t.title}</h2>
               <p className="mt-7 text-xl leading-relaxed max-w-[30em]">{t.intro}</p>
               <dl className="mt-12 border-t border-brand-red/25">
                  {t.facts.map(([k, v]) => (
                     <div key={k} className="grid sm:grid-cols-[10rem_1fr] gap-x-8 gap-y-1 py-5 border-b border-brand-red/25">
                        <dt className="font-serif text-xl text-brand-red">{k}</dt>
                        <dd className="max-w-[32em]">{v}</dd>
                     </div>
                  ))}
               </dl>
            </div>
            <div className="lg:order-1">
               <Closeup alt={t.photoAlt} label={t.lens} />
            </div>
         </div>
      </div>
   );
};

export default Education;
