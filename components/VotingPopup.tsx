import React, { useEffect, useState, useCallback } from 'react';
import { X } from 'lucide-react';
import { Language } from '../App';

interface VotingPopupProps {
    language: Language;
}

export const VOTING_URL = 'https://bestofthessaloniki.com/voting-top-100-awards/';
// Voting closes Monday 18 January 2027, 13:00 Greek time (UTC+2)
export const VOTING_DEADLINE = new Date('2027-01-18T13:00:00+02:00');
const TERMS_URL = 'https://bestofthessaloniki.com/%CE%BF%CF%81%CE%BF%CE%B9-%CF%83%CF%85%CE%BC%CE%BC%CE%B5%CF%84%CE%BF%CF%87%CE%B7%CF%83-%CE%B4%CE%B9%CE%B1%CE%B3%CF%89%CE%BD%CE%B9%CF%83%CE%BC%CE%BF%CF%85-best-of-thessaloniki-top-100-food-drink-award/';
const STORAGE_KEY = 'votingPopupDismissedAt';
// After closing, show again only after 3 days
const HIDE_FOR_MS = 3 * 24 * 60 * 60 * 1000;
// Let visitors see the site first
const SHOW_DELAY_MS = 12000;

const VotingPopup: React.FC<VotingPopupProps> = ({ language }) => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (new Date() > VOTING_DEADLINE) return;

        try {
            const dismissedAt = Number(localStorage.getItem(STORAGE_KEY) || 0);
            if (dismissedAt && Date.now() - dismissedAt < HIDE_FOR_MS) return;
        } catch {
            // storage unavailable: just show the popup
        }

        const timer = setTimeout(() => setIsOpen(true), SHOW_DELAY_MS);
        return () => clearTimeout(timer);
    }, []);

    const close = useCallback(() => {
        setIsOpen(false);
        try {
            localStorage.setItem(STORAGE_KEY, String(Date.now()));
        } catch {
            // ignore
        }
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        document.body.style.overflow = 'hidden';
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
        };
        window.addEventListener('keydown', handleEscape);
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, close]);

    if (!isOpen) return null;

    const t = language === 'GR'
        ? {
            badge: 'TOP 100 Food & Drink Awards 2026',
            title: 'Ψήφισε Bombolo & μπες στην κλήρωση!',
            text: 'Είμαστε υποψήφιοι στην κατηγορία',
            category: 'Ice Cream',
            prize: 'Ψήφισε και μπες στην κλήρωση για ταξίδι στην Αίγυπτο για δύο.',
            steps: [
                'Επίλεξε Bombolo στην κατηγορία «Ice Cream»',
                'Διάλεξε μία επιλογή και στις 17 κατηγορίες — απαιτείται για την υποβολή',
                'Υπόβαλε με όνομα και email — μία ψήφος ανά email',
            ],
            terms: '18+, κάτοικοι Ελλάδας· ισχύουν όροι',
            photoAlt: 'Γυναίκα δοκιμάζει gelato Bombolo μπροστά στις πυραμίδες της Αιγύπτου',
            cta: 'Ψήφισε τώρα',
            later: 'Ίσως αργότερα',
            deadline: 'Λήξη ψηφοφορίας: 18/01/2027',
        }
        : {
            badge: 'TOP 100 Food & Drink Awards 2026',
            title: 'Vote Bombolo & enter the draw!',
            text: 'We are nominated in the category',
            category: 'Ice Cream',
            prize: 'Vote and enter the draw for a trip to Egypt for two.',
            steps: [
                'Choose Bombolo in "Ice Cream"',
                'Select one option in all 17 categories (required to submit)',
                'Submit with your name and email — one vote per email',
            ],
            terms: '18+, residents of Greece; terms apply',
            photoAlt: 'Woman tasting Bombolo gelato in front of the Egyptian pyramids',
            cta: 'Vote now',
            later: 'Maybe later',
            deadline: 'Voting ends 18/01/2027',
        };

    return (
        <div className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="voting-popup-title">
            <div className="absolute inset-0 bg-brand-dark/80" onClick={close} />
            <div className="rise relative bg-brand-cream text-brand-text w-full sm:max-w-4xl max-h-[92dvh] overflow-y-auto overscroll-contain grid sm:grid-cols-2">
                <div className="sticky top-0 z-20 h-0 col-span-full flex justify-end"><button type="button" onClick={close} aria-label={language === 'GR' ? 'Κλείσιμο' : 'Close'} className="shrink-0 m-2 w-12 h-12 rounded-full bg-brand-cream text-brand-red flex items-center justify-center">
                    <X size={22} />
                </button></div>
                <img src="/voting-egypt.webp" alt={t.photoAlt} width={1152} height={648} decoding="async" className="w-full h-48 sm:h-full object-cover" />
                <div className="px-6 py-7 sm:p-10">
                    <h3 id="voting-popup-title" className="font-serif text-3xl sm:text-4xl leading-[1.1] text-brand-red sm:pr-8">{t.title}</h3>
                    <p className="mt-4">{t.text} {t.category}, {t.badge}.</p>
                    <p className="mt-2">{t.prize}</p>
                    <ol className="mt-5 border-t border-brand-red/25">
                        {t.steps.map((step, i) => (
                            <li key={step} className="py-2.5 border-b border-brand-red/25 grid grid-cols-[1.5rem_1fr] items-baseline leading-snug">
                                <span className="font-serif text-xl text-brand-red">{i + 1}</span>{step}
                            </li>
                        ))}
                    </ol>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <a href={VOTING_URL} target="_blank" rel="noopener noreferrer" onClick={close} className="btn bg-brand-red text-brand-cream hover:bg-brand-dark">{t.cta}</a>
                        <button type="button" onClick={close} className="link-line text-brand-red">{t.later}</button>
                    </div>
                    <p className="mt-5 text-sm">
                        {t.deadline}. <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{t.terms}</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VotingPopup;
