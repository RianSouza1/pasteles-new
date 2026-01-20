import { useEffect } from 'react';

export const HeaderSection = () => {
    useEffect(() => {
        const s = document.createElement("script");
        s.src = "https://scripts.converteai.net/8db4a1ee-faaf-4ac3-83ab-c35e28970e96/players/696f880ae1aa589ccc4e2a07/v4/player.js";
        s.async = true;
        document.head.appendChild(s);
    }, []);

    const scrollToPricing = () => {
        document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-stone-50 pb-8">
            {/* Top Warning Bar */}
            {/* Top Warning Bar */}
            <div className="bg-rose-500 text-white text-center py-2 text-sm font-bold uppercase tracking-wider">
                DESCUENTO SOLO HOY <span className="text-yellow-300">{new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
            </div>

            <div className="container mx-auto px-4 pt-6 text-center max-w-lg">
                {/* Main Headline */}
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 mb-4 leading-tight text-balance">
                    <span className="text-rose-600 drop-shadow-sm">+50 recetas de pasteles</span> para comer <span className="text-rose-600 drop-shadow-sm">sin culpa</span>: opciones <span className="text-stone-800">sin gluten, sin lácteos y sin azúcar</span>, irresistibles de verdad <span className="text-emerald-500 font-black">+ BONUS 🎁</span>
                </h1>

                <p className="text-amber-800/80 mb-8 text-sm md:text-base lg:text-lg font-medium leading-relaxed text-balance">
                    Pasteles “prohibidos” que sí puedes comer. Más de <strong className="text-stone-800 font-extrabold">50 recetas fáciles</strong>, <strong className="text-stone-800 font-extrabold">sin azúcar</strong>, con opciones <strong className="text-stone-800 font-extrabold">sin gluten</strong> y <strong className="text-stone-800 font-extrabold">sin leche</strong>.
                </p>

                {/* Benefits List (Sub-headline) */}
                {/* Benefits List removed as per user request */}

                {/* Vturb Video */}
                <div className="mb-8 w-full max-w-[400px] mx-auto rounded-2xl overflow-hidden border-4 border-white shadow-2xl ring-1 ring-stone-200">
                    {/* @ts-ignore */}
                    <vturb-smartplayer id="vid-696f880ae1aa589ccc4e2a07" style={{ display: 'block', margin: '0 auto', width: '100%', maxWidth: '400px' }}></vturb-smartplayer>
                </div>

                {/* CTA Button */}
                <button
                    onClick={scrollToPricing}
                    className="cursor-pointer w-full bg-rose-500 hover:bg-rose-600 text-white font-extrabold py-4 px-6 rounded-full shadow-rose-200 shadow-xl transform transition hover:scale-105 active:scale-95 text-lg uppercase tracking-wide mb-4">
                    QUIERO MIS PASTELES SIN CULPA
                </button>

                <p className="text-xs text-center text-amber-800/60 flex items-center justify-center gap-1 font-medium">
                    🔒 Compra 100% Segura
                </p>
            </div>
        </div>
    );
};
