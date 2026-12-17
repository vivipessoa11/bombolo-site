import React, { useId, useState } from 'react';
import { FIGURE_PATH, WORDMARK_PATH } from '../src/brand/logoPaths';
import { CUTS, DRESS, FOLDS, LAYER } from '../src/brand/dress';

/** Ripples of variegato falling along the folds. */
const RIPPLES = [
   'M1074 690C1000 800 860 880 800 1080',
   'M1082 690C1090 840 1060 960 985 1150',
   'M1090 700C1150 820 1150 940 1095 1090',
];
/** A sheet of gelato with a melting lower edge, poured over the dress. */
const POUR =
   'M700 560H1220V1200C1190 1200 1196 1260 1166 1260C1136 1260 1146 1210 1110 1210C1074 1210 1088 1300 1050 1300C1012 1300 1026 1216 984 1216C942 1216 956 1276 918 1276C880 1276 894 1206 850 1206C806 1206 822 1250 784 1250C746 1250 760 1200 700 1200Z';

interface SignoraProps {
   /** [gelato, ripple] */
   color: readonly [string, string];
   /** Up to four flavours poured one over the other. Wins over `color`. */
   layers?: (readonly [string, string])[];
   className?: string;
   drop?: boolean;
   style?: React.CSSProperties;
}

const Signora: React.FC<SignoraProps> = ({ color, layers: poured = [], className = '', drop = false, style }) => {
   const clip = useId();
   const [layers, setLayers] = useState({ prev: color, cur: color });
   if (layers.cur[0] !== color[0] || layers.cur[1] !== color[1]) setLayers({ prev: layers.cur, cur: color });

   const gelato = ([base, ripple]: readonly [string, string]) => (
      <>
         <path d={POUR} fill={base} />
         <g fill="none" stroke={ripple} strokeLinecap="round" opacity="0.75">
            {RIPPLES.map((d, i) => <path key={d} d={d} strokeWidth={[30, 22, 26][i]} />)}
         </g>
      </>
   );

   return (
      <svg viewBox="700 165 850 1240" className={`signora ${className}`} style={style} aria-hidden="true" focusable="false">
         <defs><clipPath id={clip}><path d={DRESS} /></clipPath></defs>
         <g clipPath={`url(#${clip})`}>
            {poured.length === 0 && <>
            <g>{gelato(layers.prev)}</g>
            <g key={layers.cur.join()} className="signora-pour">{gelato(layers.cur)}</g>
            </>}
            {poured.map(([base, edge], i) => (
               <g key={i} className="signora-layer" style={{ transform: `translateY(${CUTS[poured.length][i]}px)` }}>
                  <path key={base} className="signora-pour" d={LAYER} fill={base} stroke={edge} strokeWidth="7" />
               </g>
            ))}
            {poured.length > 0 && <g fill="none" stroke="#2B1A17" strokeLinecap="round" strokeWidth="20" opacity="0.07">{FOLDS.map((d) => <path key={d} d={d} />)}</g>}
         </g>
         <path d={FIGURE_PATH} fill="currentColor" fillRule="evenodd" />
         {drop && <path className="signora-drop" d="M942 1372C950 1394 962 1404 962 1420A20 20 0 0 1 922 1420C922 1404 934 1394 942 1372Z" fill="currentColor" />}
      </svg>
   );
};

export const Wordmark: React.FC<{ className?: string }> = ({ className = '' }) => (
   <svg viewBox="190 1465 1506 230" className={className} role="img" aria-label="Bombolo">
      <path d={WORDMARK_PATH} fill="currentColor" fillRule="evenodd" />
   </svg>
);

export default Signora;
