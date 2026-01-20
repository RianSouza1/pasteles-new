import { Play } from 'lucide-react';

export const HeaderSection = () => {
    const scrollToPricing = () => {
        document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-stone-50 pb-8">
            {/* Top Warning Bar */}
            {/* Top Warning Bar */}
            <div className="bg-rose-500 text-white text-center py-2 text-sm font-bold uppercase tracking-wider">
                DESCUENTO SOLO HOY <span className="text-yellow-300">{new Date().toLocaleDateString('es-ES')}</span>
            </div>

            <div className="container mx-auto px-4 pt-6 text-center max-w-lg">
                {/* Main Headline */}
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-amber-900 mb-4 leading-tight text-balance">
                    +50 recetas de pasteles para comer <span className="text-rose-500">sin culpa</span>: opciones sin gluten, sin lácteos y sin azúcar, irresistibles de verdad + BONUS 🎁
                </h1>

                <p className="text-amber-800/80 mb-8 text-sm md:text-base lg:text-lg font-medium leading-relaxed text-balance">
                    Pasteles “prohibidos” que sí puedes comer. Más de 50 recetas fáciles, sin azúcar, con opciones sin gluten y sin leche.
                </p>

                {/* Benefits List (Sub-headline) */}
                {/* Benefits List removed as per user request */}

                {/* Video Placeholder */}
                <div className="relative w-full aspect-[9/16] max-w-[280px] mx-auto bg-stone-900 rounded-2xl shadow-2xl overflow-hidden mb-8 group border-4 border-white ring-1 ring-stone-200">
                    {/* Placeholder for video showing recipes/textures */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-800 text-white/50">
                        <span className="text-xs mb-2">Video de presentación</span>
                        <div className="w-16 h-16 bg-rose-500/80 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-rose-500 transition-all cursor-pointer shadow-lg animate-bounce-slow">
                            <Play className="w-6 h-6 text-white fill-white ml-1" />
                        </div>
                        <p className="mt-4 text-xs font-mono">Mira cómo funciona</p>
                    </div>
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
