import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import ReactGA from 'react-ga4';
import type { Language } from '../App';
import type { Flavor, ShopCode } from '../src/data/flavors';
import { MAX_FLAVORS } from '../src/brand/dress';
import { drawSignora } from '../src/brand/shareSignora';
import Signora from './Signora';

const COPY = {
   GR: {
      title: 'Η σινιόρα μου φοράει', remove: 'Αφαίρεση', both: 'Όλες σήμερα και στα δύο καταστήματα.',
      one: { M: 'Όλες σήμερα στη Μητροπόλεως 88.', F: 'Όλες σήμερα στην Τούμπα.' }, single: { M: 'Σήμερα στη Μητροπόλεως 88.', F: 'Σήμερα στην Τούμπα.' },
      singleBoth: 'Σήμερα και στα δύο καταστήματα.', none: 'Σήμερα δεν είναι όλες στο ίδιο κατάστημα.', ask: 'Ρωτήστε στο κατάστημα για τη διαθεσιμότητα σήμερα.',
      share: 'Κοινοποίηση', saved: 'Η εικόνα αποθηκεύτηκε.', failed: 'Η εικόνα δεν δημιουργήθηκε. Δοκιμάστε ξανά.', clear: 'Από την αρχή',
      count: (n: number) => `${n} από ${MAX_FLAVORS} γεύσεις`, see: 'Δείτε την', close: 'Κλείσιμο',
   },
   EN: {
      title: 'My signora is wearing', remove: 'Remove', both: 'All of them today, in both shops.',
      one: { M: 'All of them today at Mitropoleos 88.', F: 'All of them today in Toumba.' }, single: { M: 'Today at Mitropoleos 88.', F: 'Today in Toumba.' },
      singleBoth: 'Today in both shops.', none: 'Today they are not all in the same shop.', ask: "Ask in store for today's availability.",
      share: 'Share', saved: 'Picture saved.', failed: 'The picture could not be made. Please try again.', clear: 'Start again',
      count: (n: number) => `${n} of ${MAX_FLAVORS} flavours`, see: 'See her', close: 'Close',
   },
};

interface LookProps {
   language: Language;
   flavors: Flavor[];
   colors: (readonly [string, string])[];
   onRemove: (id: string) => void;
   onClear: () => void;
   onOpenDelivery: () => void;
}

const whereText = (flavors: Flavor[], language: Language) => {
   const t = COPY[language];
   if (flavors.some((f) => !f.shops.length)) return t.ask;
   const has = (s: ShopCode) => flavors.every((f) => f.shops.includes(s));
   const [m, f] = [has('M'), has('F')];
   if (m && f) return flavors.length === 1 ? t.singleBoth : t.both;
   if (m || f) return (flavors.length === 1 ? t.single : t.one)[m ? 'M' : 'F'];
   return t.none;
};

/** What she is wearing, where to find it, and what to do with it. */
export const LookPanel: React.FC<LookProps> = ({ language, flavors, colors, onRemove, onClear, onOpenDelivery }) => {
   const t = COPY[language];
   const [note, setNote] = useState('');
   const key = flavors.map((f) => f.id).join();
   useEffect(() => setNote(''), [key]);

   const share = async () => {
      ReactGA.event({ category: 'Signora', action: 'Share', label: key });
      try {
         const blob = await drawSignora(t.title, flavors.map((f) => f.name), colors);
         const file = new File([blob], 'bombolo-signora.png', { type: 'image/png' });
         // Phones open their own share sheet; computers save the picture
         if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
            await navigator.share({ files: [file] });
            return;
         }
         const url = URL.createObjectURL(blob);
         Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
         setTimeout(() => URL.revokeObjectURL(url), 10000);
         setNote(t.saved);
      } catch (e) {
         if ((e as Error).name !== 'AbortError') setNote(t.failed);
      }
   };

   return (
      <div className="text-center text-brand-red">
         <p className="font-serif italic text-2xl">{t.title}</p>
         <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {flavors.map((f, i) => (
               <li key={f.id}>
                  <button type="button" onClick={() => onRemove(f.id)} aria-label={`${t.remove}: ${f.name}`} className="min-h-[2.75rem] pl-3 pr-3 rounded-full border border-brand-red/35 hover:border-brand-red flex items-center gap-2 transition-colors">
                     <span className="w-4 h-4 rounded-full border border-brand-red/30" style={{ background: colors[i][0] }} />
                     {f.name}<X size={15} aria-hidden="true" />
                  </button>
               </li>
            ))}
         </ul>
         <p className="mt-4 text-brand-text">{whereText(flavors, language)}</p>
         <div className="mt-4 flex flex-wrap justify-center items-center gap-3">
            <button type="button" onClick={share} className="btn bg-brand-red text-brand-cream hover:bg-brand-dark">{t.share}</button>
            <button type="button" onClick={onOpenDelivery} className="btn border border-brand-red hover:bg-brand-red hover:text-brand-cream">Delivery</button>
         </div>
         <button type="button" onClick={onClear} className="mt-3 min-h-[2.75rem]"><span className="link-line">{t.clear}</span></button>
         <p role="status" className="text-brand-text">{note}</p>
      </div>
   );
};

/** Phone: a bar above the quick menu that opens the full look. */
export const LookBar: React.FC<LookProps & { visible: boolean }> = ({ visible, ...look }) => {
   const { language, flavors, colors } = look;
   const t = COPY[language];
   const [open, setOpen] = useState(false);
   const ref = useRef<HTMLDialogElement>(null);
   const show = open && flavors.length > 0;

   useEffect(() => {
      const d = ref.current;
      if (!d) return;
      if (show && !d.open) d.showModal();
      if (!show && d.open) d.close();
      document.body.style.overflow = show ? 'hidden' : '';
      return () => { document.body.style.overflow = ''; };
   }, [show]);
   useEffect(() => { if (!flavors.length) setOpen(false); }, [flavors.length]);

   return (
      <div className="lg:hidden">
         {visible && flavors.length > 0 && (
            <div className="rise fixed inset-x-0 z-30 bottom-[calc(3.6rem+env(safe-area-inset-bottom))] bg-brand-cream text-brand-red border-t border-brand-red/25 pl-5 pr-3 py-2.5 flex items-center gap-3">
               <span className="flex -space-x-1.5" aria-hidden="true">
                  {colors.map((c, i) => <span key={i} className="w-6 h-6 rounded-full border-2 border-brand-cream" style={{ background: c[0] }} />)}
               </span>
               <span className="flex-1">{t.count(flavors.length)}</span>
               <button type="button" onClick={() => setOpen(true)} className="btn !min-h-[2.75rem] !px-5 bg-brand-red text-brand-cream">{t.see}</button>
            </div>
         )}
         <dialog ref={ref} aria-label={t.title} onClose={() => setOpen(false)} className="m-0 p-0 w-full max-w-none h-[100dvh] max-h-none bg-brand-cream text-brand-text overflow-y-auto">
            <div className="sticky top-0 z-20 h-0 col-span-full flex justify-end"><button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="shrink-0 m-2 rounded-full bg-brand-cream w-12 h-12 flex items-center justify-center text-brand-red"><X size={24} /></button></div>
            <div className="min-h-full flex flex-col items-center justify-center px-5 py-10 text-brand-red">
               <Signora color={colors[0] ?? ['#F3ECDD', '#E0D4BA']} layers={colors} drop className="h-[42dvh] w-auto mb-8" />
               <LookPanel {...look} onOpenDelivery={() => { setOpen(false); look.onOpenDelivery(); }} />
            </div>
         </dialog>
      </div>
   );
};
