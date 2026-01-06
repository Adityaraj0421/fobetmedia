"use client";
import React, { useState } from 'react';
import { MoreHorizontal, Heart, MessageCircle, Send, Bookmark, Volume2, VolumeX } from "lucide-react";

interface FeedPostProps {
    username: string;
    userImg: string;
    location?: string;
    isVerified?: boolean;
    content: {
        type: 'image' | 'video';
        src: string;
        aspectRatio?: string;
    };
    likes: string;
    caption: React.ReactNode;
    comments: string;
    timestamp: string;
    showFollow?: boolean;
    textOverlay?: string;
}

export default function FeedPost({ username, userImg, location, isVerified, content, likes, caption, comments, timestamp, showFollow, textOverlay }: FeedPostProps) {
    const [isMuted, setIsMuted] = useState(true);

    return (
        <div className="mb-4">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2">
                <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full p-[1.5px] ${isVerified ? 'bg-gradient-to-tr from-ig-orange via-ig-pink to-ig-purple' : ''}`}>
                        <div className="w-full h-full rounded-full border-2 border-ig-bg overflow-hidden relative">
                            <img
                                src={userImg}
                                alt={username}
                                className="w-full h-full object-cover"
                                style={userImg.includes('fobet-profile') ? { objectPosition: '65% 25%' } : undefined}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1">
                            <span className="font-semibold text-sm leading-none text-ig-primary">{username}</span>
                            {isVerified && (
                                <img src="/verified-badge.png" className="w-4 h-4 ml-1" alt="Verified" />
                            )}
                            {isVerified && showFollow && <span className="text-ig-secondary mx-1">•</span>}
                            {showFollow && <button className="text-ig-blue text-sm font-semibold">Follow</button>}
                        </div>
                        {location && <span className="text-xs text-ig-secondary">{location}</span>}
                    </div>
                </div>
                <button>
                    <MoreHorizontal className="w-5 h-5 text-ig-primary" strokeWidth={2} />
                </button>
            </div>

            {/* Content */}
            <div className="w-full bg-ig-surface relative">
                {content.type === 'image' && (
                    <div className="relative">
                        <img
                            src={content.src}
                            alt="Post content"
                            className="w-full h-auto"
                            style={content.aspectRatio ? { aspectRatio: content.aspectRatio } : undefined}
                        />
                        {textOverlay && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 p-6">
                                <h2 className="text-white font-bold text-2xl md:text-3xl text-center leading-tight drop-shadow-xl font-sans" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                                    {textOverlay}
                                </h2>
                            </div>
                        )}
                    </div>
                )}
                {content.type === 'video' && (
                    <div className="relative w-full">
                        <video
                            src={content.src}
                            className="w-full h-auto object-cover"
                            autoPlay
                            loop
                            muted={isMuted}
                            playsInline
                            style={{ aspectRatio: content.aspectRatio || '4/5' }}
                        />
                        {textOverlay && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 p-6 pointer-events-none">
                                <h2 className="text-white font-bold text-2xl md:text-3xl text-center leading-tight drop-shadow-xl font-sans" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                                    {textOverlay}
                                </h2>
                            </div>
                        )}
                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="absolute bottom-3 right-3 w-7 h-7 bg-black/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm"
                        >
                            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        </button>
                    </div>
                )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between px-3 py-3">
                <div className="flex items-center gap-4">
                    <button className="active:scale-90 transition-transform duration-100">
                        <Heart className="w-6 h-6 text-ig-primary" strokeWidth={2} />
                    </button>
                    <button className="active:scale-90 transition-transform duration-100">
                        <MessageCircle className="w-6 h-6 -rotate-90 text-ig-primary" strokeWidth={2} />
                    </button>
                    <button className="active:scale-90 transition-transform duration-100">
                        <Send className="w-6 h-6 text-ig-primary" strokeWidth={2} />
                    </button>
                </div>
                <button className="active:scale-90 transition-transform duration-100">
                    <Bookmark className="w-6 h-6 text-ig-primary" strokeWidth={2} />
                </button>
            </div>

            {/* Likes & Caption */}
            <div className="px-3">
                <div className="font-semibold text-sm mb-1 text-ig-primary">{likes}</div>
                <div className="text-sm mb-1 text-ig-primary">
                    <span className="font-semibold mr-2">{username}</span>
                    {caption}
                </div>
                <button className="text-ig-secondary text-sm mb-1">{comments}</button>
                <div className="text-[10px] text-ig-secondary uppercase">{timestamp}</div>
            </div>
        </div>
    );
}
