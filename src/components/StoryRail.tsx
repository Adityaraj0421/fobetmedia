"use client";
import React from 'react';
import { Plus } from 'lucide-react';

export default function StoryRail() {
    return (
        <div className="flex gap-4 overflow-x-auto no-scrollbar mb-6 px-4 md:px-0 md:justify-center md:gap-10 md:mb-12">
            {/* Your Story */}
            <div className="flex flex-col items-center gap-2 cursor-pointer group min-w-[72px]">
                <div className="relative w-[72px] h-[72px] md:w-[87px] md:h-[87px]">
                    <div className="w-full h-full rounded-full p-[2px] bg-transparent">
                        <div className="w-full h-full rounded-full overflow-hidden border border-ig-elevated">
                            <img src="/fobet-profile.png" className="w-full h-full object-cover" style={{ objectPosition: '65% 25%' }} />
                        </div>
                    </div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-ig-blue rounded-full flex items-center justify-center border-2 border-ig-bg text-white">
                        <Plus className="w-4 h-4" />
                    </div>
                </div>
                <span className="text-xs text-secondary truncate w-full text-center font-medium md:text-sm">Your story</span>
            </div>

            {/* Client Stories */}
            {[
                { username: "rajneeshupreti", img: "/search_avatars/rajneeshupreti.jpg" },
                { username: "muskanarrates", img: "/search_avatars/muskanarrates.jpg" },
                { username: "mehakmarketing", img: "/search_avatars/mehakmarketing.jpg" },
                { username: "ladydoctor", img: "/search_avatars/ladydoctor.sadaf.jpg" },
                { username: "tricho_rajaram", img: "/search_avatars/tricho_rajaram.jpg" },
                { username: "rajneeshtalks", img: "/search_avatars/rajneeshtalks.jpg" },
                { username: "vikrant", img: "/search_avatars/vikrant.ambitio.jpg" },
                { username: "abhy", img: "/search_avatars/abhy.advisory.jpg" },
            ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group min-w-[72px]">
                    <div className="relative w-[72px] h-[72px] md:w-[87px] md:h-[87px]">
                        {/* Spinning Ring on Hover */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4] p-[2px] transition-transform duration-700 ease-out group-hover:rotate-180">
                            <div className="w-full h-full rounded-full bg-black p-[2px]">
                                <div className="w-full h-full rounded-full overflow-hidden bg-ig-surface">
                                    <img src={item.img} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <span className="text-xs text-ig-primary truncate w-full text-center font-medium md:text-sm">{item.username}</span>
                </div>
            ))}
        </div>
    );
}
