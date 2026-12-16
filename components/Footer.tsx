import React from 'react';
import { Language } from '../App';
import { Wordmark } from './Signora';

const SOCIALS = [
   ['Instagram', 'https://instagram.com/bomboloskg/'],
   ['Facebook', 'https://www.facebook.com/bomboloskg'],
   ['TikTok', 'https://www.tiktok.com/@bombologelato'],
   ['YouTube', 'https://youtube.com/@bombologelato'],
];

const Footer: React.FC<{ language: Language; onOpenContact: (subject?: string) => void }> = ({ language, onOpenContact }) => {
   const gr = language === 'GR';
   return (
      <footer className="bg-brand-cream text-brand-red">
         <div className="wrap pt-20 lg:pt-28 pb-28 lg:pb-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
               <p className="font-serif text-3xl lg:text-4xl leading-tight max-w-[14em]">
                  {gr ? 'Τα λέμε και στα social.' : 'See you on social, too.'}
               </p>
               <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg">
                  {SOCIALS.map(([name, href]) => (
                     <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" className="link-line">{name}</a></li>
                  ))}
               </ul>
            </div>
            <Wordmark className="w-full h-auto mt-16 lg:mt-24" />
            <div className="mt-10 pt-6 border-t border-brand-red/25 flex flex-col sm:flex-row flex-wrap justify-between gap-x-10 gap-y-3 text-brand-text">
               <a href="mailto:info@bombologelato.com" className="hover:text-brand-red">info@bombologelato.com</a>
               <a href="tel:+302310229398" className="hover:text-brand-red">+30 231 022 9398</a>
               <button type="button" onClick={() => onOpenContact('Franchise')} className="text-left hover:text-brand-red">{gr ? 'Franchise και συνεργασίες' : 'Franchise and partnerships'}</button>
               <p>© {new Date().getFullYear()} Bombolo Gelato</p>
            </div>
         </div>
      </footer>
   );
};

export default Footer;
