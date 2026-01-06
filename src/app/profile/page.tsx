"use client";
import React from 'react';
import { Grid, Clapperboard, UserSquare2 } from "lucide-react";
import ProfileHeader from '@/components/ProfileHeader';
import ProfileHighlights from '@/components/ProfileHighlights';
import GridFeed from '@/components/GridFeed';
import PostModal from '@/components/PostModal';

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-ig-bg text-ig-primary pb-20 md:pb-0">
            <PostModal />

            <ProfileHeader />

            <ProfileHighlights />

            {/* Tab Bar - Sticky on Mobile, styled for Desktop */}
            <div className="border-t border-ig-elevated sticky top-0 bg-ig-bg z-10 md:static md:border-t-0 md:bg-transparent md:mb-4">
                <div className="flex md:justify-center md:gap-16">
                    <button className="flex-1 md:flex-none flex items-center gap-2 justify-center py-3 border-b-2 border-white md:border-t-2 md:border-b-0 -mt-[1px] text-xs font-semibold uppercase tracking-widest text-white">
                        <Grid className="w-6 h-6 md:w-4 md:h-4" />
                        <span className="hidden md:inline">Posts</span>
                    </button>
                    <button className="flex-1 md:flex-none flex items-center gap-2 justify-center py-3 border-b-2 border-transparent md:border-t-2 opacity-50 text-xs font-semibold uppercase tracking-widest text-ig-secondary">
                        <Clapperboard className="w-6 h-6 md:w-4 md:h-4" />
                        <span className="hidden md:inline">Reels</span>
                    </button>
                    <button className="flex-1 md:flex-none flex items-center gap-2 justify-center py-3 border-b-2 border-transparent md:border-t-2 opacity-50 text-xs font-semibold uppercase tracking-widest text-ig-secondary">
                        <UserSquare2 className="w-6 h-6 md:w-4 md:h-4" />
                        <span className="hidden md:inline">Tagged</span>
                    </button>
                </div>
            </div>

            <GridFeed />

            {/* Footer */}
            <div className="mt-8 mb-4 text-center pb-safe">
                <div className="flex items-center justify-center gap-1 text-ig-blue text-xs font-semibold mb-1">
                    <div className="w-3 h-3 bg-ig-blue rounded-full flex items-center justify-center text-[6px] text-white">✓</div>
                    Meta Verified
                </div>
                <div className="text-[10px] text-ig-secondary">
                    © 2026 Fobet Media. All Rights Reserved.
                </div>
                <div className="text-[10px] text-ig-secondary italic mt-1 opacity-70">
                    Designed in the Dark. 🌑
                </div>
            </div>
        </div>
    );
}
