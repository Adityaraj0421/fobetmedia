"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, MessageCircle, MonitorPlay } from "lucide-react";

export default function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    // Hide on Chat Thread pages
    if (pathname?.startsWith('/direct/t/')) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 w-full h-[50px] bg-ig-bg border-t border-ig-elevated flex items-center justify-around z-50 px-2 pb-safe">
            {/* 1. Home */}
            <Link href="/" aria-label="Home" className="p-2 active:scale-90 transition-transform">
                <Home
                    className={`w-7 h-7 ${isActive('/') ? 'text-white fill-white' : 'text-white'}`}
                    strokeWidth={isActive('/') ? 0 : 2}
                />
            </Link>

            {/* 2. Reels (Reordered to 2nd pos) */}
            <Link href="/reels" aria-label="Reels" className="p-2 active:scale-90 transition-transform">
                <MonitorPlay
                    className={`w-7 h-7 ${pathname.startsWith('/reels') ? 'text-white fill-white' : 'text-white'}`}
                    strokeWidth={pathname.startsWith('/reels') ? 0 : 2}
                />
            </Link>

            {/* 3. Message (Middle) */}
            <Link href="/direct/inbox" aria-label="Messages" className="p-2 active:scale-90 transition-transform">
                <MessageCircle
                    className={`w-7 h-7 ${pathname.startsWith('/direct') ? 'text-white fill-white' : 'text-white'}`}
                    strokeWidth={pathname.startsWith('/direct') ? 0 : 2}
                />
            </Link>

            {/* 4. Search (Reordered to 4th pos) */}
            <Link href="/search" aria-label="Search" className="p-2 active:scale-90 transition-transform">
                <Search
                    className={`w-7 h-7 ${isActive('/search') ? 'text-white' : 'text-white'}`}
                    strokeWidth={pathname.startsWith('/search') ? 3 : 2}
                />
            </Link>

            {/* 5. Profile */}
            <Link href="/profile" aria-label="Profile" className="p-2 active:scale-90 transition-transform">
                <div className={`w-7 h-7 rounded-full overflow-hidden border ${isActive('/profile') ? 'border-white border-2' : 'border-gray-500'}`}>
                    <img src="/fobet-profile.png" alt="Profile" className="w-full h-full object-cover" style={{ objectPosition: '65% 25%' }} />
                </div>
            </Link>
        </div>
    );
}
