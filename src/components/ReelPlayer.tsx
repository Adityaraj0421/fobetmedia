"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Send, MoreHorizontal, Volume2, VolumeX, Music2, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ReelProps {
    data: {
        id: number;
        username: string;
        userImg: string;
        videoSrc: string;
        caption: string;
        likes: string;
        comments: string;
        audioTrack: string;
    };
    isActive: boolean;
}

export default function ReelPlayer({ data, isActive }: ReelProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(true);
    const [isLiked, setIsLiked] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const [showIcon, setShowIcon] = useState<"play" | "mute" | "unmute" | null>(null);

    // Handle Active State
    useEffect(() => {
        if (isActive && videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
            // Reset mute state preference if needed, or keep global. For now local state.
        } else if (!isActive && videoRef.current) {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    }, [isActive]);

    const togglePlay = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
                setIsPlaying(true);
                setShowIcon("play"); // Actually usually no icon for play, but let's show one briefly or just for pause
            } else {
                videoRef.current.pause();
                setIsPlaying(false);
                setShowIcon("play"); // Show pause/play icon
            }
        }
    };

    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsMuted(!isMuted);
        setShowIcon(isMuted ? "unmute" : "mute");
    };

    // Auto-hide icon
    useEffect(() => {
        if (showIcon) {
            const timer = setTimeout(() => setShowIcon(null), 800);
            return () => clearTimeout(timer);
        }
    }, [showIcon]);

    return (
        <div className="relative w-full h-[calc(100vh-50px)] snap-center shrink-0 bg-black overflow-hidden select-none border-b border-gray-900">
            {/* Video Layer */}
            <div className="absolute inset-0 z-0 bg-neutral-900 cursor-pointer" onClick={togglePlay}>
                <video
                    ref={videoRef}
                    src={data.videoSrc}
                    className="w-full h-full object-cover"
                    loop
                    muted={isMuted}
                    playsInline
                    preload={isActive ? "auto" : "none"} // Huge performance win for mobile
                />
            </div>

            {/* Gradient Overlay for Text Readability - Stronger at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none" />

            {/* Center Play/Pause/Mute Icon Animation */}
            <AnimatePresence>
                {(!isPlaying || showIcon === "play") && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.5 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
                    >
                        <div className="bg-black/40 rounded-full p-4 backdrop-blur-sm">
                            <Play className="w-12 h-12 text-white fill-white" />
                        </div>
                    </motion.div>
                )}
                {(showIcon === "mute" || showIcon === "unmute") && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.5 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
                    >
                        <div className="bg-black/60 rounded-full p-4 backdrop-blur-sm">
                            {showIcon === "mute" ? (
                                <VolumeX className="w-8 h-8 text-white" />
                            ) : (
                                <Volume2 className="w-8 h-8 text-white" />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Right Side Actions */}
            <div className="absolute bottom-4 right-3 z-20 flex flex-col items-center gap-4">
                {/* Like */}
                <div className="flex flex-col items-center gap-1">
                    <button onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }} className="active:scale-90 transition-transform">
                        <Heart className={`w-7 h-7 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} strokeWidth={isLiked ? 0 : 2} />
                    </button>
                    <span className="text-white text-[13px] font-medium">{data.likes}</span>
                </div>

                {/* Comment */}
                <div className="flex flex-col items-center gap-1">
                    <button className="active:scale-90 transition-transform">
                        <MessageCircle className="w-7 h-7 text-white -rotate-90" strokeWidth={2} />
                    </button>
                    <span className="text-white text-[13px] font-medium">{data.comments}</span>
                </div>

                {/* Share */}
                <button className="active:scale-90 transition-transform py-2">
                    <Send className="w-6 h-6 text-white" strokeWidth={2} />
                </button>

                {/* More */}
                <button className="active:scale-90 transition-transform py-2">
                    <MoreHorizontal className="w-6 h-6 text-white" />
                </button>

                {/* Audio Cover (Spinning) */}
                <div className="w-8 h-8 rounded-lg border-[1.5px] border-white/80 overflow-hidden mt-2 p-[2px]">
                    <img
                        src={data.userImg}
                        alt="audio"
                        className="w-full h-full object-cover rounded-md"
                        style={data.userImg.includes('fobet-profile') ? { objectPosition: '65% 25%' } : undefined}
                    />
                </div>
            </div>

            {/* Bottom Left Info */}
            <div className="absolute bottom-4 left-4 right-16 z-20">
                {/* User Info */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full border border-white/10 overflow-hidden bg-gray-800">
                        <img
                            src={data.userImg}
                            alt={data.username}
                            className="w-full h-full object-cover"
                            style={data.userImg.includes('fobet-profile') ? { objectPosition: '65% 25%' } : undefined}
                        />
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-white font-semibold text-sm drop-shadow-md">{data.username}</span>
                        <img src="/verified-badge.png" className="w-3.5 h-3.5" alt="Verified" />
                    </div>
                    <button className="border border-white/50 text-white text-[11px] font-semibold px-2 py-[2px] rounded-[4px] backdrop-blur-sm ml-1">Follow</button>
                </div>

                {/* Caption */}
                <div className="mb-3">
                    <p className="text-white text-[14px] leading-tight drop-shadow-md whitespace-pre-wrap">
                        {data.caption}
                    </p>
                </div>

                {/* Audio Track */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full overflow-hidden max-w-[180px]">
                        <Music2 className="w-3 h-3 text-white shrink-0" />
                        <div className="overflow-hidden whitespace-nowrap mask-linear-fade w-full relative">
                            <span className="text-white text-xs font-medium animate-marquee">{data.audioTrack} • Original Audio</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mute Toggle (Visible Button top right) */}
            <button
                onClick={toggleMute}
                className="absolute top-20 right-4 z-20 bg-black/50 p-2 rounded-full backdrop-blur-md active:scale-95 transition-transform"
            >
                {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
            </button>
        </div>
    );
}

// Add this CSS to globals or via style tag for the marquee if not present
// For now, simpler scrolling text or just truncated is fine.
