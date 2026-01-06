"use client";
import Link from "next/link";
import { Heart, ChevronDown, Plus } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Navbar() {
    const showToast = useStore((state) => state.showToast);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white h-[54px] flex items-center justify-between px-4 border-b border-gray-800/50">
            {/* Left Box */}
            <div className="flex-1 flex justify-start">
                <Link href="/create" aria-label="New Post">
                    <Plus className="w-7 h-7" strokeWidth={2} />
                </Link>
            </div>

            {/* Center Box */}
            <div className="flex-none flex items-center gap-1 cursor-pointer">
                <span className="text-2xl pt-1" style={{ fontFamily: '"Grand Hotel", cursive' }}>Fobet Media</span>
                <ChevronDown className="w-3 h-3 mt-1" />
            </div>

            {/* Right Box */}
            <div className="flex-1 flex justify-end">
                <button
                    aria-label="Notifications"
                    onClick={() => showToast("🔔 5 New Slots Available!")}
                >
                    <Heart className="w-7 h-7" strokeWidth={2} />
                </button>
            </div>
        </nav>
    );
}
