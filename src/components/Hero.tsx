import Link from "next/link";
import { UserPlus } from "lucide-react";
import FollowButton from "./FollowButton";

export default function Hero() {
    return (
        <section className="pt-[54px] px-4 pb-4 max-w-2xl mx-auto">
            {/* Top Row: Avatar & Stats */}
            <div className="flex items-center justify-between mb-3">
                {/* Avatar */}
                <div className="relative mr-4">
                    <div className="w-[86px] h-[86px] ig-ring p-[2px]">
                        <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden border-[3px] border-black relative">
                            <img
                                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop"
                                alt="Fobet Media"
                                className="w-full h-full object-cover z-10"
                            />
                            {/* Simulated active story gradient ring spinning handled by CSS class 'ig-ring' */}
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="flex-1 flex justify-around items-center ml-2">
                    <div className="flex flex-col items-center">
                        <span className="font-bold text-[17px] leading-tight">50+</span>
                        <span className="text-[13px] text-white/90">Clients</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-bold text-[17px] leading-tight">500M+</span>
                        <span className="text-[13px] text-white/90">Reach</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-bold text-[17px] leading-tight">₹10Cr+</span>
                        <span className="text-[13px] text-white/90">Rev Gen</span>
                    </div>
                </div>
            </div>

            {/* Bio Info */}
            <div className="mb-4">
                <h1 className="font-bold text-[13px] leading-4 mb-0.5">Fobet Media | Systematized Growth</h1>
                <div className="text-[13px] text-neutral-300">Social Media Agency</div>
                <p className="text-[13px] whitespace-pre-wrap leading-tight mt-1">
                    Systematized Growth for Creators 🚀<br />
                    We don&apos;t guess. We engineer virality.<br />
                    📍 Based in the Algorithm
                </p>
                <a href="https://fobetmedia.com" className="text-[13px] font-semibold text-[#E0F1FF] block mt-1">
                    fobetmedia.com/apply
                </a>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 text-[13px] font-semibold">
                <FollowButton />
                <Link
                    href="/direct/inbox"
                    className="flex-1 bg-[#363636] active:bg-[#262626] text-white py-[7px] rounded-lg flex items-center justify-center transition-colors"
                >
                    Message
                </Link>
                <button className="w-[34px] bg-[#363636] active:bg-[#262626] text-white rounded-lg flex items-center justify-center transition-colors">
                    <UserPlus className="w-4 h-4 text-white" />
                </button>
            </div>
        </section>
    );
}
