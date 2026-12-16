import React from 'react';
import { Language } from '../App';
import Melt from './Melt';
import teamTray from '../src/assets/team-tray.webp';

const COPY = {
   GR: {
      title: 'Ελάτε στον κόσμο μας',
      photoAlt: 'Μέλος της ομάδας Bombolo κρατάει μια λεκάνη gelato ciocco Mars',
      doors: [
         {
            name: 'Θέλω να δουλέψω εδώ',
            text: 'Στο εργαστήριο, στη βιτρίνα ή στη μηχανή του καφέ. Πείτε μας ποιοι είστε, τι σας αρέσει να κάνετε και σε ποιο κατάστημα σας βολεύει.',
            cta: 'Γράψτε μας', subject: 'Εργασία',
            extra: 'Το βιογραφικό σας στο',
         },
         {
            name: 'Θέλω να συνεργαστούμε',
            text: 'Franchise, συνεργασία ή μια ιδέα που αξίζει να δοκιμαστεί. Γράψτε μας την πόλη σας και τι έχετε στο μυαλό σας.',
            cta: 'Ας το συζητήσουμε', subject: 'Franchise',
            extra: 'Ή απευθείας στο',
         },
      ],
   },
   EN: {
      title: 'Come and be part of it',
      photoAlt: 'A Bombolo team member holding a tray of ciocco Mars gelato',
      doors: [
         {
            name: 'I want to work here',
            text: 'In the lab, at the counter or behind the coffee machine. Tell us who you are, what you enjoy doing and which shop suits you.',
            cta: 'Write to us', subject: 'Job',
            extra: 'Send your CV to',
         },
         {
            name: 'I want to partner with you',
            text: 'Franchise, collaboration, or an idea worth tasting. Tell us your city and what you have in mind.',
            cta: 'Let’s talk', subject: 'Franchise',
            extra: 'Or directly at',
         },
      ],
   },
};

const Join: React.FC<{ language: Language; onOpenContact: (subject?: string) => void }> = ({ language, onOpenContact }) => {
   const t = COPY[language];
   return (
      <div className="relative bg-brand-red text-brand-cream overflow-hidden">
         <Melt color="#F6F0E8" />
         <div className="grid lg:grid-cols-[1fr_1.35fr] pt-52 lg:pt-72">
            <div className="relative h-[95vw] max-h-[34rem] lg:h-auto lg:max-h-none overflow-hidden">
               <img src={teamTray} alt={t.photoAlt} loading="lazy" className="drift absolute inset-0 w-full h-full object-cover object-[60%_50%]" />
            </div>
            <div className="px-[var(--gutter)] lg:pl-16 xl:pl-24 pt-14 lg:pt-4 pb-24 lg:pb-32">
               <h2 className="display">{t.title}</h2>
               <div className="mt-10 lg:mt-14 border-t border-brand-cream/30">
                  {t.doors.map((d) => (
                     <div key={d.subject} className="border-b border-brand-cream/30 py-8 lg:py-10 grid md:grid-cols-[1fr_1.2fr] lg:grid-cols-1 2xl:grid-cols-[1fr_1.2fr] gap-x-10 gap-y-4">
                        <h3 className="font-serif text-3xl lg:text-[2.5rem] leading-[1.12]">{d.name}</h3>
                        <div>
                           <p className="text-lg text-brand-cream/90">{d.text}</p>
                           <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                              <button type="button" onClick={() => onOpenContact(d.subject)} className="btn bg-brand-cream text-brand-red hover:bg-white">{d.cta}</button>
                              <p>{d.extra} <a href="mailto:info@bombologelato.com" className="link-line whitespace-nowrap">info@bombologelato.com</a></p>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
   );
};

export default Join;
