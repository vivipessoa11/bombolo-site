import ReactGA from 'react-ga4';

const KEY = 'cookieConsent';
let started = false;

export const readConsent = (): string | null => {
   try { return localStorage.getItem(KEY); } catch { return null; }
};

/** Google Analytics starts only after the visitor has said yes. */
export const startAnalytics = () => {
   const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
   if (started || readConsent() !== 'true' || !id?.startsWith('G-')) return;
   started = true;
   ReactGA.initialize(id);
   ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
};

export const saveConsent = (yes: boolean) => {
   try { localStorage.setItem(KEY, yes ? 'true' : 'false'); } catch { /* storage unavailable */ }
   startAnalytics();
};
