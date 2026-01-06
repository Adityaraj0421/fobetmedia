"use client";

import confetti from "canvas-confetti";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";

export default function FollowButton() {
    const { isFollowing, setFollowing } = useStore();

    const handleFollow = () => {
        if (!isFollowing) {
            setFollowing(true);
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#0095F6', '#D4FF00', '#ffffff'] // Blue, Lime, White
            });
        } else {
            setFollowing(false);
        }
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleFollow}
            className={`flex-1 py-[7px] rounded-lg flex items-center justify-center transition-colors font-semibold ${isFollowing
                ? "bg-[#363636] text-white active:bg-[#262626]"
                : "bg-[#0095F6] text-white active:bg-[#007cbd]"
                }`}
        >
            {isFollowing ? "Following" : "Follow"}
        </motion.button>
    );
}
