import React, { useId } from 'react';

/**
 * FlavorArt — editorial inline-SVG illustration for a gelato flavour.
 * A cream medallion with a gold hairline ring, a two-tone scoop in a coupe
 * glass / cone / cup, and ONE flavour-specific motif.
 * Ids ending in "-0" reuse the base art and add a small "0%" seal.
 * Unknown ids fall back to a neutral scoop.
 *
 * Animation hooks (styled by the parent, see FlavorExplorer <style>):
 *   .fa-scoop  – scoop + motif group     .fa-spark – the two sparkles
 */

const INK = '#2B1A17';
const GOLD = '#C59A3B';
const LEAF = '#9DB583';
const COCOA = '#5A3426';

type Vessel = 'coupe' | 'cone' | 'cup';
type P = { x: number; y: number; s?: number; r?: number };
type Motif = { back?: React.ReactNode; on?: React.ReactNode; front?: React.ReactNode };

const tf = ({ x, y, s = 1, r = 0 }: P) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;
const R: P = { x: 93, y: 81 }; // garnish, lower right
const L: P = { x: 27, y: 83 }; // garnish, lower left

/* ---------- small reusable garnish shapes (all drawn around 0,0) ---------- */

const Hazelnut = (p: P) => (
   <g transform={tf(p)}>
      <path d="M0-6C5-6 7-1 6 3C5 8-5 8-6 3C-7-1-5-6 0-6Z" fill="#B88A58" stroke={INK} strokeWidth=".6" />
      <path d="M-5.6-1.5Q0-8.5 5.6-1.5Q0-4-5.6-1.5Z" fill="#7A4E33" />
      <path d="M-2.6 2.2Q-1.2 5 1.4 5.2" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" fill="none" strokeLinecap="round" />
   </g>
);

const Pistachio = (p: P) => (
   <g transform={tf(p)}>
      <ellipse rx="5.2" ry="7.2" fill="#E6D3AC" stroke={INK} strokeWidth=".6" />
      <path d="M0-5.8C2.7-2 2.7 2 0 5.8C-2.7 2-2.7-2 0-5.8Z" fill="#8FAE6E" />
   </g>
);

const Bean = (p: P) => (
   <g transform={tf(p)}>
      <ellipse rx="4.8" ry="6.6" fill={COCOA} />
      <path d="M0-6Q-2.5-2 0 0Q2.5 2 0 6" stroke="#C9A27E" strokeWidth=".9" fill="none" />
   </g>
);

const Leaf = (p: P) => (
   <g transform={tf(p)}>
      <path d="M0 0Q3-9 13-9Q10-1 0 0Z" fill={LEAF} stroke={INK} strokeWidth=".5" />
      <path d="M0 0Q6-5 13-9" stroke={INK} strokeWidth=".4" fill="none" />
   </g>
);

const Strawberry = (p: P) => (
   <g transform={tf(p)}>
      <path d="M-6.5-4C-7.5 3-2 8.5 0 9.5C2 8.5 7.5 3 6.5-4C3-6-3-6-6.5-4Z" fill="#B04A5A" stroke={INK} strokeWidth=".6" />
      <path d="M-5.5-4.2L-2.4-8L0-5L2.4-8L5.5-4.2Q0-2.6-5.5-4.2Z" fill="#7E9B62" />
      <path d="M-2.6-.5v.1M2.4 0v.1M0 3.6v.1M-3 3v.1M3.2 3.4v.1" stroke="#F6E3C8" strokeWidth="1.1" strokeLinecap="round" />
   </g>
);

const Drop = ({ fill, stroke = INK, ...p }: P & { fill: string; stroke?: string }) => (
   <g transform={tf(p)}>
      <path d="M0-9C4-3 6.5 0 6.5 3.5A6.5 6.5 0 0 1-6.5 3.5C-6.5 0-4-3 0-9Z" fill={fill} stroke={stroke} strokeWidth=".6" />
      <path d="M-3.4 3.2Q-3 6 -.4 6.8" stroke="#fff" strokeOpacity=".75" strokeWidth=".9" fill="none" strokeLinecap="round" />
   </g>
);

const Slice = ({ rind, flesh, ...p }: P & { rind: string; flesh: string }) => (
   <g transform={tf(p)}>
      <circle r="8.6" fill={rind} stroke={INK} strokeWidth=".6" />
      <circle r="6.9" fill={flesh} />
      <path d="M0-6.9V6.9M-6.9 0H6.9M-4.9-4.9L4.9 4.9M-4.9 4.9L4.9-4.9" stroke={rind} strokeWidth=".8" />
   </g>
);

const BananaSlice = (p: P) => (
   <g transform={tf(p)}>
      <circle r="7.4" fill="#F6E7B4" stroke="#C9A050" strokeWidth="1.2" />
      <circle r="3.6" fill="none" stroke="#DEC98A" strokeWidth=".6" />
      <path d="M0-1.4v.1M-1.3 .9v.1M1.3 .9v.1" stroke="#8E6A3A" strokeWidth="1.1" strokeLinecap="round" />
   </g>
);

const Peanut = (p: P) => (
   <g transform={tf(p)}>
      <path d="M-3-9C2-11 6-6 3.5-1.5C6.5 2 4 9-1 9C-6 9-7 3-4-.5C-7-4-6-8-3-9Z" fill="#DDBE8C" stroke={INK} strokeWidth=".6" />
      <path d="M-3-5.5H2M-3.6 4H2.6M-2.4 6.4H1.4M-2-7.6H1" stroke="#B08A5B" strokeWidth=".5" strokeLinecap="round" />
   </g>
);

