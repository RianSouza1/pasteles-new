import { Star, Quote, CheckCircle } from 'lucide-react';
import mariaImg from '../assets/testimonial_maria.png';
import carlaImg from '../assets/testimonial_carla.png';
import sofiaImg from '../assets/testimonial_sofia.png';

export const TestimonialsSection = () => {
    const testimonials = [
        {
            name: "María Gómez",
            role: "Mamá y Repostera Amateur",
            text: "No pensé que un pastel sin azúcar pudiera ser tan rico. Mis hijos lo aman y yo estoy tranquila dándoles algo saludable.",
            rating: 5,
            image: mariaImg
        },
        {
            name: "Carla P.",
            role: "Compró hace 1 semana",
            text: "Mi familia ni notó la diferencia. ¡Les encantó! Es increíble cómo la textura queda igualita a los pasteles normales.",
            rating: 5,
            image: carlaImg
        },
        {
            name: "Sofia R.",
            role: "Perdió 5kg este mes",
            text: "Por fin puedo disfrutar un postre sin sentir culpa. Las recetas son súper fáciles de seguir, incluso para mí que no sé cocinar.",
            rating: 5,
            image: sofiaImg
        }
    ];

    return (
        <div className="py-20 bg-stone-50">
            <div className="container mx-auto px-4 max-w-6xl">

                <div className="text-center mb-16">
                    <span className="text-rose-500 font-bold uppercase tracking-widest text-xs mb-2 block">
                        Historias Reales
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black text-amber-950 mb-6">
                        Ellas ya cocinan sin culpa
                    </h2>
                    <div className="flex justify-center gap-2 mb-4">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
                    </div>
                    <p className="text-stone-500 font-medium">
                        Más de 1,200 alumnas felices
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t, index) => (
                        <div key={index} className="bg-white p-8 rounded-[2rem] shadow-xl shadow-stone-200/50 hover:-translate-y-2 transition-transform duration-300 border border-stone-100 flex flex-col">

                            <Quote className="w-10 h-10 text-rose-100 fill-rose-100 mb-6" />

                            <p className="text-stone-700 text-lg leading-relaxed mb-6 flex-grow font-medium">
                                "{t.text}"
                            </p>

                            <div className="pt-6 border-t border-stone-100 flex items-center gap-4">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                                />
                                <div>
                                    <h4 className="font-bold text-amber-950 text-sm">
                                        {t.name}
                                    </h4>
                                    <div className="flex items-center gap-1.5">
                                        <CheckCircle className="w-3 h-3 text-green-500" />
                                        <span className="text-xs text-stone-400 font-medium">{t.role}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust Badge at bottom */}
                <div className="mt-12 flex justify-center">
                    <div className="bg-white py-3 px-6 rounded-full shadow-sm border border-stone-200 flex items-center gap-3">
                        <div className="flex -space-x-3">
                            <img src={mariaImg} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                            <img src={carlaImg} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                            <img src={sofiaImg} className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                        </div>
                        <span className="text-sm font-bold text-stone-600">
                            Reseñas 100% Verificadas
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
};
