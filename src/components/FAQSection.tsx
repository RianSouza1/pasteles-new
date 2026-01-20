import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection = () => {
    const faqs = [
        {
            question: "¿Cómo accedo al material?",
            answer: "El acceso es inmediato y 100% digital. Recibirás un correo electrónico con tu login y contraseña pocos minutos después de confirmar tu compra."
        },
        {
            question: "¿Las recetas son para qué nivel?",
            answer: "¡Para todos! Desde principiantes hasta expertos. Todas las recetas están explicadas paso a paso con medidas simples."
        },
        {
            question: "¿Puedo ver el curso en el celular?",
            answer: "Sí, la plataforma es accesible desde cualquier dispositivo: celular, tablet o computadora, las 24 horas del día."
        },
        {
            question: "¿Necesito ingredientes difíciles?",
            answer: "Para nada. Usamos ingredientes que encuentras en cualquier supermercado o tienda de productos naturales. Además, te damos la lista de sustituciones."
        },
        {
            question: "¿Cómo funciona la garantía?",
            answer: "Tienes 7 días para probar todo. Si no te gusta por cualquier razón, te devolvemos el 100% de tu dinero sin hacer preguntas."
        }
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="py-20 bg-stone-50">
            <div className="container mx-auto px-4 max-w-2xl">

                <div className="text-center mb-12">
                    <div className="inline-block p-3 bg-white rounded-2xl shadow-sm mb-4">
                        <HelpCircle className="w-8 h-8 text-rose-500" />
                    </div>
                    <h2 className="text-3xl font-black text-amber-950">
                        Preguntas Frecuentes
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-rose-400 to-rose-600 mx-auto rounded-full mt-4"></div>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
                            <button
                                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none hover:bg-stone-50 transition-colors"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="font-bold text-stone-800 text-lg">
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={`w-5 h-5 text-rose-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                                />
                            </button>

                            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                                <div className="px-6 pb-6 text-stone-600 leading-relaxed font-medium border-t border-stone-100 pt-4">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};
