import React, { useEffect, useState } from 'react';
import ReactGA from 'react-ga4';
import { Language } from '../App';

/** Phone only: the three things people open the site for, always under the thumb. */
const MobileQuickMenu: React.FC<{ language: Language; onOpenDelivery: () => void }> = ({ language, onOpenDelivery }) => {
   const gr = language === 'GR';
   const [visible, setVisible] = useState(false);
   useEffect(() => {
      const onScroll = () => setVisible(window.scrollY > 300);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
   }, []);
   const track = (action: string) => ReactGA.event({ category: 'MobileMenu', action });

   return (
      <div className={`lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 divide-x divide-brand-cream/25 bg-brand-red text-brand-cream text-center font-medium border-t border-brand-cream/25 pb-[env(safe-area-inset-bottom)] transition-[transform,visibility] duration-500 ${visible ? '' : 'translate-y-full invisible'}`}>
         <a href="#menu" onClick={() => track('Click Menu')} className="py-4">{gr ? 'Γεύσεις' : 'Flavours'}</a>
         <button type="button" onClick={() => { ReactGA.event({ category: 'Conversion', action: 'Click Delivery' }); onOpenDelivery(); }} className="py-4">Delivery</button>
         <a href="#locations" onClick={() => track('Click Locations')} className="py-4">{gr ? 'Πού είμαστε' : 'Find us'}</a>
      </div>
   );
};

export default MobileQuickMenu;
