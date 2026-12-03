import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Info, RotateCcw, Search, X } from 'lucide-react';
import type { Language } from '../App';
import { flavorData, type Flavor, type FlavorCategory, type ShopCode } from '../src/data/flavors';
import FlavorArt from './FlavorArt';

/* ------------------------------------------------------------------ */
/*  Data helpers (everything is derived from src/data/flavors.ts)      */
/* ------------------------------------------------------------------ */

type CatFilter = 'all' | FlavorCategory;
type Item = Flavor & { category: FlavorCategory; creamy: boolean; chocolate: boolean; noSugar: boolean; haystack: string };

/** Lower-case, strip diacritics (Greek tonos, Latin accents), unify final sigma. */
const norm = (s: string) =>
   s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ');

const CHOC_RE = /choc|σοκολ|cioccolato|ciocco|gianduja|gianduia|nutella|ferrero|bounty|snickers|stracciatella|bitter/;
/** Finder overrides by id — these win over the category and the name/description match. */
const CHOC_IDS = new Set(['ciocco-mars', 'kinder-bueno', 'lila-pause', 'carioca-grand-marnier', 'bounty', 'nutella', 'dubai-chocolate', 'ciocco-frutti-di-bosco']);
const NOT_CHOC_IDS = new Set(['lotus-biscoff', 'melomakarono', 'kourabies', 'yogurt-visciole', 'mirtillo']);
const CATEGORY_ORDER: FlavorCategory[] = ['crema', 'chocolate', 'sorbet', 'nosugar'];

const ITEMS: Item[] = (() => {
   const baseCategory = new Map<string, FlavorCategory>();
   CATEGORY_ORDER.forEach((c) => flavorData[c].forEach((f) => { if (c !== 'nosugar') baseCategory.set(f.id, c); }));
   return CATEGORY_ORDER.flatMap((category) =>
      flavorData[category].map((f) => {
         const haystack = norm(`${f.name} ${f.desc.GR} ${f.desc.EN}`);
         // A no-sugar variant ("pistacchio-0") inherits its texture from the base flavour.
         const textureCat = category === 'nosugar' ? baseCategory.get(f.id.replace(/-0$/, '')) : category;
         return {
            ...f,
            category,
            haystack,
            creamy: textureCat ? textureCat !== 'sorbet' : !haystack.includes('sorbet'),
            chocolate: !NOT_CHOC_IDS.has(f.id) && (category === 'chocolate' || CHOC_IDS.has(f.id) || CHOC_RE.test(haystack)),
            noSugar: category === 'nosugar',
         };
      }),
   );
})();

/** Available in this shop today. Every count and the finder use ONLY this. */
const inShop = (f: Item, shop: ShopCode) => f.shops.includes(shop);
/** In this shop's repertoire but not available today (`shops` wins if a code is ever in both). */
const restingIn = (f: Item, shop: ShopCode) => !inShop(f, shop) && (f.unavailable?.includes(shop) ?? false);
/** No-sugar flavours whose availability is not confirmed: listed only under the No Sugar filter. */
const isUnconfirmedNoSugar = (f: Item) => f.noSugar && !f.shopsConfirmed;

const SHOP_ORDER: ShopCode[] = ['M', 'F'];
const SHOP_COUNT: Record<ShopCode, number> = {
   M: ITEMS.filter((f) => inShop(f, 'M')).length,
   F: ITEMS.filter((f) => inShop(f, 'F')).length,
};

/* ------------------------------------------------------------------ */
/*  Copy                                                               */
/* ------------------------------------------------------------------ */