const Walnut = (p: P) => (
   <g transform={tf(p)}>
      <path d="M0-7C5-7 7.5-3 7 1C6.5 6 3 7.5 0 7.5C-3 7.5-6.5 6-7 1C-7.5-3-5-7 0-7Z" fill="#C49A68" stroke={INK} strokeWidth=".6" />
      <path d="M0-7V7.5M-3.9-3.6Q-1.5-2-3.7 .4Q-1.6 2-3.5 4.6M3.9-3.6Q1.5-2 3.7 .4Q1.6 2 3.5 4.6" stroke="#8A6238" strokeWidth=".6" fill="none" strokeLinecap="round" />
   </g>
);

const Almond = (p: P) => (
   <g transform={tf(p)}>
      <path d="M0-8.5C5-3.5 5.2 4 0 8.5C-5.2 4-5-3.5 0-8.5Z" fill="#C2915C" stroke={INK} strokeWidth=".6" />
      <path d="M0-5.5V5.5M-2.1-2.5Q-2.8 1-1.8 4M2.1-2.5Q2.8 1 1.8 4" stroke="#8E6238" strokeWidth=".5" fill="none" strokeLinecap="round" />
   </g>
);

const Blueberry = ({ fill = '#55547F', ...p }: P & { fill?: string }) => (
   <g transform={tf(p)}>
      <circle r="5.6" fill={fill} stroke={INK} strokeWidth=".6" />
      <path d="M-2-3.7L0-2.3L2-3.7L1.4-1.3H-1.4Z" fill="#32315A" />
      <path d="M-3.4 1.7Q-2.6 3.9-.6 4.4" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" fill="none" strokeLinecap="round" />
   </g>
);

