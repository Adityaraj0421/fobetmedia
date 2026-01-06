"use client";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Send, Image, Heart, ArrowLeft, Info, Phone, Video, Mic, PlusCircle, Camera } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const CHAT_DATA: Record<string, { name: string, avatar: string, messages: any[] }> = {
    "rajneeshupreti": {
        name: "Rajneesh Upreti",
        avatar: "/search_avatars/rajneeshupreti.jpg",
        messages: [
            { id: 1, text: "Bro 197k in 2 months is insane. You guys are magicians. Can't believe the reach numbers.", sender: "bot", timestamp: "2m ago" },
            { id: 2, text: "Just getting started brother! 🚀 We are aiming for 500k next. Let's keep pushing.", sender: "user", timestamp: "Now" }
        ]
    },
    "muskanarrates": {
        name: "Muskan Khanna",
        avatar: "/search_avatars/muskanarrates.jpg",
        messages: [
            { id: 1, text: "Doubling my followers in 4 months changed everything. Thanks Fobet! The strategy really worked.", sender: "bot", timestamp: "5m ago" },
            { id: 2, text: "Consistency pays off Muskan! ✨ Your content is fire, we just amplified it.", sender: "user", timestamp: "Now" }
        ]
    },
    "mehakmarketing": {
        name: "Mehak Suri",
        avatar: "/search_avatars/mehakmarketing.jpg",
        messages: [
            { id: 1, text: "Finally a community of real marketers. 13k quality leads generated. This is wild.", sender: "bot", timestamp: "12m ago" },
            { id: 2, text: "Quality over quantity always! 🎯 That's the Fobet promise.", sender: "user", timestamp: "Now" }
        ]
    },
    "ladydoctor.sadaf": {
        name: "Dr. Sadaf Nehal",
        avatar: "/search_avatars/ladydoctor.sadaf.jpg",
        messages: [
            { id: 1, text: "40k new followers... my practice is fully booked. I'm stopping appointments for now!", sender: "bot", timestamp: "25m ago" },
            { id: 2, text: "That's the power of personal branding Doctor! 👩‍⚕️ Glad we could help scale the impact.", sender: "user", timestamp: "Now" }
        ]
    },
    "tricho_rajaram": {
        name: "Rajaram S",
        avatar: "/search_avatars/tricho_rajaram.jpg",
        messages: [
            { id: 1, text: "From 0 to 27k... never thought medical content could go viral like this.", sender: "bot", timestamp: "1h ago" },
            { id: 2, text: "Expertise always wins on IG! 🏥 People value real knowledge.", sender: "user", timestamp: "Now" }
        ]
    },
    "rajneeshtalks": {
        name: "Rajneesh Upreti",
        avatar: "/search_avatars/rajneeshtalks.jpg",
        messages: [
            { id: 1, text: "Another viral hit? You guys don't miss. The engagement is through the roof.", sender: "bot", timestamp: "2h ago" },
            { id: 2, text: "We only play to win! 🔥 Next goal is trending page dominance.", sender: "user", timestamp: "Now" }
        ]
    },
    "vikrant.ambitio": {
        name: "Vikrant Shivalik",
        avatar: "/search_avatars/vikrant.ambitio.jpg",
        messages: [
            { id: 1, text: "9k in first month... ambitious start indeed. The roadmap was perfect.", sender: "bot", timestamp: "3h ago" },
            { id: 2, text: "Sky is the limit Vikrant! 🌏 We are just warming up.", sender: "user", timestamp: "Now" }
        ]
    },
    "abhy.advisory": {
        name: "Abhyudaya Singh",
        avatar: "/search_avatars/abhy.advisory.jpg",
        messages: [
            { id: 1, text: "Personal brand launch was flawless. 9.2k already. Clients are asking who manages my acc.", sender: "bot", timestamp: "5h ago" },
            { id: 2, text: "Execution was key! 💼 Good planning meets great content.", sender: "user", timestamp: "Now" }
        ]
    },
    "fobet": {
        name: "Fobet Media",
        avatar: "/fobet-profile.png",
        messages: [
            { id: 1, text: "Welcome to Fobet Media! Start by choosing a question below to learn more about how we scale brands. 🚀", sender: "bot", timestamp: "Now" }
        ]
    }
};

