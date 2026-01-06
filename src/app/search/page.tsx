"use client";
import { Search, ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

export default function SearchPage() {
    return (
        <div className="min-h-screen bg-black text-white pb-20">

            {/* Search Header */}
            <div className="sticky top-0 z-50 bg-black pt-2 pb-2 px-4">
                <div className="flex items-center gap-3">
                    <Link href="/">
                        <ArrowLeft className="w-7 h-7 text-white" />
                    </Link>
                    <div className="flex-1 relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                            <Search className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search with Meta AI"
                            className="w-full bg-[#262626] text-white rounded-xl py-2 pl-10 pr-4 placeholder-gray-400 text-[17px] focus:outline-none"
                        />
                        {/* Meta AI Gradient Circle (Optional decoration to match screenshot closely if possible, otherwise simple input is fine) */}
                    </div>
                </div>
            </div>

            {/* Recent Header */}
            <div className="flex items-center justify-between px-4 py-2 mt-1">
                <h2 className="font-semibold text-[16px]">Recent</h2>
                <button className="text-ig-blue font-semibold text-sm">See all</button>
            </div>

            {/* Recent List */}
            <div className="flex flex-col mt-1">
                {SEARCH_RESULTS.map((user) => (
                    <div key={user.username} className="flex items-center justify-between px-4 py-2 active:bg-white/5">
                        <div className="flex items-center gap-3">
                            {/* Avatar with Ring */}
                            <div className={`w-14 h-14 rounded-full p-[2px] flex-shrink-0 ${user.hasStory ? 'bg-gradient-to-tr from-ig-orange via-ig-pink to-ig-purple' : 'bg-transparent'}`}>
                                <div className="w-full h-full rounded-full border-2 border-black overflow-hidden bg-black">
                                    <img src={user.img} alt={user.username} className="w-full h-full object-cover" />
                                </div>
                            </div>

                            {/* Info */}
                            <div className="flex flex-col">
                                <div className="flex items-center gap-1">
                                    <span className="font-semibold text-[14px] leading-tight text-white">{user.username}</span>
                                    {user.isVerified && (
                                        <img src="/verified-badge.png" className="w-3.5 h-3.5 ml-1" alt="Verified" />
                                    )}
                                </div>
                                <span className="text-gray-400 text-[13px] leading-tight line-clamp-1">
                                    {user.subtext}
                                </span>
                            </div>
                        </div>

                        {/* Remove Button */}
                        <button className="text-gray-400 p-2">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
}

const SEARCH_RESULTS = [
    {
        username: "rajneeshupreti",
        img: "/search_avatars/rajneeshupreti.jpg",
        isVerified: true,
        hasStory: true,
        subtext: "Rajneesh Upreti • Followed by _ubaid_abbas + 3 more"
    },
    {
        username: "muskanarrates",
        img: "/search_avatars/muskanarrates.jpg",
        isVerified: true,
        hasStory: true,
        subtext: "Muskan Khanna • Followed by _ubaid_abbas + 2 more"
    },
    {
        username: "mehakmarketing",
        img: "/search_avatars/mehakmarketing.jpg",
        isVerified: true,
        hasStory: false,
        subtext: "Mehak Suri • Followed by vibhavraj.pvt + 2 more"
    },
    {
        username: "ladydoctor.sadaf",
        img: "/search_avatars/ladydoctor.sadaf.jpg",
        isVerified: false,
        hasStory: false,
        subtext: "Dr. Sadaf Nehal | Gynecologist & Female Health Expert..."
    },
    {
        username: "tricho_rajaram",
        img: "/search_avatars/tricho_rajaram.jpg",
        isVerified: true,
        hasStory: false,
        subtext: "Rajaram S • Followed by fobet.media + 2 more"
    },
    {
        username: "rajneeshtalks",
        img: "/search_avatars/rajneeshtalks.jpg",
        isVerified: true,
        hasStory: false,
        subtext: "Rajneesh Upreti • Followed by fobet.media + 1 more"
    },
    {
        username: "vikrant.ambitio",
        img: "/search_avatars/vikrant.ambitio.jpg",
        isVerified: true,
        hasStory: true,
        subtext: "Vikrant Shivalik • Followed by vibhavraj.pvt + 1 more"
    },
    {
        username: "abhy.advisory",
        img: "/search_avatars/abhy.advisory.jpg",
        isVerified: true,
        hasStory: true,
        subtext: "Abhyudaya Singh • Followed by vibhavraj.pvt + 2 more"
    }
];
