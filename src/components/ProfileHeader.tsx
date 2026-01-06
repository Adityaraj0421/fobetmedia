import { useStore } from "@/lib/store";
import confetti from "canvas-confetti";
import { UserPlus, Plus, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import ServiceHub from "./ServiceHub";

export default function ProfileHeader() {
    const { isFollowing, setFollowing, showConfetti, triggerConfetti } = useStore();
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showServiceHub, setShowServiceHub] = useState(false);

    useEffect(() => {
        if (showConfetti) {
            const end = Date.now() + 1000;
            const colors = ['#0095F6', '#D4FF00', '#ffffff'];

            (function frame() {
                confetti({
                    particleCount: 5,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: colors
                });
                confetti({
                    particleCount: 5,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: colors
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
    }, [showConfetti]);

    const handleFollow = () => {
        if (!isFollowing) {
            setFollowing(true);
            triggerConfetti();
        } else {
            setFollowing(false);
        }
    };

    return (
        <div className="px-4 pt-4 max-w-[935px] mx-auto">
            {/* Mobile Header (Hidden on Large Desktop, visible on Mobile) */}
            <div className="flex justify-between items-center mb-6 md:hidden">
                <div className="flex items-center gap-1">
                    <span className="text-xl font-bold flex items-center gap-1 text-ig-primary">
                        fobet_media <img src="/verified-badge.png" className="w-4 h-4 ml-1" alt="Verified" />
                    </span>
                    <div className="w-2 h-2 rounded-full bg-ig-red mb-4 ml-1" />
                </div>
                <div className="flex gap-6 items-center text-ig-primary">
                    <Link href="/create" aria-label="Create">
                        <Plus className="w-7 h-7" strokeWidth={1.8} />
                    </Link>
                    <button>
                        <Menu className="w-7 h-7" strokeWidth={1.8} />
                    </button>
                </div>
            </div>

            <div className="md:flex md:items-start md:gap-16 md:ml-10">
                {/* Avatar Section */}
                <div className="flex items-center justify-between mb-4 mt-2 md:block md:mr-10">
                    <div className="relative group cursor-pointer" onClick={() => setShowProfileModal(true)}>
                        {/* Rotating Gradient Ring */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4] p-[2px] animate-spin-slow opacity-100 group-hover:rotate-180 transition-all duration-700"></div>

                        {/* Static Gradient for shape if rotation moves inner content, but here we just rotate ring? Actually better: */}
                        <div className="w-20 h-20 md:w-36 md:h-36 rounded-full p-[3px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4] animate-[spin_4s_linear_infinite] relative z-0">
                            {/* Mask to stop rotation affecting image */}
                            <div className="w-full h-full rounded-full bg-black p-[2px] animate-[spin_4s_linear_reverse_infinite]">
                                {/* Actual Image/Video Container */}
                                <div className="w-full h-full rounded-full overflow-hidden border border-black relative">
                                    {/* Using a GIF or Video Loop as requested */}
                                    <img
                                        src="/fobet-profile.png"
                                        className="w-full h-full object-cover"
                                        alt="fobet_media avatar"
                                        style={{ objectPosition: '65% 25%' }}
                                    />
                                    {/* Fallback Static if needed */}
                                    {/* <img src="https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=300" className="w-full h-full object-cover" /> */}
                                </div>
                            </div>
                        </div>

                        {/* Plus Badge */}
                        <div className="absolute bottom-0 right-0 w-6 h-6 md:w-8 md:h-8 bg-ig-blue rounded-full flex items-center justify-center border-[3px] border-black text-white text-xs md:text-sm z-10">
                            <Plus size={16} strokeWidth={3} />
                        </div>
                    </div>

                    {/* Mobile Stats (Hidden on Desktop) */}
                    <div className="flex gap-6 text-center mr-2 md:hidden">
                        <div className="flex flex-col">
                            <span className="font-bold text-lg text-ig-primary">10M+</span>
                            <span className="text-[13px] text-ig-primary">Revenue</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg text-ig-primary">500K+</span>
                            <span className="text-[13px] text-ig-primary">Followers</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg text-ig-primary">50M+</span>
                            <span className="text-[13px] text-ig-primary">Views</span>
                        </div>
                    </div>
                </div>

                {/* Desktop Details */}
                <div className="flex-1">
                    {/* Desktop Header Name & Actions */}
                    <div className="hidden md:flex items-center gap-6 mb-5">
                        <span className="text-xl font-normal text-ig-primary flex items-center gap-1">fobet_media <img src="/verified-badge.png" className="w-4 h-4" alt="Verified" /></span>
                        <button
                            onClick={handleFollow}
                            className={`px-6 py-1.5 rounded-lg text-sm font-semibold transition-all active:scale-95 ${isFollowing ? 'bg-ig-elevated text-white' : 'bg-ig-blue text-white hover:bg-blue-600'}`}
                        >
                            {isFollowing ? 'Following' : 'Follow'}
                        </button>
                        <Link href="/direct/t/fobet" className="px-4 py-1.5 bg-ig-elevated text-white rounded-lg text-sm font-semibold hover:bg-ig-stroke transition-all active:scale-95">
                            Message
                        </Link>
                        <button className="p-2 bg-ig-elevated rounded-lg hover:bg-ig-stroke">
                            <UserPlus className="w-4 h-4 text-white" />
                        </button>
                    </div>

                    {/* Desktop Stats */}
                    <div className="hidden md:flex gap-10 mb-5 text-ig-primary">
                        <div className="flex gap-1">
                            <span className="font-bold">10M+</span> revenue
                        </div>
                        <div className="flex gap-1">
                            <span className="font-bold">500K+</span> followers
                        </div>
                        <div className="flex gap-1">
                            <span className="font-bold">50M+</span> views
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="mb-6">
                        <h1 className="font-bold text-[15px] text-ig-primary md:text-base">FOBET MEDIA</h1>
                        <div className="text-[14px] leading-snug mt-1 space-y-0.5 text-ig-primary md:text-[15px]">
                            <p>We make your business</p>
                            <p>impossible to ignore.</p>
                            <p>Done-for-you content creation that converts strangers into customers.</p>
                            <p>We position you as the authority in your niche.</p>
                            <p
                                className="font-semibold cursor-pointer text-ig-blue hover:underline"
                                onClick={() => setShowServiceHub(true)}
                            >
                                Start Growing Now
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Actions (Hidden on Desktop) */}
            <div className="flex gap-2 mb-6 md:hidden">
                <button
                    onClick={handleFollow}
                    className={`flex-1 rounded-lg py-1.5 text-sm font-semibold h-[32px] flex items-center justify-center transition-all active:scale-95 ${isFollowing ? 'bg-ig-elevated text-white' : 'bg-ig-blue text-white hover:bg-blue-600'}`}
                >
                    {isFollowing ? 'Following' : 'Follow'}
                </button>
                <Link href="/direct/t/fobet" className="flex-1 bg-ig-elevated hover:bg-ig-stroke text-white active:scale-95 transition-all rounded-lg py-1.5 text-sm font-semibold h-[32px] flex items-center justify-center">
                    Message
                </Link>
                <button className="bg-ig-elevated hover:bg-ig-stroke active:scale-98 transition-all rounded-lg p-1.5 h-[32px] w-[34px] flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-ig-primary" />
                </button>
            </div>

            {/* Profile Picture Modal */}
            {showProfileModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4" onClick={() => setShowProfileModal(false)}>
                    <button className="absolute top-4 right-4 text-white hover:text-gray-300 bg-black/50 rounded-full p-2" onClick={() => setShowProfileModal(false)}>
                        <X size={24} />
                    </button>
                    <div className="relative w-full max-w-sm aspect-square md:max-w-md rounded-full overflow-hidden border-4 border-ig-elevated shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <img
                            src="/fobet-profile.png"
                            className="w-full h-full object-cover"
                            alt="fobet_media profile"
                            style={{ objectPosition: '65% 25%' }}
                        />
                    </div>
                </div>
            )}

            {/* Service Hub (Pricing & FAQ) */}
            <ServiceHub isOpen={showServiceHub} onClose={() => setShowServiceHub(false)} />
        </div>
    );
}