const COPY = {
   GR: {
      title: 'Οι γεύσεις μας',
      today: (n: number) => (n === 1 ? '1 γεύση σήμερα' : `${n} γεύσεις σήμερα`),
      seasonal: 'Χριστουγεννιάτικο',
      unavailable: 'Μη διαθέσιμο σήμερα',
      kicker: 'Εξερευνήστε τις Γεύσεις',
      shopsLabel: 'Επιλέξτε κατάστημα',
      shop: { M: 'Μητροπόλεως 88', F: 'Γρ. Λαμπράκη 150, Τούμπα' } as Record<ShopCode, string>,
      shopShort: { M: 'Μητροπόλεως 88', F: 'Τούμπα' } as Record<ShopCode, string>,
      nFlavors: (n: number) => (n === 1 ? '1 γεύση' : `${n} γεύσεις`),
      catsLabel: 'Κατηγορία',
      cats: { all: 'Όλες', crema: 'Κρέμες', chocolate: 'Σοκολάτες', sorbet: 'Sorbet Φρούτων', nosugar: 'Χωρίς Ζάχαρη' } as Record<CatFilter, string>,
      searchLabel: 'Αναζήτηση γεύσης',
      searchPh: 'Αναζήτηση: π.χ. φουντούκι, caramel…',
      clear: 'Καθαρισμός αναζήτησης',
      status: (n: number, shop: string) => `${n === 1 ? '1 γεύση' : `${n} γεύσεις`} · ${shop}`,
      emptyTitle: 'Δεν βρέθηκε γεύση',
      emptyText: 'Δοκιμάστε άλλη λέξη ή κατηγορία, ή δείτε το άλλο κατάστημα.',
      emptyReset: 'Εμφάνιση όλων',
      finderTitle: 'Βρες τη γεύση σου',
      finderSub: 'Τρεις γρήγορες ερωτήσεις, από τη σημερινή βιτρίνα.',
      q1: 'Κρεμώδες ή δροσερό;', q1a: 'Κρεμώδες', q1b: 'Δροσερό',
      q2: 'Με σοκολάτα ή χωρίς;', q2a: 'Με σοκολάτα', q2b: 'Χωρίς σοκολάτα',
      q3: 'Με ή χωρίς ζάχαρη;', q3a: 'Με ζάχαρη', q3b: 'Χωρίς ζάχαρη',
      matches: (n: number) => (n === 1 ? '1 γεύση ταιριάζει' : `${n} γεύσεις ταιριάζουν`),
      noMatches: 'Καμία γεύση δεν ταιριάζει — δοκιμάστε άλλο συνδυασμό.',
      reset: 'Επαναφορά',
      forYou: 'Για εσάς',
      askStore: 'Ρωτήστε στο κατάστημα για τη διαθεσιμότητα σήμερα.',
      noSugarMore: 'Τι σημαίνει «χωρίς ζάχαρη»;',
      availableAt: 'Στη βιτρίνα',
      details: 'Λεπτομέρειες',
      popupText: 'Χωρίς προσθήκη ζάχαρης – γλυκαίνεται με μαλτιτόλη & σορβιτόλη (πολυόλες). Η υπερβολική κατανάλωση μπορεί να έχει ήπια υπακτική δράση.',
      close: 'Κλείσιμο',
   },
   EN: {
      title: 'Our Flavours',
      today: (n: number) => (n === 1 ? '1 flavour today' : `${n} flavours today`),
      seasonal: 'Festive',
      unavailable: 'Not available today',
      kicker: 'Explore Flavors',
      shopsLabel: 'Choose a shop',
      shop: { M: 'Mitropoleos 88', F: 'Toumba' } as Record<ShopCode, string>,
      shopShort: { M: 'Mitropoleos 88', F: 'Toumba' } as Record<ShopCode, string>,
      nFlavors: (n: number) => (n === 1 ? '1 flavour' : `${n} flavours`),
      catsLabel: 'Category',
      cats: { all: 'All', crema: 'Crema', chocolate: 'Chocolate', sorbet: 'Fruit Sorbet', nosugar: 'No Sugar' } as Record<CatFilter, string>,
      searchLabel: 'Search flavours',
      searchPh: 'Search: e.g. hazelnut, caramel…',
      clear: 'Clear search',
      status: (n: number, shop: string) => `${n === 1 ? '1 flavour' : `${n} flavours`} · ${shop}`,
      emptyTitle: 'No flavour found',
      emptyText: 'Try another word or category, or check the other shop.',
      emptyReset: 'Show all',
      finderTitle: 'Find your flavour',
      finderSub: "Three quick questions, from today's showcase.",
      q1: 'Creamy or refreshing?', q1a: 'Creamy', q1b: 'Refreshing',
      q2: 'With or without chocolate?', q2a: 'With chocolate', q2b: 'Without chocolate',
      q3: 'With or without sugar?', q3a: 'With sugar', q3b: 'No sugar',
      matches: (n: number) => (n === 1 ? '1 flavour matches' : `${n} flavours match`),
      noMatches: 'No flavour matches — try another combination.',
      reset: 'Reset',
      forYou: 'For you',
      askStore: "Ask in store for today's availability.",
      noSugarMore: 'What does “no sugar” mean?',
      availableAt: 'In the showcase',
      details: 'Details',
      popupText: 'No added sugar – sweetened with maltitol & sorbitol (polyols). Excessive consumption may have a mild laxative effect.',
      close: 'Close',
   },
};

