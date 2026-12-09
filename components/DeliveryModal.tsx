import React, { useEffect, useState } from 'react';
import { X, MapPin, ArrowLeft, ChevronRight } from 'lucide-react';
import ReactGA from 'react-ga4';
import { Language } from '../App';
import woltLogo from '../src/assets/wolt.webp';
import efoodLogo from '../src/assets/efood.webp';

interface DeliveryModalProps {
    isOpen: boolean;
    onClose: () => void;
    language: Language;
}

type ShopId = 'center' | 'toumba';

const SHOPS: Record<ShopId, {
    name: { GR: string; EN: string };
    wolt: string;
    efood: string;
}> = {
    center: {
        name: { GR: 'Κέντρο · Μητροπόλεως 88', EN: 'City Center · Mitropoleos 88' },
        wolt: 'https://wolt.com/el/grc/thessaloniki/restaurant/bombolo',
        efood: 'https://www.e-food.gr/delivery/thessaloniki/bombolo',
    },
    toumba: {
        name: { GR: 'Άνω Τούμπα · Γρ. Λαμπράκη 150', EN: 'Ano Toumba · Gr. Lampraki 150' },
        wolt: 'https://wolt.com/el/grc/thessaloniki/restaurant/bombolo-toumba',
        efood: 'https://www.e-food.gr/delivery/thessaloniki/bombolo-7086604',
    },
};

const DeliveryModal: React.FC<DeliveryModalProps> = ({ isOpen, onClose, language }) => {
    const [shop, setShop] = useState<ShopId | null>(null);

    // Always restart at step 1 when the modal is closed/reopened
    useEffect(() => {
        if (!isOpen) setShop(null);
    }, [isOpen]);

    // Lock body scroll + Escape key
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            const handleEscape = (e: KeyboardEvent) => {
                if (e.key === 'Escape') onClose();
            };
            window.addEventListener('keydown', handleEscape);
            return () => {
                document.body.style.overflow = 'unset';
                window.removeEventListener('keydown', handleEscape);
            };
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const t = {
        title: language === 'GR' ? 'Παραγγείλετε Online' : 'Order Online',
        subtitle: language === 'GR'
            ? 'Απολαύστε το Bombolo στο σπίτι σας.'
            : 'Enjoy Bombolo at the comfort of your home.',
        chooseShop: language === 'GR' ? 'Επιλέξτε κατάστημα:' : 'Choose your shop:',
        choosePlatform: language === 'GR' ? 'Επιλέξτε πλατφόρμα:' : 'Choose your platform:',
        city: language === 'GR' ? 'Θεσσαλονίκη' : 'Thessaloniki',
        back: language === 'GR' ? 'Αλλαγή καταστήματος' : 'Change shop',
    };

    const selected = shop ? SHOPS[shop] : null;

    const pickShop = (id: ShopId) => {
        ReactGA.event({ category: 'Delivery', action: 'Choose Shop', label: id });
        setShop(id);
    };

    const trackApp = (app: string) => {
        ReactGA.event({ category: 'Conversion', action: 'Delivery Click', label: `${app} - ${shop}` });
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-brand-dark/90 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div
                role="dialog"
                aria-modal="true"
                aria-label={t.title}
                className="relative bg-brand-cream w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up max-h-[90dvh] flex flex-col"
            >
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center bg-white/80 hover:bg-white rounded-full transition-colors z-10"
                >
                    <X size={20} className="text-brand-dark" />
                </button>

                <div className="overflow-y-auto overscroll-contain px-4 pt-8 pb-8 sm:px-10 sm:py-10 text-center">
                    <h3 className="font-serif text-3xl md:text-4xl text-brand-dark mb-2 px-8">{t.title}</h3>
                    <p className="text-brand-dark/60 mb-6 sm:mb-8">{t.subtitle}</p>

                    {!selected ? (
                        <>
                            <div className="flex items-center justify-center gap-3 mb-4" aria-label={t.city}>
                                <span className="h-px w-8 sm:w-12 bg-brand-gold/60"></span>
                                <span className="font-serif text-sm sm:text-base uppercase tracking-[0.3em] text-brand-gold">{t.city}</span>
                                <span className="h-px w-8 sm:w-12 bg-brand-gold/60"></span>
                            </div>
                            <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">{t.chooseShop}</p>
                            <div className="flex flex-col gap-3">
                                {(Object.keys(SHOPS) as ShopId[]).map((id) => (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => pickShop(id)}
                                        aria-label={SHOPS[id].name[language]}
                                        className="group flex items-center gap-2.5 sm:gap-4 w-full min-h-[72px] p-3 sm:p-4 bg-white border-2 border-transparent rounded-xl shadow-sm text-left hover:border-brand-berry active:scale-[0.99] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-berry"
                                    >
                                        <span className="flex-shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-brand-berry/10 text-brand-berry flex items-center justify-center">
                                            <MapPin size={22} />
                                        </span>
                                        <span className="flex-1 font-serif text-[15px] sm:text-lg text-brand-dark leading-snug tracking-tight sm:tracking-normal">
                                            {SHOPS[id].name[language]}
                                        </span>
                                        <ChevronRight size={20} className="text-brand-gold group-hover:translate-x-1 transition-transform" />
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex items-center justify-center gap-3 mb-3" aria-label={t.city}>
                                <span className="h-px w-8 sm:w-12 bg-brand-gold/60"></span>
                                <span className="font-serif text-sm sm:text-base uppercase tracking-[0.3em] text-brand-gold">{t.city}</span>
                                <span className="h-px w-8 sm:w-12 bg-brand-gold/60"></span>
                            </div>
                            <div className="flex items-center justify-center gap-2 mb-5 text-brand-berry">
                                <MapPin size={18} className="flex-shrink-0" />
                                <span className="font-serif text-lg leading-snug">{selected.name[language]}</span>
                            </div>
                            <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">{t.choosePlatform}</p>

                            <div className="grid grid-cols-2 gap-3 sm:gap-5">
                                {/* Wolt */}
                                <a
                                    href={selected.wolt}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Wolt – ${selected.name[language]}`}
                                    onClick={() => trackApp('Wolt')}
                                    className="group flex flex-col items-center justify-center min-h-[120px] p-4 sm:p-6 bg-white border-2 border-transparent rounded-xl shadow-sm hover:border-[#009DE0] hover:bg-[#009DE0]/5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009DE0]"
                                >
                                    <div className="h-12 sm:h-16 flex items-center justify-center mb-3">
                                        <img src={woltLogo} alt="Wolt" className="h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                                    </div>
                                    <span className="font-bold text-gray-700 group-hover:text-[#009DE0] transition-colors">Wolt</span>
                                </a>

                                {/* E-food */}
                                <a
                                    href={selected.efood}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`e-food – ${selected.name[language]}`}
                                    onClick={() => trackApp('e-food')}
                                    className="group flex flex-col items-center justify-center min-h-[120px] p-4 sm:p-6 bg-white border-2 border-transparent rounded-xl shadow-sm hover:border-[#ED1C24] hover:bg-[#ED1C24]/5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
                                >
                                    <div className="h-12 sm:h-16 flex items-center justify-center mb-3">
                                        <img src={efoodLogo} alt="e-food" className="h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                                    </div>
                                    <span className="font-bold text-gray-700 group-hover:text-[#ED1C24] transition-colors">e-food</span>
                                </a>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShop(null)}
                                aria-label={t.back}
                                className="mt-6 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full text-sm font-bold text-brand-berry hover:bg-brand-berry/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-berry"
                            >
                                <ArrowLeft size={16} />
                                {t.back}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DeliveryModal;
