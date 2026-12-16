import React, { useEffect, useState } from 'react';
import ReactGA from 'react-ga4';
import { Language } from '../App';
import shopFront from '../src/assets/shop-mitropoleos.webp';

/** Opening hours in minutes after midnight, Monday first. */
const everyDay = (from: number, to: number) => Array<[number, number]>(7).fill([from * 60, to * 60]);
const SHOPS = [
   {
      id: 'M', name: { GR: 'Μητροπόλεως 88', EN: 'Mitropoleos 88' }, area: { GR: 'Κέντρο, 546 22', EN: 'City centre, 546 22' },
      query: 'Bombolo+Gelato+Mitropoleos+88+Thessaloniki',
      hours: everyDay(10, 23),
      lines: { GR: ['Κάθε μέρα 10:00–23:00'], EN: ['Every day 10:00–23:00'] },
   },
   {
      id: 'F', name: { GR: 'Γρ. Λαμπράκη 150', EN: 'Gr. Lampraki 150' }, area: { GR: 'Άνω Τούμπα, 543 51', EN: 'Ano Toumba, 543 51' },
      query: 'Bombolo+Gelato+Grigoriou+Lampraki+150+Thessaloniki',
      hours: [...everyDay(14, 21).slice(0, 5), ...everyDay(13, 22).slice(0, 2)],
      lines: { GR: ['Δευ–Παρ 14:00–21:00', 'Σάβ–Κυρ 13:00–22:00'], EN: ['Mon–Fri 14:00–21:00', 'Sat–Sun 13:00–22:00'] },
   },
];

/** Weekday (0 = Monday) and minute of the day in Thessaloniki, wherever the visitor is. */
const athensNow = () => {
   const p = Object.fromEntries(
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Athens', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
         .formatToParts(new Date()).map((x) => [x.type, x.value]),
   );
   return { day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday), min: Number(p.hour) * 60 + Number(p.minute) };
};
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const Locations: React.FC<{ language: Language }> = ({ language }) => {
   const gr = language === 'GR';
   const [now, setNow] = useState(athensNow);
   const [map, setMap] = useState<string | null>(null);
   useEffect(() => {
      const id = setInterval(() => setNow(athensNow()), 30000);
      return () => clearInterval(id);
   }, []);

   const status = (hours: [number, number][]) => {
      const [from, to] = hours[now.day];
      if (now.min >= from && now.min < to) return { open: true, text: gr ? `Ανοιχτά τώρα, έως τις ${clock(to)}` : `Open now, until ${clock(to)}` };
      if (now.min < from) return { open: false, text: gr ? `Ανοίγει σήμερα στις ${clock(from)}` : `Opens today at ${clock(from)}` };
      return { open: false, text: gr ? `Ανοίγει αύριο στις ${clock(hours[(now.day + 1) % 7][0])}` : `Opens tomorrow at ${clock(hours[(now.day + 1) % 7][0])}` };
   };

   return (
      <div className="bg-brand-dark text-brand-cream lg:grid lg:grid-cols-[1fr_1.2fr]">
         {/* The lady of the logo, painted on the corner of Mitropoleos street */}
         <div className="relative h-[125vw] max-h-[85svh] lg:h-auto lg:max-h-none overflow-hidden">
            <img src={shopFront} alt={gr ? 'Το κατάστημα Bombolo στη Μητροπόλεως, με τη φιγούρα του λογότυπου ζωγραφισμένη στον τοίχο' : 'The Bombolo shop on Mitropoleos street, with the lady of the logo painted on the wall'} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[60%_35%]" />
         </div>
         <div className="px-[var(--gutter)] lg:pl-16 xl:pl-24 py-16 lg:py-28">
            <h2 className="display lg:text-[clamp(2.75rem,4.2vw,5rem)]">{gr ? 'Δύο καταστήματα στη Θεσσαλονίκη' : 'Two shops in Thessaloniki'}</h2>
            <div className="mt-12 lg:mt-16 grid gap-y-14">
               {SHOPS.map((s) => {
                  const st = status(s.hours);
                  return (
                     <article key={s.id} className="border-t border-brand-cream/30 pt-7">
                        <p className="flex items-center gap-2.5">
                           <span className={`w-2.5 h-2.5 rounded-full ${st.open ? 'bg-brand-pistachio' : 'border border-brand-cream/70'}`} aria-hidden="true" />
                           {st.text}
                        </p>
                        <h3 className="mt-4 font-serif text-4xl lg:text-5xl leading-tight tracking-[-0.01em]">{s.name[language]}</h3>
                        <p className="mt-1 text-lg text-brand-cream/85">{s.area[language]}</p>
                        <div className="mt-6 text-lg">{s.lines[language].map((l) => <p key={l}>{l}</p>)}</div>
                        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                           <a
                              href={`https://www.google.com/maps/search/?api=1&query=${s.query}`} target="_blank" rel="noopener noreferrer"
                              onClick={() => ReactGA.event({ category: 'Conversion', action: 'Directions', label: s.id })}
                              className="btn bg-brand-cream text-brand-dark hover:bg-white"
                           >{gr ? 'Οδηγίες' : 'Directions'}</a>
                           <a href="tel:+302310229398" onClick={() => ReactGA.event({ category: 'Conversion', action: 'Call', label: s.id })} className="link-line">+30 231 022 9398</a>
                           <button type="button" aria-expanded={map === s.id} onClick={() => setMap(map === s.id ? null : s.id)} className="link-line">
                              {map === s.id ? (gr ? 'Κλείσιμο χάρτη' : 'Hide map') : (gr ? 'Χάρτης' : 'Show map')}
                           </button>
                        </div>
                        {map === s.id && (
                           <iframe
                              src={`https://maps.google.com/maps?q=${s.query}&z=15&output=embed`}
                              title={`${gr ? 'Χάρτης' : 'Map'}: ${s.name[language]}`}
                              className="mt-8 w-full h-80 border-0"
                           />
                        )}
                     </article>
                  );
               })}
            </div>
         </div>
      </div>
   );
};

export default Locations;
