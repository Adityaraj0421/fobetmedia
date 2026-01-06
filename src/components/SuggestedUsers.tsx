"use client";
import { X } from "lucide-react";

export default function SuggestedUsers() {
    const users = [
        { id: 1, username: "lordbatakh", img: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=300", sub: "Followed by _tsag_nick_, _abhishek..." },
        { id: 2, username: "Aditi", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300", sub: "Followed by sharan, jaswanthredd..." },
        { id: 3, username: "User 3", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300", sub: "New to Instagram" },
    ];

    return (
        <div className="py-4 border-t border-b border-ig-elevated bg-ig-surface mb-4">
            <div className="flex justify-between items-center px-4 mb-3">
                <h3 className="font-semibold text-sm text-ig-primary">Suggested for you</h3>
                <button className="text-ig-blue text-sm font-semibold">See all</button>
            </div>

            <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2">
                {users.map((user) => (
                    <div key={user.id} className="min-w-[150px] max-w-[150px] h-[220px] bg-ig-elevated rounded-xl flex flex-col items-center p-4 relative border border-ig-stroke">
                        <button className="absolute top-3 right-3 text-ig-secondary">
                            <X className="w-4 h-4" />
                        </button>
                        <div className="w-20 h-20 rounded-full overflow-hidden mb-3 bg-ig-surface">
                            <img src={user.img} className="w-full h-full object-cover" />
                        </div>
                        <span className="font-semibold text-sm mb-1 text-ig-primary">{user.username}</span>
                        <span className="text-[11px] text-ig-secondary text-center leading-tight h-8 overflow-hidden mb-4">{user.sub}</span>
                        <button className="w-full bg-ig-blue text-white text-sm font-semibold rounded-lg py-1.5 mt-auto active:scale-95 transition-transform">
                            Follow
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
