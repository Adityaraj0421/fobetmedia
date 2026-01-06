"use client";
import Link from "next/link";
import { Edit, Search, Camera, ChevronDown } from "lucide-react";

export default function InboxPage() {
    return (
        <div className="min-h-screen bg-ig-bg text-ig-primary pb-16">
            {/* Header */}
            <header className="flex justify-between items-center px-4 py-3 sticky top-0 bg-ig-bg z-10">
                <div className="flex items-center gap-1">
                    <Link href="/" className="text-2xl font-bold flex items-center gap-1 text-ig-primary">
                        fobet_media
                        <img src="/verified-badge.png" className="w-4 h-4" alt="Verified" />
                        <ChevronDown className="w-4 h-4 mt-1" />
                    </Link>
                    <div className="w-2 h-2 rounded-full bg-ig-red mb-4" /> {/* Notification dot */}
                </div>
                <Edit className="w-6 h-6 text-ig-primary" />
            </header>

            {/* Search Bar */}
            <div className="px-4 mb-4">
                <div className="bg-ig-elevated rounded-xl h-[36px] flex items-center px-3 gap-2">
                    <Search className="w-4 h-4 text-ig-secondary" />
                    <span className="text-ig-secondary text-[15px]">Search or ask Meta AI</span>
                </div>
            </div>

            {/* Active / Notes Rail */}
            <div className="mb-6 overflow-x-auto no-scrollbar pl-4 pt-2">
                <div className="flex gap-4 min-w-max pr-4">
                    <div className="flex flex-col items-center gap-1 w-[80px]">
                        <div className="relative">
                            <div className="w-[72px] h-[72px] rounded-full overflow-hidden border-2 border-ig-elevated">
                                <img src="/fobet-profile.png" className="w-full h-full object-cover" style={{ objectPosition: '65% 25%' }} />
                            </div>
                            <div className="absolute top-0 right-0 bg-ig-elevated rounded-full px-2 py-1 max-w-[60px] truncate text-[10px] border border-ig-bg">
                                Note...
                            </div>
                            <div className="absolute bottom-0 right-1 w-5 h-5 bg-ig-elevated rounded-full flex items-center justify-center border-2 border-ig-bg text-xs">
                                +
                            </div>
                        </div>
                        <span className="text-xs text-ig-secondary truncate w-full text-center">Your Note</span>
                    </div>

                    {ACTIVE_USERS.map((user) => (
                        <div key={user.username} className="flex flex-col items-center gap-1 w-[80px]">
                            <div className="relative">
                                <div className="w-[72px] h-[72px] rounded-full overflow-hidden border-2 border-green-500 p-[2px]">
                                    <div className="w-full h-full rounded-full overflow-hidden bg-ig-elevated">
                                        <img src={user.avatar} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                                <div className="absolute -top-2 left-1 bg-ig-elevated/90 backdrop-blur-sm rounded-xl px-2 py-1 max-w-[70px] text-[10px] text-center border border-black/20 leading-tight">
                                    {user.note}
                                </div>
                            </div>
                            <span className="text-xs text-ig-secondary truncate w-full text-center">{user.username}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Messages List Header */}
            <div className="flex justify-between items-center px-4 mb-2">
                <h2 className="font-bold text-[16px]">Messages</h2>
                <Link href="#" className="text-ig-secondary text-sm">Requests</Link>
            </div>

            {/* Messages List */}
            <div className="flex flex-col">
                {USERS.map((user) => (
                    <Link href={`/direct/t/${user.username}`} key={user.username} className="flex items-center justify-between px-4 py-3 active:bg-ig-surface transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-14 h-14 rounded-full bg-ig-elevated overflow-hidden flex-shrink-0">
                                <img src={user.avatar} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-normal text-ig-primary">{user.username}</span>
                                <div className="flex items-center gap-1">
                                    <span className={`text-sm ${user.active ? 'font-semibold text-ig-primary' : 'text-ig-secondary'}`}>
                                        {user.message}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            {user.active && <div className="w-2.5 h-2.5 bg-ig-blue rounded-full" />}
                            <Camera className="w-6 h-6 text-ig-secondary" strokeWidth={1.5} />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

const USERS = [
    { username: "rajneeshupreti", avatar: "/search_avatars/rajneeshupreti.jpg", message: "You: Just getting started brother! 🚀  •  2m", active: true },
    { username: "muskanarrates", avatar: "/search_avatars/muskanarrates.jpg", message: "You: Consistency pays off Muskan! ✨  •  5m", active: true },
    { username: "mehakmarketing", avatar: "/search_avatars/mehakmarketing.jpg", message: "You: Quality over quantity always! 🎯  •  12m", active: false },
    { username: "ladydoctor.sadaf", avatar: "/search_avatars/ladydoctor.sadaf.jpg", message: "You: That's the power of branding! 👩‍⚕️  •  25m", active: false },
    { username: "tricho_rajaram", avatar: "/search_avatars/tricho_rajaram.jpg", message: "You: Expertise always wins on IG! 🏥  •  1h", active: false },
    { username: "rajneeshtalks", avatar: "/search_avatars/rajneeshtalks.jpg", message: "You: We only play to win! 🔥  •  2h", active: false },
    { username: "vikrant.ambitio", avatar: "/search_avatars/vikrant.ambitio.jpg", message: "You: Sky is the limit Vikrant! 🌏  •  3h", active: false },
    { username: "abhy.advisory", avatar: "/search_avatars/abhy.advisory.jpg", message: "You: Execution was key! 💼  •  5h", active: false },
];

const ACTIVE_USERS = [
    { username: "rajneeshupreti", avatar: "/search_avatars/rajneeshupreti.jpg", note: "Viral again! 🤯" },
    { username: "muskanarrates", avatar: "/search_avatars/muskanarrates.jpg", note: "Doubled! 🚀" },
    { username: "vikrant.ambitio", avatar: "/search_avatars/vikrant.ambitio.jpg", note: "9k Month 1" },
];
