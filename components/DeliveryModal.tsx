import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ReactGA from 'react-ga4';
import { Language } from '../App';
import Signora from './Signora';
import { flavorColor } from '../src/data/flavorColors';
import woltLogo from '../src/assets/wolt.webp';
import efoodLogo from '../src/assets/efood.webp';

interface DeliveryModalProps {
   isOpen: boolean;
   onClose: () => void;
   language: Language;
}

const SHOPS = [
   {
      id: 'center',
      street: { GR: 'Μητροπόλεως 88', EN: 'Mitropoleos 88' },
      area: { GR: 'Κέντρο', EN: 'City centre' },
      wolt: 'https://wolt.com/el/grc/thessaloniki/restaurant/bombolo',
      efood: 'https://www.e-food.gr/delivery/thessaloniki/bombolo',
   },
   {
      id: 'toumba',
      street: { GR: 'Γρ. Λαμπράκη 150', EN: 'Gr. Lampraki 150' },
      area: { GR: 'Άνω Τούμπα', EN: 'Ano Toumba' },
      wolt: 'https://wolt.com/el/grc/thessaloniki/restaurant/bombolo-toumba',
      efood: 'https://www.e-food.gr/delivery/thessaloniki/bombolo-7086604',
   },
];
const COPY = {
   GR: { title: 'Στο σπίτι σας', text: 'Διαλέξτε το κατάστημα που είναι πιο κοντά σας.', close: 'Κλείσιμο' },
   EN: { title: 'To your door', text: 'Choose the shop closest to you.', close: 'Close' },
};
const DRESS = flavorColor('pistacchio', 'crema');

const DeliveryModal: React.FC<DeliveryModalProps> = ({ isOpen, onClose, language }) => {
   const t = COPY[language];
   const closeRef = useRef<HTMLButtonElement>(null);
   const onCloseRef = useRef(onClose);
   onCloseRef.current = onClose;

   useEffect(() => {
      if (!isOpen) return;
      const opener = document.activeElement as HTMLElement | null;
      closeRef.current?.focus({ preventScroll: true });
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCloseRef.current(); };
      window.addEventListener('keydown', onKey);
      return () => {
         document.body.style.overflow = '';
         window.removeEventListener('keydown', onKey);
         opener?.focus?.({ preventScroll: true });
      };
   }, [isOpen]);

   if (!isOpen) return null;

   return (
      <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6">
         <div className="absolute inset-0 bg-brand-dark/80" onClick={onClose} />
         <div role="dialog" aria-modal="true" aria-label={t.title} className="rise relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto overscroll-contain bg-brand-cream text-brand-text grid sm:grid-cols-[14rem_1fr]">
            <div className="sticky top-0 z-20 h-0 col-span-full flex justify-end"><button ref={closeRef} type="button" onClick={onClose} aria-label={t.close} className="shrink-0 m-2 w-12 h-12 rounded-full bg-brand-cream flex items-center justify-center text-brand-red"><X size={22} /></button></div>
            <div className="hidden sm:flex items-end justify-center bg-brand-red text-brand-cream pt-10 pb-12 overflow-hidden" aria-hidden="true">
               <Signora color={DRESS} drop className="h-56 w-auto" />
            </div>
            <div className="px-6 pt-8 pb-10 sm:p-10">
               <h3 className="font-serif text-4xl sm:text-5xl leading-none text-brand-red pr-12">{t.title}</h3>
               <p className="mt-3">{t.text}</p>
               <ul className="mt-7 border-t border-brand-red/25">
                  {SHOPS.map((s) => (
                     <li key={s.id} className="py-6 border-b border-brand-red/25">
                        <p className="font-serif text-2xl text-brand-red">{s.street[language]}</p>
                        <p>{s.area[language]}</p>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                           {([['Wolt', s.wolt, woltLogo], ['e-food', s.efood, efoodLogo]] as const).map(([app, href, logo]) => (
                              <a
                                 key={app} href={href} target="_blank" rel="noopener noreferrer"
                                 aria-label={`${app}, ${s.street[language]}`}
                                 onClick={() => ReactGA.event({ category: 'Conversion', action: 'Delivery Click', label: `${app} - ${s.id}` })}
                                 className="btn border border-brand-red/35 bg-white text-brand-text hover:border-brand-red"
                              >
                                 <img src={logo} alt="" className={app === 'Wolt' ? 'h-8 w-auto' : 'h-14 w-auto'} />{app === 'Wolt' && app}
                              </a>
                           ))}
                        </div>
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </div>
   );
};

export default DeliveryModal;