const Raspberry = (p: P) => (
   <g transform={tf(p)}>
      <g fill="#A83C56" stroke="#74243A" strokeWidth=".4">
         {[[-3, -3], [3, -3], [-4.6, 1.6], [0, 0.4], [4.6, 1.6], [-2.2, 5.2], [2.4, 5.2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.7" />)}
      </g>
      <path d="M-4.5-6L0-4.4L4.5-6L0-8.6Z" fill="#7E9B62" />
   </g>
);

/** Sour cherry (no stem). */
const Cherry = ({ fill = '#8E1F33', ...p }: P & { fill?: string }) => (
   <g transform={tf(p)}>
      <circle r="4.8" fill={fill} stroke={INK} strokeWidth=".6" />
      <path d="M-2.9 .6Q-2.4 2.8-.6 3.3" stroke="#fff" strokeOpacity=".6" strokeWidth=".8" fill="none" strokeLinecap="round" />
   </g>
);

/** Square wafer with a fine lattice. */
const Wafer = ({ c = '#E5C797', ...p }: P & { c?: string }) => (
   <g transform={tf(p)}>
      <rect x="-6" y="-6" width="12" height="12" rx="1" fill={c} stroke={INK} strokeWidth=".6" />
      <path d="M-2-6V6M2-6V6M-6-2H6M-6 2H6" stroke="#B08A5B" strokeWidth=".5" />
   </g>
);

/** Wavy drizzle across the scoop (clipped to it). */
const Drizzle = ({ c, y = 49 }: { c: string; y?: number }) => (
   <path d={`M38 ${y}q5.5 8 11 0t11 0t11 0t11 0`} stroke={c} strokeWidth="2.3" fill="none" strokeLinecap="round" />
);

/** Scattered small shards / specks: [x, y, rotation]. */
const Bits = ({ pts, c, d = 'M-3-1L2-2L3 1L-2 1.6Z' }: { pts: number[][]; c: string; d?: string }) => (
   <g fill={c}>
      {pts.map(([x, y, r], i) => (
         <path key={i} d={d} transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
   </g>
);

const Dots = ({ pts, c, r = 0.9 }: { pts: number[][]; c: string; r?: number }) => (
   <g fill={c}>
      {pts.map(([x, y], i) => (
         <circle key={i} cx={x} cy={y} r={r} />
      ))}
   </g>
);

const SCATTER = [[49, 47, 20], [58, 43, -30], [67, 46, 50], [54, 53, -10], [63, 54, 35], [72, 53, -40], [46, 56, 60], [59, 49, 80]];
const SPECKS = [[48, 49], [53, 44], [58, 51], [63, 45], [68, 50], [73, 55], [55, 56], [46, 55], [65, 56], [60, 42]];

/* ---------- palette: [light, dark, vessel] ---------- */

const TINT: Record<string, [string, string, Vessel]> = {
   pistacchio: ['#C3D5A6', '#93AE74', 'coupe'],
   nocciolla: ['#DEC29A', '#B48E60', 'coupe'],
   tiramisu: ['#EAD9BB', '#C8A97F', 'coupe'],
   mokka: ['#CDA883', '#93694A', 'coupe'],
   stracciatella: ['#FCF5E8', '#E7DAC2', 'coupe'],
   kaimaki: ['#FBF6EA', '#E8DDC6', 'coupe'],
   'fior-di-latte': ['#FFFCF5', '#EBE0CC', 'coupe'],
   malaga: ['#F1DEAE', '#D3B06C', 'coupe'],
   'crema-di-nona': ['#F6E6AE', '#DFC574', 'coupe'],
   pavlova: ['#FCF3EE', '#EDD3CE', 'coupe'],
   belem: ['#ECCD9A', '#CD9853', 'coupe'],
   banoffee: ['#ECD397', '#CA9D58', 'coupe'],
   vanilla: ['#F9EECD', '#E4D19C', 'coupe'],
   cioccolato: ['#8E5E48', '#5C3628', 'cone'],
   gianduja: ['#AD7C59', '#7C5035', 'cone'],
   ferrero: ['#A06F4E', '#6D432B', 'cone'],
   nutella: ['#A47250', '#744931', 'cone'],
   bounty: ['#FCF8F0', '#E6DBCB', 'cone'],
   snickers: ['#DDB888', '#B0824F', 'cone'],
   bitter: ['#56342A', '#2E1B17', 'cone'],
   banana: ['#F5E5A6', '#DFC66E', 'cup'],
   mango: ['#F3C16A', '#DF9A3C', 'cup'],
   fragola: ['#DC7985', '#B14D5D', 'cup'],
   limone: ['#F6E9A2', '#E3CD64', 'cup'],
   framboise: ['#C55872', '#8B2E3E', 'cup'],
   'passion-fruit': ['#F1BD58', '#D59230', 'cup'],
   'yogurt-frutti-di-bosco': ['#FEFBF5', '#ECE2D3', 'coupe'],
   'cheese-cake': ['#FBF0D2', '#E6D09A', 'coupe'],
   'lotus-biscoff': ['#E2B57E', '#BC8444', 'coupe'],
   melomakarono: ['#EBBB74', '#C68A3C', 'coupe'],
   kourabies: ['#FFFFFF', '#ECE5D9', 'coupe'],
   'ciocco-mars': ['#9C6847', '#643B28', 'cone'],
   'kinder-bueno': ['#F6E8CC', '#D9BD8C', 'cone'],
   'carioca-grand-marnier': ['#6A4030', '#38211B', 'cone'],
   'lila-pause': ['#E6C9DD', '#BE93B6', 'cone'],
   biscotto: ['#FEFAF0', '#EADFC9', 'coupe'],
   'yogurt-visciole': ['#FEFBF5', '#ECE2D3', 'coupe'],
   'ciocco-frutti-di-bosco': ['#8B5848', '#55302A', 'cone'],
   'dubai-chocolate': ['#8E5E48', '#56322A', 'cone'],
   mirtillo: ['#8683B4', '#55528A', 'cup'],
};
const NEUTRAL: [string, string, Vessel] = ['#FAF1E0', '#E3D3B8', 'coupe'];

/* ---------- one motif per flavour ---------- */

const MOTIF: Record<string, () => Motif> = {
   pistacchio: () => ({
      on: <Bits pts={SCATTER.slice(0, 5)} c="#6F8F52" d="M-2-1L1.6-1.4L2 .8L-1.4 1.2Z" />,
      front: <><Pistachio {...R} r={-25} /><Pistachio {...L} s={0.85} r={30} /></>,
   }),
   nocciolla: () => ({ front: <><Hazelnut {...R} r={12} /><Hazelnut {...L} s={0.8} r={-18} /></> }),
   tiramisu: () => ({
      back: (
         <g transform="translate(74 36) rotate(28)">
            <rect x="-4.5" y="-14" width="9" height="28" rx="4.5" fill="#E5C797" stroke={INK} strokeWidth=".7" />
            <path d="M0-10v.1M-1.5-6.5v.1M1.5-6.5v.1M0-3v.1" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
         </g>
      ),
      on: <><path d="M38 53A22 22 0 0 1 82 53Q60 44 38 53Z" fill={COCOA} opacity=".3" /><Dots pts={SPECKS} c={COCOA} r={1} /></>,
   }),
   mokka: () => ({ front: <><Bean {...R} r={25} /><Bean {...L} s={0.85} r={-30} /><Bean x={60} y={39} s={0.7} r={70} /></> }),
   stracciatella: () => ({
      on: <Bits pts={SCATTER} c={COCOA} />,
      front: <path d="M-6 6L-2-8L6-3L4 7Z" fill={COCOA} stroke={INK} strokeWidth=".5" transform={tf({ ...R, r: 10 })} />,
   }),
   kaimaki: () => ({
      front: (
         <>
            <Drop {...R} fill="#F3E7B8" stroke="#B49C4E" s={0.9} r={12} />
            <Drop x={84} y={90} fill="#F3E7B8" stroke="#B49C4E" s={0.5} r={-15} />
            <g transform={tf(L)} stroke={INK} strokeWidth=".4">
               {[0, 120, 240].map((a) => <ellipse key={a} cy="-5" rx="2.8" ry="5" fill="#D3B8C8" transform={`rotate(${a})`} />)}
               <circle r="2.2" fill="#A8798F" />
            </g>
         </>
      ),
   }),
   'fior-di-latte': () => ({ front: <><Drop {...R} fill="#FFFFFF" /><Leaf x={61} y={41} r={-12} s={0.9} /></> }),
   malaga: () => ({
      on: (
         <g>
            {[[50, 47, 20], [62, 44, -25], [70, 52, 40], [56, 55, -10]].map(([x, y, r], i) => (
               <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                  <ellipse rx="3.2" ry="2.2" fill="#5B2B3A" />
                  <path d="M-1.7-.3Q0 .8 1.7-.3" stroke="#93596A" strokeWidth=".5" fill="none" />
               </g>
            ))}
         </g>
      ),
      front: <><Drop {...R} fill="#C98A2B" /><ellipse cx={L.x} cy={L.y} rx="4.4" ry="3" fill="#5B2B3A" transform={`rotate(-20 ${L.x} ${L.y})`} /></>,
   }),
   'crema-di-nona': () => ({
      back: (
         <g transform="translate(74 35) rotate(32)">
            <rect x="-3.2" y="-15" width="6.4" height="30" rx="1.6" fill="#A8683A" stroke={INK} strokeWidth=".6" />
            <path d="M-1-15V15M1.2-15V15" stroke="#7A4526" strokeWidth=".5" />
         </g>
      ),
      front: <path d="M-7 4C-7-5 3-7 5-1C6.5 3 1 5 0 1.5" stroke="#D2AE3C" strokeWidth="2.6" fill="none" strokeLinecap="round" transform={tf(R)} />,
   }),
   pavlova: () => ({
      on: <Drizzle c="#B04A5A" y={51} />,
      front: (
         <>
            <g transform="translate(60 41)">
               <path d="M-9 2Q-10-4-4-6Q-5-10 0-14Q2-10 4-6Q10-4 9 2Z" fill="#FFFDF8" stroke={INK} strokeWidth=".7" strokeLinejoin="round" />
               <path d="M-5-2Q0-5 5-2M-2.6-7Q0-9 2.6-7" stroke={GOLD} strokeWidth=".6" fill="none" />
            </g>
            <Strawberry {...R} r={15} />
         </>
      ),
   }),
   belem: () => ({
      on: <Drizzle c="#8A5220" />,
      front: (
         <g fill="#fff" stroke={INK} strokeWidth=".5">
            {[[52, 43, 20, 1], [66, 42, 50, 1], [59, 55, 10, 1], [91, 80, 15, 2.1], [97, 87, 40, 1.3], [86, 89, 60, 1.2], [28, 84, 30, 1.5]].map(([x, y, r, s], i) => (
               <rect key={i} x="-1.6" y="-1.6" width="3.2" height="3.2" strokeWidth={0.5 / s} transform={tf({ x, y, r, s })} />
            ))}
         </g>
      ),
   }),
   banoffee: () => ({
      on: <Drizzle c="#9A6226" />,
      front: (
         <>
            <BananaSlice {...R} />
            <g transform={tf({ ...L, r: 14 })}>
               <rect x="-5.5" y="-5.5" width="11" height="11" rx="2" fill="#B97C3A" stroke={INK} strokeWidth=".6" />
               <path d="M-3-2.8H1" stroke="#fff" strokeOpacity=".55" strokeWidth=".9" strokeLinecap="round" />
            </g>
         </>
      ),
   }),
   vanilla: () => ({
      on: <Dots pts={SPECKS} c="#3A2320" r={0.55} />,
      front: (
         <>
            <g transform={tf(R)} stroke={INK} strokeWidth=".45">
               {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-5.2" rx="2.7" ry="5" fill="#FFFBF2" transform={`rotate(${a})`} />)}
               <circle r="1.9" fill={GOLD} stroke="none" />
            </g>
            <path d="M-3-12Q3 0-2 12M3-11Q7 0 4 11" stroke="#3A2320" strokeWidth="1.9" fill="none" strokeLinecap="round" transform={tf({ ...L, r: -14, s: 0.9 })} />
         </>
      ),
   }),
   cioccolato: () => ({
      front: (
         <>
            <g transform={tf({ ...R, r: -12 })}>
               <rect x="-7" y="-7" width="14" height="14" rx="1.6" fill={COCOA} stroke={INK} strokeWidth=".5" />
               <path d="M0-7V7M-7 0H7" stroke="#8E5E48" strokeWidth=".8" />
            </g>
            <g transform={tf({ ...L, r: 25 })}>
               <path d="M0-10C6-6 6 6 0 10C-6 6-6-6 0-10Z" fill="#A9643A" stroke={INK} strokeWidth=".6" />
               <path d="M0-10V10M-2.8-7Q-4.5 0-2.8 7M2.8-7Q4.5 0 2.8 7" stroke="#7A4526" strokeWidth=".5" fill="none" />
            </g>
         </>
      ),
   }),
   gianduja: () => ({
      front: (
         <>
            <g transform={tf({ ...R, r: -8 })}>
               <path d="M-9 5L-5.5-5H5.5L9 5Z" fill="#CDA95F" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-5.5-5L-3.4 5M5.5-5L3.4 5" stroke="#A8823A" strokeWidth=".5" />
            </g>
            <Hazelnut {...L} s={0.85} r={-15} />
         </>
      ),
   }),
   ferrero: () => ({
      on: <Bits pts={SCATTER.slice(0, 6)} c="#D9B98F" d="M-2-1.2L1.6-1.6L2.2 .8L-1.4 1.4Z" />,
      front: (
         <>
            <g transform={tf(R)}>
               <circle r="7.6" cy="-1" fill="#D4AC52" stroke="#9C7A2C" strokeWidth=".6" />
               <path d="M-5.5-3L-1.5-6L2-2L6-3.5M-6 1.5L-1.5-.5L3 2.5" stroke="#F4E2AC" strokeWidth=".7" fill="none" strokeLinejoin="round" />
               <path d="M-8 2.5Q0 6.5 8 2.5L5.8 9H-5.8Z" fill={COCOA} />
            </g>
            <Hazelnut {...L} s={0.8} r={20} />
         </>
      ),
   }),
   nutella: () => ({
      on: <path d="M60 52c3-3 8 0 6 5c-2 6-12 5-14-2c-2-9 9-15 17-10c9 6 8 19 0 24" stroke="#3E2118" strokeWidth="2.4" fill="none" strokeLinecap="round" />,
      front: <><Hazelnut {...R} r={10} /><Hazelnut {...L} s={0.75} r={-20} /></>,
   }),
   bounty: () => ({
      on: <Drizzle c={COCOA} />,
      front: (
         <g transform={tf({ ...R, r: -15 })}>
            <circle r="9" fill="#6B4129" stroke={INK} strokeWidth=".5" />
            <circle r="7.3" fill="#FFFDF8" />
            <circle r="3.7" fill="#EBE0CF" />
         </g>
      ),
   }),
   snickers: () => ({
      on: <path d="M36 57A24 24 0 0 1 84 57Q76 49 71 54Q65 59 60 53Q55 48 50 54Q44 60 36 57Z" fill={COCOA} />,
      front: <><Peanut {...R} r={25} /><Peanut {...L} s={0.8} r={-35} /><path d="M41 58q4.5 4 9 0t9 0t9 0t9 0" stroke="#8A5220" strokeWidth="1.5" fill="none" strokeLinecap="round" /></>,
   }),
   bitter: () => ({
      on: <Bits pts={SCATTER} c="#A47250" />,
      front: <><Bits pts={[[90, 78, 20], [96, 85, -30], [88, 87, 60]]} c={COCOA} d="M-4-2L3-3L4.5 1.5L-2.5 3Z" /><Bits pts={[[27, 82, 40], [32, 88, -20]]} c={COCOA} d="M-3-2L2.5-2.5L3.5 1L-2 2.4Z" /></>,
   }),
   banana: () => ({
      front: (
         <>
            <g transform={tf({ ...R, r: -10 })}>
               <path d="M-10-5Q-2 4 9-4L10.5-2.5Q9 5-1 6Q-9 5-10-5Z" fill="#EBD27A" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-8-1Q-1 6 9-1" stroke="#C9A94E" strokeWidth=".5" fill="none" />
            </g>
            <BananaSlice {...L} s={0.8} />
         </>
      ),
   }),
   mango: () => ({
      front: (
         <>
            <g transform={tf(R)}>
               <path d="M-9 4Q-8-9 2-9Q10-8 9 3Q1 9-9 4Z" fill="#E9A23B" stroke={INK} strokeWidth=".6" />
               <path d="M-4-6.5L-3 6M1-8.5L2 6.4M-8.4-1L9.2-3M-8 3.4L8.6 1.6" stroke="#F8DA98" strokeWidth=".7" />
            </g>
            <Leaf {...L} x={22} y={88} r={-10} />
         </>
      ),
   }),
   fragola: () => ({ front: <><Strawberry {...R} r={15} /><Leaf {...L} x={22} y={88} r={-10} /></> }),
   limone: () => ({ front: <><Slice {...R} rind="#E6CD5C" flesh="#FBF4C8" /><Leaf {...L} x={22} y={88} r={-10} /></> }),
   framboise: () => ({
      front: (
         <>
            <Raspberry {...R} />
            <Leaf {...L} x={22} y={88} r={-10} />
         </>
      ),
   }),
   'passion-fruit': () => ({
      front: (
         <>
            <g transform={tf(R)}>
               <circle r="9" fill="#5B2B4A" stroke={INK} strokeWidth=".5" />
               <circle r="7.3" fill="#F6E3A6" />
               <circle r="5.3" fill="#E9A23B" />
               <path d="M0-2.6v.6M-2.6-.4l.4.5M2.6-.4l-.4.5M-1.4 2.6l.3-.5M1.6 2.6l-.3-.5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
            </g>
            <Leaf {...L} x={22} y={88} r={-10} />
         </>
      ),
   }),
   'yogurt-frutti-di-bosco': () => ({
      on: <Drizzle c="#7A2F4E" y={50} />,
      front: (
         <>
            <g transform={tf(R)}>
               {/* blueberry */}
               <circle cx="-4" cy="2.5" r="5.6" fill="#55547F" stroke={INK} strokeWidth=".6" />
               <path d="M-6-1.2L-4 .2L-2-1.2L-2.6 1.2H-5.4Z" fill="#32315A" />
               <path d="M-7.4 4.2Q-6.6 6.4-4.6 6.9" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" fill="none" strokeLinecap="round" />
               {/* blackberry */}
               <g fill="#5B2B4A" stroke="#3A1A30" strokeWidth=".4">
                  {[[4, -6], [7.6, -4.4], [3, -2.6], [6.6, -.8], [9.4, -1.4], [5, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.3" />)}
               </g>
            </g>
            {/* redcurrants */}
            <g transform={tf(L)}>
               <path d="M-4 3Q-3-6 3-9M4 1Q4-5 3-9" stroke="#7E9B62" strokeWidth=".7" fill="none" strokeLinecap="round" />
               <circle cx="-4" cy="4" r="3.5" fill="#A8323E" stroke={INK} strokeWidth=".5" />
               <circle cx="4.2" cy="2.4" r="3.1" fill="#B8424C" stroke={INK} strokeWidth=".5" />
               <path d="M-5.8 3.4v.1M2.6 1.8v.1" stroke="#fff" strokeOpacity=".7" strokeWidth="1.1" strokeLinecap="round" />
            </g>
         </>
      ),
   }),
   'cheese-cake': () => ({
      on: <><Drizzle c="#B04A5A" y={47} /><Bits pts={[[48, 55, 20], [57, 56, -30], [66, 55, 50], [74, 57, -10]]} c="#B88A58" d="M-2-1L1.6-1.4L2 .8L-1.4 1.2Z" /></>,
      front: (
         <>
            {/* slice: glaze, cream, biscuit base */}
            <g transform={tf({ ...R, r: -8 })}>
               <path d="M-9-5.5L9-2.5V3.6H-9Z" fill="#FFF8E4" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-9-5.5L9-2.5V-.6L-9-3.4Z" fill="#B04A5A" />
               <path d="M-9 3.6H9V6.6H-9Z" fill="#B88A58" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-6 5.1v.1M-2 5.3v.1M2.4 5v.1M6 5.3v.1" stroke="#7A4E33" strokeWidth=".9" strokeLinecap="round" />
            </g>
            <Strawberry {...L} s={0.8} r={-12} />
         </>
      ),
   }),
   'lotus-biscoff': () => ({
      back: (
         <g transform="translate(74 35) rotate(26)">
            <path d="M-6.5-13.5q1.6-2 3.2 0q1.7-2 3.3 0q1.6-2 3.3 0q1.6-2 3.2 0V13.5q-1.6 2-3.2 0q-1.7 2-3.3 0q-1.6 2-3.3 0q-1.6 2-3.2 0Z" fill="#C4853F" stroke={INK} strokeWidth=".7" strokeLinejoin="round" />
            <rect x="-4.3" y="-10.5" width="8.6" height="21" rx="1" fill="none" stroke="#8A5220" strokeWidth=".5" />
            <path d="M-2-6.5H2M-2-3.5H2M-2-.5H2" stroke="#8A5220" strokeWidth=".6" strokeLinecap="round" />
         </g>
      ),
      on: <Bits pts={SCATTER.slice(0, 6)} c="#8A5220" d="M-2-1.2L1.6-1.6L2.2 .8L-1.4 1.4Z" />,
      front: (
         <>
            <g transform={tf({ ...R, r: -14 })}>
               <path d="M-8-5H3.5L5-2.4L3.2 0L5.2 2.6L3.5 5H-8Z" fill="#C4853F" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-5.6-2.6H.6V2.6H-5.6Z" fill="none" stroke="#8A5220" strokeWidth=".5" />
            </g>
            <Bits pts={[[25, 82, 30], [31, 87, -20], [23, 89, 70]]} c="#B0733A" d="M-2.6-1.6L2-2L2.8 1L-1.8 1.8Z" />
         </>
      ),
   }),
   melomakarono: () => ({
      on: <Drizzle c="#A9661A" />,
      front: (
         <>
            {/* oval syrup-soaked cookie with chopped walnut */}
            <g transform={tf({ ...R, r: -12 })}>
               <ellipse rx="10" ry="6.6" fill="#A5632F" stroke={INK} strokeWidth=".6" />
               <path d="M-6.4-2.6Q0-6.4 6.4-2.6" stroke="#D49A52" strokeWidth=".7" fill="none" strokeLinecap="round" />
               <g fill="#E6CFA4" stroke="#8A6238" strokeWidth=".3">
                  <path d="M-4.6-.8L-2.2-1.6L-1.6 .6L-4 1.2Z" />
                  <path d="M.2-2.2L2.6-2L2.4 .4L0 .2Z" />
                  <path d="M3.6 .8L5.8 .2L6 2.2L3.8 2.6Z" />
                  <path d="M-1.6 2L.8 1.8L1 3.8L-1.4 3.8Z" />
               </g>
            </g>
            <Drop x={80} y={93} fill="#E2A52E" stroke="#9A6A14" s={0.5} r={-10} />
            <Walnut {...L} s={0.9} r={-15} />
         </>
      ),
   }),
   kourabies: () => ({
      on: <Dots pts={SPECKS} c="#D8CBB5" r={0.7} />,
      front: (
         <>
            {/* domed shortbread under icing sugar */}
            <g transform={tf(R)}>
               <path d="M-9.5 3.4Q-9.5-7.6 0-7.6Q9.5-7.6 9.5 3.4Q0 7-9.5 3.4Z" fill="#E9D3A4" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-8.6 1.6Q-8.6-6.6 0-6.6Q8.6-6.6 8.6 1.6Q5.4 3.2 3 1.6Q0 3.6-3 1.6Q-5.6 3.2-8.6 1.6Z" fill="#FFFFFF" />
               <path d="M-5-2.4Q-3-5 0-5.2" stroke="#E4DACA" strokeWidth=".8" fill="none" strokeLinecap="round" />
            </g>
            {/* dusting of icing sugar */}
            <g fill="#FFFFFF" stroke="#CDBFA6" strokeWidth=".3">
               {[[81, 90, 1.1], [86, 93, .8], [103, 86, .9], [99, 92, 1.1], [92, 95, .8], [78, 84, .7], [105, 78, .7], [93, 68, .8], [86, 71, .6], [100, 70, .6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}
            </g>
            <Almond {...L} s={0.9} r={28} />
         </>
      ),
   }),
   'ciocco-mars': () => ({
      on: <Drizzle c="#DBA44F" />,
      front: (
         <>
            {/* generic chocolate bar, cut to show the caramel layer */}
            <g transform={tf({ ...R, r: -14 })}>
               <rect x="-10" y="-5.5" width="20" height="11" rx="2.4" fill={COCOA} stroke={INK} strokeWidth=".6" />
               <path d="M-7.6-3.2H7.6V-.4H-7.6Z" fill="#DBA44F" />
               <path d="M-7.6-.4H7.6V3.2H-7.6Z" fill="#B98B62" />
               <path d="M-6-4.4Q-3-5.4 0-4.4T6-4.4" stroke="#8E5E48" strokeWidth=".6" fill="none" strokeLinecap="round" />
            </g>
            <Drop {...L} fill="#DBA44F" stroke="#9A6226" s={0.8} r={10} />
         </>
      ),
   }),
   'kinder-bueno': () => ({
      on: <path d="M38 47q5.5 7 11 0t11 0t11 0t11 0M38 56q5.5 6 11 0t11 0t11 0t11 0" stroke={COCOA} strokeWidth="2" fill="none" strokeLinecap="round" />,
      front: (
         <>
            {/* domed, segmented wafer bar with a fine drizzle */}
            <g transform={tf({ ...R, r: -16 })}>
               <path d="M-11 4.6V0Q-11-5-7.3-5Q-3.7-5-3.7 0Q-3.7-5 0-5Q3.7-5 3.7 0Q3.7-5 7.3-5Q11-5 11 0V4.6Z" fill="#8E5E48" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-3.7 0V4.6M3.7 0V4.6" stroke={INK} strokeWidth=".5" />
               <path d="M-10-1.6L-6.4-3.6L-2.6-1.2L1-3.6L4.8-1.2L8.6-3.4" stroke="#E8D3A8" strokeWidth=".7" fill="none" strokeLinejoin="round" strokeLinecap="round" />
            </g>
            <Wafer {...L} r={18} s={0.95} />
         </>
      ),
   }),
   'carioca-grand-marnier': () => ({
      front: (
         <>
            <Walnut x={52} y={50} s={0.72} r={-25} />
            <Walnut x={67} y={47} s={0.66} r={30} />
            {/* tiny liqueur glass */}
            <g transform={tf(R)}>
               <path d="M-6-9H6L4.2 .6Q0 3-4.2 .6Z" fill="#fff" fillOpacity=".7" stroke={INK} strokeWidth=".7" strokeLinejoin="round" />
               <path d="M-5.2-4.6H5.2L4.2 .6Q0 3-4.2 .6Z" fill="#D98A2B" />
               <path d="M-3.6-3.2Q-3.2-.4-1.8 .6" stroke="#fff" strokeOpacity=".65" strokeWidth=".8" fill="none" strokeLinecap="round" />
               <path d="M0 2.2V8M-4.4 8.6H4.4" stroke={INK} strokeWidth=".8" strokeLinecap="round" />
            </g>
            <Walnut {...L} s={0.9} r={-15} />
         </>
      ),
   }),
   'lila-pause': () => ({
      back: (
         <g transform="translate(74 35) rotate(28)">
            <rect x="-4.6" y="-14" width="9.2" height="28" rx="1.4" fill="#8E5E48" stroke={INK} strokeWidth=".7" />
            <path d="M-4.6-7H4.6M-4.6 0H4.6M-4.6 7H4.6" stroke={COCOA} strokeWidth=".6" />
         </g>
      ),
      on: <Drizzle c={COCOA} y={50} />,
      front: (
         <>
            {/* bar in a plain purple wrapper, one end unwrapped */}
            <g transform={tf({ ...R, r: -14 })}>
               <rect x="-2" y="-4.6" width="12.4" height="9.2" rx="1.4" fill="#8E5E48" stroke={INK} strokeWidth=".6" />
               <path d="M4.2-4.6V4.6" stroke={COCOA} strokeWidth=".6" />
               <path d="M-10.6-5.4H0L1.8-3.2L.2-1.2L2 1L.2 3.2L1.4 5.4H-10.6Z" fill="#6E4C92" stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-8.4-2.4H-3" stroke="#CDB6E2" strokeWidth=".9" strokeLinecap="round" />
               <path d="M-8.4 .4H-5" stroke={GOLD} strokeWidth=".7" strokeLinecap="round" />
            </g>
            <Wafer {...L} r={-16} s={0.85} c="#EBD2A8" />
         </>
      ),
   }),
   biscotto: () => ({
      on: <Bits pts={SCATTER} c="#3A2620" d="M-3.2-1.6L2.2-2.4L3.4 1.2L-2.2 2Z" />,
      front: (
         <>
            {/* dark round cookie with a fine embossed rim */}
            <g transform={tf({ ...R, r: -10 })}>
               <circle r="8.6" fill="#3A2620" stroke={INK} strokeWidth=".6" />
               <circle r="6.5" fill="none" stroke="#7A5A4A" strokeWidth=".5" strokeDasharray="1.2 1.3" />
               <path d="M-2.4-1.2v.1M2.4-1.2v.1M0 2.4v.1M0-3.4v.1M-3 2.2v.1M3 2.2v.1" stroke="#7A5A4A" strokeWidth="1" strokeLinecap="round" />
               <path d="M-6.2-3.6Q-4.6-6.4-1.6-7.2" stroke="#fff" strokeOpacity=".28" strokeWidth=".8" fill="none" strokeLinecap="round" />
            </g>
            {/* broken piece + crumbs */}
            <g transform={tf({ ...L, r: 18 })}>
               <path d="M-6.5 3.5A7.5 7.5 0 0 1 6.5 3.5L3.4 2L1 4.2L-1.6 2.4L-4 4.4Z" fill="#3A2620" stroke={INK} strokeWidth=".5" strokeLinejoin="round" />
               <path d="M-3.6-.6Q0-3 3.6-.6" stroke="#7A5A4A" strokeWidth=".5" fill="none" strokeDasharray="1.2 1.3" />
            </g>
            <Bits pts={[[22, 91, 30], [33, 91, -25], [84, 92, 50]]} c="#4A3028" d="M-1.8-1.1L1.4-1.4L1.9 .7L-1.2 1.2Z" />
         </>
      ),
   }),
   'yogurt-visciole': () => ({
      on: <><Drizzle c="#8E1F33" y={51} /><Dots pts={[[50, 45], [61, 43], [71, 47]]} c="#8E1F33" r={1.3} /></>,
      front: (
         <>
            {/* a pair of sour cherries on a shared stem */}
            <g transform={tf(R)}>
               <path d="M-4.6 .4Q-3.4-8.4 2.6-11.6M5.2 1Q5.4-6 2.6-11.6" stroke="#6E7F4E" strokeWidth=".8" fill="none" strokeLinecap="round" />
               <Leaf x={2.6} y={-11.6} r={-8} s={0.55} />
               <Cherry x={-4.8} y={4.2} />
               <Cherry x={5.4} y={5} s={0.92} fill="#A22A3C" />
            </g>
            <g transform={tf(L)}>
               <path d="M.4-2Q1-8 4.6-10" stroke="#6E7F4E" strokeWidth=".8" fill="none" strokeLinecap="round" />
               <Cherry x={0} y={2} s={0.9} />
            </g>
         </>
      ),
   }),
   'ciocco-frutti-di-bosco': () => ({
      on: <Drizzle c="#8A2F52" y={50} />,
      front: (
         <>
            <g transform={tf(R)}>
               <Raspberry x={-2.5} y={0} s={0.95} r={-10} />
               <g fill="#5B2B4A" stroke="#3A1A30" strokeWidth=".4">
                  {[[6.4, 3], [10, 4.4], [5.6, 6.6], [9, 8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.3" />)}
               </g>
            </g>
            <Blueberry {...L} x={25} y={81} s={0.95} />
            <Cherry x={33} y={89} s={0.62} fill="#A8323E" />
         </>
      ),
   }),
   'dubai-chocolate': () => ({
      on: (
         <>
            <Drizzle c="#A9C084" y={50} />
            {/* a hint of kataifi: fine golden threads */}
            <path d="M44 44q3.5-3 7 0t7 0t7 0M53 40.5q3.5-3 7 0t7 0t7 0M46 57q3.5-3 7 0t7 0t7 0t7 0" stroke="#E6C987" strokeWidth=".7" fill="none" strokeLinecap="round" />
         </>
      ),
      front: (
         <>
            {/* broken piece of filled chocolate: pistachio cream and kataifi inside */}
            <g transform={tf({ ...R, r: -12 })}>
               <path d="M-9.5-6H5L7-3.4L5.2-1L7.4 1.6L5.2 4L6.2 6H-9.5Z" fill={COCOA} stroke={INK} strokeWidth=".6" strokeLinejoin="round" />
               <path d="M-7-2.8H4.4L5.6-1L4.6 .8L5.4 2.8H-7Z" fill="#A9C084" />
               <path d="M-6.2-1.2q1.3-1.3 2.6 0t2.6 0t2.6 0t2.6 0M-6.2 1.2q1.3-1.3 2.6 0t2.6 0t2.6 0t2.4 0" stroke="#EBD49A" strokeWidth=".55" fill="none" strokeLinecap="round" />
               <path d="M-7.4-4.6H2.6" stroke="#8E5E48" strokeWidth=".6" strokeLinecap="round" />
            </g>
            <Pistachio {...L} s={0.85} r={30} />
         </>
      ),
   }),
   mirtillo: () => ({
      on: <Dots pts={[[50, 47], [63, 44], [70, 53], [55, 55]]} c="#3B3968" r={1.2} />,
      front: (
         <>
            <g transform={tf(R)}>
               <Blueberry x={5} y={-4.6} s={0.82} fill="#62608E" />
               <Blueberry x={-4} y={2} />
               <Blueberry x={5.6} y={5.6} s={0.7} fill="#4A4874" />
            </g>
            <Leaf {...L} x={22} y={88} r={-10} />
         </>
      ),
   }),
};

const SCOOP = 'M39 60A21 21 0 0 1 81 60q-3.5 5-7 0q-3.5 5-7 0q-3.5 5-7 0q-3.5 5-7 0q-3.5 5-7 0q-3.5 5-7 0Z';
const STAR = 'M0-5Q.6-.6 5 0Q.6 .6 0 5Q-.6 .6-5 0Q-.6-.6 0-5Z';

const VESSEL: Record<Vessel, React.ReactNode> = {
   coupe: (
      <>
         <path d="M35 60Q36 82 60 83Q84 82 85 60Z" fill="#fff" fillOpacity=".6" stroke={INK} strokeWidth=".9" strokeLinejoin="round" />
         <path d="M60 83V98M49 99H71" stroke={INK} strokeWidth=".9" strokeLinecap="round" />
         <path d="M41 66Q43 76 52 79" stroke={GOLD} strokeWidth=".7" fill="none" strokeLinecap="round" />
      </>
   ),
   cone: (
      <>
         <path d="M40 61H80L61.5 103Q60 105 58.5 103Z" fill="#DDBB85" stroke={INK} strokeWidth=".9" strokeLinejoin="round" />
         <path d="M46 61L66 92M56 61L71 81M66 61L75.5 71M74 61L54 92M64 61L49 81M54 61L44.5 71" stroke="#B08A5B" strokeWidth=".7" />
      </>
   ),
   cup: (
      <>
         <path d="M37 60H83L78 93Q60 97 42 93Z" fill="#FFFBF4" stroke={INK} strokeWidth=".9" strokeLinejoin="round" />
         <path d="M39.3 74Q60 78 80.7 74M40 79Q60 83 80 79" stroke={GOLD} strokeWidth=".8" fill="none" />
      </>
   ),
};

interface FlavorArtProps {
   id: string;
   className?: string;
}

const FlavorArt: React.FC<FlavorArtProps> = ({ id, className }) => {
   const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
   const zero = /-0$/.test(id);
   const base = zero ? id.replace(/-0$/, '') : id;
   const [a, b, vessel] = TINT[base] ?? NEUTRAL;
   const m = MOTIF[base]?.() ?? {};
   const g = `fa-g-${uid}`;
   const c = `fa-c-${uid}`;

   return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
         <defs>
            <linearGradient id={g} x1=".2" y1="0" x2=".85" y2="1">
               <stop offset="0" stopColor={a} />
               <stop offset="1" stopColor={b} />
            </linearGradient>
            <clipPath id={c}>
               <path d={SCOOP} />
            </clipPath>
         </defs>

         {/* medallion */}
         <circle cx="60" cy="60" r="58" fill="#FBF6EE" />
         <circle cx="60" cy="60" r="57.4" fill="none" stroke={GOLD} strokeWidth=".8" />
         <circle cx="60" cy="60" r="53.5" fill="none" stroke={GOLD} strokeWidth=".4" strokeOpacity=".55" />

         <g className="fa-scoop">
            {m.back}
            {VESSEL[vessel]}
            <path d={SCOOP} fill={`url(#${g})`} stroke={INK} strokeWidth=".9" strokeLinejoin="round" />
            <g clipPath={`url(#${c})`}>
               <path d="M81 60A21 21 0 0 0 67 40.2A25 25 0 0 1 71 63Z" fill={INK} opacity=".09" />
               {m.on}
            </g>
            <path d="M45.5 50A16 16 0 0 1 55 41.5" stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            {m.front}
         </g>

         <g transform="translate(26 38)"><path className="fa-spark" d={STAR} fill={GOLD} /></g>
         <g transform="translate(97 57) scale(.6)"><path className="fa-spark fa-spark-2" d={STAR} fill={GOLD} /></g>

         {zero && (
            <g transform="translate(90 31)">
               <circle r="10" fill="#FBF6EE" stroke={GOLD} strokeWidth=".9" />
               <circle r="7.9" fill="none" stroke={GOLD} strokeWidth=".4" strokeDasharray="1 1.3" />
               <text y="2.9" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontSize="7.6" fontWeight="700" fill={INK}>0%</text>
            </g>
         )}
      </svg>
   );
};

export default FlavorArt;
