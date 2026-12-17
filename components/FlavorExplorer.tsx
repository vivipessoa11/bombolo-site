import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import type { Language } from '../App';
import { flavorData, type Flavor, type FlavorCategory, type ShopCode } from '../src/data/flavors';
import { flavorColor } from '../src/data/flavorColors';
import Signora from './Signora';
import { LookBar, LookPanel } from './SignoraLook';
import { MAX_FLAVORS } from '../src/brand/dress';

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
      today: (n: number) => (n === 1 ? '1 γεύση σήμερα' : `${n} γεύσεις σήμερα`),
      more: (n: number) => `Δείτε άλλες ${n}`,
      dress: 'Ντύστε τη σινιόρα. Διαλέξτε έως 4 γεύσεις και δείτε το φόρεμά της.',
      seasonal: 'Χριστουγεννιάτικη',
      unavailable: 'Μη διαθέσιμο σήμερα',
      shopsLabel: 'Επιλέξτε κατάστημα',
      shopShort: { M: 'Μητροπόλεως 88', F: 'Τούμπα' } as Record<ShopCode, string>,
      catsLabel: 'Κατηγορία',
      cats: { all: 'Όλες', crema: 'Κρέμες', chocolate: 'Σοκολάτες', sorbet: 'Sorbet Φρούτων', nosugar: 'Χωρίς Ζάχαρη' } as Record<CatFilter, string>,
      searchLabel: 'Αναζήτηση γεύσης',
      clear: 'Καθαρισμός αναζήτησης',
      status: (n: number, shop: string) => `${n === 1 ? '1 γεύση' : `${n} γεύσεις`} · ${shop}`,
      emptyTitle: 'Δεν βρέθηκε γεύση',
      emptyText: 'Δοκιμάστε άλλη λέξη ή κατηγορία, ή δείτε το άλλο κατάστημα.',
      emptyReset: 'Εμφάνιση όλων',
      finderTitle: 'Βρες τη γεύση σου',
      q1: 'Κρεμώδες ή δροσερό;', q1a: 'Κρεμώδες', q1b: 'Δροσερό',
      q2: 'Με σοκολάτα ή χωρίς;', q2a: 'Με σοκολάτα', q2b: 'Χωρίς σοκολάτα',
      q3: 'Με ή χωρίς ζάχαρη;', q3a: 'Με ζάχαρη', q3b: 'Χωρίς ζάχαρη',
      matches: (n: number) => (n === 1 ? '1 γεύση ταιριάζει' : `${n} γεύσεις ταιριάζουν`),
      noMatches: 'Καμία γεύση δεν ταιριάζει — δοκιμάστε άλλο συνδυασμό.',
      reset: 'Επαναφορά',
      askStore: 'Ρωτήστε στο κατάστημα για τη διαθεσιμότητα σήμερα.',
      availableAt: 'Στη βιτρίνα',
      kcal: (n: number) => `περίπου ${n} kcal ανά 100 g`,
      popupText: 'Χωρίς προσθήκη ζάχαρης – γλυκαίνεται με μαλτιτόλη & σορβιτόλη (πολυόλες). Η υπερβολική κατανάλωση μπορεί να έχει ήπια υπακτική δράση.',
   },
   EN: {
      today: (n: number) => (n === 1 ? '1 flavour today' : `${n} flavours today`),
      more: (n: number) => `See ${n} more`,
      dress: 'Dress the signora. Pick up to 4 flavours and watch her dress.',
      seasonal: 'Festive',
      unavailable: 'Not available today',
      shopsLabel: 'Choose a shop',
      shopShort: { M: 'Mitropoleos 88', F: 'Toumba' } as Record<ShopCode, string>,
      catsLabel: 'Category',
      cats: { all: 'All', crema: 'Crema', chocolate: 'Chocolate', sorbet: 'Fruit Sorbet', nosugar: 'No Sugar' } as Record<CatFilter, string>,
      searchLabel: 'Search flavours',
      clear: 'Clear search',
      status: (n: number, shop: string) => `${n === 1 ? '1 flavour' : `${n} flavours`} · ${shop}`,
      emptyTitle: 'No flavour found',
      emptyText: 'Try another word or category, or check the other shop.',
      emptyReset: 'Show all',
      finderTitle: 'Find your flavour',
      q1: 'Creamy or refreshing?', q1a: 'Creamy', q1b: 'Refreshing',
      q2: 'With or without chocolate?', q2a: 'With chocolate', q2b: 'Without chocolate',
      q3: 'With or without sugar?', q3a: 'With sugar', q3b: 'No sugar',
      matches: (n: number) => (n === 1 ? '1 flavour matches' : `${n} flavours match`),
      noMatches: 'No flavour matches — try another combination.',
      reset: 'Reset',
      askStore: "Ask in store for today's availability.",
      availableAt: 'In the showcase',
      kcal: (n: number) => `about ${n} kcal per 100 g`,
      popupText: 'No added sugar – sweetened with maltitol & sorbitol (polyols). Excessive consumption may have a mild laxative effect.',
   },
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

