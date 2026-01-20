import { ShieldCheck } from 'lucide-react';

export const GuaranteeSection = () => {
    const scrollToPricing = () => {
        document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-white pt-8 pb-4">
            {/* Guarantee Block */}
            <div className="container mx-auto px-4 max-w-lg mb-12">
                <div className="bg-stone-50 rounded-3xl p-8 text-center border-2 border-stone-100 shadow-lg relative">
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white rounded-full p-4 shadow-lg border-4 border-stone-50">
                        <ShieldCheck className="w-12 h-12 text-rose-500 fill-rose-100" />
                    </div>

                    <h2 className="text-2xl font-bold text-amber-900 mt-6 mb-4">
                        Garantía Incondicional
                    </h2>

                    <p className="text-gray-600 mb-6 font-medium">
                        Prueba <strong className="text-rose-600">Pasteles sin culpa</strong> por <span className="underline decoration-rose-300 decoration-2">7 días</span>. <br />
                        Si no te gusta o no cumple tus expectativas, te devolvemos tu dinero. Sin preguntas.
                    </p>

                    <button
                        onClick={scrollToPricing}
                        className="cursor-pointer w-full bg-rose-500 hover:bg-rose-600 text-white font-extrabold py-4 px-8 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 text-lg uppercase tracking-wide">
                        ¡Quiero Probar Sin Riesgo!
                    </button>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-stone-900 text-stone-500 py-8 text-xs text-center">
                <div className="container mx-auto px-4 space-y-4">
                    <div className="border-t border-stone-800 pt-4">
                        <p>
                            © {new Date().getFullYear()} Pasteles Sin Culpa. Todos los derechos reservados.
                        </p>
                        <p className="mt-2 text-[10px] text-stone-600 max-w-sm mx-auto">
                            Los resultados pueden variar. Este producto no sustituye el asesoramiento médico profesional.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};
