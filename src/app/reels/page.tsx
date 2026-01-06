"use client";
import React, { useRef, useState, useEffect } from 'react';
import ReelPlayer from '@/components/ReelPlayer';
import { Camera } from "lucide-react";

const reelsData = [
    {
        id: 1,
        username: "fobet.media",
        userImg: "/fobet-profile.png", // Updated profile
        videoSrc: "/videos/1.mp4",
        caption: "LastRaven is now FobetMedia!! Couldn’t be happier :)\n@riyaelity - My mentor is now joining me♥️\n\n#contentcreator #personalbrand #business #riyaupreti",
        likes: "10.2K",
        comments: "142",
        audioTrack: "Original Audio - fobet.media"
    },
    {
        id: 2,
        username: "fobet.media",
        userImg: "/fobet-profile.png",
        videoSrc: "/videos/2.mp4",
        caption: "Charges👇\nI help creators grow on Instagram with end-to-end content creation services, with zero effort needed from you.\n\nI’ve already scaled multiple creators in this category, and I handle\n1. Scripting\n2. Strategising\n3. Shooting\n4. Editing\n5. Posting\nIt starts at ₹4L/month.\n\nWould you like to get on a quick call - DM me the word ‘Grow’\nMy clients profile - @ladydoctor.sadaf\n\n#doctor #instagramgrowth #personalbrand #influencer #contentcreator",
        likes: "8.5K",
        comments: "89",
        audioTrack: "Original Audio - fobet.media"
    },
    {
        id: 3,
        username: "fobet.media",
        userImg: "/fobet-profile.png",
        videoSrc: "/videos/3.mp4",
        caption: "His account link : @rajneeshupreti @rajneeshtalks\nDM/ Comment - GROW | Open doors of your game :)\n\n#socialmedia #personalbrand #instagramgrowth #influencer #business #contentcreator #creator #riyaupreti",
        likes: "15K",
        comments: "320",
        audioTrack: "Original Audio - fobet.media"
    },
    {
        id: 4,
        username: "fobet.media",
        userImg: "/fobet-profile.png",
        videoSrc: "/videos/4.mp4",
        caption: "DM/COMMENT - ‘DREAM’ to get on a call with me :)",
        likes: "5.1K",
        comments: "45",
        audioTrack: "Original Audio - fobet.media"
    },
    {
        id: 5,
        username: "fobet.media",
        userImg: "/fobet-profile.png",
        videoSrc: "/videos/5.mp4",
        caption: "His profile - @tricho_rajaram\nI charge 4L/month for my services & the ROI is crazy :) open the doors to your Fame. DM/comment ‘GROW’\n\n#instagramgrowth #personalbrand #influencer #business #creator #viralreels #riyaupreti",
        likes: "22K",
        comments: "512",
        audioTrack: "Original Audio - fobet.media"
    }
];

export default function ReelsPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = () => {
        if (containerRef.current) {
            const index = Math.round(containerRef.current.scrollTop / containerRef.current.clientHeight);
            if (index !== activeIndex) {
                setActiveIndex(index);
            }
        }
    };

    return (
        <div
            ref={containerRef}
            className="h-[calc(100vh-50px)] w-full overflow-y-scroll snap-y snap-mandatory bg-ig-bg no-scrollbar"
            onScroll={handleScroll}
        >
            {/* Header Overlay */}
            <div className="absolute top-4 right-4 z-30">
                <Camera className="w-7 h-7 text-white" />
            </div>
            <div className="absolute top-4 left-4 z-30 font-bold text-xl text-white drop-shadow-md">
                Reels
            </div>

            {reelsData.map((reel, index) => (
                <ReelPlayer key={reel.id} data={reel} isActive={activeIndex === index} />
            ))}
        </div>
    );
}
