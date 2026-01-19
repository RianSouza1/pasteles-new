import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export const CountdownTimer = () => {
    const [timeLeft, setTimeLeft] = useState({
        hours: 0,
        minutes: 12,
        seconds: 45
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                } else if (prev.hours > 0) {
                    return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                }
                // Reset for demo purposes loop
                return { hours: 0, minutes: 15, seconds: 0 };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatNumber = (num: number) => num.toString().padStart(2, '0');

    return (
        <div className="w-full max-w-md mx-auto mb-8 animate-fade-in-up">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-4 shadow-lg shadow-orange-500/20 text-white flex flex-col items-center">

                <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-white animate-pulse" />
                    <span className="font-bold uppercase tracking-widest text-sm">
                        Oferta Especial Expira em:
                    </span>
                </div>

                <div className="flex gap-3">
                    {/* Hours */}
                    <div className="flex flex-col items-center">
                        <div className="bg-white text-orange-600 font-black text-3xl w-16 h-20 rounded-xl flex items-center justify-center shadow-sm">
                            {formatNumber(timeLeft.hours)}
                        </div>
                        <span className="text-[10px] font-bold mt-1 uppercase opacity-80">Horas</span>
                    </div>

                    <span className="text-2xl font-black self-center -mt-4">:</span>

                    {/* Minutes */}
                    <div className="flex flex-col items-center">
                        <div className="bg-white text-orange-600 font-black text-3xl w-16 h-20 rounded-xl flex items-center justify-center shadow-sm">
                            {formatNumber(timeLeft.minutes)}
                        </div>
                        <span className="text-[10px] font-bold mt-1 uppercase opacity-80">Min</span>
                    </div>

                    <span className="text-2xl font-black self-center -mt-4">:</span>

                    {/* Seconds */}
                    <div className="flex flex-col items-center">
                        <div className="bg-white text-orange-600 font-black text-3xl w-16 h-20 rounded-xl flex items-center justify-center shadow-sm">
                            {formatNumber(timeLeft.seconds)}
                        </div>
                        <span className="text-[10px] font-bold mt-1 uppercase opacity-80">Seg</span>
                    </div>
                </div>

            </div>
        </div>
    );
};
