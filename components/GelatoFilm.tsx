import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Language } from '../App';
import film from '../src/assets/fresco.mp4';
import poster from '../src/assets/fresco-poster.webp';

const COPY = {
   GR: { alt: 'Φρέσκο gelato στοιβάζεται σε ψηλές, κρεμώδεις κορυφές', play: 'Αναπαραγωγή βίντεο', pause: 'Παύση βίντεο' },
   EN: { alt: 'Fresh gelato piled into tall, creamy peaks', play: 'Play video', pause: 'Pause video' },
};

/** Silent film from the lab. Loads near the screen, plays only while visible. */
const GelatoFilm: React.FC<{ language: Language; className?: string }> = ({ language, className = '' }) => {
   const t = COPY[language];
   const ref = useRef<HTMLVideoElement>(null);
   const [playing, setPlaying] = useState(false);
   const held = useRef(false);

   useEffect(() => {
      const v = ref.current;
      if (!v) return;
      v.muted = true; // React does not always write the attribute, and iOS needs it to autoplay
      held.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const io = new IntersectionObserver(([e]) => {
         if (!e.isIntersecting) v.pause();
         else if (!held.current) v.play().catch(() => { /* low-power mode: the poster stays */ });
      }, { threshold: 0.15 });
      io.observe(v);
      return () => io.disconnect();
   }, []);

   const toggle = () => {
      const v = ref.current!;
      held.current = !v.paused;
      if (v.paused) v.play().catch(() => {}); else v.pause();
   };

   return (
      <div className={`relative overflow-hidden bg-brand-dark ${className}`}>
         <video
            ref={ref} src={film} poster={poster} aria-label={t.alt} muted loop playsInline preload="none"
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            className="absolute inset-0 w-full h-full object-cover"
         />
         <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play} className="absolute right-4 bottom-4 w-12 h-12 rounded-full flex items-center justify-center bg-brand-dark/70 text-brand-cream hover:bg-brand-dark transition-colors">
            {playing ? <Pause size={18} /> : <Play size={18} />}
         </button>
      </div>
   );
};

export default GelatoFilm;
