// Imports removed as they were unused
import authorImg from '../assets/author_portrait.png';


export const AuthorSection = () => {
    return (
        <div className="py-16 bg-white">
            <div className="container mx-auto px-4 max-w-sm md:max-w-md">

                <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-rose-900/10 border border-purple-100 text-center relative overflow-hidden group hover:shadow-rose-900/15 transition-shadow">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-400 to-rose-400"></div>

                    <h2 className="text-2xl font-black text-stone-900 mb-1">
                        Sobre la Autora
                    </h2>

                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-rose-600 mb-4">
                        Sofía Martínez
                    </h3>

                    <p className="text-stone-500 text-sm italic mb-8">
                        Repostera & Nutricionista Certificada
                    </p>

                    <div className="grid grid-cols-3 gap-2 mb-8 border-y border-stone-100 py-6">
                        <div className="flex flex-col items-center">
                            <div className="text-rose-500 font-black text-lg">10+</div>
                            <div className="text-[10px] font-bold text-stone-400 uppercase leading-none mt-1">Años de Exp.</div>
                        </div>
                        <div className="flex flex-col items-center border-x border-stone-100 px-2">
                            <div className="text-rose-500 font-black text-lg">2.500+</div>
                            <div className="text-[10px] font-bold text-stone-400 uppercase leading-none mt-1">Alumnas</div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="text-rose-500 font-black text-lg text-center leading-none mb-1">Salud &<br />Sabor</div>
                            <div className="text-[10px] font-bold text-stone-400 uppercase leading-none">Especialista</div>
                        </div>
                    </div>

                    <div className="relative mb-8">
                        <p className="text-stone-600 italic leading-relaxed text-sm relative z-10">
                            "Dediqué mi vida a demostrar que comer saludable no tiene que ser aburrido. Estas recetas son el resultado de años de pruebas, amor y pasión por la repostería consciente."
                        </p>
                        <div className="absolute -top-4 -left-2 text-6xl text-rose-100 font-serif leading-none opacity-50">"</div>
                    </div>

                    {/* Image Container - Using the generated image structure */}
                    <div className="relative inline-block">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-rose-500 rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                        <img
                            src={authorImg}
                            alt="Sofía Martínez"
                            className="w-24 h-24 rounded-full border-4 border-white shadow-xl relative z-10 object-cover"
                        />
                    </div>

                </div>

            </div>
        </div>
    );
};