/* ------------------------------------------------------------------ */
/*  Scoped styles + motion (all motion off under reduced-motion)       */
/* ------------------------------------------------------------------ */

const CSS = `
.fx-clamp{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.fx-thumb{transition:transform .45s cubic-bezier(.22,1,.36,1)}
.fx-card{transition:opacity .35s ease,box-shadow .35s ease,border-color .35s ease,transform .35s ease}
.fx-card:hover{box-shadow:0 14px 32px -18px rgba(43,26,23,.45);border-color:rgba(197,154,59,.75)}
.fx-card[data-off="true"]:hover{box-shadow:0 10px 24px -18px rgba(43,26,23,.35);border-color:rgba(43,26,23,.28)}
.fx-off-art{filter:grayscale(1);opacity:.55}
.fx-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease}
.fx-more[data-open="true"]{grid-template-rows:1fr}
.fx-more>div{overflow:hidden;min-height:0}
.fx-art{transition:transform .6s cubic-bezier(.22,1,.36,1);will-change:transform}
.fx-art .fa-scoop{transform-box:fill-box;transform-origin:50% 100%;transition:transform .6s cubic-bezier(.22,1,.36,1)}
.fx-art .fa-spark{transform-box:fill-box;transform-origin:center;opacity:.5}
.fx-chev{transition:transform .3s ease}
.fx-finder-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s ease}
.fx-finder-body[data-open="true"]{grid-template-rows:1fr}
.fx-finder-body>div{overflow:hidden;min-height:0}
@keyframes fx-rise{from{opacity:0;transform:translateY(14px)}}
@keyframes fx-slide-l{from{opacity:0;transform:translateX(18px)}}
@keyframes fx-slide-r{from{opacity:0;transform:translateX(-18px)}}
@keyframes fx-twinkle{0%,100%{opacity:.25;transform:scale(.7) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(45deg)}}
@keyframes fx-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-2.5deg)}}
@media (prefers-reduced-motion:no-preference){
  .fx-grid[data-dir="next"]{animation:fx-slide-l .45s cubic-bezier(.22,1,.36,1) backwards}
  .fx-grid[data-dir="prev"]{animation:fx-slide-r .45s cubic-bezier(.22,1,.36,1) backwards}
  .fx-enter{animation:fx-rise .5s cubic-bezier(.22,1,.36,1) backwards;animation-delay:calc(var(--i,0) * 45ms)}
  .fx-card:hover .fx-art,.fx-trigger:focus-visible .fx-art,.fx-trigger:active .fx-art,.fx-card[data-open="true"] .fx-art{transform:translateY(-3px) rotate(-3deg) scale(1.04)}
  .fx-card:hover .fa-scoop,.fx-trigger:focus-visible .fa-scoop,.fx-trigger:active .fa-scoop,.fx-card[data-open="true"] .fa-scoop{animation:fx-float 2.8s ease-in-out infinite}
  .fx-card:hover .fa-spark,.fx-trigger:focus-visible .fa-spark,.fx-trigger:active .fa-spark,.fx-card[data-open="true"] .fa-spark{animation:fx-twinkle 1.6s ease-in-out infinite}
  .fx-card:hover .fa-spark-2,.fx-trigger:focus-visible .fa-spark-2,.fx-trigger:active .fa-spark-2,.fx-card[data-open="true"] .fa-spark-2{animation-delay:.55s}
}
@media (prefers-reduced-motion:reduce){
  .fx-root *,.fx-root *::before,.fx-root *::after{animation:none!important;transition:none!important}
}
`;

const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-berry focus-visible:ring-offset-2';
const FOCUS_DARK = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark';

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

type Answers = { texture: 'creamy' | 'fresh' | null; choc: 'with' | 'without' | null; sugar: 'with' | 'without' | null };
const NO_ANSWERS: Answers = { texture: null, choc: null, sugar: null };

interface FlavorExplorerProps {
   language: Language;
}

