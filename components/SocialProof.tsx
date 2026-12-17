import React from 'react';
import { Language } from '../App';

const REVIEWS_URL = 'https://www.google.com/search?q=Bombolo+Gelato+Thessaloniki+reviews';

const SocialProof: React.FC<{ language: Language }> = ({ language }) => {
   const gr = language === 'GR';
   return (
      <div className="bg-brand-cream text-brand-red">
         <div className="wrap py-20 lg:py-28 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight max-w-[12em]">
               {gr ? 'Όσοι δοκίμασαν, έγραψαν' : 'What people say after a scoop'}
            </h2>
            <dl className="flex gap-12 lg:gap-20">
               {[['4.6', 'Google'], ['4.5', 'TripAdvisor']].map(([n, where]) => (
                  <div key={where} className="flex flex-col-reverse">
                     <dt className="text-brand-text">{gr ? `από 5, ${where}` : `out of 5, ${where}`}</dt>
                     <dd className="font-serif text-6xl lg:text-8xl leading-none tracking-[-0.03em] mb-2">{gr ? n.replace('.', ',') : n}</dd>
                  </div>
               ))}
            </dl>
            <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="link-line self-start lg:self-auto text-lg">
               {gr ? 'Γράψτε τη δική σας κριτική' : 'Write your own review'}
            </a>
         </div>
      </div>
   );
};

export default SocialProof;
