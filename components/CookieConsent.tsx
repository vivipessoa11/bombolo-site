import React, { useState, useEffect } from 'react';
import { Language } from '../App';
import { readConsent, saveConsent } from '../src/analytics';

const COPY = {
   GR: { text: 'Θέλουμε να μετράμε τις επισκέψεις με cookies του Google Analytics. Συμφωνείτε;', yes: 'Ναι', no: 'Όχι', label: 'Cookies' },
   EN: { text: 'We would like to count visits with Google Analytics cookies. Is that all right?', yes: 'Yes', no: 'No', label: 'Cookies' },
};

const CookieConsent: React.FC<{ language: Language }> = ({ language }) => {
   const [open, setOpen] = useState(false);
   const t = COPY[language];

   useEffect(() => {
      if (readConsent()) return;
      const timer = setTimeout(() => setOpen(true), 2000);
      return () => clearTimeout(timer);
   }, []);

   if (!open) return null;
   const choose = (yes: boolean) => { saveConsent(yes); setOpen(false); };

   return (
      <div role="region" aria-label={t.label} className="rise fixed z-[55] inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] lg:inset-x-auto lg:right-6 lg:bottom-6 lg:max-w-md bg-brand-cream text-brand-text border border-brand-red/25 p-5 lg:p-6">
         <p className="leading-snug">{t.text}</p>
         <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => choose(true)} className="btn flex-1 border border-brand-red text-brand-red hover:bg-brand-red hover:text-brand-cream">{t.yes}</button>
            <button type="button" onClick={() => choose(false)} className="btn flex-1 border border-brand-red text-brand-red hover:bg-brand-red hover:text-brand-cream">{t.no}</button>
         </div>
      </div>
   );
};

export default CookieConsent;
