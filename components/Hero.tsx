import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Language } from '../App';
import Signora from './Signora';
import { flavorColor } from '../src/data/flavorColors';
import pistachio from '../src/assets/pistachio.webp';
import pistachioSm from '../src/assets/pistachio-sm.webp';
import chocolate from '../src/assets/chocolate.webp';
import chocolateSm from '../src/assets/chocolate-sm.webp';
import fragola from '../src/assets/fragola.webp';
import fragolaSm from '../src/assets/fragola-sm.webp';
import bitter from '../src/assets/bitter.webp';
import bitterSm from '../src/assets/bitter-sm.webp';

const STAGE_MS = 6500;

const STAGE = [
   { name: 'Pistacchio', src: pistachio, sm: pistachioSm, w: [1100, 1920], pos: '47% 60%', color: flavorColor('pistacchio', 'crema'), alt: { GR: 'Κυπελλάκι Bombolo με gelato φυστίκι', EN: 'Bombolo cup with pistachio gelato' } },
   { name: 'Fragola', src: fragola, sm: fragolaSm, w: [800, 1280], pos: '50% 45%', color: flavorColor('fragola', 'sorbet'), alt: { GR: 'Sorbet φράουλας στη λεκάνη', EN: 'Strawberry sorbet in the pan' } },
   { name: 'Cioccolato', src: chocolate, sm: chocolateSm, w: [800, 1280], pos: '50% 60%', color: flavorColor('cioccolato', 'chocolate'), alt: { GR: 'Gelato σοκολάτα στη λεκάνη', EN: 'Chocolate gelato in the pan' } },
   { name: 'Bitter', src: bitter, sm: bitterSm, w: [800, 1550], pos: '50% 45%', color: flavorColor('bitter', 'chocolate'), alt: { GR: 'Sorbet μαύρης σοκολάτας με κουτάλα', EN: 'Dark chocolate sorbet with a scoop' } },
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const Hero: React.FC<{ language: Language; onOpenDelivery: () => void }> = ({ language, onOpenDelivery }) => {
   const gr = language === 'GR';
   const [{ on, prev }, setStage] = useState({ on: 0, prev: -1 });
   const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
   const [hover, setHover] = useState(false);
   const show = (i: number) => setStage((s) => (s.on === i ? s : { on: i, prev: s.on }));

   // First photo immediately; the others once the page has settled.
   const [loadAll, setLoadAll] = useState(false);
   useEffect(() => {
      const id = setTimeout(() => setLoadAll(true), 1500);
      return () => clearTimeout(id);
   }, []);

   return (
      <div className="bg-brand-cream text-brand-red grid lg:grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)] min-h-[100svh] pt-[calc(var(--banner-h,0px)+var(--nav-h))]">

         {/* Headline + signora */}
         <div className="relative flex flex-col justify-end sm:min-h-[30rem] lg:min-h-0 overflow-hidden px-[var(--gutter)] pt-20 lg:pt-6 pb-8 lg:pb-14">
            <Signora
               color={STAGE[on].color}
               drop
               className="rise absolute right-[3%] top-4 h-[min(13.5rem,56vw)] sm:h-[22rem] lg:right-[1.5%] lg:top-[4%] lg:h-[min(52%,40rem)] xl:h-[min(66%,40rem)] w-auto"
            />
            <h1 className="relative font-serif font-normal tracking-[-0.035em] leading-[0.88] text-[clamp(3rem,15vw,6.5rem)] lg:text-[clamp(3.75rem,min(7.4vw,16vh),9rem)]">
               <span className="sr-only">Bombolo Gelato. </span>
               <span lang="it">
                  <span className="rise block">Un</span>
                  <span className="rise block" style={delay(90)}>mondo</span>
                  <span className="rise block italic" style={delay(180)}>cremoso</span>
               </span>
            </h1>
            <div className="rise relative mt-6 lg:mt-9 flex flex-col xl:flex-row xl:items-end gap-x-12 gap-y-6" style={delay(320)}>
               <p className="max-w-[24rem] text-lg leading-snug text-brand-text">
                  {gr
                     ? 'Χειροποίητο ιταλικό gelato στη Θεσσαλονίκη. Το φτιάχνουμε κάθε μέρα, στο εργαστήριό μας.'
                     : 'Handmade Italian gelato in Thessaloniki. We make it every day, in our own lab.'}
               </p>
               <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                  <a href="#menu" className="btn bg-brand-red text-brand-cream hover:bg-brand-dark">{gr ? 'Δείτε τις γεύσεις' : 'See the flavours'}</a>
                  <button type="button" onClick={onOpenDelivery} className="link-line font-medium">{gr ? 'Παραγγελία σπίτι' : 'Order delivery'}</button>
               </div>
            </div>
         </div>

         {/* Photo stage */}
         <div
            className="relative min-h-[26rem] lg:min-h-0 bg-brand-dark overflow-hidden"
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(true); }}
            onPointerLeave={() => setHover(false)}
         >
            {STAGE.map((s, i) => (
               <div key={s.name} className="stage-photo absolute inset-0" data-on={i === on} data-prev={i === prev} aria-hidden={i !== on}>
                  {(i === 0 || loadAll || i === on) && (
                     <img
                        src={s.src}
                        srcSet={`${s.sm} ${s.w[0]}w, ${s.src} ${s.w[1]}w`}
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        alt={s.alt[language]}
                        className="w-full h-full object-cover"
                        style={{ objectPosition: s.pos }}
                     />
                  )}
               </div>
            ))}
            <div className="absolute inset-x-0 bottom-0 h-1/2 z-[2] bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />

            <div className="absolute inset-x-0 bottom-0 z-[3] px-5 lg:px-8 pb-5 lg:pb-8 text-brand-cream flex items-end gap-4">
               <div role="group" aria-label={gr ? 'Διαλέξτε γεύση' : 'Choose a flavour'} className="grid grid-cols-4 gap-3 lg:gap-5 flex-1">
                  {STAGE.map((s, i) => (
                     <button key={s.name} type="button" aria-pressed={i === on} onClick={() => show(i)} className="text-left pt-3 group">
                        <span className="block h-px bg-brand-cream/35 relative">
                           <span
                              className="stage-bar absolute inset-x-0 -top-px h-[3px] bg-brand-cream"
                              data-run={i === on && !paused}
                              data-full={i === on && paused}
                              data-hold={hover}
                              style={{ '--stage-ms': `${STAGE_MS}ms` } as React.CSSProperties}
                              onAnimationEnd={() => { if (!paused) show((i + 1) % STAGE.length); }}
                           />
                        </span>
                        <span lang="it" className={`block pt-3 font-serif text-[0.95rem] sm:text-xl lg:text-base xl:text-xl leading-tight transition-opacity ${i === on ? '' : 'opacity-75 group-hover:opacity-100'}`}>{s.name}</span>
                     </button>
                  ))}
               </div>
               <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? (gr ? 'Αναπαραγωγή' : 'Play') : (gr ? 'Παύση' : 'Pause')}
                  className="w-11 h-11 -mr-2 -mb-2 flex items-center justify-center opacity-80 hover:opacity-100"
               >
                  {paused ? <Play size={18} /> : <Pause size={18} />}
               </button>
            </div>
         </div>
      </div>
   );
};

export default Hero;
