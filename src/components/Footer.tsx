import Link from "next/link";
import { House, Search, SquarePlus, MonitorPlay } from "lucide-react";

export default function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 w-full z-50 bg-black border-t border-white/10 pb-5 pt-3 md:pb-3">
            <div className="max-w-2xl mx-auto px-6 h-full flex items-center justify-between">
                <Link href="/" className="flex flex-col items-center gap-1 opacity-100 transition-opacity">
                    <House className="w-[26px] h-[26px]" strokeWidth={2} />
                </Link>

                <Link href="/explore" className="flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
                    <Search className="w-[26px] h-[26px]" strokeWidth={2} />
                </Link>

                {/* Create Button */}
                <div className="flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                    <SquarePlus className="w-[26px] h-[26px]" strokeWidth={2} />
                </div>

                <Link href="/reels" className="flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
                    <MonitorPlay className="w-[26px] h-[26px]" strokeWidth={2} />
                </Link>

                <Link href="/profile" className="flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
                    <div className="w-[26px] h-[26px] rounded-full bg-neutral-800 border-2 border-white overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop"
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </Link>
            </div>
        </footer>
    );
}