export default function ChatThreadPage() {
    const params = useParams();
    const router = useRouter();
    // params.id is the username now (e.g. 'rajneeshupreti') due to the link change.
    // decodeURIComponent in case of special chars, but mostly simple.
    const userId = (params.id as string);
    const userData = CHAT_DATA[userId] || { name: "User", avatar: "/search_avatars/default.jpg", messages: [] };

    const [messages, setMessages] = useState<any[]>(userData.messages);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Scroll effect not needed with flex-col-reverse, but we keep the state update logic

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg = inputValue.trim();
        setMessages(prev => [...prev, { id: Date.now(), text: userMsg, sender: "user", timestamp: "Now" }]);
        setInputValue("");
    };

    return (
        <div className="h-screen bg-ig-bg text-ig-primary flex flex-col">
            {/* Header */}
            <header className="h-[44px] flex items-center justify-between px-4 border-b border-ig-elevated sticky top-0 z-10 bg-ig-bg">
                <div className="flex items-center gap-4">
                    <Link href="/direct/inbox" aria-label="Back">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-ig-elevated overflow-hidden border border-ig-stroke">
                            <img src={userData.avatar} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h1 className="font-bold text-sm leading-none flex items-center gap-1">
                                {userId}
                                <img src="/verified-badge.png" className="w-3 h-3 ml-1" alt="Verified" />
                            </h1>
                            <span className="text-xs text-ig-secondary">{userData.name}</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-6">
                    <Phone className="w-6 h-6" strokeWidth={1.5} />
                    <Video className="w-6 h-6" strokeWidth={1.5} />
                    <Info className="w-6 h-6" strokeWidth={1.5} />
                </div>
            </header>

            {/* Chat Area - Reversed for Bottom Alignment */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col-reverse gap-2">

                {/* Messages (Reversed Order for Visual Chronology) */}
                {[...messages].reverse().map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        {msg.sender === 'bot' && (
                            <div className="w-7 h-7 rounded-full bg-ig-elevated mr-2 overflow-hidden flex-shrink-0 self-end mb-1 border border-ig-stroke">
                                <img src={userData.avatar} className="w-full h-full object-cover" />
                            </div>
                        )}

                        {/* Custom Render for Plan Cards */}
                        {msg.type === 'plan_card' ? (
                            <div className="max-w-[85%] bg-[#121212] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                                {msg.payload.badge && (
                                    <div className="bg-[#FF3B9A] text-white text-[9px] font-bold px-3 py-1 text-center tracking-wider">
                                        {msg.payload.badge}
                                    </div>
                                )}
                                <div className="p-4">
                                    <h3 className="text-base font-bold text-white mb-1">{msg.payload.title}</h3>
                                    <div className="flex items-baseline gap-1 mb-2">
                                        <span className="text-2xl font-bold text-[#FF3B9A]">{msg.payload.price}</span>
                                        {msg.payload.per && <span className="text-xs text-gray-400">{msg.payload.per}</span>}
                                    </div>
                                    <p className="text-xs text-gray-400 mb-3 leading-relaxed">{msg.payload.desc}</p>

                                    {msg.payload.highlight && (
                                        <div className="bg-white/5 rounded px-2 py-1 mb-3 inline-block">
                                            <span className="text-xs font-medium text-white">{msg.payload.highlight}</span>
                                        </div>
                                    )}

                                    {msg.payload.guarantee && (
                                        <div className="border border-dashed border-[#FF3B9A]/40 bg-[#FF3B9A]/5 rounded p-2 mb-3">
                                            <p className="text-[10px] text-[#FF3B9A] font-bold uppercase mb-0.5">Guarantee Included</p>
                                            <p className="text-[10px] text-gray-300">Miss goals, get full refund.</p>
                                        </div>
                                    )}

                                    <ul className="space-y-2 mb-4">
                                        {msg.payload.features.map((feat: string, i: number) => (
                                            <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                                                <div className="w-1 h-1 rounded-full bg-[#FF3B9A] mt-1.5 flex-shrink-0" />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button className="w-full py-2.5 bg-white text-black font-bold rounded-lg text-xs hover:opacity-90 transition">
                                        GET STARTED
                                    </button>
                                </div>
                            </div>
                        ) : (
                            /* Standard Text Message */
                            <div
                                className={`max-w-[75%] px-4 py-2.5 rounded-[22px] text-[15px] leading-snug tracking-wide ${msg.sender === 'user'
                                    ? 'bg-gradient-to-l from-purple-600 to-blue-600 text-white rounded-br-none'
                                    : 'bg-[#262626] text-white rounded-bl-none'
                                    }`}
                            >
                                {msg.text}
                            </div>
                        )}
                    </motion.div>
                ))}

                <div className="text-center text-xs text-ig-secondary my-4">
                    Today
                </div>

                {/* Profile Info in Chat (Appears at Top) */}
                <div className="flex flex-col items-center justify-center my-8 text-center bg-transparent">
                    <div className="w-24 h-24 rounded-full bg-ig-elevated mb-3 overflow-hidden border-2 border-ig-elevated">
                        <img src={userData.avatar} className="w-full h-full object-cover" />
                    </div>
                    <h2 className="font-bold text-xl flex items-center gap-1 justify-center">
                        {userId}
                        <img src="/verified-badge.png" className="w-5 h-5" alt="Verified" />
                    </h2>
                    <p className="text-sm text-ig-secondary">Fobet Media • Instagram</p>
                    <Link href={`/${userId}`} className="mt-4 px-4 py-1.5 bg-ig-elevated rounded-lg text-sm font-semibold">View Profile</Link>
                </div>

            </div>

            {/* FAQ Suggestions for Fobet */}
            {userId === 'fobet' && (
                <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar bg-ig-bg border-t border-ig-elevated">
                    {FAQS.map((faq, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                // 1. Add User Question
                                setMessages(prev => [...prev, { id: Date.now(), text: faq.q, sender: 'user', timestamp: 'Now' }]);

                                // 2. Handle Plan Trigger vs Normal FAQ
                                setTimeout(() => {
                                    if (faq.a === "PLAN_TRIGGER") {
                                        // Intro text
                                        setMessages(prev => [...prev, { id: Date.now() + 1, text: "Here are our current plans designed to scale your personal brand: 👇", sender: 'bot', timestamp: 'Just now' }]);

                                        // Card 1: Mentorship
                                        setTimeout(() => {
                                            setMessages(prev => [...prev, {
                                                id: Date.now() + 2,
                                                type: 'plan_card',
                                                payload: {
                                                    title: "1:1 Mentorship Session",
                                                    price: "₹45,000",
                                                    desc: "Direct clarity session to fix your brand direction.",
                                                    highlight: "with Vibhav Raj",
                                                    features: ['Brand positioning', 'Content pillars', '6-month roadmap', 'Monetisation plan']
                                                },
                                                sender: 'bot',
                                                timestamp: 'Just now'
                                            }]);
                                        }, 600);

                                        // Card 2: Growth
                                        setTimeout(() => {
                                            setMessages(prev => [...prev, {
                                                id: Date.now() + 3,
                                                type: 'plan_card',
                                                payload: {
                                                    title: "Complete Creator Growth",
                                                    price: "₹4,00,000",
                                                    per: "/month",
                                                    desc: "Done-for-you creator growth. You just show up.",
                                                    badge: "MOST POPULAR",
                                                    features: ['Strategy', 'Scripting', 'Shooting', 'Editing', 'Posting'],
                                                    guarantee: "Full Refund Guarantee"
                                                },
                                                sender: 'bot',
                                                timestamp: 'Just now'
                                            }]);
                                        }, 1200);

                                    } else {
                                        // Standard FAQ Answer
                                        setMessages(prev => [...prev, { id: Date.now() + 1, text: faq.a, sender: 'bot', timestamp: 'Just now' }]);
                                    }
                                }, 500);
                            }}
                            className="bg-ig-elevated text-white px-4 py-2 rounded-full text-sm border border-white/10 hover:bg-white/10 transition flex-shrink-0 whitespace-nowrap"
                        >
                            {faq.q}
                        </button>
                    ))}
                </div>
            )}

            {/* Input Area */}
            <div className="p-3 bg-ig-bg">
                <div className="bg-ig-elevated rounded-full flex items-center px-1.5 py-1.5 min-h-[44px] border border-ig-stroke">
                    <div className="w-9 h-9 flex items-center justify-center rounded-full bg-ig-blue text-white mr-2 flex-shrink-0">
                        <Camera className="w-5 h-5 text-white" />
                    </div>

                    <form onSubmit={handleSend} className="flex-1">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Message..."
                            className="w-full bg-transparent text-white placeholder-ig-secondary focus:outline-none text-[15px] ml-1"
                        />
                    </form>

                    <div className="flex items-center gap-4 px-2 text-white">
                        {!inputValue && (
                            <>
                                <Mic className="w-6 h-6" />
                                <Image className="w-6 h-6" />
                                <PlusCircle className="w-6 h-6" />
                            </>
                        )}
                        {inputValue && (
                            <button onClick={handleSend} className="font-semibold text-ig-blue text-sm pr-2">Send</button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

const FAQS = [
    { q: "What are the plans?", a: "PLAN_TRIGGER" },
    { q: "I don't have time to shoot content every week.", a: "You don't have to. We shoot all your reels for the month in just two dedicated studio days. Everything—from setup to direction—is handled by our team." },
    { q: "I'm not good on camera.", a: "Absolutely no problem. Our prompt director guides you line by line. Most of our clients had zero on‑camera experience before starting." },
    { q: "I don't know what to talk about.", a: "That's our job. We research your niche and create 25–30 targeted scripts every month aligned with your goals." },
    { q: "Will this actually get me followers?", a: "Our focus is growth, not just aesthetics. The Domination plan even comes with a 100% refund guarantee if you don't hit 100K followers." },
    { q: "What if I don't have a niche yet?", a: "During onboarding, we help you find your niche and positioning so your content speaks to the right audience." },
    { q: "How involved do I have to be?", a: "Just be present for 2 shoot days/month. We handle scripting, directing, editing, and strategy." },
    { q: "Is this for influencers or businesses?", a: "Both. We tailor the strategy to your specific goals, whether it's personal branding or sales." },
    { q: "What is the Minimum Guarantee?", a: "If we don't reach 100K followers in 6 months, we work for free for 2 months. If still not hit, you get a full refund." }
];
