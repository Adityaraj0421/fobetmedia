import React from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Copy, Play } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

export default function GridFeed() {
    const openModal = useStore((state) => state.openModal);
    const router = useRouter();

    const FEED_ITEMS = [
        // --- 8 Posts from Home ---
        {
            id: 1,
            type: 'image',
            src: '/posts/abhy.advisory.jpg',
            likes: '9,200',
            comments: 95,
        },
        {
            id: 2,
            type: 'image',
            src: '/posts/vikrant.ambitio.jpg',
            likes: '9,342',
            comments: 120,
        },
        {
            id: 3,
            type: 'image',
            src: '/posts/rajneeshtalks.jpg',
            likes: '71.5K',
            comments: 840,
        },
        {
            id: 4,
            type: 'image',
            src: '/posts/tricho_rajaram.jpg',
            likes: '27.4K',
            comments: 310,
        },
        {
            id: 5,
            type: 'image',
            src: '/posts/ladydoctor.sadaf.jpg',
            likes: '158K',
            comments: '500+',
        },
        {
            id: 6,
            type: 'image',
            src: '/posts/mehakmarketing.jpg',
            likes: '13K',
            comments: 150,
        },
        {
            id: 7,
            type: 'image',
            src: '/posts/rajneeshupreti.png',
            likes: '197K',
            comments: '1,200',
        },
        {
            id: 8,
            type: 'image',
            src: '/posts/muskanrrates.jpg',
            likes: '90K',
            comments: 900,
        },
        // --- 5 Reels ---
        {
            id: 9,
            type: 'video',
            src: '/videos/1.mp4',
            likes: '10.2K',
            comments: 142,
            originalReelId: 1
        },
        {
            id: 10,
            type: 'video',
            src: '/videos/2.mp4',
            likes: '8.5K',
            comments: 89,
            originalReelId: 2
        },
        {
            id: 11,
            type: 'video',
            src: '/videos/3.mp4',
            likes: '15K',
            comments: 320,
            originalReelId: 3
        },
        {
            id: 12,
            type: 'video',
            src: '/videos/4.mp4',
            likes: '5.1K',
            comments: 45,
            originalReelId: 4
        },
        {
            id: 13,
            type: 'video',
            src: '/videos/5.mp4',
            likes: '22K',
            comments: 512,
            originalReelId: 5
        },
    ];

    const handleItemClick = (post: any) => {
        if (post.type === 'video') {
            router.push(`/reels?id=${post.originalReelId}`);
        } else {
            openModal(post);
        }
    };

    return (
        <div className="grid grid-cols-3 gap-0.5 md:gap-8 md:max-w-[935px] md:mx-auto">
            {FEED_ITEMS.map((post) => (
                <div
                    key={post.id}
                    className="aspect-square relative group cursor-pointer overflow-hidden bg-ig-elevated"
                    onClick={() => handleItemClick(post)}
                >
                    {post.type === 'video' ? (
                        <>
                            <video
                                src={post.src}
                                className="w-full h-full object-cover"
                                muted
                                loop
                                autoPlay
                                playsInline
                            />
                            <div className="absolute top-2 right-2 text-white drop-shadow-md">
                                <Play className="fill-white w-5 h-5" />
                            </div>
                        </>
                    ) : (
                        <div className="relative w-full h-full">
                            <Image
                                src={post.src}
                                alt="Post"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 33vw, 300px"
                            />
                        </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                        <div className="flex items-center gap-1 text-white font-bold">
                            <Heart fill="white" size={18} />
                            <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-1 text-white font-bold">
                            <MessageCircle fill="white" size={18} />
                            <span>{post.comments}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
