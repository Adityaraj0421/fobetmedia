"use client";
import { useState, useEffect } from "react";

export default function SplashScreen() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Hide splash screen after 2 seconds
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className={`fixed inset-0 z-[100] bg-black flex items-center justify-center transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="w-32 h-32 md:w-48 md:h-48 relative animate-pulse">
                <img
                    src="/fobet-logo.png"
                    alt="Fobet Media"
                    className="w-full h-full object-contain"
                />
            </div>

            {/* Optional Footer Branding */}
            <div className="absolute bottom-10 flex flex-col items-center gap-1 opacity-60">
                <span className="text-gray-400 text-xs">from</span>
                <span className="bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#515BD4] text-transparent bg-clip-text font-bold tracking-wide">
                    FOBET MEDIA
                </span>
            </div>
        </div>
    );
}
