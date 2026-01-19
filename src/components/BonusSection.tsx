import { Gift } from 'lucide-react';

export const BonusSection = () => {
    const bonuses = [
        {
            title: "Guía Rápida: Dulces Sin Culpa",
            price: "$19.90",
            description: "Adapta tus postres favoritos a tu día a día sin romper la dieta."
        },
        {
            title: "Ingredientes Inteligentes",
            price: "$14.90",
            description: "Aprende a sustituir el azúcar y las harinas refinadas correctamente."
        },
        {
            title: "Ideas Express 5 Minutos",
            price: "$12.90",
            description: "Postres rápidos para cuando el antojo ataca y no tienes tiempo."
        }
    ];

    return (
        <div className="py-20 bg-[#FFF0F5]">
            <div className="container mx-auto px-4 max-w-5xl">

                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-rose-100 px-4 py-1.5 rounded-full mb-4 border border-rose-200">
                        <Gift className="w-4 h-4 text-rose-500" />
                        <span className="text-xs font-bold uppercase tracking-widest text-rose-600">Por Tiempo Limitado</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-amber-950 mb-4">
                        Regalos Exclusivos Para Ti
                    </h2>
                    <p className="text-stone-500 max-w-lg mx-auto">
                        Llevando el Pack Completo hoy, te aseguras estos 3 manuales digitales totalmente GRATIS.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {bonuses.map((bonus, index) => (
                        <div key={index} className="bg-white rounded-[2rem] p-4 shadow-xl shadow-rose-900/5 hover:-translate-y-2 transition-transform duration-300 border border-stone-100 flex flex-col items-center text-center group">

                            {/* Image Container */}
                            <div className="w-full aspect-[4/5] bg-stone-100 rounded-[1.5rem] mb-6 overflow-hidden relative group-hover:shadow-inner">
                                <div className={`w-full h-full bg-gradient-to-br ${index === 0 ? 'from-pink-100 to-rose-200' :
                                    index === 1 ? 'from-green-100 to-emerald-200' :
                                        'from-yellow-100 to-amber-200'
                                    } flex items-center justify-center p-6 relative`}>
                                    {/* Inner border/decoration */}
                                    <div className="absolute inset-4 border-2 border-white/50 rounded-xl"></div>
                                    <span className="font-black text-white/40 text-6xl select-none">
                                        {index + 1}
                                    </span>
                                </div>
                            </div>

                            <div className="px-2 pb-4">
                                <h3 className="font-black text-amber-950 text-xl mb-2 leading-tight">
                                    {bonus.title}
                                </h3>
                                <p className="text-sm text-stone-500 font-medium mb-4 leading-relaxed">
                                    {bonus.description}
                                </p>

                                <div className="flex items-center justify-center gap-3">
                                    <span className="text-stone-400 font-bold line-through text-lg">
                                        {bonus.price}
                                    </span>
                                    <span className="text-emerald-500 font-black text-lg bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                                        GRATIS
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};
