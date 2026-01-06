"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Check, ArrowRight } from "lucide-react";

interface ServiceHubProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ServiceHub({ isOpen, onClose }: ServiceHubProps) {

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
                        onClick={onClose}
                    />

                    {/* Bottom Sheet Modal */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed bottom-0 left-0 right-0 bg-ig-elevated rounded-t-[20px] z-[60] overflow-hidden flex flex-col max-h-[85vh] shadow-[0_-4px_40px_rgba(0,0,0,0.5)] border-t border-white/10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Drag Handle */}
                        <div className="w-full flex justify-center pt-3 pb-1" onClick={onClose}>
                            <div className="w-10 h-1 bg-white/20 rounded-full" />
                        </div>

                        {/* Header */}
                        <div className="px-6 pb-4 pt-2 flex justify-between items-center border-b border-white/10">
                            <h2 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                Unlock Growth
                            </h2>
                            <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition">
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 overflow-y-auto p-4 pb-12 custom-scrollbar">
                            <PricingSection />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function PricingSection() {
    return (
        <div className="space-y-6 pb-8">
            {/* Plan 1: 1:1 Mentorship */}
            <div className="p-[1px] rounded-3xl bg-gradient-to-b from-white/10 to-transparent">
                <div className="bg-[#121212] rounded-[23px] p-6 relative overflow-hidden h-full flex flex-col">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-white mb-2">1:1 Mentorship Session</h3>
                        <div className="text-3xl font-bold text-[#FF3B9A] mb-2">₹45,000</div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            A direct clarity session to fix your brand direction.
                        </p>
                    </div>

                    <div className="bg-white/5 rounded-lg p-3 mb-6 border border-white/5">
                        <span className="text-sm font-medium text-white">with Vibhav Raj</span>
                    </div>

                    <ul className="space-y-4 mb-8 flex-1">
                        {[
                            'Brand positioning',
                            'Clear content pillars',
                            'Exact audience & niche clarity',
                            '6-month growth roadmap',
                            'Monetisation plan'
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                <span className="text-[#FF3B9A] mt-1">•</span>
                                <span className="leading-snug">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <button className="w-full py-3.5 bg-white text-black font-bold rounded-xl hover:opacity-90 transition active:scale-95 text-sm tracking-wide">
                        GET STARTED
                    </button>
                </div>
            </div>

            {/* Plan 2: Complete Creator Growth */}
            <div className="p-[1px] rounded-3xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#515BD4]">
                <div className="bg-[#0f0f0f] rounded-[23px] p-6 relative overflow-hidden h-full flex flex-col">
                    <div className="bg-[#FF3B9A] text-white text-[10px] font-bold px-3 py-1 rounded-b-lg absolute top-0 right-6 uppercase tracking-wider text-center">
                        Most Popular
                    </div>

                    <div className="mb-6 mt-4">
                        <div className="text-lg font-bold text-white mb-1 leading-tight">Complete Creator Growth</div>
                        <div className="flex items-baseline gap-1 mb-3">
                            <div className="text-3xl font-bold text-[#FF3B9A]">₹4,00,000</div>
                            <span className="text-sm text-gray-500">/month</span>
                        </div>
                        <p className="text-sm text-gray-400">
                            Done-for-you creator growth. You just show up.
                        </p>
                    </div>

                    <div className="border border-dashed border-[#FF3B9A]/30 bg-[#FF3B9A]/5 rounded-xl p-4 mb-6">
                        <h4 className="text-[#FF3B9A] text-xs font-bold uppercase tracking-wider mb-1">Guarantee Included</h4>
                        <p className="text-xs text-gray-300 leading-relaxed">
                            Miss goals, get full refund.
                        </p>
                    </div>

                    <ul className="space-y-4 mb-8">
                        {['Strategy', 'Scripting', 'Shooting', 'Editing', 'Posting'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-white font-medium">
                                <span className="text-[#FF3B9A]">•</span>
                                {item}
                            </li>
                        ))}
                    </ul>

                    <button className="w-full py-3.5 bg-white text-black font-bold rounded-xl hover:opacity-90 transition active:scale-95 text-sm tracking-wide">
                        GET STARTED
                    </button>
                </div>
            </div>
        </div>
    )
}


