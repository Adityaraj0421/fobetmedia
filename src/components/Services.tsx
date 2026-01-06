"use client";
import { useState } from "react";
import { BookOpen, Trophy, Receipt, Users, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const stories = [
    { id: 1, name: "Protocol", icon: <BookOpen className="w-5 h-5 text-white" />, color: "bg-neutral-800" },
    { id: 2, name: "Wins", icon: <Trophy className="w-5 h-5 text-white" />, color: "bg-neutral-800" },
    { id: 3, name: "Pricing", icon: <Receipt className="w-5 h-5 text-white" />, color: "bg-neutral-800" },
    { id: 4, name: "Team", icon: <Users className="w-5 h-5 text-white" />, color: "bg-neutral-800" },
];

export default function Services() {
    const [activeStory, setActiveStory] = useState<number | null>(null);

    return (
        <section className="py-2 border-b border-neutral-800">
            <div className="max-w-2xl mx-auto pl-4 overflow-x-auto no-scrollbar">
                <div className="flex gap-4 pr-4 w-max h-[90px]"> {/* Fixed height to prevent layout shift */}
                    {stories.map((story) => (
                        <div
                            key={story.id}
                            className="flex flex-col items-center gap-1 cursor-pointer group"
                            onClick={() => setActiveStory(story.id)}
                        >
                            {/* Ring Container */}
                            <div className="p-[2px] rounded-full bg-neutral-700 group-hover:bg-neutral-500 transition-colors">
                                <div className="w-[64px] h-[64px] rounded-full bg-black border border-black flex items-center justify-center p-[2px]">
                                    <div className="w-full h-full rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                                        <div>
                                            {story.icon}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Label */}
                            <span className="text-[11px] text-center font-normal truncate max-w-[64px] tracking-tight leading-none text-neutral-200">
                                {story.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Full Screen Story Overlay */}
            <AnimatePresence>
                {activeStory && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[60] bg-black flex items-center justify-center md:p-8"
                        onClick={() => setActiveStory(null)}
                    >
                        <div
                            className="relative w-full h-full md:max-w-[400px] md:max-h-[700px] bg-[#1a1a1a] md:rounded-2xl overflow-hidden flex flex-col"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Progress Bar (Simulated) */}
                            <div className="absolute top-0 left-0 w-full p-2 flex gap-1 z-20">
                                <div className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 5, ease: "linear" }}
                                        className="h-full bg-white"
                                        onAnimationComplete={() => setActiveStory(null)}
                                    />
                                </div>
                            </div>

                            {/* Header */}
                            <div className="absolute top-4 left-0 w-full px-4 flex justify-between items-center z-20 mt-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-neutral-700 flex items-center justify-center">
                                        <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop" className="w-full h-full rounded-full object-cover" />
                                    </div>
                                    <span className="font-semibold text-sm">fobet_media</span>
                                    <span className="text-neutral-400 text-xs">12h</span>
                                </div>
                                <button onClick={() => setActiveStory(null)}>
                                    <X className="w-6 h-6 text-white" />
                                </button>
                            </div>

                            {/* Content Placeholder */}
                            <div className="flex-1 bg-neutral-900 flex items-center justify-center relative">
                                {/* Simulated Video Content */}
                                <div className="absolute inset-0 bg-gradient-to-b from-neutral-800 to-black opacity-50" />
                                <div className="z-10 text-center p-8">
                                    <h2 className="text-2xl font-bold mb-4 font-mono tracking-tighter uppercase text-white">
                                        {stories.find(s => s.id === activeStory)?.name || "Story"}
                                    </h2>
                                    <p className="text-neutral-300 text-sm">
                                        Detailed breakdown of our {stories.find(s => s.id === activeStory)?.name.toLowerCase()} methodology.
                                    </p>
                                    <div className="mt-8 px-6 py-3 bg-white text-black font-bold rounded-full text-sm">
                                        Link in Bio 🔗
                                    </div>
                                </div>
                            </div>

                            {/* Reply Input */}
                            <div className="p-4 bg-black/50 backdrop-blur-sm flex items-center gap-4">
                                <div className="flex-1 h-[44px] border border-white/20 rounded-full flex items-center px-4 text-sm text-neutral-400">
                                    Send a message...
                                </div>
                                <div className="w-8 h-8 flex items-center justify-center">
                                    <span className="text-2xl">❤️</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
