import React from 'react';
import { Language } from '../App';
import FlavorExplorer from './FlavorExplorer';
import waffle from '../src/assets/waffle.webp';
import waffleSm from '../src/assets/waffle-sm.webp';
import affogato from '../src/assets/CAFFE AFFOGATO.webp';
import affogatoSm from '../src/assets/caffe-affogato-sm.webp';
import snickers from '../src/assets/snickers.webp';
import tiramisuCake from '../src/assets/tiramisu-cake.webp';
import cones from '../src/assets/conegelato2.webp';

const COPY = {
   GR: {
      photos: ['Λεκάνη gelato Snickers με σοκολάτα και φιστίκια', 'Τούρτα παγωτό tiramisu με κακάο και σαβουαγιάρ'],
      captions: ['Snickers', 'Τούρτα tiramisu'],
      serveTitle: 'Πώς το θέλετε;',
      cone: 'Χωνάκι', coneText: 'Με 1, 2 ή 3 μπάλες. Και Special χωνάκι.',
      cup: 'Κυπελλάκι', upTo: (n: number) => `έως ${n} γεύσεις`,
      home: 'Για το σπίτι', homeText: 'Με όποιες γεύσεις διαλέξετε, και έξτρα topping.',
      waffleTitle: 'Η βάφλα της κυρίας Claudine',
      waffle: [
         'Η κυρία Claudine από τη Λιέγη κληρονόμησε τη συνταγή από τη μαμά της, τη Mercotte. Μας την εμπιστεύτηκε μόνο όταν βεβαιώθηκε ότι θα τη σεβαστούμε.',
         'Τραγανή απ’ έξω, αφράτη μέσα. Εμείς προσθέτουμε φρέσκο γάλα, βούτυρο, αυγά, βελγική πραλίνα και γαλλική σοκολάτα.',
      ],
      waffleAdd: 'Προσθέστε 1, 2 ή 3 μπάλες gelato, σε όποια γεύση θέλετε.',
      waffleAlt: 'Βελγική βάφλα με gelato και σοκολάτα',
      coffeeTitle: 'Καφές, ο ιταλικός τρόπος',
      coffeeText: 'Κόκκοι από τις Άνδεις της Κολομβίας και το Espírito Santo της Βραζιλίας, σε ένα ιταλικό χαρμάνι. Με μια μπάλα gelato γίνεται affogato.',
      coffeeAlt: 'Affogato: espresso πάνω σε gelato βανίλια',
      sweetsTitle: 'Γλυκά',
      conesAlt: 'Χωνάκια gelato με φιστίκια, σοκολάτα και μπισκότο Bombolo',
      sweets: [
         ['Profiterole', 'Αφράτα σου με κρέμα ή gelato, και απαλή σάλτσα σοκολάτας Λατινικής Αμερικής.'],
         ['Gelato Chicago', 'Gelato σοκολάτα με σάλτσα προφιτερόλ και σαντιγί.'],
         ['Tiramisu', 'Φρέσκο, με πλούσιο μασκαρπόνε και λικέρ αμαρέτο.'],
         ['Zuppa Inglese', 'Παντεσπάνι εμποτισμένο σε λικέρ Alkermes, με σοκολάτα από πάνω.'],
      ],
      coffees: ['Espresso', 'Cappuccino', 'Espresso Freddo', 'Latte', 'Mocca', 'Ελληνικός', 'Φραπέ', 'Ζεστή σοκολάτα'],
   },
   EN: {
      photos: ['A tray of Snickers gelato with chocolate and peanuts', 'Tiramisu ice cream cake with cocoa and savoiardi'],
      captions: ['Snickers', 'Tiramisu cake'],
      serveTitle: 'How would you like it?',
      cone: 'Cone', coneText: 'With 1, 2 or 3 scoops. Or a Special cone.',
      cup: 'Cup', upTo: (n: number) => `up to ${n} flavours`,
      home: 'To take home', homeText: 'Any flavours you choose, with extra topping.',
      waffleTitle: 'Madame Claudine’s waffle',
      waffle: [
         'Madame Claudine of Liège inherited the recipe from her mother, Mercotte. She trusted us with it only once she was sure we would respect it.',
         'Crisp outside, airy inside. We add fresh milk, butter, eggs, Belgian praline and French chocolate.',
      ],
      waffleAdd: 'Add 1, 2 or 3 scoops of gelato, in any flavour.',
      waffleAlt: 'Belgian waffle with gelato and chocolate',
      coffeeTitle: 'Coffee, the Italian way',
      coffeeText: 'Beans from the Colombian Andes and Espírito Santo in Brazil, in an Italian blend. Add a scoop of gelato and it becomes an affogato.',
      coffeeAlt: 'Affogato: espresso poured over vanilla gelato',
      sweetsTitle: 'Desserts',
      conesAlt: 'Gelato cones with nuts, chocolate and a Bombolo biscuit',
      sweets: [
         ['Profiterole', 'Airy choux filled with cream or gelato, with a sauce of Latin American chocolate.'],
         ['Gelato Chicago', 'Chocolate gelato with profiterole sauce and whipped cream.'],
         ['Tiramisu', 'Fresh, with rich mascarpone and amaretto.'],
         ['Zuppa Inglese', 'Sponge soaked in Alkermes liqueur, topped with chocolate.'],
      ],
      coffees: ['Espresso', 'Cappuccino', 'Espresso Freddo', 'Latte', 'Mocca', 'Greek coffee', 'Frappé', 'Hot chocolate'],
   },
};

