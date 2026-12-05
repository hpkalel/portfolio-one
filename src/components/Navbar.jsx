import { useState, useEffect, useRef } from "react";
import { FaCertificate, FaCode, FaEnvelope, FaHome, FaProjectDiagram, FaUser } from "react-icons/fa";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const NAV_ITEMS = [
    { name: 'Home', link: '#home', icon: FaHome, },
    { name: 'About', link: '#about', icon: FaUser, },
    { name: 'Skills', link: '#skills', icon: FaCode, },
    { name: 'Certificates', link: '#certificates', icon: FaCertificate, },
    { name: 'Projects', link: '#projects', icon: FaProjectDiagram, },
    { name: 'Contacts', link: '#contact', icon: FaEnvelope, }
];

function Navbar({ darkMode, toggleDarkMode }) {
    const [activeTab, setActiveTab] = useState('Home');

    // empêche l'observer d'écraser l'onglet cliqué pendant un défilement automatique
    const isManualScrollingRef = useRef(false);
    const scrollTimeoutRef = useRef(null);

    const handleSelectTab = (name) => {
        setActiveTab(name);
        isManualScrollingRef.current = true;

        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }

        // durée approximative du smooth scroll (à ajuster si votre scroll est plus long ou court)
        scrollTimeoutRef.current = setTimeout(() => {
            isManualScrollingRef.current = false;
        }, 600)
    };


    useEffect(() => {
        // récupère les éléments html correspondant à chaque lien
        const sections = NAV_ITEMS.map((item) => ({
            name: item.name,
            el: document.querySelector(item.link)
        })).filter((entry) => entry.el !== null);

        if (sections.length === 0) return;

        // observe l'entrée de la section dans la zone définie par rootMargin
        const observer = new IntersectionObserver(
            (entries) => {
                if (isManualScrollingRef.current) return;

                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const matched = sections.find((s) => s.el === entry.target);
                        if (matched) {
                            setActiveTab(matched.name);
                        }
                    }
                })
            },
            {
                // zone de déclenchement centrée sur l'écran
                rootMargin: '-35% 0px -45% 0px',
                threshold: 0.1
            }
        );
        
        // lance l'observation sur chaque section trouvée
        sections.forEach(({ el }) => observer.observe(el));

        // Nettoie l'observateur lorsque le composant est démonté
        return () => {
            observer.disconnect();
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }
        }
    }, []);

    return (
        <div className="fixed z-50 bottom-0 left-0 right-0 flex justify-center">
            <motion.nav
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className='relative w-[95%] max-w-4xl mb-4'
            >
                <div className="relative bg-linear-to-r from-red-600 
            to-red-800 backdrop-blur-xl rounded-2xl shadow-2xl border 
            border-white/20 px-3 py-2">
                    <div className="absolute -top-5 right-3">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleDarkMode}
                            className='p-2 rounded-full bg-gray-900
                        dark:bg-gray-100 transition-colors 
                        backdrop-blur-sm'>
                            {darkMode ? (
                                <Sun className='w-4 lg:w-5 h-4 lg:h-5 text-black' />
                            ) : (
                                <Moon className='w-4 lg:w-5 h-4 lg:h-5 text-white' />
                            )}
                        </motion.button>
                    </div>
                    <div className="flex items-center justify-around gap-1">
                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.name;
                            return (
                                <motion.a
                                    key={item.name}
                                    href={item.link}
                                    onClick={() => handleSelectTab(item.name)}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className='flex flex-col items-center gap-0.5
                                py-1.5 px-2 relative group flex-1'>
                                    {isActive && (
                                        <motion.div
                                            layoutId='activeTab'
                                            className='absolute -top-2 left-1/2
                                        -translate-x-1/2 w-6 h-1 bg-white'
                                            transition={{ duration: 0.3 }}
                                        >
                                        </motion.div>
                                    )}
                                    <Icon
                                        className={`w-5 h-5 transition-all
                                    duration-300 ${isActive
                                                ? 'text-white'
                                                : 'text-white/70 group-hover:text-white'
                                            }`} />
                                    <span className={`text-[10px] font-medium transition-all duration-300 ${isActive
                                            ? 'text-white'
                                            : 'text-white/60 group-hover:text-white'
                                        }`}>
                                        {item.name}
                                    </span>
                                </motion.a>
                            )
                        })}
                    </div>
                </div>
            </motion.nav>
        </div>
    )
}

export default Navbar