type Answers = { texture: 'creamy' | 'fresh' | null; choc: 'with' | 'without' | null; sugar: 'with' | 'without' | null };
/** Phones list this many flavours per category until asked for more. */
const PHONE_LIMIT = 4;
const NO_ANSWERS: Answers = { texture: null, choc: null, sugar: null };

const chip = (on: boolean) =>
   `shrink-0 min-h-[2.75rem] px-4 rounded-full border transition-colors duration-200 ${on
      ? 'bg-brand-red border-brand-red text-brand-cream'
      : 'border-brand-red/35 text-brand-red hover:border-brand-red'}`;

const FlavorExplorer: React.FC<{ language: Language; onOpenDelivery: () => void }> = ({ language, onOpenDelivery }) => {
   const t = COPY[language];
   const uid = useId();

   const [shop, setShop] = useState<ShopCode>('M');
   const [cat, setCat] = useState<CatFilter>('all');
   const [query, setQuery] = useState('');
   const [finderOpen, setFinderOpen] = useState(false);
   const [answers, setAnswers] = useState<Answers>(NO_ANSWERS);
   const [opened, setOpened] = useState<string[]>([]);
   const [activeId, setActiveId] = useState('pistacchio');
   const [picked, setPicked] = useState<string[]>([]);
   const figureRef = useRef<HTMLDivElement>(null);
   const [inView, setInView] = useState(false);
   const listRef = useRef<HTMLDivElement>(null);

   /* visible = available today (the only list that is counted and used by the finder)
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

   const groups = useMemo(() => [
      ...CATEGORY_ORDER.map((c) => ({ key: c as string, title: t.cats[c], items: visible.filter((f) => f.category === c), off: false })),
      { key: 'off', title: t.unavailable, items: resting, off: true },
   ].filter((g) => g.items.length > 0), [visible, resting, t]);

   /* The flavour crossing the middle of the screen dresses the signora. */
   useEffect(() => {
      const root = listRef.current;
      if (!root) return;
      const io = new IntersectionObserver(
         (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveId((e.target as HTMLElement).dataset.flavor!); }),
         { rootMargin: '-50% 0px -49.5% 0px' },
      );
      root.querySelectorAll('[data-flavor]').forEach((el) => io.observe(el));
      return () => io.disconnect();
   }, [groups]);

   /* The phone bar shows only while the list is on screen. */
   useEffect(() => {
      const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '-35% 0px -35% 0px' });
      io.observe(listRef.current!);
      return () => io.disconnect();
   }, []);

   /* Computers: when the list ends, she shrinks and fades in place, so the header never cuts her head. */
   useEffect(() => {
      const el = figureRef.current!;
      let raf = 0;
      const update = () => {
         raf = 0;
         const sticky = el.parentElement!;
         const pushed = window.innerWidth < 1024 ? 0 : Math.max(0, parseFloat(getComputedStyle(sticky).top) - sticky.getBoundingClientRect().top);
         const box = sticky.parentElement!.getBoundingClientRect();
         const leaving = pushed > 0 && box.top < 0;
         const k = leaving ? Math.max(0, 1 - pushed / el.offsetHeight) : 1;
         el.style.transform = k < 1 ? `scale(${k})` : '';
         const opacity = k < 1 ? String(Math.min(1, Math.max(0, (k - 0.2) / 0.3))) : '';
         el.style.opacity = opacity;
         // The flavour name leaves with her; the panel with buttons stays usable
         const caption = sticky.querySelector<HTMLElement>('[data-caption]');
         if (caption) caption.style.opacity = opacity;
      };
      const ask = () => { raf ||= requestAnimationFrame(update); };
      const ro = new ResizeObserver(ask);
      ro.observe(el);
      ro.observe(listRef.current!);
      window.addEventListener('scroll', ask, { passive: true });
      window.addEventListener('resize', ask);
      return () => {
         cancelAnimationFrame(raf);
         ro.disconnect();
         window.removeEventListener('scroll', ask);
         window.removeEventListener('resize', ask);
      };
   }, []);

   const looks = picked.map((id) => ITEMS.find((f) => f.id === id)!);
   const full = picked.length >= MAX_FLAVORS;
   const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < MAX_FLAVORS ? [...p, id] : p));
   const look = {
      language, flavors: looks, colors: looks.map((f) => flavorColor(f.id, f.category)),
      onRemove: toggle, onClear: () => setPicked([]), onOpenDelivery,
   };

   const shown = [...visible, ...resting];
   const active = shown.find((f) => f.id === activeId) ?? shown[0] ?? ITEMS.find((f) => f.id === 'fior-di-latte')!;

   /* ----- guided finder ----- */
   const finderActive = Object.values(answers).some(Boolean);
   const isMatch = (f: Item) =>
      (answers.texture === null || (answers.texture === 'creamy') === f.creamy) &&
      (answers.choc === null || (answers.choc === 'with') === f.chocolate) &&
      (answers.sugar === null || (answers.sugar === 'without') === f.noSugar);
   const matchCount = finderActive ? visible.filter(isMatch).length : 0;
   const answer = (key: keyof Answers, value: string) => {
      const next = { ...answers, [key]: answers[key] === value ? null : value } as Answers;
      setAnswers(next);
      // No-sugar flavours are only listed under their own filter, so follow the answer there.
      if (next.sugar === 'without') setCat('nosugar');
      else if (cat === 'nosugar' && key === 'sugar') setCat('all');
   };
   const resetFinder = () => {
      if (answers.sugar === 'without' && cat === 'nosugar') setCat('all');
      setAnswers(NO_ANSWERS);
   };

   const questions: { key: keyof Answers; label: string; options: [string, string][] }[] = [
      { key: 'texture', label: t.q1, options: [['creamy', t.q1a], ['fresh', t.q1b]] },
      { key: 'choc', label: t.q2, options: [['with', t.q2a], ['without', t.q2b]] },
      { key: 'sugar', label: t.q3, options: [['with', t.q3a], ['without', t.q3b]] },
   ];

   const whereText = (f: Item) => {
      const here = SHOP_ORDER.filter((s) => inShop(f, s));
      return here.length ? `${t.availableAt}: ${here.map((s) => t.shopShort[s]).join(', ')}` : t.askStore;
   };

   return (
      <section aria-labelledby={`${uid}-title`}>
         <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-x-16 gap-y-8">
            <h2 id={`${uid}-title`} className="display text-brand-red">{t.today(SHOP_COUNT[shop])}</h2>
            <div role="group" aria-label={t.shopsLabel} className="flex gap-8 text-lg">
               {SHOP_ORDER.map((s) => (
                  <button
                     key={s}
                     type="button"
                     aria-pressed={shop === s}
                     onClick={() => setShop(s)}
                     className={`pb-2 border-b-2 text-left transition-colors ${shop === s ? 'border-brand-red text-brand-red' : 'border-transparent text-brand-text/75 hover:text-brand-red'}`}
                  >
                     {t.shopShort[s]}
                  </button>
               ))}
            </div>
         </header>

         <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div role="group" aria-label={t.catsLabel} className="flex gap-2 overflow-x-auto scrollbar-hide -mx-[var(--gutter)] px-[var(--gutter)] lg:mx-0 lg:px-0 py-1">
               {(['all', ...CATEGORY_ORDER] as CatFilter[]).map((c) => (
                  <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>{t.cats[c]}</button>
               ))}
               <button type="button" aria-expanded={finderOpen} aria-controls={`${uid}-finder`} onClick={() => setFinderOpen((o) => !o)} className="shrink-0 min-h-[2.75rem] px-4 text-brand-red">
                  <span className="link-line">{t.finderTitle}</span>
               </button>
            </div>
            <div className="relative lg:w-72 shrink-0 text-brand-red">
               <Search size={18} className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
               <input
                  type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                  aria-label={t.searchLabel} placeholder={t.searchLabel} autoComplete="off"
                  className="w-full min-h-[2.75rem] pl-8 pr-10 bg-transparent border-b border-brand-red/40 focus:border-brand-red focus:outline-none text-base placeholder:text-brand-text/75 [&::-webkit-search-cancel-button]:hidden"
               />
               {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label={t.clear} className="absolute right-0 top-0 w-11 h-11 flex items-center justify-center"><X size={18} /></button>
               )}
            </div>
         </div>

         {finderOpen && (
            <div id={`${uid}-finder`} className="mt-6 py-7 border-y border-brand-red/25 grid md:grid-cols-3 gap-7">
               {questions.map((q) => (
                  <div key={q.key} role="group" aria-label={q.label}>
                     <p className="font-serif text-xl text-brand-red mb-3">{q.label}</p>
                     <div className="flex flex-wrap gap-2">
                        {q.options.map(([v, label]) => (
                           <button key={v} type="button" aria-pressed={answers[q.key] === v} onClick={() => answer(q.key, v)} className={chip(answers[q.key] === v)}>{label}</button>
                        ))}
                     </div>
                  </div>
               ))}
               {finderActive && (
                  <p className="md:col-span-3 flex flex-wrap gap-x-6">
                     {matchCount > 0 ? t.matches(matchCount) : t.noMatches}
                     <button type="button" onClick={resetFinder} className="link-line text-brand-red">{t.reset}</button>
                  </p>
               )}
            </div>
         )}

         <p role="status" className="sr-only">{t.status(visible.length, t.shopShort[shop])}</p>

         {cat === 'nosugar' && <p className="mt-8 max-w-[42em]">{t.askStore} {t.popupText}</p>}

         <p className="mt-12 lg:mt-16 font-serif italic text-2xl lg:text-3xl text-brand-red max-w-[24em]">{t.dress}</p>

         <div className="mt-10 lg:mt-12 grid grid-cols-[minmax(0,1fr)_6.5rem] sm:grid-cols-[minmax(0,1fr)_12rem] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-x-5 lg:gap-x-20">
            <div ref={listRef} className="min-w-0 lg:pb-[26vh]">
               {groups.map((g) => {
                  // Only shorten the plain full list: a filter or a search shows everything it found
                  const hiddenCount = cat === 'all' && !query.trim() && !finderActive && !opened.includes(g.key) && g.items.length > PHONE_LIMIT + 1 ? g.items.length - PHONE_LIMIT : 0;
                  return (
                  <div key={g.key} className="mb-14 lg:mb-20">
                     <h3 className="text-lg text-brand-text/75 mb-3">{g.title}</h3>
                     <ul>
                        {g.items.map((f, i) => {
                           const on = f.id === active.id;
                           const worn = picked.includes(f.id);
                           const dim = g.off || (finderActive && !isMatch(f));
                           return (
                              <li
                                 key={f.id}
                                 data-flavor={f.id}
                                 onPointerMove={(e) => { if (e.pointerType === 'mouse' && !on) setActiveId(f.id); }}
                                 onClick={() => setActiveId(f.id)}
                                 className={`${hiddenCount && i >= PHONE_LIMIT ? 'hidden lg:grid' : 'grid'} border-t border-brand-red/20 py-4 lg:py-5 xl:grid-cols-[1.7fr_1fr] gap-x-8 gap-y-1 items-baseline`}
                              >
                                 <button
                                    type="button"
                                    aria-pressed={worn}
                                    disabled={g.off || (full && !worn)}
                                    onClick={() => toggle(f.id)}
                                    className={`group text-left flex items-start justify-between gap-3 font-serif text-[1.6rem] sm:text-4xl lg:text-[2.6rem] leading-[1.1] tracking-[-0.01em] transition-colors duration-500 ${on || worn ? 'text-brand-red' : dim ? 'text-brand-text/55' : 'text-brand-text'}`}
                                 >
                                    <span className="min-w-0">{f.name}</span>
                                    {!g.off && (
                                       <span
                                          aria-hidden="true"
                                          className={`shrink-0 w-8 h-8 lg:w-10 lg:h-10 rounded-full border flex items-center justify-center transition-colors ${worn ? 'border-brand-red bg-brand-red text-brand-cream' : full ? 'border-brand-red/20 text-brand-red/30' : 'border-brand-red/40 text-brand-red group-hover:border-brand-red'}`}
                                       >
                                          {worn ? <Check size={17} /> : <Plus size={17} />}
                                       </span>
                                    )}
                                 </button>
                                 <span className={`text-[0.98rem] leading-snug ${dim && !on ? 'text-brand-text/75' : 'text-brand-text/90'}`}>
                                    {f.desc[language]}
                                    {f.tag === 'seasonal' && <span className="text-brand-red"> {t.seasonal}.</span>}
                                    {f.kcal && <span className="block mt-1 text-brand-text/75">{t.kcal(f.kcal)}</span>}
                                 </span>
                              </li>
                           );
                        })}
                     </ul>
                     {hiddenCount > 0 && (
                        <button type="button" onClick={() => setOpened((o) => [...o, g.key])} className="lg:hidden btn mt-3 border border-brand-red text-brand-red">{t.more(hiddenCount)}</button>
                     )}
                  </div>
                  );
               })}
               {groups.length === 0 && (
                  <div className="py-10">
                     <p className="font-serif text-3xl text-brand-red">{t.emptyTitle}</p>
                     <p className="mt-2 mb-6">{t.emptyText}</p>
                     <button type="button" onClick={() => { setCat('all'); setQuery(''); setAnswers(NO_ANSWERS); }} className="btn bg-brand-red text-brand-cream hover:bg-brand-dark">{t.emptyReset}</button>
                  </div>
               )}
            </div>

            {/* She wears whatever you are looking at */}
            <div>
               <div className="sticky top-[34vh] lg:top-[calc(var(--banner-h,0px)+var(--nav-h)+3vh)] text-brand-red">
                  <div ref={figureRef} className="origin-bottom">
                     <Signora color={flavorColor(active.id, active.category)} layers={look.colors} drop className={`block w-[7.25rem] sm:w-48 lg:w-auto h-auto max-w-none lg:mx-auto ${looks.length ? 'lg:h-[min(36vh,30rem)]' : 'lg:h-[min(62vh,40rem)]'}`} />
                  </div>
                  {looks.length > 0 ? <div className="hidden lg:block mt-6"><LookPanel {...look} /></div> : (
                  <div data-caption className="hidden lg:block text-center mt-12" aria-hidden="true">
                     <p className="font-serif italic text-3xl">{active.name}</p>
                     <p className="mt-1 text-brand-text/80">{whereText(active)}</p>
                  </div>
                  )}
               </div>
            </div>
         </div>
         <LookBar {...look} visible={inView} />
      </section>
   );
};

export default FlavorExplorer;
