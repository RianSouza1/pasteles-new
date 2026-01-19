import { Sparkles, ChefHat, Scale, Smile } from 'lucide-react';

export const BenefitsSection = () => {
    const benefits = [
        {
            icon: <Scale className="w-8 h-8 text-white" />,
            title: "No arruinan tu dieta",
            description: "Recetas equilibradas, bajas en carbohidratos y calorías para que comas sin miedo."
        },
        {
            icon: <Smile className="w-8 h-8 text-white" />,
            title: "Sin culpa ni pesadez",
            description: "Disfruta del sabor real de un postre sin sentirte mal ni inflamada después."
        },
        {
            icon: <Sparkles className="w-8 h-8 text-white" />,
            title: "Sabor y textura real",
            description: "Nadie notará la diferencia. Texturas esponjosas y sabores intensos."
        },
        {
            icon: <ChefHat className="w-8 h-8 text-white" />,
            title: "Fácil de preparar",
            description: "Pasos simples y claros, ideales incluso si no tienes experiencia en la cocina."
        }
    ];

    return (
        <div className="py-20 bg-stone-50 overflow-hidden relative">
            {/* Soft background gradients */}
            <div className="absolute top-0 center w-full h-full bg-gradient-to-b from-white/50 to-stone-50 pointer-events-none"></div>

            <div className="container mx-auto px-4 max-w-6xl relative z-10">

                <div className="text-center mb-16">

                    <h2 className="text-3xl md:text-5xl font-black text-amber-900 mb-6 transition-all hover:scale-105 duration-500">
                        ¿Qué vas a descubrir?
                    </h2>
                    <div className="w-24 h-1.5 bg-rose-500 mx-auto rounded-full mb-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((item, index) => (
                        <div key={index} className="group relative">
                            <div className="bg-white rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(244,63,94,0.1)] transition-all duration-300 h-full flex flex-col items-center text-center border border-stone-100 group-hover:border-rose-100 group-hover:-translate-y-2">

                                {/* Icon Circle */}
                                <div className="mb-6 relative">
                                    <div className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-rose-200 group-hover:scale-110 transition-transform duration-300">
                                        {item.icon}
                                    </div>
                                </div>

                                <h3 className="text-xl font-extrabold text-amber-950 mb-3 leading-tight">
                                    {item.title}
                                </h3>

                                <p className="text-stone-500 text-sm leading-relaxed mb-6 font-medium">
                                    {item.description}
                                </p>

                                {/* Decorative Pill */}
                                <div className="mt-auto w-10 h-1.5 bg-stone-100 rounded-full group-hover:bg-rose-400 transition-colors duration-300"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Exclusive Benefits Block Removed */}

            </div>
        </div>
    );
};
