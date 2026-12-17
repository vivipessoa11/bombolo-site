import React, { useEffect, useState } from 'react';
import { Language } from '../App';
import Signora, { Wordmark } from './Signora';
import { flavorColor } from '../src/data/flavorColors';

interface NavbarProps {
   scrolled: boolean;
   onOpenContact: () => void;
   onOpenDelivery: () => void;
   language: Language;
   setLanguage: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, onOpenContact, onOpenDelivery, language, setLanguage }) => {
   const gr = language === 'GR';
   const [open, setOpen] = useState(false);

   useEffect(() => {
      if (!open) return;
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
      window.addEventListener('keydown', onKey);
      return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
   }, [open]);

   const links = [
      ['#menu', gr ? 'Γεύσεις' : 'Flavours'],
      ['#about', gr ? 'Η ιστορία μας' : 'Our story'],
      ['#locations', gr ? 'Καταστήματα' : 'Shops'],
      ['#join', gr ? 'Δουλέψτε μαζί μας' : 'Work with us'],
   ];

   const lang = (
      <div className="flex gap-3" role="group" aria-label={gr ? 'Γλώσσα' : 'Language'}>
         {(['GR', 'EN'] as Language[]).map((l) => (
            <button key={l} type="button" aria-pressed={language === l} onClick={() => setLanguage(l)} className={`min-h-[2.75rem] ${language === l ? 'underline underline-offset-[6px]' : 'opacity-75 hover:opacity-100'}`}>
               {l === 'GR' ? 'ΕΛ' : 'EN'}
            </button>
         ))}
      </div>
   );

   return (
      <>
         <nav className={`fixed top-[var(--banner-h,0px)] inset-x-0 z-50 h-[var(--nav-h)] bg-brand-cream text-brand-red border-b transition-colors duration-500 ${scrolled ? 'border-brand-red/20' : 'border-transparent'}`}>
            <div className="h-full px-[var(--gutter)] flex items-center justify-between gap-8">
               <a href="#home" onClick={() => setOpen(false)} aria-label="Bombolo Gelato" className="block"><Wordmark className="h-[1.35rem] lg:h-6 w-auto" /></a>
               <div className="hidden xl:flex items-center gap-9 whitespace-nowrap">
                  {links.map(([href, label]) => <a key={href} href={href} className="hover:text-brand-dark hover:underline underline-offset-[6px]">{label}</a>)}
                  <button type="button" onClick={onOpenContact} className="hover:text-brand-dark hover:underline underline-offset-[6px]">{gr ? 'Επικοινωνία' : 'Contact'}</button>
                  {lang}
                  <button type="button" onClick={onOpenDelivery} className="btn !min-h-[2.75rem] !px-5 bg-brand-red text-brand-cream hover:bg-brand-dark">Delivery</button>
               </div>
               <button type="button" className="xl:hidden min-h-[2.75rem] font-medium" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
                  {open ? (gr ? 'Κλείσιμο' : 'Close') : (gr ? 'Μενού' : 'Menu')}
               </button>
            </div>
         </nav>

         <div
            id="mobile-menu"
            className={`xl:hidden fixed inset-0 z-40 bg-brand-cream text-brand-red overflow-hidden transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'visible [clip-path:inset(0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'}`}
         >
            <Signora color={flavorColor('fragola', 'sorbet')} className="absolute right-4 bottom-28 h-[min(34vh,42vh-4rem)] w-auto" />
            <div className="relative h-full pt-[calc(var(--banner-h,0px)+var(--nav-h)+1.5rem)] pb-8 px-[var(--gutter)] flex flex-col justify-between overflow-y-auto">
               <div className="flex flex-col items-start gap-4 font-serif text-[2.4rem] leading-tight">
                  {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
                  <button type="button" onClick={() => { setOpen(false); onOpenContact(); }}>{gr ? 'Επικοινωνία' : 'Contact'}</button>
               </div>
               <div className="mt-8 flex items-center justify-between text-lg">
                  <button type="button" onClick={() => { setOpen(false); onOpenDelivery(); }} className="btn bg-brand-red text-brand-cream">Delivery</button>
                  {lang}
               </div>
            </div>
         </div>
      </>
   );
};

export default Navbar;
