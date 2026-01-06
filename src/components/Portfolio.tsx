"use client";
import { useState } from "react";
import { Heart, MessageCircle, Grid3X3, Clapperboard, MonitorPlay, Send, Bookmark, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ItemType = 'image' | 'graph' | 'quote';

interface PortfolioItem {
    id: number;
    type: ItemType;
    content: string; // Image URL or Quote Text
    stats: { views: string; likes: string };
    caption?: string;
}

const portfolioItems: PortfolioItem[] = [
    { id: 1, type: 'image', content: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400&auto=format&fit=crop", stats: { views: "1.2M", likes: "12.3K" }, caption: "How we took this creator from 10k to 100k in 30 days. 🚀" },
    { id: 2, type: 'graph', content: "Revenue Growth", stats: { views: "850K", likes: "8.5K" }, caption: "Exponential growth curve after implementing our 'Viral Script' protocol." },
    { id: 3, type: 'quote', content: "Algorithm doesn't hate you. You just lack a system.", stats: { views: "2.5M", likes: "25K" }, caption: "Truth bomb. 💣" },
    { id: 4, type: 'image', content: "https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?q=80&w=400&auto=format&fit=crop", stats: { views: "500K", likes: "5K" } },
    { id: 5, type: 'graph', content: "Lead Volume", stats: { views: "900K", likes: "9K" } },
    { id: 6, type: 'quote', content: "Stop posting random content.", stats: { views: "1.8M", likes: "18K" } },
    { id: 7, type: 'image', content: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=400&auto=format&fit=crop", stats: { views: "3.2M", likes: "32K" } },
    { id: 8, type: 'graph', content: "Retention", stats: { views: "1.2M", likes: "12K" } },
    { id: 9, type: 'quote', content: "Volume x Quality = Virality", stats: { views: "850K", likes: "8.5K" } },
];

export default function Portfolio() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const renderItemContent = (item: PortfolioItem) => {
        switch (item.type) {
            case 'image':
                return <img src={item.content} alt="" className="w-full h-full object-cover" />;
            case 'graph':
                return (
                    <div className="w-full h-full bg-neutral-900 flex flex-col items-center justify-center p-4 border border-white/5">
                        <TrendingUp className="w-12 h-12 text-ig-orange mb-2" />
                        <span className="font-bold text-lg text-white text-center">{item.content}</span>
                        <div className="w-full h-1/3 mt-4 flex items-end justify-center gap-1">
                            <div className="w-1/5 bg-neutral-800 h-[30%] rounded-t-sm"></div>
                            <div className="w-1/5 bg-neutral-700 h-[50%] rounded-t-sm"></div>
                            <div className="w-1/5 bg-neutral-600 h-[40%] rounded-t-sm"></div>
                            <div className="w-1/5 bg-neutral-500 h-[70%] rounded-t-sm"></div>
                            <div className="w-1/5 bg-gradient-to-t from-ig-orange to-ig-pink h-[90%] rounded-t-sm"></div>
                        </div>
                    </div>
                );
            case 'quote':
                return (
                    <div className="w-full h-full bg-black flex items-center justify-center p-6 border border-white/5">
                        <p className="font-serif text-xl italic text-center leading-relaxed text-white">
                            &quot;{item.content}&quot;
                        </p>
                    </div>
                );
        }
    };

    return (
        <section className="max-w-2xl mx-auto pb-20">
            {/* Tab selector */}
            <div className="flex justify-around items-center h-[44px] border-t border-neutral-800">
                <div className="h-full flex items-center justify-center flex-1 border-b border-white text-white cursor-pointer">
                    <Grid3X3 className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div className="h-full flex items-center justify-center flex-1 text-neutral-500 hover:text-white cursor-pointer transition-colors">
                    <Clapperboard className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div className="h-full flex items-center justify-center flex-1 text-neutral-500 hover:text-white cursor-pointer transition-colors">
                    <MonitorPlay className="w-6 h-6" strokeWidth={1.5} />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-0.5">
                {portfolioItems.map((item) => (
                    <motion.div
                        layoutId={`item-${item.id}`}
                        key={item.id}
                        className="aspect-square relative group bg-neutral-900 cursor-pointer overflow-hidden"
                        onClick={() => setSelectedId(item.id)}
                    >
                        {renderItemContent(item)}

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/50 hidden md:flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <div className="flex items-center gap-1.5 text-white font-bold">
                                <Heart className="w-5 h-5 fill-white" />
                                <span>{item.stats.views}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        layoutId={`item-${selectedId}`}
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedId(null)}
                    >
                        <div
                            className="bg-neutral-900 rounded-xl overflow-hidden max-w-sm w-full md:max-w-4xl md:flex md:h-[600px]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Visual Content (Left/Top) */}
                            <div className="aspect-square md:aspect-auto md:w-[60%] bg-black md:border-r border-white/10 flex items-center justify-center relative overflow-hidden">
                                {renderItemContent(portfolioItems.find(i => i.id === selectedId)!)}
                            </div>

                            {/* Sidebar (Right/Bottom) */}
                            <div className="p-4 md:w-[40%] flex flex-col h-full bg-black">
                                {/* Header */}
                                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-ig-orange to-ig-purple p-[1px]">
                                            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                                                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300" className="w-full h-full rounded-full object-cover" />
                                            </div>
                                        </div>
                                        <span className="font-semibold text-sm">fobet_media</span>
                                    </div>
                                    <span className="text-neutral-500">•••</span>
                                </div>

                                {/* Scrollable Comments Area */}
                                <div className="flex-1 overflow-y-auto hidden md:block space-y-4 pr-2">
                                    <p className="text-sm">
                                        <span className="font-semibold mr-2">fobet_media</span>
                                        {portfolioItems.find(i => i.id === selectedId)?.caption}
                                    </p>
                                    <div className="text-xs text-neutral-400 mt-2">2h ago</div>

                                    {/* Fake Comments */}
                                    {[1, 2, 3].map((_, i) => (
                                        <div key={i} className="flex gap-3 mt-4">
                                            <div className="w-8 h-8 rounded-full bg-neutral-800 flex-shrink-0" />
                                            <div>
                                                <p className="text-sm"><span className="font-semibold mr-2">user_{i + 1}</span>Insane results! 🔥</p>
                                                <div className="flex gap-3 mt-1 text-xs text-neutral-500">
                                                    <span>1h</span>
                                                    <span>12 likes</span>
                                                    <span>Reply</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Post Mobile Caption */}
                                <div className="md:hidden mb-4">
                                    <p className="text-sm">
                                        <span className="font-semibold mr-2">fobet_media</span>
                                        {portfolioItems.find(i => i.id === selectedId)?.caption}
                                    </p>
                                </div>

                                {/* Footer Actions */}
                                <div className="mt-auto pt-2 border-t border-white/10">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex gap-4">
                                            <Heart className="w-6 h-6 stroke-white hover:text-neutral-400 cursor-pointer" />
                                            <MessageCircle className="w-6 h-6 stroke-white hover:text-neutral-400 cursor-pointer" />
                                            <Send className="w-6 h-6 stroke-white -rotate-12 cursor-pointer" />
                                        </div>
                                        <Bookmark className="w-6 h-6 stroke-white" />
                                    </div>
                                    <div className="font-bold text-sm mb-1">
                                        {portfolioItems.find(i => i.id === selectedId)?.stats.likes} likes
                                    </div>
                                    <div className="text-[10px] uppercase text-neutral-500">2 days ago</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