const FlavorExplorer: React.FC<FlavorExplorerProps> = ({ language }) => {
   const t = COPY[language];
   const uid = useId();
   const panelId = `${uid}-panel`;
   const tabId = (s: ShopCode) => `${uid}-tab-${s}`;

   const [shop, setShop] = useState<ShopCode>('M');
   const [dir, setDir] = useState<'next' | 'prev'>('next');
   const [cat, setCat] = useState<CatFilter>('all');
   const [query, setQuery] = useState('');
   const [openId, setOpenId] = useState<string | null>(null);
   const [finderOpen, setFinderOpen] = useState(false);
   const [answers, setAnswers] = useState<Answers>(NO_ANSWERS);
   const [showNoSugarInfo, setShowNoSugarInfo] = useState(false);

   const tabRefs = useRef<Record<ShopCode, HTMLButtonElement | null>>({ M: null, F: null });
   const infoTriggerRef = useRef<HTMLButtonElement | null>(null);
   const popupOkRef = useRef<HTMLButtonElement | null>(null);

   /* ----- lists for the current shop + category + search -----
      visible = available today (the only list that is counted and used by the finder)
      resting = in the shop's repertoire but not available today (shown after, never counted) */
   const { visible, resting } = useMemo(() => {
      const q = norm(query.trim());
      const inCat = (f: Item) => (cat === 'nosugar' ? f.noSugar : cat === 'all' || f.category === cat);
      const found = (f: Item) => !q || f.haystack.includes(q);
      return {
         visible: ITEMS.filter((f) => {
            const listed = cat === 'nosugar'
               ? f.noSugar && (inShop(f, shop) || isUnconfirmedNoSugar(f))
               : inShop(f, shop) && inCat(f);
            return listed && found(f);
         }),
         resting: ITEMS.filter((f) => restingIn(f, shop) && inCat(f) && found(f)),
      };
   }, [shop, cat, query]);
   const cards = useMemo(
      () => [...visible.map((f) => ({ f, off: false })), ...resting.map((f) => ({ f, off: true }))],
      [visible, resting],
   );

   /* ----- guided finder ----- */
   const finderActive = answers.texture !== null || answers.choc !== null || answers.sugar !== null;
   const isMatch = (f: Item) =>
      (answers.texture === null || (answers.texture === 'creamy') === f.creamy) &&
      (answers.choc === null || (answers.choc === 'with') === f.chocolate) &&
      (answers.sugar === null || (answers.sugar === 'without') === f.noSugar);
   const matchCount = finderActive ? visible.filter(isMatch).length : 0;

   const answer = <K extends keyof Answers>(key: K, value: Answers[K]) => {
      const next = { ...answers, [key]: answers[key] === value ? null : value };
      setAnswers(next);
      // No-sugar flavours are only listed under their own filter, so follow the answer there.
      if (next.sugar === 'without') setCat('nosugar');
      else if (cat === 'nosugar' && key === 'sugar') setCat('all');
   };

   const resetFinder = () => {
      if (answers.sugar === 'without' && cat === 'nosugar') setCat('all');
      setAnswers(NO_ANSWERS);
   };
   const resetAll = () => { setCat('all'); setQuery(''); setAnswers(NO_ANSWERS); };

   /* ----- tabs ----- */
   const selectShop = (next: ShopCode, focus = false) => {
      if (next !== shop) {
         setDir(SHOP_ORDER.indexOf(next) > SHOP_ORDER.indexOf(shop) ? 'next' : 'prev');
         setShop(next);
         setOpenId(null);
      }
      if (focus) tabRefs.current[next]?.focus();
   };
   const onTabKey = (e: React.KeyboardEvent) => {
      const i = SHOP_ORDER.indexOf(shop);
      const n = SHOP_ORDER.length;
      const to =
         e.key === 'ArrowRight' || e.key === 'ArrowDown' ? SHOP_ORDER[(i + 1) % n]
         : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? SHOP_ORDER[(i - 1 + n) % n]
         : e.key === 'Home' ? SHOP_ORDER[0]
         : e.key === 'End' ? SHOP_ORDER[n - 1]
         : null;
      if (to) { e.preventDefault(); selectShop(to, true); }
   };

   /* ----- no-sugar popup: Escape closes, focus moves in and back ----- */
   useEffect(() => {
      if (!showNoSugarInfo) return;
      const trigger = infoTriggerRef.current;
      popupOkRef.current?.focus();
      const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShowNoSugarInfo(false); };
      document.addEventListener('keydown', onKey);
      return () => { document.removeEventListener('keydown', onKey); trigger?.focus(); };
   }, [showNoSugarInfo]);

   const gridKey = `${shop}-${cat}`;
   const catKeys: CatFilter[] = ['all', ...CATEGORY_ORDER];

   const questions: { key: keyof Answers; label: string; options: [string, string][] }[] = [
      { key: 'texture', label: t.q1, options: [['creamy', t.q1a], ['fresh', t.q1b]] },
      { key: 'choc', label: t.q2, options: [['with', t.q2a], ['without', t.q2b]] },
      { key: 'sugar', label: t.q3, options: [['with', t.q3a], ['without', t.q3b]] },
   ];

   return (
      <section className="fx-root mb-16" aria-labelledby={`${uid}-title`}>
         <style>{CSS}</style>

         {/* ---------- Header ---------- */}
         <header className="text-center mb-8 md:mb-10">
            <p className="text-brand-dark/70 text-xs font-bold uppercase tracking-[0.25em] mb-3">{t.kicker}</p>
            <h3 id={`${uid}-title`} className="font-serif text-3xl md:text-4xl text-brand-dark">{t.title}</h3>
            <p className="mt-2 font-serif italic text-base md:text-lg text-brand-berry">
               {t.today(SHOP_COUNT[shop])} <span className="text-brand-gold" aria-hidden="true">·</span> {t.shopShort[shop]}
            </p>
            <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
               <span className="h-px w-14 md:w-24 bg-gradient-to-r from-transparent to-brand-gold" />
               <span className="w-1.5 h-1.5 rotate-45 bg-brand-gold" />
               <span className="w-2 h-2 rotate-45 border border-brand-gold" />
               <span className="w-1.5 h-1.5 rotate-45 bg-brand-gold" />
               <span className="h-px w-14 md:w-24 bg-gradient-to-l from-transparent to-brand-gold" />
            </div>
         </header>

         {/* ---------- 1) Shop switch ---------- */}
         <div
            role="tablist"
            aria-label={t.shopsLabel}
            className="relative grid grid-cols-2 max-w-xl mx-auto p-1 rounded-full bg-brand-cream border border-brand-gold/40 shadow-inner"
         >
            <span
               aria-hidden="true"
               className="fx-thumb absolute top-1 bottom-1 left-1 rounded-full bg-brand-dark shadow-md"
               style={{ width: 'calc(50% - 0.25rem)', transform: shop === 'F' ? 'translateX(100%)' : 'none' }}
            />
            {SHOP_ORDER.map((s) => {
               const selected = shop === s;
               return (
                  <button
                     key={s}
                     ref={(el) => { tabRefs.current[s] = el; }}
                     id={tabId(s)}
                     type="button"
                     role="tab"
                     aria-selected={selected}
                     aria-controls={panelId}
                     tabIndex={selected ? 0 : -1}
                     onClick={() => selectShop(s)}
                     onKeyDown={onTabKey}
                     className={`relative z-10 min-h-[52px] px-3 py-2 rounded-full flex flex-col items-center justify-center text-center transition-colors duration-300 ${FOCUS} ${selected ? 'text-brand-cream' : 'text-brand-dark hover:text-brand-berry'}`}
                  >
                     <span className="font-serif font-bold text-[13px] sm:text-base leading-tight">{t.shop[s]}</span>
                     <span className={`text-[11px] tracking-wide mt-0.5 ${selected ? 'text-brand-gold' : 'text-brand-dark/70'}`}>
                        {t.nFlavors(SHOP_COUNT[s])}
                     </span>
                  </button>
               );
            })}
         </div>

         {/* ---------- 2) Filters + search ---------- */}
         <div className="mt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div role="group" aria-label={t.catsLabel} className="flex gap-2 overflow-x-auto scrollbar-hide -mx-1 px-1 py-1 lg:flex-wrap">
               {catKeys.map((c) => {
                  const on = cat === c;
                  return (
                     <button
                        key={c}
                        type="button"
                        aria-pressed={on}
                        onClick={() => { setCat(c); setOpenId(null); }}
                        className={`shrink-0 min-h-[40px] px-4 rounded-full border text-sm font-bold tracking-wide transition-colors duration-200 ${FOCUS} ${on
                           ? 'bg-brand-dark border-brand-dark text-brand-gold'
                           : 'bg-white border-brand-gold/50 text-brand-dark hover:border-brand-dark'}`}
                     >
                        {t.cats[c]}
                     </button>
                  );
               })}
            </div>

            <div className="relative lg:w-72 shrink-0">
               <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-dark/60 pointer-events-none" aria-hidden="true" />
               <input
                  type="search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setOpenId(null); }}
                  aria-label={t.searchLabel}
                  placeholder={t.searchPh}
                  autoComplete="off"
                  className={`w-full min-h-[44px] pl-10 pr-10 rounded-full bg-white border border-brand-gold/50 text-sm text-brand-dark placeholder:text-brand-dark/60 [&::-webkit-search-cancel-button]:hidden ${FOCUS}`}
               />
               {query && (
                  <button
                     type="button"
                     onClick={() => setQuery('')}
                     aria-label={t.clear}
                     className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-brand-dark/70 hover:text-brand-dark hover:bg-brand-cream ${FOCUS}`}
                  >
                     <X size={16} aria-hidden="true" />
                  </button>
               )}
            </div>
         </div>

         {/* ---------- 3) Guided finder ---------- */}
         <div className="mt-6 rounded-2xl bg-brand-dark text-brand-cream border border-brand-gold/40 shadow-lg overflow-hidden">
            <button
               type="button"
               aria-expanded={finderOpen}
               aria-controls={`${uid}-finder`}
               onClick={() => setFinderOpen((o) => !o)}
               className={`w-full flex items-center justify-between gap-4 px-5 md:px-7 py-4 text-left rounded-2xl ${FOCUS_DARK}`}
            >
               <span className="flex items-center gap-3 min-w-0">
                  <span className="w-2 h-2 rotate-45 bg-brand-gold shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                     <span className="block font-serif text-lg md:text-xl text-brand-gold leading-tight">{t.finderTitle}</span>
                     <span className="block text-xs text-brand-cream/80 mt-0.5">{t.finderSub}</span>
                  </span>
               </span>
               <span className="flex items-center gap-3 shrink-0">
                  {finderActive && (
                     <span className="hidden sm:inline text-xs font-bold text-brand-dark bg-brand-gold rounded-full px-2.5 py-1">{t.matches(matchCount)}</span>
                  )}
                  <ChevronDown size={20} aria-hidden="true" className={`fx-chev text-brand-gold ${finderOpen ? 'rotate-180' : ''}`} />
               </span>
            </button>

            <div id={`${uid}-finder`} className="fx-finder-body" data-open={finderOpen}>
               <div style={{ visibility: finderOpen ? 'visible' : 'hidden' }}>
                  <div className="px-5 md:px-7 pb-6 pt-1 border-t border-brand-gold/20">
                     <div className="grid gap-5 md:grid-cols-3 mt-5">
                        {questions.map((q, qi) => (
                           <div key={q.key} role="group" aria-label={q.label}>
                              <p className="text-sm text-brand-cream mb-2.5">
                                 <span className="font-serif italic text-brand-gold mr-2">{qi + 1}.</span>
                                 {q.label}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                 {q.options.map(([value, label]) => {
                                    const on = answers[q.key] === value;
                                    return (
                                       <button
                                          key={value}
                                          type="button"
                                          aria-pressed={on}
                                          onClick={() => answer(q.key, value as never)}
                                          className={`min-h-[40px] px-4 rounded-full border text-sm font-bold transition-colors duration-200 ${FOCUS_DARK} ${on
                                             ? 'bg-brand-gold border-brand-gold text-brand-dark'
                                             : 'border-brand-gold/60 text-brand-cream hover:bg-brand-gold/15'}`}
                                       >
                                          {label}
                                       </button>
                                    );
                                 })}
                              </div>
                           </div>
                        ))}
                     </div>

                     <div className="mt-5 flex flex-wrap items-center justify-between gap-3 min-h-[40px]">
                        <p className="font-serif text-base text-brand-cream">
                           {finderActive ? (matchCount > 0 ? t.matches(matchCount) : t.noMatches) : ''}
                        </p>
                        {finderActive && (
                           <button
                              type="button"
                              onClick={resetFinder}
                              className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full text-xs font-bold uppercase tracking-widest text-brand-gold border border-brand-gold/60 hover:bg-brand-gold hover:text-brand-dark transition-colors ${FOCUS_DARK}`}
                           >
                              <RotateCcw size={14} aria-hidden="true" /> {t.reset}
                           </button>
                        )}
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* ---------- Status (announced) ---------- */}
         <p role="status" aria-live="polite" aria-atomic="true" className="mt-6 mb-3 text-xs font-bold uppercase tracking-widest text-brand-dark/70">
            {t.status(visible.length, t.shopShort[shop])}
            {finderActive && <span className="text-brand-berry"> · {t.matches(matchCount)}</span>}
         </p>

         {/* ---------- 4) Grid ---------- */}
         <div role="tabpanel" id={panelId} aria-labelledby={tabId(shop)}>
            {cat === 'nosugar' && (
               <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-brand-gold/40 bg-brand-cream/60 px-4 py-3">
                  <p className="text-sm text-brand-dark italic font-serif">{t.askStore}</p>
                  <button
                     ref={infoTriggerRef}
                     type="button"
                     aria-haspopup="dialog"
                     onClick={() => setShowNoSugarInfo(true)}
                     className={`inline-flex items-center gap-1.5 text-xs font-bold text-brand-berry underline underline-offset-4 decoration-brand-berry/40 hover:decoration-brand-berry rounded ${FOCUS}`}
                  >
                     <Info size={14} aria-hidden="true" /> {t.noSugarMore}
                  </button>
               </div>
            )}

            {cards.length === 0 ? (
               <div className="text-center rounded-2xl border border-dashed border-brand-gold/60 bg-brand-cream/40 px-6 py-12">
                  <div className="w-20 h-20 mx-auto mb-4 opacity-80"><FlavorArt id="" /></div>
                  <p className="font-serif text-xl text-brand-dark mb-1">{t.emptyTitle}</p>
                  <p className="text-sm text-brand-dark/75 mb-5">{t.emptyText}</p>
                  <button
                     type="button"
                     onClick={resetAll}
                     className={`min-h-[40px] px-5 rounded-full bg-brand-dark text-brand-gold text-xs font-bold uppercase tracking-widest hover:bg-brand-berry hover:text-brand-cream transition-colors ${FOCUS}`}
                  >
                     {t.emptyReset}
                  </button>
               </div>
            ) : (
               <ul key={gridKey} data-dir={dir} className="fx-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 list-none p-0 m-0">
                  {cards.map(({ f, off }, i) => {
                     const open = openId === f.id;
                     // Unavailable flavours never match the finder: no highlight, not counted.
                     const match = !off && finderActive && isMatch(f);
                     const dim = !off && finderActive && !match;
                     const shopsHere = SHOP_ORDER.filter((s) => f.shops.includes(s));
                     return (
                        <li
                           key={f.id}
                           data-open={open}
                           data-off={off}
                           style={{ '--i': Math.min(i, 14) } as React.CSSProperties}
                           className={`fx-card fx-enter relative flex flex-col rounded-2xl border ${off
                              ? 'bg-[#F3EDE2] border-brand-dark/15 shadow-none'
                              : `bg-[#FFFDF9] shadow-[0_6px_20px_-14px_rgba(43,26,23,0.35)] ${match
                                 ? 'border-brand-gold ring-2 ring-brand-gold ring-offset-2 ring-offset-white'
                                 : 'border-brand-gold/40'}`} ${dim ? 'opacity-40 hover:opacity-100 focus-within:opacity-100' : ''}`}
                        >
                           {match && (
                              <span className="absolute -top-2.5 left-3 z-10 rounded-full bg-brand-dark text-brand-gold text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 shadow">
                                 {t.forYou}
                              </span>
                           )}
                           <button
                              type="button"
                              aria-expanded={open}
                              aria-controls={`${uid}-more-${f.id}`}
                              onClick={() => setOpenId(open ? null : f.id)}
                              className={`fx-trigger flex-1 flex flex-col items-center text-center w-full rounded-2xl px-3 sm:px-5 pt-5 pb-3 ${FOCUS}`}
                           >
                              <span className="relative block mb-3">
                                 <span className={`fx-art block w-24 h-24 sm:w-28 sm:h-28 ${off ? 'fx-off-art' : ''}`}>
                                    <FlavorArt id={f.art ?? f.id} className="w-full h-full" />
                                 </span>
                                 {off && (
                                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FBF7F0] border border-brand-dark/25 px-2.5 py-0.5 font-serif italic text-[11px] leading-4 text-brand-dark/80">
                                       {t.unavailable}
                                    </span>
                                 )}
                                 {!off && f.tag === 'seasonal' && (
                                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-cream border border-brand-gold px-2.5 py-0.5 font-serif italic text-[11px] leading-4 text-brand-dark shadow-[0_2px_6px_-3px_rgba(43,26,23,0.5)]">
                                       <span className="w-1 h-1 rotate-45 bg-brand-gold shrink-0" aria-hidden="true" />
                                       {t.seasonal}
                                       <span className="w-1 h-1 rotate-45 bg-brand-gold shrink-0" aria-hidden="true" />
                                    </span>
                                 )}
                              </span>
                              <span className={`font-serif font-bold text-base sm:text-lg leading-snug ${off ? 'text-brand-dark/80' : 'text-brand-dark'}`}>{f.name}</span>
                              <span className={`mt-1.5 mb-1 h-px w-6 ${off ? 'bg-brand-dark/25' : 'bg-brand-gold'}`} aria-hidden="true" />
                              <span className={`mt-1 text-[13px] sm:text-sm leading-relaxed text-brand-text/85 ${open ? '' : 'fx-clamp'}`}>
                                 {f.desc[language]}
                              </span>
                              <span className="mt-auto pt-2 flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-brand-dark/70">
                                 <span className="sr-only sm:not-sr-only">{t.details}</span>
                                 <ChevronDown size={14} aria-hidden="true" className={`fx-chev ${open ? 'rotate-180' : ''}`} />
                              </span>
                           </button>

                           <div id={`${uid}-more-${f.id}`} className="fx-more" data-open={open}>
                              <div style={{ visibility: open ? 'visible' : 'hidden' }}>
                                 <dl className="mx-3 sm:mx-5 mb-4 pt-3 border-t border-brand-gold/40 text-center text-xs text-brand-dark space-y-1.5">
                                    <div>
                                       <dt className="sr-only">{t.catsLabel}</dt>
                                       <dd className="font-serif italic text-brand-berry">{t.cats[f.category]}</dd>
                                    </div>
                                    {off && (
                                       <div>
                                          <dt className="font-bold uppercase tracking-widest text-[10px] text-brand-dark/70">{t.unavailable}</dt>
                                          <dd>{t.shopShort[shop]}</dd>
                                       </div>
                                    )}
                                    {shopsHere.length > 0 ? (
                                       <div>
                                          <dt className="font-bold uppercase tracking-widest text-[10px] text-brand-dark/70">{t.availableAt}</dt>
                                          <dd>{shopsHere.map((s) => t.shopShort[s]).join(' · ')}</dd>
                                       </div>
                                    ) : !off && (
                                       <div><dd className="italic">{t.askStore}</dd></div>
                                    )}
                                 </dl>
                              </div>
                           </div>
                        </li>
                     );
                  })}
               </ul>
            )}
         </div>

         {/* ---------- No-sugar info popup (moved from MenuHighlights, same text) ---------- */}
         {showNoSugarInfo && createPortal(
            <div
               className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fade-in motion-reduce:animate-none"
               onClick={() => setShowNoSugarInfo(false)}
            >
               <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={`${uid}-ns-title`}
                  aria-describedby={`${uid}-ns-text`}
                  className="bg-white w-full max-w-md rounded-t-2xl md:rounded-2xl p-6 shadow-2xl relative animate-slide-up motion-reduce:animate-none"
                  onClick={(e) => e.stopPropagation()}
               >
                  <button
                     type="button"
                     onClick={() => setShowNoSugarInfo(false)}
                     aria-label={t.close}
                     className={`absolute top-4 right-4 text-gray-500 hover:text-brand-dark transition-colors rounded-full ${FOCUS}`}
                  >
                     <X size={24} aria-hidden="true" />
                  </button>
                  <h4 id={`${uid}-ns-title`} className="font-serif text-xl font-bold text-brand-dark mb-3">No Sugar Gelato</h4>
                  <p id={`${uid}-ns-text`} className="text-gray-600 text-sm leading-relaxed mb-6">{t.popupText}</p>
                  <button
                     ref={popupOkRef}
                     type="button"
                     onClick={() => setShowNoSugarInfo(false)}
                     className={`w-full py-3 bg-brand-dark text-brand-gold font-bold rounded-lg uppercase tracking-widest text-sm hover:bg-gray-800 transition-colors ${FOCUS}`}
                  >
                     OK
                  </button>
               </div>
            </div>,
            document.body,
         )}
      </section>
   );
};

export default FlavorExplorer;
