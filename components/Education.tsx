import React, { useState } from 'react';
import { Language } from '../App';

const COPY = {
   GR: {
      title: 'Η διαφορά είναι ο αέρας',
      intro: 'Το βιομηχανικό παγωτό χτυπιέται γρήγορα και φουσκώνει με αέρα. Το gelato γυρίζει αργά και μένει πυκνό. Σύρετε για να δείτε μέσα στη μπάλα.',
      ice: 'Παγωτό', gel: 'Gelato', slider: 'Σύγκριση παγωτού και gelato', note: 'Σχηματική απεικόνιση',
      facts: [
         ['Υφή', 'Πυκνή και βελούδινη, χωρίς κρυστάλλους.'],
         ['Θερμοκρασία', 'Το σερβίρουμε στους −13°C. Δεν παγώνει τη γλώσσα, κι έτσι η γεύση φτάνει ολόκληρη.'],
         ['Συνταγή', 'Χωρίς συντηρητικά και χρωστικές.'],
      ],
   },
   EN: {
      title: 'The difference is the air',
      intro: 'Industrial ice cream is whipped fast and swells with air. Gelato turns slowly and stays dense. Drag to look inside the scoop.',
      ice: 'Ice cream', gel: 'Gelato', slider: 'Compare ice cream and gelato', note: 'Schematic illustration',
      facts: [
         ['Texture', 'Dense and velvety, with no crystals.'],
         ['Temperature', 'We serve it at −13°C. It does not numb your tongue, so the whole flavour comes through.'],
         ['Recipe', 'No preservatives and no colourings.'],
      ],
   },
};

/** Deterministic bubble packing, so the drawing is identical on every visit. */
const bubbles = (n: number, min: number, max: number, gap: number, seed: number) => {
   let s = seed;
   const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
   const out: [number, number, number][] = [];
   for (let k = 0; k < n * 60 && out.length < n; k++) {
      const r = min + (max - min) * rnd() ** 2;
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd());
      const x = 250 + Math.cos(a) * d * 245, y = 190 + Math.sin(a) * d * 190;
      if (out.every(([X, Y, R]) => Math.hypot(X - x, Y - y) > R + r + gap)) out.push([x, y, r]);
   }
   return out;
};
const AIRY = bubbles(260, 5, 30, 3, 77);
const DENSE = bubbles(46, 1.5, 4.5, 14, 11);
/** Scoop outline with the ragged skirt a spatula leaves. */
const SCOOP = 'M250 10C378 10 462 108 466 232C467 262 474 276 488 292C506 314 492 342 464 340C444 338 438 356 414 358C392 360 384 344 362 348C338 352 334 372 306 372C280 372 274 354 250 354C226 354 218 374 192 372C166 370 164 350 140 348C116 346 108 362 86 358C62 354 60 338 38 340C8 342 -4 314 12 292C26 274 33 262 34 232C38 108 122 10 250 10Z';
/** Waffle cone under the scoop. */
const CONE = 'M84 350L238 690C243 701 257 701 262 690L416 350Z';
const WAFFLE = [0, 1, 2, 3, 4, 5].flatMap((i) => [`M${40 + i * 74} 340l190 420`, `M${460 - i * 74} 340l-190 420`]);

const Education: React.FC<{ language: Language }> = ({ language }) => {
   const t = COPY[language];
   const [x, setX] = useState(50);
   const px = x * 5;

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
               <div className="relative max-w-[28rem] mx-auto select-none focus-within:outline focus-within:outline-2 focus-within:outline-offset-8 focus-within:outline-brand-red/40">
                  <svg viewBox="0 0 500 705" className="w-full h-auto" aria-hidden="true">
                     <defs>
                        <clipPath id="scoop"><path d={SCOOP} /></clipPath>
                        <clipPath id="scoop-l"><rect width={px} height="500" /></clipPath>
                        <clipPath id="cone"><path d={CONE} /></clipPath>
                     </defs>
                     <path d={CONE} fill="#E3BE85" />
                     <g clipPath="url(#cone)" stroke="#B98343" strokeWidth="5">{WAFFLE.map((d) => <path key={d} d={d} />)}</g>
                     <g clipPath="url(#scoop)">
                        <rect width="500" height="500" fill="#AEB169" />
                        {DENSE.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill="#949A4E" />)}
                        <g clipPath="url(#scoop-l)">
                           <rect width="500" height="500" fill="#CDCF9F" />
                           {AIRY.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill="#F6F0E8" />)}
                        </g>
                     </g>
                     <line x1={px} x2={px} y1="0" y2="382" stroke="#691f06" strokeWidth="1.5" />
                     <circle cx={px} cy="190" r="22" fill="#691f06" />
                     <path d={`M${px - 5} 183l-7 7 7 7M${px + 5} 183l7 7-7 7`} fill="none" stroke="#F6F0E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <input
                     type="range" min={0} max={100} value={x}
                     onChange={(e) => setX(Number(e.target.value))}
                     aria-label={t.slider}
                     aria-valuetext={`${t.ice} ${x}%, ${t.gel} ${100 - x}%`}
                     className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y"
                  />
               </div>
               <div className="max-w-[28rem] mx-auto mt-8 flex justify-between items-baseline font-serif text-xl text-brand-red">
                  <span>{t.ice}</span>
                  <span className="font-sans text-sm text-brand-text/75">{t.note}</span>
                  <span>{t.gel}</span>
               </div>
            </div>
         </div>
      </div>
   );
};

export default Education;
