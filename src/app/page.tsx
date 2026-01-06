"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Heart, Plus } from "lucide-react";
import StoryRail from "@/components/StoryRail";
import FeedPost from "@/components/FeedPost";
import SuggestedUsers from "@/components/SuggestedUsers";

import { Grand_Hotel } from 'next/font/google';

const instagramFont = Grand_Hotel({
  weight: '400',
  subsets: ['latin'],
});

export default function Home() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 10) {
          setIsVisible(false); // Scroll Down -> Hide
        } else {
          setIsVisible(true);  // Scroll Up -> Show
        }

        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);

    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <div className="min-h-screen bg-ig-bg text-ig-primary pb-20">

      {/* Feed Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 bg-ig-bg/95 backdrop-blur-sm h-[54px] flex items-center justify-between px-4 border-b border-gray-800/50 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        {/* Left: Create/Plus */}
        <div className="flex-1 flex justify-start">
          <Link href="/create" aria-label="New Post">
            <Plus className="w-7 h-7" strokeWidth={2} />
          </Link>
        </div>

        {/* Center: Instagram Logo */}
        <h1 className={`text-3xl tracking-wide mt-1 ${instagramFont.className}`}>Fobet Media</h1>

        {/* Right: Heart */}
        <div className="flex-1 flex justify-end">
          <button>
            <Heart className="w-7 h-7" strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Spacer for Header */}
      <div className="h-[64px]" />

      <StoryRail />

      <div className="h-[1px] bg-ig-elevated w-full mb-2" />

      {POSTS.map((post) => (
        <FeedPost
          key={post.id}
          username="fobet_media"
          userImg="/fobet-profile.png"
          isVerified={true}
          content={{
            type: 'image',
            src: post.src
          }}
          likes={post.likes}
          caption={post.caption}
          comments={post.comments}
          timestamp={post.timestamp}
        />
      ))}
    </div>
  );
}

const POSTS = [
  {
    id: 1,
    src: '/posts/abhy.advisory.jpg',
    likes: 'Liked by 9,200 others',
    caption: (
      <span>
        Started from scratch, built authority instantly. From 0 to 9.2k followers in just one month. This is how Fobet Media launches a personal brand. 💼📈 <span className="text-ig-blue">@abhy.advisory</span>
      </span>
    ),
    comments: 'View all 95 comments',
    timestamp: '1 day ago'
  },
  {
    id: 2,
    src: '/posts/vikrant.ambitio.jpg',
    likes: 'Liked by 9,342 others',
    caption: (
      <span>
        While others are guessing the algorithm, we are mastering it. 0 to 9.3k in the very first month for <span className="text-ig-blue">@vikrant.ambitio</span>. We don&apos;t just post; we grow. 🌏✈️
      </span>
    ),
    comments: 'View all 120 comments',
    timestamp: '2 days ago'
  },
  {
    id: 3,
    src: '/posts/rajneeshtalks.jpg',
    likes: 'Liked by 71,500 others',
    caption: (
      <span>
        Read that again. 0 to 71,500 followers in just 30 days. We turned expertise into a viral movement. This is the power of Fobet Media&apos;s content strategy. 🧠⚡️
      </span>
    ),
    comments: 'View all 840 comments',
    timestamp: '5 days ago'
  },
  {
    id: 4,
    src: '/posts/tricho_rajaram.jpg',
    likes: 'Liked by 27,400 others',
    caption: (
      <span>
        Medical niche? No problem. We took <span className="text-ig-blue">@tricho_rajaram</span> from absolute zero to 27.4k community members in just two months. Precision marketing works. 🏥✨
      </span>
    ),
    comments: 'View all 310 comments',
    timestamp: '1 week ago'
  },
  {
    id: 5,
    src: '/posts/ladydoctor.sadaf.jpg',
    likes: 'Liked by 158,000 others',
    caption: (
      <span>
        Growth doesn&apos;t stop at 100k. We helped <span className="text-ig-blue">@ladydoctor.sadaf</span> break through the plateau, adding 40,000 new followers in just 2 months. Optimization is key. 👩‍⚕️📊
      </span>
    ),
    comments: 'View all 500+ comments',
    timestamp: '2 weeks ago'
  },
  {
    id: 6,
    src: '/posts/mehakmarketing.jpg',
    likes: 'Liked by 13,000 others',
    caption: (
      <span>
        Even marketers trust Fobet Media for growth. Built a targeted community of 13k from scratch in 60 days. The proof is in the numbers. 📉➡️📈
      </span>
    ),
    comments: 'View all 150 comments',
    timestamp: '3 weeks ago'
  },
  {
    id: 7,
    src: '/posts/rajneeshupreti.png',
    likes: 'Liked by 197,000 others',
    caption: (
      <span>
        This is what &quot;going viral&quot; actually looks like. From 0 to nearly 200k followers in just two months. A masterclass in organic growth by Vibhav Raj x Fobet Media. 🚀🔥
      </span>
    ),
    comments: 'View all 1,200 comments',
    timestamp: '1 month ago'
  },
  {
    id: 8,
    src: '/posts/muskanrrates.jpg',
    likes: 'Liked by 90,000 others',
    caption: (
      <span>
        Consistency + Strategy = Scale. We took <span className="text-ig-blue">@muskanarrates</span> from 70k to 160k, more than doubling the account in 4 months. We help creators dominate their niche. 🎥✨
      </span>
    ),
    comments: 'View all 900 comments',
    timestamp: '1 month ago'
  }
];
