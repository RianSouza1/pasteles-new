import { useState, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';

const NAMES = [
    "Sofía M.", "Valentina G.", "Isabella R.", "Camila P.", "Valeria S.",
    "Mariana L.", "Lucía F.", "Daniela T.", "Martina D.", "Catalina H.",
    "Elena B.", "Victoria M.", "Julieta C.", "Alejandra V.", "Paula R."
];

const LOCATIONS = [
    "Madrid, España", "Barcelona, España", "Valencia, España",
    "Buenos Aires, Argentina", "Córdoba, Argentina", "Rosario, Argentina",
    "CDMX, México", "Guadalajara, México", "Monterrey, México",
    "Bogotá, Colombia", "Medellín, Colombia", "Cali, Colombia",
    "Santiago, Chile", "Valparaíso, Chile",
    "Lima, Perú", "Arequipa, Perú"
];

const TIME_AGA_MIN = 2;
const TIME_AGO_MAX = 59;

export const PurchaseNotifications = () => {
    const [visible, setVisible] = useState(false);
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [timeAgo, setTimeAgo] = useState(5);

    // State to hold the user's detected location
    const [userLocation, setUserLocation] = useState<string | null>(null);

    // Refs to manage "sticky" random locations (keep same location for 2 cycles)
    const stickyLocationRef = useRef<string>("");
    const cycleCountRef = useRef(0);

    useEffect(() => {
        // Try to fetch user's location via IP
        const fetchLocation = async () => {
            try {
                const response = await fetch('https://ipapi.co/json/');
                if (response.ok) {
                    const data = await response.json();
                    if (data.city && data.country_name) {
                        setUserLocation(`${data.city}, ${data.country_name}`);
                    }
                }
            } catch (error) {
                console.log("Could not fetch location, using fallback.");
            }
        };

        fetchLocation();

        // Initial delay before first notification
        const initialTimer = setTimeout(() => {
            showNotification();
        }, 5000);

        return () => clearTimeout(initialTimer);
    }, []);

    const showNotification = () => {
        // Pick random name and time
        setName(NAMES[Math.floor(Math.random() * NAMES.length)]);
        setTimeAgo(Math.floor(Math.random() * (TIME_AGO_MAX - TIME_AGA_MIN + 1)) + TIME_AGA_MIN);

        // Determine location
        if (userLocation) {
            // Priority: User's real location
            setLocation(userLocation);
        } else {
            // Fallback: Random location with stickiness (changes every 2 notifications)
            if (cycleCountRef.current % 2 === 0) {
                stickyLocationRef.current = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
            }
            setLocation(stickyLocationRef.current);
            cycleCountRef.current += 1;
        }

        setVisible(true);

        // Hide after 5 seconds
        setTimeout(() => {
            setVisible(false);

            // Schedule next notification (random 10-25 seconds delay)
            const nextDelay = Math.floor(Math.random() * 15000) + 10000;
            setTimeout(showNotification, nextDelay);
        }, 5000);
    };

    if (!visible) return null;

    return (
        <div className="fixed top-4 right-4 z-50 animate-fade-in-down pointer-events-none">
            <div className="bg-white rounded-lg shadow-xl p-3 flex items-center gap-3 border border-stone-100 max-w-[320px] pr-8 pointer-events-auto">
                <div className="bg-emerald-100 p-2 rounded-full shrink-0">
                    <Check className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex flex-col text-sm">
                    <span className="font-bold text-stone-800 leading-tight">{name}</span>
                    <span className="text-stone-600 font-medium text-xs">Compró: <span className="text-emerald-700">Plan Completo</span></span>
                    <span className="text-stone-400 text-[10px] mt-0.5">{location} • hace {timeAgo} min</span>
                </div>
            </div>
        </div>
    );
};
