"use client";
import React from 'react';

export default function ProfileHighlights() {
    const highlights = [
        { label: "Testimonial...", img: "https://images.unsplash.com/photo-1542596768-5d1d21f1cf3d?q=80&w=300" },
        { label: "BTS", img: "https://images.unsplash.com/photo-1585644198426-17fa00874da8?q=80&w=300" },
        { label: "🤝🫶", img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=300" },
        { label: "q&a", img: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=300" },
    ];

    return (
        <div className="flex gap-4 overflow-x-auto no-scrollbar mb-6 px-4 md:px-0 md:ml-10 md:mb-12">
            {highlights.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group min-w-[72px]">
                    <div className="relative w-[72px] h-[72px] md:w-[87px] md:h-[87px]">
                        {/* Grey Ring for Highlights */}
                        <div className="w-full h-full rounded-full p-[3px] border border-[#363636]">
                            <div className="w-full h-full rounded-full overflow-hidden bg-ig-surface border border-black">
                                <img
                                    src={item.img}
                                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                    alt={item.label}
                                />
                            </div>
                        </div>
                    </div>
                    <span className="text-xs text-ig-primary truncate w-full text-center font-medium md:text-sm">{item.label}</span>
                </div>
            ))}
        </div>
    );
}
