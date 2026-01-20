import { useState } from 'react';
import { Check, ArrowRight, Star, Sparkles, X } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

export const PricingSection = () => {
    const [showPopup, setShowPopup] = useState(false);

    const handleBasicClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setShowPopup(true);
    };

    return (
        <div id="oferta" className="py-16 bg-gradient-to-b from-stone-50 to-rose-100/50">
            <div className="container mx-auto px-4 max-w-5xl">

                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-amber-900 mb-4">
                        Elige tu Plan Ideal
                    </h2>
                    <p className="text-stone-600 max-w-lg mx-auto mb-8">
                        Empieza hoy mismo a disfrutar de la repostería saludable. Selecciona la opción que mejor se adapte a ti.
                    </p>

                    <CountdownTimer />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

                    {/* PLAN 1: BÁSICO ($2.99) */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-stone-200 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full relative z-0">
                        <h3 className="text-xl font-bold text-stone-700 mb-2">Plan Inicial</h3>
                        <p className="text-sm text-stone-500 mb-6 min-h-[40px]">
                            Ideal para probar tus primeras recetas sin culpa.
                        </p>

                        <div className="flex items-end gap-1 mb-8">
                            <span className="text-4xl font-black text-stone-800">$2.99</span>
                            <span className="text-stone-400 font-medium mb-1">/único</span>
                        </div>

                        <div className="space-y-4 mb-8 flex-grow">
                            <div className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-stone-600 text-sm">20 Recetas Paso a Paso</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-stone-600 text-sm">Acceso Inmediato (PDF)</span>
                            </div>
                            <div className="flex items-start gap-3 opacity-50">
                                <Check className="w-5 h-5 text-stone-300 flex-shrink-0" />
                                <span className="text-stone-400 text-sm line-through">Bonos Exclusivos</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-stone-600 text-sm">Garantía de 7 días</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                                <span className="text-red-500 text-sm">Sin beneficios del Plan Completo</span>
                            </div>
                        </div>

                        <button
                            onClick={handleBasicClick}
                            className="block w-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-center py-4 rounded-xl transition-colors cursor-pointer"
                        >
                            Comenzar Ahora
                        </button>
                    </div>

                    {/* PLAN 2: PREMIUM ($9.99) */}
                    <div className="bg-white rounded-[2rem] p-8 border-2 border-rose-500 shadow-2xl relative overflow-hidden transform md:scale-105 z-10 flex flex-col h-full">
                        {/* Badge */}
                        <div className="absolute top-0 right-0 bg-rose-500 text-white text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Recomendado
                        </div>

                        <h3 className="text-2xl font-black text-rose-500 mb-2">Plan Completo</h3>
                        <p className="text-sm text-stone-500 mb-6 min-h-[40px]">
                            La experiencia definitiva con todos los regalos incluidos.
                        </p>

                        <div className="flex items-end gap-1 mb-2">
                            <span className="text-5xl font-black text-amber-950">$9.99</span>
                            <span className="text-stone-400 font-medium mb-1">/único</span>
                        </div>
                        <p className="text-xs text-rose-500 font-bold mb-8 uppercase tracking-wide">
                            🔥 Oferta por tiempo limitado
                        </p>

                        <div className="flex items-center gap-2 mb-6 bg-rose-50 p-2 rounded-lg border border-rose-100 justify-center">
                            <p className="text-xs font-bold text-rose-700">
                                <span className="font-black">842 personas</span> eligieron esta oferta hoy
                            </p>
                        </div>

                        <div className="space-y-4 mb-8 flex-grow">
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Check className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-bold text-sm">Todo lo del Plan Inicial</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Check className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-bold text-sm">+ 30 recetas únicas de verdad</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Check className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-bold text-sm">Un bonus secreto de $19.00</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Star className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-bold text-sm">3 Bonos de Regalo</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Check className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-medium text-sm">Guía de Sustituciones</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Check className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-medium text-sm">Recetas Express</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Check className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-medium text-sm">Garantía de 7 días</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-rose-100 p-1 rounded-full"><Check className="w-4 h-4 text-rose-600" /></div>
                                <span className="text-stone-700 font-bold text-sm">Acceso Inmediato y Permanente</span>
                            </div>
                        </div>

                        <a
                            href="https://pay.hotmart.com/E102585894X?off=njapggib&checkoutMode=10"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-black text-center py-4 rounded-xl shadow-lg shadow-rose-200 transition-all transform hover:scale-[1.02] group animate-pulse-scale"
                        >
                            <span className="flex items-center justify-center gap-2">
                                QUIERO ACCESO TOTAL <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </a>

                        <p className="text-center text-[10px] text-stone-400 mt-4">
                            Garantía de 7 días • Pago Seguro
                        </p>
                    </div>

                </div>
            </div>

            {/* POPUP MODAL */}
            {showPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowPopup(false)}></div>

                    <div className="bg-white rounded-3xl p-8 max-w-md w-full relative z-10 shadow-2xl animate-fade-in-up">
                        <button
                            onClick={() => setShowPopup(false)}
                            className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-600 transition"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Sparkles className="w-8 h-8 text-rose-500 fill-rose-500" />
                            </div>

                            <h3 className="text-2xl font-black text-amber-900 mb-2">
                                ¡ESPERA UN MOMENTO!
                            </h3>

                            <p className="text-stone-600 mb-6">
                                ¿Te gustaría llevarte el <strong className="text-rose-600">Plan Completo</strong> (con todos los bonos) por un precio super especial?
                            </p>

                            <div className="bg-rose-50 rounded-xl p-4 mb-6 border border-rose-100">
                                <div className="flex justify-center items-end gap-2 mb-2">
                                    <span className="text-stone-400 line-through text-lg">$9.99</span>
                                    <span className="text-4xl font-black text-rose-500">$5.99</span>
                                </div>
                                <p className="text-xs font-bold text-rose-600 uppercase">Oferta única para nuevos clientes</p>
                            </div>

                            <div className="space-y-3">
                                <a
                                    href="https://pay.hotmart.com/E102585894X?off=aem8utnr&checkoutMode=10&bid=1768845151772"
                                    className="block w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg transition transform hover:scale-105"
                                >
                                    SÍ, QUIERO LA OFERTA ($5.99)
                                </a>

                                <a
                                    href="https://pay.hotmart.com/E102585894X?off=9wftgric&checkoutMode=10"
                                    className="block w-full text-stone-400 hover:text-stone-600 text-xs font-medium py-2 underline transition"
                                >
                                    No gracias, solo quiero el plan de 20 recetas por $2.99
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
