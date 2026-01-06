"use client";
import { useState } from "react";
import { X, ChevronDown, Copy, Layers, Camera } from "lucide-react";
import Link from "next/link";

export default function CreatePage() {
    const [selectedImage, setSelectedImage] = useState("https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800");

    const images = [
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300",
        "https://images.unsplash.com/photo-1549213821-4708d624e1d1?q=80&w=300",
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=300",
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300",
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300",
        "https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=300",
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300"
    ];

    return (
        <div className="min-h-screen bg-ig-bg text-ig-primary flex flex-col">
            {/* Header */}
            <div className="h-[44px] flex items-center justify-between px-4 border-b border-ig-elevated">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <X className="w-7 h-7" strokeWidth={1.5} />
                    </Link>
                    <h1 className="font-bold text-lg">New post</h1>
                </div>
                <button className="text-ig-blue font-semibold text-sm">Next</button>
            </div>

            {/* Preview Area */}
            <div className="w-full aspect-square bg-ig-surface relative">
                <img src={selectedImage} alt="Selected" className="w-full h-full object-cover" />

                {/* Helper Icons */}
                <div className="absolute bottom-4 left-4">
                    <div className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white backdrop-blur-sm">
                        <span className="text-xs font-bold text-white/80">&lt;&gt;</span>
                    </div>
                </div>
            </div>

            {/* Mid Tools */}
            <div className="h-12 flex items-center justify-between px-4">
                <button className="flex items-center gap-1 font-semibold text-sm">
                    Recents <ChevronDown className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-ig-elevated rounded-full">
                        <Layers className="w-4 h-4 text-white" />
                    </div>
                    <div className="p-2 bg-ig-elevated rounded-full">
                        <Camera className="w-4 h-4 text-white" />
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto">
                <div className="grid grid-cols-4 gap-0.5">
                    {images.map((img, idx) => (
                        <div key={idx} className="aspect-square relative cursor-pointer" onClick={() => setSelectedImage(img)}>
                            <img src={img} alt={`Gallery ${idx}`} className={`w-full h-full object-cover ${selectedImage === img ? 'opacity-50' : ''}`} />
                        </div>
                    ))}
                    {/* Fill more mock items */}
                    {Array(12).fill(null).map((_, i) => (
                        <div key={i + 10} className="aspect-square bg-ig-surface"></div>
                    ))}
                </div>
            </div>

            {/* Bottom Tab Selector */}
            <div className="h-[50px] flex items-center justify-center gap-8 border-t border-ig-elevated bg-ig-bg text-xs font-semibold uppercase tracking-wide text-ig-secondary pb-safe">
                <span className="text-white">Post</span>
                <span>Story</span>
                <span>Reel</span>
                <span>Live</span>
            </div>
        </div>
    );
}
