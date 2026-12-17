import React, { useEffect, useRef } from 'react';
import { Language } from '../App';
import Melt from './Melt';
import GelatoFilm from './GelatoFilm';

const COPY = {
   GR: {
      words: 'Κάθε μέρα ξεκινάμε από την αρχή. Αργό χτύπημα, ελάχιστος αέρας, καθαρή γεύση. Έτσι φτιάχνεται το gelato στην Ιταλία. Έτσι το φτιάχνουμε κι εμείς, στη Θεσσαλονίκη.',
      title: 'Ένα ταξίδι σε κάθε κουταλιά',
      p: [
         'Το gelato μας θα σε περπατήσει στα σοκάκια της Νάπολης και του Παλέρμο, και στα χωριά της Τοσκάνης και της Λομβαρδίας.',
         'Η βάφλα μας θα σε πάει βόλτα στη Λιέγη και στα κανάλια της Μπριζ. Οι γαλλικές σοκολάτες, στα δρομάκια του Παρισιού.',
      ],
   },
   EN: {
      words: 'Every day we start again. Slow churning, very little air, clear flavour. That is how gelato is made in Italy. That is how we make it, in Thessaloniki.',
      title: 'A journey in every spoonful',
      p: [
         'Our founder travelled through Emilia-Romagna and Sicily to learn from the Italian maestros, then brought the craft home to Thessaloniki.',
         'The gelato takes you through the alleys of Naples and Palermo. The waffle, to Liège and the canals of Bruges.',
      ],
   },
};

const Story: React.FC<{ language: Language }> = ({ language }) => {
   const t = COPY[language];
   const ref = useRef<HTMLParagraphElement>(null);

   // Words light up one by one as the statement crosses the screen.
   useEffect(() => {
      const el = ref.current;
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const words = Array.from(el.children) as HTMLElement[];
      let raf = 0;
      const draw = () => {
         raf = 0;
         const r = el.getBoundingClientRect();
         const vh = window.innerHeight;
         const p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
         words.forEach((w, i) => { w.style.opacity = String(Math.min(1, Math.max(0.25, (p * words.length - i) / 3))); });
      };
      const onScroll = () => { raf ||= requestAnimationFrame(draw); };
      draw();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); };
   }, [language]);

   return (
      <div className="relative overflow-x-clip bg-brand-red text-brand-cream">
         <Melt color="#F6F0E8" />
         {/* The film stays in view while the words go by */}
         <div className="lg:grid lg:grid-cols-[1.25fr_1fr]">
         <div className="px-[var(--gutter)] lg:pr-16 xl:pr-24 pt-56 lg:pt-[24rem] pb-16 lg:pb-[16rem]">
            <p ref={ref} className="font-serif text-[clamp(2rem,4.3vw,4.75rem)] leading-[1.16] tracking-[-0.015em]">
               {t.words.split(' ').map((w, i) => <span key={`${language}${i}`}>{w} </span>)}
            </p>
            <h2 className="mt-20 lg:mt-40 font-serif italic text-3xl lg:text-5xl leading-tight max-w-[11em]">{t.title}</h2>
            <div className="mt-8 grid sm:grid-cols-2 gap-x-12 gap-y-6 text-brand-cream/90">
               {t.p.map((p) => <p key={p}>{p}</p>)}
            </div>
         </div>
         <div className="relative z-10">
            <GelatoFilm language={language} className="h-[125vw] max-h-[85svh] lg:max-h-none lg:sticky lg:top-[calc(var(--banner-h,0px)+var(--nav-h))] lg:h-[calc(100svh-var(--banner-h,0px)-var(--nav-h))]" />
         </div>
         </div>
      </div>
   );
};

export default Story;