/** A tub drawn to scale: volume grows with weight, so height grows with its cube root. */
const Tub: React.FC<{ label: string; note?: string; scale: number; filled?: boolean }> = ({ label, note, scale, filled }) => (
   <li className="flex flex-col items-center text-center min-w-0 w-full">
      <svg viewBox="0 0 60 66" style={{ width: `${scale * 100}%`, maxWidth: `${scale * 5}rem` }} className="h-auto text-brand-red" aria-hidden="true">
         <path d="M6 18H54L48 64H12Z" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.4 / scale} strokeLinejoin="round" />
         <path d="M3 18C4 8 16 9 20 5C26 -1 40 2 43 7C50 8 56 11 57 18Z" fill={filled ? 'none' : 'currentColor'} stroke="currentColor" strokeWidth={1.4 / scale} strokeLinejoin="round" />
      </svg>
      <span className="mt-3 font-serif text-xl text-brand-red">{label}</span>
      {note && <span className="text-sm leading-tight">{note}</span>}
   </li>
);

const MenuHighlights: React.FC<{ language: Language; onOpenDelivery: () => void }> = ({ language, onOpenDelivery }) => {
   const t = COPY[language];
   return (
      <div className="bg-brand-cream text-brand-text">
         <div className="wrap pb-16 lg:pb-24">
            <FlavorExplorer language={language} onOpenDelivery={onOpenDelivery} />
         </div>

         {/* Two close-ups */}
         <div className="wrap pb-24 lg:pb-40 grid grid-cols-[1.5fr_1fr] gap-4 lg:gap-16 items-end">
            {[snickers, tiramisuCake].map((src, i) => (
               <figure key={src}>
                  <div className={`overflow-hidden ${i ? 'aspect-[3/4]' : 'aspect-[4/5] lg:aspect-[1/1]'}`}>
                     <img src={src} alt={t.photos[i]} loading="lazy" className="drift w-full h-full object-cover object-[50%_60%]" />
                  </div>
                  <figcaption className="mt-3 font-serif italic text-xl lg:text-3xl text-brand-red">{t.captions[i]}</figcaption>
               </figure>
            ))}
         </div>

         {/* Serving */}
         <div className="wrap pb-28 lg:pb-44">
            <h2 className="font-serif text-4xl lg:text-5xl text-brand-red">{t.serveTitle}</h2>
            <div className="mt-10 grid lg:grid-cols-[0.7fr_1.2fr_1.4fr] border-t border-brand-red/25 lg:divide-x divide-brand-red/25">
               <div className="py-8 lg:pr-10 border-b lg:border-b-0 border-brand-red/25">
                  <h3 className="font-serif text-2xl text-brand-red">{t.cone}</h3>
                  <p className="mt-3 max-w-[20em]">{t.coneText}</p>
               </div>
               <div className="py-8 lg:px-10 border-b lg:border-b-0 border-brand-red/25">
                  <h3 className="font-serif text-2xl text-brand-red">{t.cup}</h3>
                  <ul className="mt-6 grid grid-cols-4 gap-2 items-end">
                     <Tub label="S" note={t.upTo(2)} scale={0.62} />
                     <Tub label="M" note={t.upTo(3)} scale={0.74} />
                     <Tub label="L" note={t.upTo(4)} scale={0.87} />
                     <Tub label="XL" note={t.upTo(4)} scale={1} />
                  </ul>
               </div>
               <div className="py-8 lg:pl-10">
                  <h3 className="font-serif text-2xl text-brand-red">{t.home}</h3>
                  <ul className="mt-6 grid grid-cols-5 gap-2 items-end">
                     {[350, 500, 750, 1000, 1500].map((g) => (
                        <Tub key={g} filled label={g < 1000 ? `${g} g` : `${(g / 1000).toLocaleString(language === 'GR' ? 'el' : 'en')} kg`} scale={Math.cbrt(g / 1500)} />
                     ))}
                  </ul>
                  <p className="mt-5">{t.homeText}</p>
               </div>
            </div>
         </div>

         {/* Waffle */}
         <div className="grid lg:grid-cols-[1.15fr_1fr] bg-brand-dark text-brand-cream">
            <div className="relative min-h-[22rem] sm:min-h-[30rem] lg:min-h-[48rem] overflow-hidden">
               <img src={waffle} srcSet={`${waffleSm} 1100w, ${waffle} 1920w`} sizes="(min-width: 1024px) 54vw, 100vw" alt={t.waffleAlt} loading="lazy" className="drift absolute inset-0 w-full h-full object-cover object-[45%_50%]" />
            </div>
            <div className="px-[var(--gutter)] lg:pl-16 xl:pl-24 py-16 lg:py-24 self-center">
               <h2 className="display max-w-[9em]">{t.waffleTitle}</h2>
               <div className="mt-8 space-y-5 text-lg max-w-[32em] text-brand-cream/90">
                  {t.waffle.map((p) => <p key={p}>{p}</p>)}
                  <p className="font-serif italic text-2xl leading-snug text-brand-cream pt-3">{t.waffleAdd}</p>
               </div>
            </div>
         </div>

         {/* Sweets */}
         <div className="relative bg-brand-dark text-brand-cream overflow-hidden">
            <div className="relative h-[115vw] max-h-[80svh] lg:h-[92svh] lg:max-h-[62rem] overflow-hidden">
               <img src={cones} alt={t.conesAlt} loading="lazy" className="drift w-full h-full object-cover object-[46%_50%]" />
               <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand-dark to-transparent" />
               <h2 className="absolute bottom-0 inset-x-0 wrap font-serif text-[clamp(4.5rem,17vw,17rem)] leading-[0.95] tracking-[-0.03em]">{t.sweetsTitle}</h2>
            </div>
            <dl className="wrap pt-10 lg:pt-16 pb-20 lg:pb-32 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10">
               {t.sweets.map(([name, desc]) => (
                  <div key={name} className="py-6 border-t border-brand-cream/30">
                     <dt lang="it" className="font-serif text-3xl">{name}</dt>
                     <dd className="mt-2 text-brand-cream/90">{desc}</dd>
                  </div>
               ))}
            </dl>
         </div>

         {/* Coffee */}
         <div className="relative bg-[#26262b] text-brand-cream overflow-hidden">
            <div className="relative h-[115vw] max-h-[75svh] lg:max-h-none overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:w-[74%] lg:h-auto">
               <img src={affogato} srcSet={`${affogatoSm} 1100w, ${affogato} 1920w`} sizes="(min-width: 1024px) 74vw, 100vw" alt={t.coffeeAlt} loading="lazy" className="drift w-full h-full object-cover object-[40%_70%] lg:object-[50%_70%]" />
               <div className="hidden lg:block absolute inset-0 bg-gradient-to-l from-[#26262b] via-transparent via-40% to-transparent" />
            </div>
            <div className="relative wrap py-14 lg:py-36 lg:min-h-[min(100svh,64rem)] lg:flex lg:justify-end lg:items-center">
               <div className="lg:w-[38%]">
                  <h2 className="display">{t.coffeeTitle}</h2>
                  <p className="mt-6 text-lg">{t.coffeeText}</p>
                  <ul className="mt-9 grid grid-cols-2 gap-x-8 font-serif text-xl lg:text-2xl border-t border-brand-cream/30">
                     {t.coffees.map((c) => <li key={c} className="py-2.5 border-b border-brand-cream/30">{c}</li>)}
                  </ul>
               </div>
            </div>
         </div>
      </div>
   );
};

export default MenuHighlights;
